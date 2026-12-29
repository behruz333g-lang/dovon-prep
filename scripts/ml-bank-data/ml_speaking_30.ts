import type { MlSpeakingPrompt } from "./types.ts";

export const ML_SPEAKING_30: MlSpeakingPrompt[] = [
  {
    id: "f1040000-0000-4000-8000-000000000001",
    part_label: "Full 4-Part Set",
    topic: "Education & Lifelong Learning",
    cue_card_bullets_json: [
      "What skill or subject you learned and why you chose it",
      "What methods or resources helped you make progress",
      "How this learning experience has influenced your goals",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Over the past two years, I dedicated myself to mastering academic data analysis using Python, primarily because modern university coursework increasingly demands quantitative literacy. Rather than relying solely on passive video lectures, I combined interactive coding platforms with weekly peer study sessions, which forced me to articulate my reasoning whenever I encountered a bug. That collaborative routine transformed an intimidating technical subject into a manageable habit. Beyond the immediate boost to my research projects, the experience reshaped how I view education itself: formal degrees provide a solid foundation, yet continuous, self-directed upskilling is what keeps professionals adaptable in a fast-changing economy. Looking ahead, while online courses offer remarkable flexibility and affordability for learners in remote areas, they cannot wholly replace traditional classrooms where spontaneous debate, laboratory practice, direct mentorship, and shared accountability nurture deeper critical thinking. Ultimately, a thoughtful hybrid model that blends digital accessibility with face-to-face academic dialogue represents the most promising path forward for modern higher education.",
    follow_up_questions_json: [
      "What was your favorite subject at school, and why did it appeal to you?",
      "Do you prefer studying alone or in a group?",
      "How do you usually organize your study schedule before an important exam?",
      "Which learning environment do you think encourages better concentration?",
      "How has technology changed the way students prepare for lessons in your country?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What was your favorite subject at school, and why did it appeal to you?",
          "Do you prefer studying alone or in a group?",
          "How do you usually organize your study schedule before an important exam?",
        ],
        sample_answers: [
          "I was particularly drawn to history because it went beyond memorizing dates and encouraged us to examine why societies evolved the way they did. Analyzing primary sources felt like solving a complex puzzle.",
          "It largely depends on the task. For initial reading and memorization, I need complete solitude to stay focused, whereas for problem-solving or exam revision, discussing concepts with peers exposes blind spots I would otherwise miss.",
          "I tend to work backward from the exam date, breaking the syllabus into manageable daily blocks and reserving the final three days strictly for timed mock tests rather than cramming new material.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Traditional University Lecture Hall",
          setting: "A large tiered university auditorium during a morning seminar",
          details: [
            "A professor standing at a podium beside a whiteboard filled with diagrams",
            "Rows of students taking handwritten notes in notebooks",
            "Natural light streaming through tall arched windows on the left",
          ],
        },
        picture_b: {
          title: "Remote Study at a Home Desk",
          setting: "A quiet bedroom corner converted into a digital study workspace",
          details: [
            "A student wearing noise-canceling headphones in front of a laptop",
            "A live video tutorial displayed alongside a digital note-taking app",
            "A desk lamp, a mug of tea, and neatly stacked textbooks nearby",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two learning environments, focusing on interaction, focus, and flexibility.",
        follow_ups: [
          "Which learning environment do you think encourages better concentration?",
          "How has technology changed the way students prepare for lessons in your country?",
        ],
        sample_answer:
          "Both photographs depict students engaged in academic study, yet they illustrate sharply contrasting approaches to education. Picture A captures a traditional lecture hall, where physical presence fosters immediate peer interaction and direct engagement with an instructor, though the fixed schedule leaves little room for individual pacing. By contrast, Picture B shows a student studying remotely with a laptop and headphones, which offers unmatched flexibility and fewer social distractions, provided the learner possesses strong self-discipline. Regarding concentration, I believe a quiet home setup works best for deep analytical tasks, whereas a classroom is superior for sustained motivation. In my country, digital platforms and recorded lectures have made exam preparation far more accessible, especially for learners in regional towns.",
      },
      part2: {
        topic: "Describe a useful skill or subject you learned outside a traditional classroom.",
        bullets: [
          "What skill or subject you learned and why you chose it",
          "What methods or resources helped you make progress",
          "How this learning experience has influenced your goals",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A couple of years ago, I decided to teach myself academic data analysis using Python, mainly because I noticed that almost every research internship required quantitative skills that my standard coursework barely touched upon. At first, the syntax felt overwhelming, so I avoided passive video marathons and instead followed a structured routine: thirty minutes of interactive exercises each morning, followed by a small weekend project using real public datasets. Whenever I hit a wall, I joined an online study group where learners reviewed each other's code. Explaining my mistakes aloud accelerated my understanding far more than reading manuals alone. Ultimately, this experience gave me the confidence to apply for data-driven roles and convinced me that lifelong, self-directed learning is essential in a rapidly shifting job market.",
      },
      part3: {
        thesis: "Online degree programs should eventually replace traditional campus-based universities.",
        for_points: [
          "Significantly lowers tuition, commuting, and accommodation costs for students from rural or low-income backgrounds.",
          "Allows learners to study asynchronously while balancing part-time employment or family responsibilities.",
          "Enables institutions to scale access to top lecturers without physical classroom limits.",
        ],
        against_points: [
          "Lacks spontaneous face-to-face debate, laboratory access, and informal mentorship with professors.",
          "Increases isolation and dropout rates among students who struggle with self-regulation.",
          "Reduces opportunities to build lasting professional networks and soft teamwork skills.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "The proposition that online degree programs should replace traditional campus universities raises compelling arguments on both sides. Proponents rightly emphasize accessibility: digital education slashes accommodation and commuting expenses, opening higher education to talented students in remote regions and those juggling work or caregiving duties. However, completely eliminating physical campuses would come at a steep developmental cost. University is not merely an information-transfer mechanism; laboratories, face-to-face seminars, and spontaneous corridor conversations cultivate critical thinking, social resilience, and lifelong networks that screens struggle to replicate. Moreover, many young adults benefit from the external structure a campus provides. Therefore, rather than replacing brick-and-mortar universities, online degrees should complement them within a flexible hybrid model.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000002",
    part_label: "Full 4-Part Set",
    topic: "City Life & Urbanization",
    cue_card_bullets_json: [
      "Where this neighborhood is located and what it looks like",
      "What daily activities or amenities make it distinctive",
      "How you feel when you spend time there",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "One urban area I find endlessly fascinating is the historic Chorsu district in Tashkent, where centuries-old brick facades sit just steps away from bustling modern transit lines. What makes the neighborhood truly distinctive is its sensory energy: early in the morning, bakers pull fresh flatbread from clay ovens while commuters weave past open-air spice stalls and small artisan workshops. Whenever I walk through those shaded alleyways, I feel an immediate sense of continuity between past and present, as if the city's rapid modernization has not erased its communal warmth. Of course, rapid urbanization brings real trade-offs for everyday residents. While dense megacities concentrate career opportunities, specialized hospitals, and cultural venues, unchecked growth strains public transport, affordable housing, and shaded green spaces. Consequently, thoughtful urban planning—such as expanding metro networks, protecting pedestrian courtyards, and limiting inner-city congestion—is indispensable if growing cities are to remain livable, inclusive, and environmentally healthy for future generations.",
    follow_up_questions_json: [
      "What do you enjoy most about living in or visiting a large city?",
      "Is there anything about urban life that you find stressful?",
      "How has your hometown changed over the past ten years?",
      "Which of these two residential environments would you prefer to live in long term?",
      "What can local governments do to make crowded cities more livable?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What do you enjoy most about living in or visiting a large city?",
          "Is there anything about urban life that you find stressful?",
          "How has your hometown changed over the past ten years?",
        ],
        sample_answers: [
          "What appeals to me most is the sheer convenience and cultural variety—within a single afternoon, you can visit a museum, attend a language club, and sample cuisine from different regions.",
          "Definitely the rush-hour congestion and constant background noise. Spending over an hour in gridlocked traffic can easily drain your energy before the workday even begins.",
          "It has transformed dramatically; low-rise residential streets have given way to modern apartment complexes, wider avenues, and new public parks, though some older landmarks have sadly disappeared.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "High-Rise City Center",
          setting: "A densely built downtown avenue during late afternoon rush hour",
          details: [
            "Glass skyscrapers towering over a multi-lane road filled with buses and taxis",
            "Crowds of pedestrians crossing a wide intersection near a metro entrance",
            "Digital billboards and bright café storefronts lining the sidewalk",
          ],
        },
        picture_b: {
          title: "Quiet Suburban Courtyard",
          setting: "A tree-lined residential street in a low-rise neighborhood",
          details: [
            "Two-story houses with small front gardens and wooden benches",
            "Two neighbors chatting beside a parked bicycle on a sunny pavement",
            "Mature plane trees casting dappled shade across a calm lane",
          ],
        },
        comparison_prompt:
          "Compare and contrast the lifestyle and atmosphere shown in these two urban settings.",
        follow_ups: [
          "Which of these two residential environments would you prefer to live in long term?",
          "What can local governments do to make crowded cities more livable?",
        ],
        sample_answer:
          "These two photographs highlight the sharp contrast between high-density metropolitan life and slower-paced suburban living. Picture A portrays a bustling commercial district packed with skyscrapers, transit hubs, and pedestrians, suggesting abundant job prospects and round-the-clock services, yet also hinting at noise and overcrowding. Conversely, Picture B depicts a tranquil, tree-shaded residential lane where neighbors interact casually, offering cleaner air and a stronger sense of community at the expense of immediate urban amenities. Personally, I would choose the suburban setting for long-term living, provided reliable public transit connects it to the center. To make crowded cities more livable, municipalities should expand pedestrian zones, invest in metro networks, and protect pocket parks.",
      },
      part2: {
        topic: "Describe a vibrant neighborhood or district in a city you know well.",
        bullets: [
          "Where this neighborhood is located and what it looks like",
          "What daily activities or amenities make it distinctive",
          "How you feel when you spend time there",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A neighborhood that always leaves a strong impression on me is the old quarter surrounding Chorsu in Tashkent. Located near the historic heart of the city, it blends narrow, tree-lined lanes and traditional brick courtyards with modern metro stations right on its perimeter. What makes the area truly distinctive is its unbroken daily rhythm: at dawn, local bakeries fill the air with the aroma of warm non, while craftsmen repair shoes and copperware beside lively market stalls. Unlike sterile commercial malls, every corner encourages spontaneous conversation between shopkeepers and residents. Whenever I spend an afternoon there, I feel both grounded and energized, reminded that a city's true character lies in its human-scale spaces rather than its tallest towers.",
      },
      part3: {
        thesis: "Governments should restrict private car ownership in major city centers to reduce congestion.",
        for_points: [
          "Dramatically cuts air pollution, carbon emissions, and urban noise levels.",
          "Frees up road space for dedicated bus lanes, cycling paths, and wider sidewalks.",
          "Encourages long-term investment in reliable, affordable public transportation.",
        ],
        against_points: [
          "Disproportionately penalizes residents living in poorly connected outer suburbs.",
          "May hurt small retailers and delivery businesses that depend on vehicle access.",
          "Can provoke public resistance if introduced before adequate transit alternatives exist.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Restricting private cars in city centers is a bold policy that sparks heated debate. On the positive side, limiting inner-city traffic yields immediate environmental and health dividends by curbing exhaust fumes and noise while reclaiming streets for buses, cyclists, and pedestrians. Cities that have adopted congestion charges often report faster transit times and livelier public squares. Nevertheless, an abrupt ban risks penalizing commuters from outer districts where bus or metro coverage remains patchy, as well as small merchants reliant on frequent deliveries. Consequently, restrictions are only fair and effective when paired with substantial upgrades to public transit and park-and-ride facilities on the urban fringe.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000003",
    part_label: "Full 4-Part Set",
    topic: "Technology & Artificial Intelligence",
    cue_card_bullets_json: [
      "What the device or application is and how you started using it",
      "Which features save you the most time or effort",
      "Any drawbacks or risks you have noticed while using it",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "One digital tool I rely on almost daily is a cloud-based note-taking and flashcard application that synchronizes seamlessly across my laptop and phone. I first adopted it during exam season when paper notes became impossible to organize efficiently. Its standout feature is spaced-repetition scheduling combined with instant keyword search, which cuts my revision time nearly in half and turns short bus commutes into productive review sessions. Yet I have noticed a subtle drawback: constant notifications and the temptation to tweak formatting can easily masquerade as genuine studying. On a broader scale, artificial intelligence and automation pose a similar paradox for modern society. While smart algorithms eliminate repetitive clerical work and accelerate medical diagnostics or scientific breakthroughs, governments and educators must actively retrain workers, enforce algorithmic transparency, and safeguard personal privacy so that rapid technological progress broadens shared prosperity rather than deepening economic inequality or eroding human attention. Ultimately, software only enhances human capability when paired with clear personal boundaries and thoughtful public oversight.",
    follow_up_questions_json: [
      "How many hours a day do you typically spend looking at screens?",
      "What is one piece of technology you could not easily live without?",
      "Do you think older generations adapt well to new digital tools?",
      "How does constant connectivity affect people's ability to focus?",
      "What responsibilities do tech companies have toward young users?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "How many hours a day do you typically spend looking at screens?",
          "What is one piece of technology you could not easily live without?",
          "Do you think older generations adapt well to new digital tools?",
        ],
        sample_answers: [
          "Between university coursework and evening reading, I probably spend seven to eight hours in front of a screen, though I try to take short breaks every hour to rest my eyes.",
          "Without a doubt, my smartphone's navigation and banking apps. They have eliminated so much everyday friction, from finding unfamiliar addresses to paying utility bills in seconds.",
          "Many older adults adapt surprisingly well once someone demonstrates the practical value—like video calling grandchildren—provided interfaces are clean and free of confusing jargon.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Automated Factory Floor",
          setting: "A clean, brightly lit industrial plant with robotic assembly arms",
          details: [
            "Yellow articulated robotic arms welding car frames with precision",
            "A single technician monitoring performance metrics on a tablet",
            "Conveyor belts moving components smoothly without human crowding",
          ],
        },
        picture_b: {
          title: "Artisan Craft Workshop",
          setting: "A warm, sunlit studio filled with hand tools and wooden shelves",
          details: [
            "A craftsperson shaping ceramic pottery by hand on a spinning wheel",
            "Rows of finished handmade bowls drying on wooden racks",
            "Clay-stained aprons and traditional brushes arranged beside the workbench",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two modes of production, considering efficiency, creativity, and employment.",
        follow_ups: [
          "How does constant connectivity affect people's ability to focus?",
          "What responsibilities do tech companies have toward young users?",
        ],
        sample_answer:
          "Both images illustrate how goods are produced, yet they represent opposite ends of the technological spectrum. Picture A showcases an automated factory where robotic arms ensure high speed, consistency, and workplace safety, with human involvement reduced to supervisory oversight. In contrast, Picture B captures an artisan workshop where every piece reflects personal creativity, tactile skill, and cultural heritage, though output is inevitably slower and more expensive. While automation boosts productivity, it also alters attention and labor patterns. Constant digital connectivity, for example, fragments people's focus through endless alerts. Tech companies therefore bear a clear responsibility to design transparent algorithms, limit addictive features, and protect minors' data.",
      },
      part2: {
        topic: "Describe a piece of software or digital device that significantly improved your productivity.",
        bullets: [
          "What the device or application is and how you started using it",
          "Which features save you the most time or effort",
          "Any drawbacks or risks you have noticed while using it",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A digital tool that has genuinely transformed my daily productivity is a cross-platform note-taking and spaced-repetition app I installed two years ago. Before using it, my lecture notes were scattered across half a dozen notebooks, making exam revision chaotic. What saves me the most effort is its instant full-text search and automated review reminders, which resurface difficult vocabulary right before I am likely to forget it. Being able to review flashcards on my phone during a bus ride turns dead time into productive study. That said, there is a noticeable downside: it is remarkably easy to spend too much time customizing layouts or getting distracted by incoming messages on the same device. I have learned that software only boosts productivity when paired with strict notification boundaries.",
      },
      part3: {
        thesis: "Rapid advances in artificial intelligence will create more problems than benefits for society.",
        for_points: [
          "Threatens to displace millions of routine administrative, customer-service, and creative jobs.",
          "Amplifies misinformation through convincing deepfakes and automated propaganda.",
          "Raises serious privacy and algorithmic bias concerns when deployed in hiring or policing.",
        ],
        against_points: [
          "Accelerates medical diagnostics, drug discovery, and personalized education.",
          "Automates hazardous or monotonous tasks, freeing humans for higher-value work.",
          "Historically, major technological shifts have generated entirely new industries and roles.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Whether artificial intelligence will ultimately do more harm than good depends largely on how societies govern it. Critics rightly warn that unchecked AI deployment could displace routine white-collar jobs faster than workers can retrain, while deepfakes and biased algorithms threaten public trust and personal privacy. Yet dismissing AI's potential overlooks extraordinary benefits already emerging in early disease detection, climate modeling, and individualized tutoring for underserved students. History shows that transformative technologies rarely bring pure utopia or pure catastrophe; instead, outcomes hinge on regulation, ethical standards, and educational investment. With robust safeguards and proactive workforce retraining, AI's benefits can far outweigh its risks.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000004",
    part_label: "Full 4-Part Set",
    topic: "Travel & Sustainable Tourism",
    cue_card_bullets_json: [
      "Where you went and how you planned the journey",
      "What memorable experiences or challenges you encountered",
      "Why this trip broadened your perspective",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "I prefer a balanced approach to travel—booking trains and accommodation early while leaving daytime hours open for local discoveries. Last autumn, I took an overland train journey from Tashkent to Khiva, deliberately avoiding flights so I could watch the landscape shift from irrigated valleys to vast desert plains. Exploring the mud-brick alleys of Ichan Kala at sunrise, before tour buses arrived, was unforgettable; I even spent an afternoon chatting with a local woodcarver about how tourism sustains traditional crafts passed down across generations. The main challenge was navigating minor schedule delays on the return leg, which unexpectedly taught me patience and flexibility. Broadly speaking, that trip convinced me that travel is most rewarding when it respects local rhythms rather than rushing through checklist landmarks. While mass international tourism injects vital revenue into historic towns and funds monument restoration, unchecked visitor numbers can inflate housing costs, strain local water supplies, and commercialize sacred heritage, making sustainable caps, off-season travel, family-run guesthouses, and low-emission rail infrastructure essential for long-term preservation.",
    follow_up_questions_json: [
      "Do you prefer planning every detail of a trip or traveling spontaneously?",
      "What kind of destination appeals to you most—historical cities or natural landscapes?",
      "What do you always pack when going on a long journey?",
      "How does mass tourism affect small local communities?",
      "What can individual travelers do to minimize their environmental footprint?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you prefer planning every detail of a trip or traveling spontaneously?",
          "What kind of destination appeals to you most—historical cities or natural landscapes?",
          "What do you always pack when going on a long journey?",
        ],
        sample_answers: [
          "I prefer a balanced approach: I book transportation and accommodation in advance to avoid unnecessary stress, but I leave my daytime itinerary open for unexpected recommendations from locals.",
          "I gravitate toward historical cities surrounded by striking scenery, because walking through ancient architecture gives you a tangible connection to the people who shaped the region.",
          "Apart from essentials like documents and a power bank, I always pack a lightweight reusable water bottle and a small notebook to jot down impressions before they fade.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Crowded Beachfront Resort",
          setting: "A sunny coastal promenade lined with large hotels and sun loungers",
          details: [
            "Hundreds of colorful umbrellas packed tightly along the shoreline",
            "Tourists queuing at souvenir kiosks and beachfront cafés",
            "Multi-story resort towers dominating the background horizon",
          ],
        },
        picture_b: {
          title: "Mountain Eco-Trekking",
          setting: "A quiet alpine trail overlooking a valley and snow-dusted peaks",
          details: [
            "Two hikers with backpacks walking along a narrow dirt path",
            "Wildflowers and pine trees framing a clear mountain stream",
            "No commercial buildings visible anywhere on the hillside",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two holiday experiences in terms of relaxation, cost, and environmental impact.",
        follow_ups: [
          "How does mass tourism affect small local communities?",
          "What can individual travelers do to minimize their environmental footprint?",
        ],
        sample_answer:
          "These two photographs illustrate very different philosophies of travel. Picture A shows a bustling beachfront resort, which offers effortless comfort, entertainment, and predictable pricing, yet its sheer crowd density can feel commercialized and place heavy strain on coastal water and waste systems. By contrast, Picture B depicts two hikers on a remote mountain trail, promising solitude, physical challenge, and minimal ecological disruption, though it demands greater preparation and fitness. Mass tourism often brings welcome jobs to small communities, but without regulation it can drive up local living costs and erode authentic traditions. Individual travelers can help by choosing trains over short-haul flights, supporting family-run guesthouses, and respecting local conservation rules.",
      },
      part2: {
        topic: "Describe a memorable journey you made within your own country or abroad.",
        bullets: [
          "Where you went and how you planned the journey",
          "What memorable experiences or challenges you encountered",
          "Why this trip broadened your perspective",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "One journey that stands out vividly in my memory is an overnight train trip I took to Khiva last October. Rather than flying, I booked a sleeper compartment weeks ahead so I could experience the gradual transition from fertile valleys to the Kyzylkum desert. Arriving early in the morning allowed me to wander through Ichan Kala's quiet, sun-warmed alleyways before the midday crowds appeared. A particular highlight was meeting a third-generation woodcarver who explained how each geometric motif carries a specific blessing. Although a minor return-train delay tested my patience, it forced me to slow down and converse with fellow passengers. Ultimately, the trip broadened my perspective by showing me that meaningful travel is not about ticking off landmarks, but about appreciating regional craftsmanship and human stories.",
      },
      part3: {
        thesis: "International tourism brings more economic benefits than cultural or environmental harm.",
        for_points: [
          "Generates substantial foreign exchange, jobs, and small-business income in hospitality and crafts.",
          "Funds the restoration of historic monuments and national parks that might otherwise decay.",
          "Fosters cross-cultural understanding and breaks down stereotypes between visitors and hosts.",
        ],
        against_points: [
          "Contributes heavily to aviation emissions, plastic waste, and water scarcity in fragile regions.",
          "Leads to 'overtourism,' pricing local residents out of historic city centers.",
          "Encourages superficial, commercialized performances of local culture tailored to tourists.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Evaluating the net impact of international tourism requires weighing clear economic gains against real ecological and social costs. On one hand, visitor spending sustains millions of livelihoods, finances the preservation of fragile heritage sites, and encourages mutual curiosity across cultures. In many regions, tourism is the primary incentive to protect wildlife and historic architecture. On the other hand, unchecked mass tourism fuels aviation emissions, strains local water supplies, and turns residential neighborhoods into pricey souvenir zones. Therefore, the real question is not whether tourism is beneficial, but how it is managed: capping daily visitor numbers, promoting off-season travel, and investing in green transit can preserve its economic rewards without sacrificing local life.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000005",
    part_label: "Full 4-Part Set",
    topic: "Work, Career & Work-Life Balance",
    cue_card_bullets_json: [
      "What the job or profession involves on a daily basis",
      "What qualities or qualifications are needed to succeed in it",
      "Why you find this career path appealing or challenging",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Personally, I thrive in a calm, well-lit workplace that balances focused analytical blocks with scheduled team collaboration. A profession I genuinely admire is urban sustainability consulting, which involves advising municipalities and developers on how to design energy-efficient neighborhoods and accessible transit corridors. Day to day, consultants analyze environmental data, meet with civil engineers, and present practical recommendations to city councils. Succeeding in this field demands not only technical literacy in architecture or environmental science, but also diplomatic communication, since balancing tight budgets with long-term green goals is rarely straightforward. What makes the role so compelling is seeing abstract plans turn into shaded parks and cleaner air for thousands of residents. Looking at modern employment more broadly, flexible hours and remote arrangements clearly boost autonomy and reduce exhausting commutes. Nevertheless, clear legal boundaries—such as discouraging non-urgent after-hours messages—remain vital so workplace flexibility does not quietly blur into round-the-clock availability that erodes personal well-being, mental focus, and family life over the long run.",
    follow_up_questions_json: [
      "What kind of working environment helps you stay most productive?",
      "Would you rather have a high-paying job with long hours or a moderate salary with more free time?",
      "What skills do you think employers value most in young graduates today?",
      "How does remote work change team collaboration and company culture?",
      "Should governments legally restrict out-of-hours work emails?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What kind of working environment helps you stay most productive?",
          "Would you rather have a high-paying job with long hours or a moderate salary with more free time?",
          "What skills do you think employers value most in young graduates today?",
        ],
        sample_answers: [
          "I thrive in a calm, well-lit space where I can tackle deep analytical work uninterrupted, combined with scheduled times to brainstorm with colleagues.",
          "In the long run, I would choose a moderate salary with predictable free time, because chronic burnout eventually undermines both physical health and job satisfaction.",
          "Beyond technical competence, employers consistently look for adaptability, clear written communication, and the initiative to solve unfamiliar problems without constant supervision.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Open-Plan Corporate Office",
          setting: "A modern glass-walled office with employees gathered around a meeting table",
          details: [
            "Colleagues pointing at charts on a large wall-mounted screen",
            "Business-casual attire, laptops, and coffee cups on a long wooden desk",
            "Bright overhead lighting and city views through floor-to-ceiling windows",
          ],
        },
        picture_b: {
          title: "Freelancer Working Outdoors",
          setting: "A shaded café terrace overlooking a quiet park",
          details: [
            "A young professional typing on a laptop at a small round table",
            "Casual clothing, a notebook, and a glass of iced water beside the computer",
            "Green trees and dappled sunlight creating a relaxed atmosphere",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two work arrangements in terms of collaboration, discipline, and work-life balance.",
        follow_ups: [
          "How does remote work change team collaboration and company culture?",
          "Should governments legally restrict out-of-hours work emails?",
        ],
        sample_answer:
          "Both photographs depict contemporary knowledge work, yet they highlight contrasting workplace cultures. Picture A shows an open-plan corporate office where face-to-face meetings accelerate brainstorming and reinforce shared goals, though constant background chatter can disrupt individual concentration. Picture B, by contrast, illustrates remote flexibility: working from a quiet terrace grants autonomy and eliminates commuting stress, but it requires strong self-discipline and can leave workers feeling disconnected from colleagues. While remote work makes cross-border hiring easier, it can weaken informal mentorship and team cohesion if left unmanaged. To protect work-life balance, I support 'right-to-disconnect' rules that discourage non-urgent emails after hours, ensuring flexibility does not become round-the-clock availability.",
      },
      part2: {
        topic: "Describe a career or profession you would find rewarding to pursue.",
        bullets: [
          "What the job or profession involves on a daily basis",
          "What qualities or qualifications are needed to succeed in it",
          "Why you find this career path appealing or challenging",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A career I would find deeply rewarding is working as an urban sustainability consultant. On a typical day, specialists in this field evaluate building designs, model energy consumption, and collaborate with architects and city planners to make public spaces greener and more resilient to extreme heat. To succeed, one needs a solid academic grounding in environmental engineering or urban planning, paired with persuasive communication skills, since convincing stakeholders to invest upfront for long-term savings requires clear evidence. What appeals to me most is the tangible social impact: improving transit routes or expanding urban tree cover directly enhances everyday life for thousands of people. At the same time, navigating slow bureaucracy and tight municipal budgets would be a constant test of patience.",
      },
      part3: {
        thesis: "A four-day workweek should become the standard across all industries.",
        for_points: [
          "Reduces employee burnout and absenteeism, often keeping overall productivity steady or higher.",
          "Lowers commuting traffic and office energy consumption by twenty percent.",
          "Gives workers extra time for family care, health, and continuous learning.",
        ],
        against_points: [
          "Difficult to implement in essential sectors like healthcare, retail, and emergency services without hiring more staff.",
          "May compress five days of workload into four, intensifying daily stress.",
          "Could raise labor costs for small businesses operating on narrow profit margins.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "The proposal to standardize a four-day workweek has gained momentum following promising corporate trials, yet applying it universally poses real hurdles. Advocates note that rested employees tend to work with sharper focus, reducing sick leave while cutting weekly commuting emissions. However, what succeeds in software or consulting firms cannot be copied effortlessly in hospitals, schools, or retail stores that require continuous staffing; maintaining coverage there would demand substantial hiring and higher payroll budgets. Moreover, simply cramming forty hours of tasks into four days risks raising daily exhaustion. A realistic path forward is encouraging flexible four-day arrangements in knowledge industries while improving shift fairness elsewhere.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000006",
    part_label: "Full 4-Part Set",
    topic: "Health, Fitness & Preventive Care",
    cue_card_bullets_json: [
      "What healthy habit you adopted and what prompted it",
      "How you stayed consistent during busy weeks",
      "What positive changes you noticed in your daily life",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Maintaining steady physical health starts with simple, repeatable habits rather than dramatic short-lived resolutions. About a year ago, I committed to taking a brisk forty-minute walk every evening after realizing that prolonged sitting was leaving me sluggish and unfocused. Rather than setting an intimidating fitness target, I paired the habit with listening to audiobooks and history podcasts, which turned daily exercise into a reward I genuinely looked forward to. Even during hectic exam weeks, I protected that slot by treating it as non-negotiable, just like a scheduled university class. Within two months, my sleep quality improved noticeably and afternoon fatigue largely vanished, proving that consistency beats intensity. Looking at public health more widely, individual willpower is only half the story: while personal discipline, regular movement, and home-cooked nutrition matter enormously, governments must also invest in safe public parks, clean urban air, and preventive checkups so healthy choices become effortless and affordable for every citizen.",
    follow_up_questions_json: [
      "What do you usually do to stay physically active during the week?",
      "Do you think people today get enough quality sleep?",
      "How important is home-cooked food for maintaining good health?",
      "What motivates people to keep exercising over the long term?",
      "Should governments tax sugary drinks and fast food to improve public health?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What do you usually do to stay physically active during the week?",
          "Do you think people today get enough quality sleep?",
          "How important is home-cooked food for maintaining good health?",
        ],
        sample_answers: [
          "I try to walk at least eight thousand steps a day and play badminton with friends on weekends, which feels more like socializing than a chore.",
          "Honestly, no—late-night screen scrolling and irregular work schedules have made sleep deprivation almost normalized, even though it undermines concentration and mood.",
          "It is fundamental, because preparing meals at home lets you control salt, sugar, and oil intake instead of relying on heavily processed convenience foods.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Morning Jog in a Public Park",
          setting: "A sunlit park pathway lined with green lawns and mature trees",
          details: [
            "Two runners in athletic gear jogging side by side on a paved track",
            "Fresh morning mist rising over a small pond in the background",
            "Outdoor exercise equipment visible near the edge of the lawn",
          ],
        },
        picture_b: {
          title: "Indoor Fitness Gym",
          setting: "A modern commercial gym with rows of cardio machines and mirrors",
          details: [
            "People exercising on treadmills and lifting dumbbells under bright lights",
            "Large wall mirrors and digital screens tracking heart rate and distance",
            "A personal trainer observing a client's posture near the weight rack",
          ],
        },
        comparison_prompt:
          "Compare and contrast exercising outdoors versus working out in a commercial gym.",
        follow_ups: [
          "What motivates people to keep exercising over the long term?",
          "Should governments tax sugary drinks and fast food to improve public health?",
        ],
        sample_answer:
          "Both photographs depict people investing in their physical fitness, yet the settings offer distinct advantages. Picture A captures outdoor jogging in a green park, which is completely free, provides fresh air and natural sunlight, and often lowers mental stress, though it remains vulnerable to extreme weather. In contrast, Picture B shows a climate-controlled gym equipped with specialized machines and professional trainers, allowing targeted strength training year-round at the cost of monthly membership fees. Long-term consistency usually comes from choosing enjoyable activities and exercising with a supportive partner. Regarding public health, modest taxes on sugary drinks—paired with subsidies for fresh produce—can nudge consumers toward healthier habits.",
      },
      part2: {
        topic: "Describe a healthy habit you developed and how it affected you.",
        bullets: [
          "What healthy habit you adopted and what prompted it",
          "How you stayed consistent during busy weeks",
          "What positive changes you noticed in your daily life",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Roughly a year ago, I decided to build the habit of taking a brisk forty-minute walk every evening. The trigger was noticing that long hours hunched over a desk were giving me persistent neck stiffness and ruining my sleep. To avoid quitting after two weeks, I kept the barrier low: I didn't buy expensive gear, and I saved my favorite history podcasts strictly for walking time. Even during busy exam periods, I reminded myself that a forty-minute break actually sharpened my memory afterward. Before long, I noticed deeper sleep, steadier daytime energy, and far less anxiety. It proved to me that small, sustainable routines outperform dramatic short-lived resolutions.",
      },
      part3: {
        thesis: "Preventive healthcare should receive more government funding than hospital treatment.",
        for_points: [
          "Early screening, vaccinations, and nutrition education prevent chronic illnesses before they become life-threatening.",
          "Significantly reduces long-term national healthcare spending on expensive emergency surgeries.",
          "Improves citizens' overall quality of life and workforce productivity.",
        ],
        against_points: [
          "Patients facing acute emergencies or severe illnesses still require immediate, well-funded hospital care.",
          "Preventive campaigns take years to show measurable results, making them politically harder to prioritize.",
          "Public uptake of preventive advice depends heavily on individual behavior, which is hard to guarantee.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Shifting greater resources toward preventive healthcare is widely endorsed by economists and doctors alike, though it requires careful balance. Investing in regular checkups, clean urban environments, and public nutrition literacy tackles root causes of diabetes and heart disease, ultimately sparing both patients and state budgets from costly emergency interventions. However, governments cannot neglect acute hospital infrastructure: people experiencing accidents or sudden illnesses depend on well-equipped wards and trained surgeons today, not ten years from now. Furthermore, preventive programs yield gradual returns that are harder to measure quickly. The wisest policy is ring-fencing dedicated funding for prevention alongside modern hospital capacity.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000007",
    part_label: "Full 4-Part Set",
    topic: "Environment & Climate Action",
    cue_card_bullets_json: [
      "What the environmental issue is and where you observed it",
      "What human activities contribute to the problem",
      "What realistic steps could improve the situation",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "In everyday life, small eco-friendly habits like carrying cloth shopping bags and conserving electricity build valuable awareness, even though local environmental challenges require broader action. An environmental concern I notice almost every week in my city is excessive single-use plastic packaging, particularly around takeout food and neighborhood markets. While convenience drives shoppers to accept thin plastic bags without a second thought, discarded wrappers quickly clog drainage channels and clutter roadside trees during windy weather. Addressing this requires more than polite reminders; supermarkets could introduce small deposits on reusable totes, while municipalities expand accessible recycling bins and composting programs. Looking at climate change more broadly, separating personal action from government policy creates a false dichotomy. Individual habits such as conserving electricity, taking public transit, and sorting household waste foster essential civic awareness and shift consumer demand. Yet meaningful, rapid decarbonization ultimately hinges on binding industrial regulations, utility-scale solar grids, clean-air standards, and sustained international cooperation across borders—each reinforcing the other to build momentum for lasting ecological protection.",
    follow_up_questions_json: [
      "Do people in your neighborhood actively recycle household waste?",
      "What small eco-friendly habits do you practice in daily life?",
      "Are young people more environmentally conscious than older generations?",
      "Which energy source do you think will be most practical for your region?",
      "How can schools encourage students to care about nature conservation?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do people in your neighborhood actively recycle household waste?",
          "What small eco-friendly habits do you practice in daily life?",
          "Are young people more environmentally conscious than older generations?",
        ],
        sample_answers: [
          "Gradually, yes—separate bins for plastic and paper have appeared near several apartment blocks, though public participation still varies without clear collection schedules.",
          "I carry a foldable cloth bag when shopping, switch off unused appliances at the wall, and refill a metal water bottle instead of buying disposable ones.",
          "Younger people tend to be more vocal about climate policy on social media, yet older generations often practice remarkable frugality by repairing items and avoiding food waste.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Solar Panel Array in the Desert",
          setting: "An expansive arid plain covered with rows of gleaming photovoltaic panels",
          details: [
            "Hundreds of tilted blue solar panels angled toward a bright sky",
            "An engineer inspecting an inverter station along a gravel access road",
            "Distant mountain ridges visible along the flat horizon",
          ],
        },
        picture_b: {
          title: "Coal-Fired Power Station",
          setting: "An industrial zone with tall cooling towers releasing white plumes",
          details: [
            "Massive concrete chimneys rising beside a freight railway track",
            "Dark mounds of coal stacked near conveyor machinery",
            "Overcast sky contrasting with warm industrial floodlights",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two methods of electricity generation in terms of reliability, cost, and environmental impact.",
        follow_ups: [
          "Which energy source do you think will be most practical for your region?",
          "How can schools encourage students to care about nature conservation?",
        ],
        sample_answer:
          "These two photographs capture the global transition from fossil fuels to renewable energy. Picture A shows a utility-scale solar farm harnessing abundant sunlight with virtually zero operational emissions, though output fluctuates with weather and requires battery storage. By contrast, Picture B depicts a coal-fired plant capable of delivering steady baseload power around the clock, yet at the severe cost of air pollution and greenhouse gases. In sun-rich regions like Central Asia, utility solar paired with modern grid storage is increasingly practical and cost-competitive. Meanwhile, schools can nurture environmental stewardship through hands-on tree-planting projects and campus recycling audits rather than dry textbook lectures.",
      },
      part2: {
        topic: "Describe an environmental problem you have noticed in your local area.",
        bullets: [
          "What the environmental issue is and where you observed it",
          "What human activities contribute to the problem",
          "What realistic steps could improve the situation",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A local environmental issue that concerns me is seasonal air pollution combined with the shrinking of shaded green corridors in rapidly expanding districts. During late autumn and winter, a noticeable haze settles over main intersections, making morning commutes uncomfortable. Several human factors drive this: heavy reliance on older private vehicles, ongoing construction dust, and the removal of mature trees to widen roads or clear parking lots. Fortunately, realistic improvements are within reach. Municipalities could enforce stricter emissions checks, cover exposed construction materials, and mandate native drought-tolerant tree planting along every renovated avenue. Even modest incentives for electric buses would noticeably improve urban air quality.",
      },
      part3: {
        thesis: "Individual lifestyle changes are too small to solve climate change; only strict government regulation matters.",
        for_points: [
          "A handful of heavy industries and energy producers account for the vast majority of global emissions.",
          "Regulations such as carbon pricing and clean-air standards force rapid, system-wide compliance.",
          "Without affordable green infrastructure, individuals have limited choices in how they heat homes or commute.",
        ],
        against_points: [
          "Consumer demand directly shapes corporate behavior, pushing companies toward sustainable packaging and clean products.",
          "Public support for green policies grows when citizens already practice conservation in daily life.",
          "Collective household reductions in meat consumption, water use, and waste add up to significant savings.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "It is tempting to dismiss individual eco-friendly habits as a drop in the ocean compared to industrial emissions, yet separating personal action from government policy creates a false dichotomy. Undoubtedly, binding regulations—such as phasing out coal plants and mandating cleaner vehicle standards—deliver the rapid, large-scale cuts that personal recycling alone cannot achieve. At the same time, governments rarely pass ambitious environmental laws without visible public backing, and everyday consumer choices signal to businesses that sustainability sells. In short, individual action builds the cultural momentum that makes bold state regulation politically possible.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000008",
    part_label: "Full 4-Part Set",
    topic: "Media, News & Information Literacy",
    cue_card_bullets_json: [
      "What the news story or documentary was about",
      "Where you encountered it and how it was presented",
      "Why it made you think carefully about the topic",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "I usually follow current events through long-form newsletters and podcasts rather than rapid social-media clips, because depth and context matter. Last month, I watched an investigative documentary examining how fast-fashion supply chains affect water resources in developing regions. I found it on a public broadcaster's streaming channel, and what set it apart from typical sensationalist clips was its measured, evidence-based tone: journalists interviewed factory workers, hydrologists, and clothing designers alike, backing every claim with satellite imagery and verifiable data. It prompted me to rethink my own purchasing habits and question bargain-priced garments that carry hidden ecological debts. In today's media landscape, where short algorithmic videos reward outrage and emotional clicks over accuracy, critical media literacy is essential for every citizen. While social media democratizes citizen reporting and speeds up breaking news, professional editorial standards, transparent fact-checking, and well-funded investigative journalism remain completely indispensable for maintaining an informed, trustworthy public sphere across both print and digital platforms.",
    follow_up_questions_json: [
      "How do you usually keep up with current events?",
      "Do you prefer reading in-depth articles or watching short news summaries?",
      "How do you check whether an online story is reliable?",
      "Why do sensational headlines spread faster than balanced reports?",
      "Should social media platforms be held legally responsible for false information?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "How do you usually keep up with current events?",
          "Do you prefer reading in-depth articles or watching short news summaries?",
          "How do you check whether an online story is reliable?",
        ],
        sample_answers: [
          "I follow a morning newsletter from a reputable international outlet and occasionally listen to weekly current-affairs podcasts during my commute.",
          "I prefer in-depth written articles because they include nuance, historical context, and data sources that thirty-second video clips inevitably strip away.",
          "I look for named primary sources, check whether multiple independent outlets report the same facts, and remain skeptical of emotionally charged headlines.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Reading a Print Newspaper at a Café",
          setting: "A quiet morning café table beside a sunlit window",
          details: [
            "An older man holding a broadsheet newspaper folded neatly in half",
            "A ceramic espresso cup and reading glasses resting on the wooden table",
            "Calm, unhurried atmosphere with soft morning light",
          ],
        },
        picture_b: {
          title: "Scrolling Social Media News Feeds",
          setting: "A dimly lit commuter train during an evening ride",
          details: [
            "Several passengers looking down at glowing smartphone screens",
            "Short video headlines and notification badges visible on a phone display",
            "Earbuds worn by commuters isolating themselves from surrounding noise",
          ],
        },
        comparison_prompt:
          "Compare and contrast how people consume news in these two photographs.",
        follow_ups: [
          "Why do sensational headlines spread faster than balanced reports?",
          "Should social media platforms be held legally responsible for false information?",
        ],
        sample_answer:
          "These two scenes illustrate a generational and technological shift in news consumption. Picture A shows a man calmly reading a print newspaper over coffee, engaging with curated, editor-reviewed articles at a deliberate pace. Picture B, by contrast, captures commuters scrolling through smartphone feeds, where breaking updates arrive instantaneously from countless sources, though often fragmented into brief clips that invite distraction. Sensational headlines travel faster online because algorithms prioritize engagement—and outrage or fear triggers immediate clicks and shares. While holding platforms strictly liable for every user post is impractical, they should be legally required to label manipulated media, curb bots, and maintain transparent fact-checking.",
      },
      part2: {
        topic: "Describe a news report or documentary that left a strong impression on you.",
        bullets: [
          "What the news story or documentary was about",
          "Where you encountered it and how it was presented",
          "Why it made you think carefully about the topic",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A few months ago, I watched a forty-minute documentary exploring the hidden environmental cost of ultra-fast fashion. I came across it on a reputable public-broadcasting channel, and I immediately appreciated its balanced, evidence-based approach. Instead of lecturing viewers, the filmmakers traced a single cotton shirt from water-intensive farms to dyeing workshops and overflowing landfills, interviewing engineers and local residents along the way. What made me pause was seeing how low retail prices often mask enormous ecological debt borne by distant communities. Since watching it, I pay far closer attention to garment durability and buy fewer, better-made clothes rather than chasing fleeting seasonal trends.",
      },
      part3: {
        thesis: "Traditional print newspapers and television news will soon become completely obsolete.",
        for_points: [
          "Digital platforms deliver real-time updates at virtually zero marginal distribution cost.",
          "Younger generations overwhelmingly rely on smartphones, podcasts, and social feeds for information.",
          "Print advertising revenue has steadily migrated to targeted online ad networks.",
        ],
        against_points: [
          "Legacy outlets still fund most expensive investigative journalism and foreign bureaus.",
          "Print and scheduled broadcasts offer curated, verified context free from algorithmic echo chambers.",
          "Many readers still value tactile, distraction-free reading without pop-ups or autoplay videos.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "While print circulation has undeniably declined, predicting the complete extinction of traditional journalism overlooks what legacy outlets uniquely provide. Digital feeds excel at speed and convenience, yet they often recycle reporting originally uncovered by established newspapers and broadcasters with dedicated investigative desks. Furthermore, a growing number of readers are experiencing notification fatigue and returning to curated weekly editions or structured evening bulletins for reliable context. Print newspapers may shrink into niche weekend products, and linear TV may evolve into streaming formats, but the core editorial model of verified, long-form reporting remains far from obsolete.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000009",
    part_label: "Full 4-Part Set",
    topic: "Culture, Traditions & Heritage",
    cue_card_bullets_json: [
      "When and where this cultural event takes place",
      "What customs, food, or performances are involved",
      "Why this tradition remains meaningful to you and your community",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Traditional celebrations play a vital role in keeping extended families connected across busy modern schedules and generational divides. A cultural celebration I treasure deeply is Navruz, the traditional spring equinox festival celebrated every March across Uzbekistan and neighboring countries. Weeks before the holiday, neighborhoods organize community clean-ups, plant young trees, and families gather outdoors around large cauldrons to stir sumalak—a sweet wheat-sprout dish cooked slowly overnight while elders share folk songs and stories. What makes Navruz so meaningful is its inclusive spirit: it symbolizes renewal, reconciliation, and generosity toward neighbors regardless of background or age. In an era of rapid globalization, preserving such living traditions anchors collective identity and strengthens intergenerational bonds. While modern entertainment and contemporary arts evolve naturally to reflect present-day life, safeguarding intangible heritage through community festivals, regional crafts, and interactive museums ensures younger generations never lose touch with their cultural roots while still welcoming creative reinterpretation.",
    follow_up_questions_json: [
      "What traditional festival is most popular in your family?",
      "Do young people today still enjoy participating in traditional customs?",
      "How do traditional dishes bring people together during celebrations?",
      "How can museums make cultural heritage more engaging for teenagers?",
      "Is globalization weakening local cultural identities?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What traditional festival is most popular in your family?",
          "Do young people today still enjoy participating in traditional customs?",
          "How do traditional dishes bring people together during celebrations?",
        ],
        sample_answers: [
          "Navruz is undoubtedly our favorite, as it coincides with the arrival of spring and brings extended relatives together around one generous table.",
          "Yes, especially when traditions are adapted slightly—many young people enjoy wearing modern garments with traditional embroidery or sharing cultural performances online.",
          "Preparing complex dishes like sumalak or festive plov takes hours of teamwork, turning cooking itself into a shared social ritual before the meal even begins.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Traditional Folk Festival",
          setting: "A sunlit town square decorated with colorful banners and carpets",
          details: [
            "Musicians in embroidered robes playing traditional stringed instruments",
            "Families gathered around long tables sharing festive pastries and tea",
            "Historic tiled archways visible in the background",
          ],
        },
        picture_b: {
          title: "Interactive Modern Museum",
          setting: "A sleek, dimly lit exhibition hall with digital projection screens",
          details: [
            "Visitors wearing headphones and interacting with touch-screen displays",
            "Ancient ceramic artifacts illuminated inside glass cases",
            "A guide explaining historical maps projected onto the floor",
          ],
        },
        comparison_prompt:
          "Compare and contrast how cultural heritage is experienced in these two settings.",
        follow_ups: [
          "How can museums make cultural heritage more engaging for teenagers?",
          "Is globalization weakening local cultural identities?",
        ],
        sample_answer:
          "Both photographs highlight ways of preserving cultural heritage, yet they engage audiences differently. Picture A depicts a lively outdoor folk festival where tradition is lived collectively through music, shared food, and community celebration. Picture B, on the other hand, shows a modern museum blending physical artifacts with digital projections, offering structured historical context and quiet reflection. To attract teenagers, museums should incorporate interactive storytelling, virtual reconstructions, and hands-on craft workshops rather than static glass cases. While globalization introduces uniform consumer trends, it also gives local artisans global platforms, meaning cultural identity need not vanish if communities actively nurture it.",
      },
      part2: {
        topic: "Describe a traditional festival or cultural event that is important in your country.",
        bullets: [
          "When and where this cultural event takes place",
          "What customs, food, or performances are involved",
          "Why this tradition remains meaningful to you and your community",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "One of the most cherished cultural events in my country is Navruz, celebrated around March twenty-first to mark the spring equinox and the traditional new year. Across towns and villages, communities clean courtyards, plant saplings, and gather in open squares for folk music, wrestling matches, and lively dances. The culinary centerpiece is sumalak, a rich, naturally sweet paste made from sprouted wheat that neighbors take turns stirring overnight in a huge cauldron while singing and exchanging wishes. For me, Navruz matters deeply because it emphasizes harmony with nature, forgiveness, and neighborhood solidarity—values that feel even more precious in fast-paced modern cities.",
      },
      part3: {
        thesis: "Governments should invest public money in preserving ancient traditions rather than subsidizing modern arts.",
        for_points: [
          "Historic monuments and endangered crafts cannot survive on commercial ticket sales alone.",
          "Preserving unique cultural heritage strengthens national identity and attracts cultural tourism.",
          "Once traditional skills or languages vanish, they are almost impossible to revive.",
        ],
        against_points: [
          "Living cultures evolve; contemporary artists, filmmakers, and musicians reflect modern realities.",
          "Excessive focus on the past can make public culture feel stagnant to younger citizens.",
          "Modern creative industries often generate dynamic jobs and international soft power.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Deciding how to divide public cultural funding between heritage preservation and contemporary arts involves a delicate trade-off. Protecting ancient architecture and endangered crafts clearly warrants state support, since market forces rarely sustain slow, labor-intensive traditions, and losing them erases irreplaceable history. Yet neglecting modern cinema, literature, and experimental design would freeze culture in the past and alienate younger generations who want art that speaks to present-day dilemmas. Ideally, public funding should safeguard foundational heritage while awarding competitive grants to contemporary creators—especially those who reinterpret traditional motifs in fresh, relevant ways.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000010",
    part_label: "Full 4-Part Set",
    topic: "Sports, Competition & Teamwork",
    cue_card_bullets_json: [
      "What the sport or event was and when it took place",
      "Who participated and what made the match exciting",
      "What you learned from watching or taking part in it",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "I have always preferred team sports over solo workouts because tactical coordination and shared momentum make every match unpredictable. One sporting event I will never forget was an inter-university volleyball final I played in during my second year. Our team had lost narrowly to the same opponents earlier in the season, so tension in the packed gymnasium was palpable from the first serve. After dropping the opening set, we adjusted our blocking strategy and kept communicating calmly between every point, eventually clinching a dramatic five-set victory. That match taught me that technical skill alone rarely wins close contests; composure under pressure, graceful handling of setbacks, and mutual trust among teammates matter just as much. In society at large, while elite professional sports and mega-events can suffer from excessive commercialization and stadium cost overruns, grassroots community athletics remains a powerful school for physical health, emotional resilience, and fair play across all age groups.",
    follow_up_questions_json: [
      "Do you prefer watching team sports or individual sports?",
      "What sports are most popular among young people in your country?",
      "Did school sports lessons leave a positive impression on you?",
      "What benefits do children gain from playing team sports early in life?",
      "Are top professional athletes paid too much compared to other professions?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you prefer watching team sports or individual sports?",
          "What sports are most popular among young people in your country?",
          "Did school sports lessons leave a positive impression on you?",
        ],
        sample_answers: [
          "I enjoy team sports like football and basketball because tactical coordination and sudden momentum shifts make every minute unpredictable.",
          "Football remains overwhelmingly popular, alongside boxing, wrestling, and increasingly chess and tennis, especially after recent international successes by local athletes.",
          "Mostly yes—whenever teachers organized mini-tournaments rather than repetitive drills, everyone participated enthusiastically regardless of athletic ability.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Professional Stadium Match",
          setting: "A massive floodlit football stadium packed with cheering spectators",
          details: [
            "Players in bright jerseys competing on immaculate green turf",
            "Thousands of fans waving scarves in tiered stands",
            "Electronic advertising boards and television cameras lining the pitch",
          ],
        },
        picture_b: {
          title: "Neighborhood Park Basketball",
          setting: "An outdoor concrete court beside apartment buildings at dusk",
          details: [
            "Four friends in casual sportswear playing a friendly half-court game",
            "A slightly weathered backboard and chain-link fence around the court",
            "Warm evening sunlight filtering between nearby trees",
          ],
        },
        comparison_prompt:
          "Compare and contrast professional spectator sports with casual community sports.",
        follow_ups: [
          "What benefits do children gain from playing team sports early in life?",
          "Are top professional athletes paid too much compared to other professions?",
        ],
        sample_answer:
          "Both photographs capture the universal appeal of sport, yet at vastly different scales. Picture A shows a professional stadium match characterized by intense media coverage, commercial sponsorship, and elite athleticism, inspiring millions of spectators from afar. Picture B, conversely, shows a casual neighborhood game where friends play purely for exercise, camaraderie, and stress relief without financial pressure. Early participation in team sports teaches children how to handle defeat gracefully, communicate under pressure, and respect rules. As for elite salaries, while astronomical paychecks seem disproportionate beside teachers or nurses, athletes' earnings reflect huge global broadcasting revenues and remarkably short peak careers.",
      },
      part2: {
        topic: "Describe an exciting sports match or athletic event you watched or took part in.",
        bullets: [
          "What the sport or event was and when it took place",
          "Who participated and what made the match exciting",
          "What you learned from watching or taking part in it",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A sporting event that still gives me goosebumps is an inter-university volleyball final I played in two springs ago. We were facing the defending champions, a taller squad that had beaten us comfortably earlier in the semester. The campus gym was packed with cheering classmates, which initially made our serves shaky, and we lost the first set quickly. During the break, our captain urged us to stop worrying about the scoreboard and focus strictly on clean passes and vocal communication. Gradually, our defense clicked, and we rallied to win the deciding fifth set by just two points. Beyond the thrill of winning, the match taught me that staying composed after setbacks is far more decisive than raw talent.",
      },
      part3: {
        thesis: "Hosting major international sporting events brings more problems than benefits to host cities.",
        for_points: [
          "Requires billions in public spending on stadiums that often sit underused afterward.",
          "Frequently displaces low-income residents and causes severe traffic disruption.",
          "Projected tourism profits are often overestimated while cost overruns fall on taxpayers.",
        ],
        against_points: [
          "Accelerates long-overdue upgrades to airports, metro lines, and public parks.",
          "Boosts international visibility, attracting long-term tourism and foreign investment.",
          "Inspires local youth to take up athletics and fosters civic pride.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Hosting mega-events like the Olympics or World Cup is often pitched as an economic windfall, yet the historical record is mixed. Critics point out that construction budgets routinely spiral out of control, leaving cities saddled with debt and oversized arenas that rarely cover maintenance costs. Moreover, temporary surges in hotel prices can deter regular tourists. Nevertheless, when cities reuse existing venues and channel spending into durable metro extensions and public parks, the legacy can be genuinely transformative, alongside the intangible boost to national pride and youth sports participation. Ultimately, success depends on disciplined planning rather than prestige-driven spending.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000011",
    part_label: "Full 4-Part Set",
    topic: "Volunteering & Community Service",
    cue_card_bullets_json: [
      "What the volunteer project involved and who organized it",
      "What specific role or tasks you carried out",
      "How the experience affected both the community and you personally",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Volunteering offers a sense of shared purpose and civic pride that paid employment does not always provide. Last spring, I joined a weekend community project organized by a local youth center to restore a neglected neighborhood library. Around twenty volunteers spent two Saturdays sanding old bookshelves, repainting faded walls, sorting donated books by reading level, and setting up a bright reading corner for primary school children. My specific role was cataloging incoming Uzbek, Russian, and English titles into a searchable spreadsheet so families could borrow books smoothly. Watching neighborhood kids walk in on opening morning and immediately pull picture books off the shelves made every sore muscle worthwhile. Personally, it showed me how modest civic effort builds genuine social trust without huge budgets. While rigid mandatory school volunteering can feel like a mechanical chore, guided civic programs that let students choose meaningful local causes often spark lasting empathy, practical teamwork, and enduring community solidarity.",
    follow_up_questions_json: [
      "Have you ever volunteered for a school or neighborhood initiative?",
      "Why do you think people choose to give their free time without pay?",
      "What kinds of community projects need volunteers most in your area?",
      "Do young people volunteer for different reasons than older adults?",
      "Should secondary schools make community service a graduation requirement?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Have you ever volunteered for a school or neighborhood initiative?",
          "Why do you think people choose to give their free time without pay?",
          "What kinds of community projects need volunteers most in your area?",
        ],
        sample_answers: [
          "Yes, I helped organize a weekend book drive and park clean-up with classmates last spring, which turned out to be surprisingly rewarding.",
          "People volunteer for a mix of empathy, civic pride, and personal growth—it offers a sense of purpose that paid work does not always provide.",
          "Tutoring programs for disadvantaged children, tree-planting campaigns, and visiting elderly residents living alone are all areas where extra hands make an immediate difference.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Park Tree-Planting Campaign",
          setting: "A muddy public greenbelt on an overcast spring morning",
          details: [
            "Volunteers in bright vests digging holes and staking young saplings",
            "Wheelbarrows, watering cans, and stacks of seedlings nearby",
            "A mix of teenagers and older residents working side by side",
          ],
        },
        picture_b: {
          title: "Senior Tech-Help Workshop",
          setting: "A bright community center room with tables and laptops",
          details: [
            "A young volunteer pointing patiently at a smartphone screen beside an elderly woman",
            "Printed large-font instruction sheets resting on the table",
            "Warm smiles indicating relaxed one-on-one conversation",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two forms of volunteering in terms of skills required and community impact.",
        follow_ups: [
          "Do young people volunteer for different reasons than older adults?",
          "Should secondary schools make community service a graduation requirement?",
        ],
        sample_answer:
          "Both photographs depict unpaid community service, yet they address very different local needs. Picture A shows an outdoor tree-planting drive requiring physical teamwork and producing visible, long-term environmental benefits for the whole neighborhood. Picture B, by contrast, captures an indoor digital-literacy session where young volunteers offer patience and technical know-how to help seniors stay independent. Younger people often volunteer to gain experience, meet peers, and explore careers, whereas older adults frequently seek social connection and a way to pass on life skills. Making community service a gentle school requirement can introduce students to civic responsibility, provided they can choose causes they genuinely care about.",
      },
      part2: {
        topic: "Describe a volunteer activity or community project you took part in or heard about.",
        bullets: [
          "What the volunteer project involved and who organized it",
          "What specific role or tasks you carried out",
          "How the experience affected both the community and you personally",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Last April, I participated in a neighborhood initiative organized by a local youth association to revitalize a small, underfunded community library. Over two weekends, about twenty volunteers painted faded walls, repaired wobbly chairs, and sorted boxes of donated books. Because I enjoy organizing information, I took charge of cataloging over four hundred titles across three languages into a searchable spreadsheet and printing simple spine labels. By Sunday afternoon, the room looked welcoming and bright, and within a week local parents were bringing children after school for reading hours. On a personal level, the project taught me that meaningful civic change rarely requires huge budgets—often, coordinated local effort is enough.",
      },
      part3: {
        thesis: "Compulsory community service for high school students undermines the true spirit of volunteering.",
        for_points: [
          "Volunteering by definition should be freely chosen rather than forced by academic penalties.",
          "Reluctant students may do the bare minimum, creating extra supervision burdens for charities.",
          "Treating service as a checklist item can breed cynicism toward civic engagement.",
        ],
        against_points: [
          "Many teenagers never encounter volunteering opportunities unless schools introduce them.",
          "Initial participation often sparks genuine empathy and long-term civic habits.",
          "Exposes students to diverse socioeconomic realities outside their immediate peer group.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Whether schools should mandate community service is a classic tension between principle and practical outcome. Critics rightly argue that coerced altruism is a contradiction in terms: students forced to log hours may show up unenthusiastically and view charity as mere homework. Yet without a structured nudge, many busy teenagers—especially those from families unfamiliar with civic groups—might never discover how rewarding community work can be. Research suggests that even mandatory service often leads to voluntary participation later when students have autonomy over which cause they support. Therefore, offering credit or guided choices works far better than rigid compulsion.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000012",
    part_label: "Full 4-Part Set",
    topic: "Shopping, Consumerism & E-Commerce",
    cue_card_bullets_json: [
      "What item you bought and why you needed it",
      "How you compared options before purchasing",
      "Whether you were satisfied with the decision afterward",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Although I appreciate the convenience of ordering books online, I still prefer inspecting practical everyday items in person before buying. Several months ago, I had to replace a worn-out backpack I use daily for university and short weekend trips. Rather than buying the first trendy model I saw online, I spent a few days reading independent durability reviews, checking zipper quality and strap comfort in a local store, and comparing warranty terms. Eventually, I chose a slightly pricier canvas pack from a smaller workshop instead of a mass-market synthetic brand. Looking back, it was an excellent decision: it withstands heavy textbooks and sudden rain effortlessly without fraying, saving money over replacing cheap bags every semester. More broadly, modern e-commerce offers extraordinary convenience and price transparency, yet one-click ordering and targeted ads also fuel impulsive consumption and excessive packaging waste. Shifting from mindless volume toward repairable, durable goods protects both household budgets and the wider natural environment.",
    follow_up_questions_json: [
      "Do you prefer shopping in physical stores or ordering online?",
      "What factors matter most to you when choosing clothes or electronics?",
      "Have you ever regretted an impulse purchase?",
      "How has online shopping affected traditional neighborhood markets?",
      "Why do advertisers target emotions rather than product specifications?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you prefer shopping in physical stores or ordering online?",
          "What factors matter most to you when choosing clothes or electronics?",
          "Have you ever regretted an impulse purchase?",
        ],
        sample_answers: [
          "For books and household staples, I prefer online delivery because it saves time, but for shoes or coats I still visit physical shops to check fit and fabric.",
          "Durability, repairability, and honest customer reviews matter far more to me than flashy branding or seasonal trends.",
          "Yes, I once bought an inexpensive gadget during a flash sale that broke within a month—it taught me to wait forty-eight hours before buying non-essentials.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Bustling Open-Air Bazaar",
          setting: "A vibrant covered market aisle filled with fresh produce and textiles",
          details: [
            "Vendors weighing fruit and conversing warmly with shoppers",
            "Colorful pyramids of spices, dried apricots, and woven baskets",
            "Shoppers carrying reusable cloth bags along a lively walkway",
          ],
        },
        picture_b: {
          title: "Unboxing E-Commerce Parcels at Home",
          setting: "A modern living room floor beside a sofa",
          details: [
            "A person opening cardboard shipping boxes with a small parcel cutter",
            "Bubble wrap, barcode stickers, and a smartphone showing a delivery app",
            "A quiet indoor setting with no face-to-face interaction",
          ],
        },
        comparison_prompt:
          "Compare and contrast traditional market shopping with modern online delivery.",
        follow_ups: [
          "How has online shopping affected traditional neighborhood markets?",
          "Why do advertisers target emotions rather than product specifications?",
        ],
        sample_answer:
          "These two images contrast the social immediacy of traditional markets with the private convenience of e-commerce. Picture A captures a lively bazaar where shoppers inspect goods firsthand, negotiate prices, and build personal rapport with vendors. Picture B shows home delivery, which eliminates travel time and offers vast product variety at a tap, yet generates substantial cardboard and plastic packaging. In many cities, online platforms have squeezed small neighborhood retailers on price, forcing traditional markets to emphasize freshness, local specialties, and personal service. Meanwhile, advertisers appeal to emotions—belonging, status, or nostalgia—because emotional impulses bypass rational price-per-use comparisons.",
      },
      part2: {
        topic: "Describe a thoughtful purchase you made that turned out to be worth the money.",
        bullets: [
          "What the item was and why you needed it",
          "How you compared options before purchasing",
          "Whether you were satisfied with the decision afterward",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Last autumn, I needed a reliable everyday backpack after my old one tore right before midterms. Instead of grabbing a cheap discount bag online, I researched materials, read long-term user reviews, and visited two local shops to test shoulder-strap comfort in person. I narrowed my choice down to a sleek, heavily marketed brand and a slightly costlier water-resistant canvas bag backed by a three-year repair guarantee. I chose the durable canvas option, and months later I couldn't be happier. It handles heavy laptops and sudden downpours without sagging, and buying once rather than replacing cheap bags every semester actually saved money.",
      },
      part3: {
        thesis: "Modern consumer culture encourages wasteful spending and lowers overall happiness.",
        for_points: [
          "Aggressive targeted ads and social media trends manufacture artificial dissatisfaction with working possessions.",
          "Planned obsolescence and cheap fast goods generate mountains of landfill and e-waste.",
          "Chasing material status often traps households in unnecessary credit-card debt.",
        ],
        against_points: [
          "Affordable consumer goods have raised basic living standards and household comfort globally.",
          "Consumer spending drives economic growth, innovation, and millions of retail and manufacturing jobs.",
          "Many buyers increasingly use their purchasing power to support ethical, eco-certified brands.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "There is strong evidence that hyper-consumerism delivers diminishing returns for personal well-being. Once basic material needs are met, constant upgrades fueled by targeted advertising rarely bring lasting contentment; instead, they often create financial stress and environmental waste. Yet condemning consumption outright ignores how affordable appliances and clothing have freed families from hours of domestic labor and powered broad employment. The healthiest path is shifting from mindless volume toward conscious durability—rewarding companies that design repairable products and valuing experiences over clutter.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000013",
    part_label: "Full 4-Part Set",
    topic: "Food, Cuisine & Culinary Traditions",
    cue_card_bullets_json: [
      "What the dish is and what ingredients go into it",
      "Who prepares it best or when it is usually served",
      "Why it holds special cultural or personal value for you",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Home-cooked meals prepared from fresh seasonal ingredients remain central to both family life, hospitality, and long-term physical health. A traditional dish that always feels like home to me is Samarkand-style plov, cooked slowly in a heavy cast-iron kazan with fragrant rice, tender beef, yellow carrots, chickpeas, and whole garlic bulbs. In my family, my uncle usually oversees the cauldron during weekend gatherings, patiently layering the ingredients rather than stirring them together so every grain of rice absorbs the rich broth without turning mushy. What makes this dish deeply meaningful is the hospitality woven around it: sharing a large central platter turns an ordinary Sunday into a celebration of warmth and gratitude. In a broader sense, while fast-food chains offer predictable speed and convenience for exhausted commuters, preserving home cooking and regional culinary traditions—alongside clear nutritional labeling and practical cooking classes in schools—protects both public health and enduring intergenerational community bonds.",
    follow_up_questions_json: [
      "Do you enjoy cooking at home, or do you prefer eating out?",
      "How have people's eating habits changed in recent decades?",
      "What makes a restaurant memorable for you besides the food?",
      "Why is fast food so appealing despite widespread health warnings?",
      "Should schools teach practical cooking and nutrition classes?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you enjoy cooking at home, or do you prefer eating out?",
          "How have people's eating habits changed in recent decades?",
          "What makes a restaurant memorable for you besides the food?",
        ],
        sample_answers: [
          "I genuinely enjoy cooking on weekends when I have time to chop fresh vegetables and experiment with spices, though I rely on simple quick meals during busy weekdays.",
          "People rely much more on delivery apps and pre-packaged snacks now, which saves time but has reduced shared family dinners around a single table.",
          "Attentive, unhurried service and reasonable acoustic levels—if you can actually hear your friends talk without shouting, the whole evening feels far more welcoming.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Extended Family Dinner",
          setting: "A warm dining room with a long table laden with home-cooked dishes",
          details: [
            "Three generations passing bowls of salad, flatbread, and hot tea",
            "Steam rising from a central platter of traditional rice",
            "Animated conversation and laughter around the table",
          ],
        },
        picture_b: {
          title: "Quick Solo Lunch at a Counter",
          setting: "A bright, minimalist fast-casual eatery near an office street",
          details: [
            "A single diner eating a wrapped sandwich while checking a tablet",
            "Disposable paper cups and digital order-number screens above the counter",
            "High stools and narrow tables designed for rapid turnover",
          ],
        },
        comparison_prompt:
          "Compare and contrast the social and nutritional aspects of these two dining scenes.",
        follow_ups: [
          "Why is fast food so appealing despite widespread health warnings?",
          "Should schools teach practical cooking and nutrition classes?",
        ],
        sample_answer:
          "Both photographs depict everyday meals, yet they reflect opposite attitudes toward food and time. Picture A highlights a traditional family dinner where cooking from scratch and eating together strengthen intergenerational ties and encourage slower, more mindful eating. Picture B, conversely, shows a hurried solo lunch designed for maximum efficiency during a packed workday, often involving higher sodium and disposable packaging. Fast food thrives not because people are ignorant of health risks, but because it is cheap, predictable, and engineered for intense flavor when people are exhausted. Teaching practical cooking and label-reading in schools would equip young adults to prepare affordable, nutritious meals independently.",
      },
      part2: {
        topic: "Describe a traditional dish from your region that you enjoy.",
        bullets: [
          "What the dish is and what ingredients go into it",
          "Who prepares it best or when it is usually served",
          "Why it holds special cultural or personal value for you",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "If I had to choose one iconic dish from Uzbekistan, it would be traditional plov, particularly the layered Samarkand style. Its core ingredients seem straightforward—rice, lamb or beef, sweet yellow carrots, onions, cumin, and whole heads of garlic—yet the technique demands real patience. My father prepares it best on special weekends over an open wood fire in our courtyard, carefully balancing heat so the carrots caramelize without burning. Beyond its rich, savory flavor, plov carries immense cultural weight: no wedding, holiday, or welcome gathering feels complete without it, and sharing it symbolizes warmth, respect, and abundance.",
      },
      part3: {
        thesis: "Global fast-food chains are eroding local culinary traditions and public health.",
        for_points: [
          "High-calorie, ultra-processed menus contribute directly to rising obesity and diabetes rates.",
          "Standardized global branding can overshadow small family-run eateries serving regional cuisine.",
          "Aggressive youth marketing normalizes sugary drinks and fried snacks over whole foods.",
        ],
        against_points: [
          "Local food cultures are remarkably resilient and often inspire fusion dishes even within global chains.",
          "Fast-food outlets provide convenient, hygienic, and affordable meals for working-class commuters.",
          "Rising consumer awareness is pushing many chains to introduce healthier salads and calorie labeling.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Global fast-food chains undeniably reshape urban diets, though blaming them alone oversimplifies cultural change. Nutritionally, heavy consumption of refined carbs, salt, and sugary beverages correlates strongly with metabolic illnesses, and slick advertising certainly lures teenagers. Yet local culinary traditions rarely vanish overnight; in many cities, traditional teahouses and family bakeries coexist briskly alongside international franchises because people still crave authentic home flavors for celebrations. Rather than banning franchises, clearer nutritional labeling, limits on junk-food ads aimed at children, and support for local food markets offer a far more balanced solution.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000014",
    part_label: "Full 4-Part Set",
    topic: "Music, Concerts & Creative Expression",
    cue_card_bullets_json: [
      "What kind of music or performance it was",
      "Where you heard it and what the atmosphere was like",
      "Why the experience stayed in your memory",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Whether I am listening to quiet acoustic tracks while studying or attending a concert, music shapes my mood profoundly. One musical experience that genuinely moved me was attending an outdoor evening concert in Tashkent blending classical strings with traditional Uzbek instruments like the dutar and doira. Held in a historic courtyard illuminated by warm lanterns, the performance drew listeners of every age sitting quietly under the night sky. Unlike loud stadium shows, the natural acoustics let you hear every subtle pluck of the strings and the crisp rhythm of hand percussion. It stayed with me because it proved how seamlessly traditional folk melodies can converse with contemporary arrangements without losing their soul. In the digital streaming era, while algorithms serve endless playlists on demand and expose independent artists to global listeners, live acoustic concerts, school music programs, and transparent royalty structures remain irreplaceable for sustaining musicians' livelihoods and creating shared emotional resonance.",
    follow_up_questions_json: [
      "What genres of music do you listen to when studying or relaxing?",
      "Can you play a musical instrument, or would you like to learn one?",
      "Do you think music tastes change significantly as people grow older?",
      "How has music streaming changed the way artists earn a living?",
      "Should music education receive equal priority with science and math in schools?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What genres of music do you listen to when studying or relaxing?",
          "Can you play a musical instrument, or would you like to learn one?",
          "Do you think music tastes change significantly as people grow older?",
        ],
        sample_answers: [
          "When studying, I stick to instrumental jazz or ambient acoustic tracks because lyrics tend to compete with reading comprehension.",
          "I learned basic acoustic guitar as a teenager, and I would love to learn the rubab someday because its warm tone is so expressive.",
          "Often yes—while people stay nostalgic for the songs of their youth, many develop a greater appreciation for nuanced lyrics and slower compositions over time.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Symphony Concert Hall",
          setting: "An ornate concert auditorium with tiered balconies and warm wood paneling",
          details: [
            "Musicians in formal attire playing violins and cellos on a lit stage",
            "An attentive audience seated quietly in velvet chairs",
            "A conductor guiding the orchestra with a baton",
          ],
        },
        picture_b: {
          title: "Street Musician in a Pedestrian Square",
          setting: "A cobblestone plaza during golden hour",
          details: [
            "A young guitarist singing beside an open instrument case",
            "Passersby pausing casually with coffee cups to listen",
            "Streetlights flickering on against historic shopfronts",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two live musical settings in terms of atmosphere, accessibility, and audience engagement.",
        follow_ups: [
          "How has music streaming changed the way artists earn a living?",
          "Should music education receive equal priority with science and math in schools?",
        ],
        sample_answer:
          "Both photographs celebrate live musical performance, yet they offer contrasting cultural experiences. Picture A shows a formal symphony hall where ticketed audiences dress up for acoustic perfection and uninterrupted focus, creating a sense of occasion that can feel intimidating or expensive to newcomers. Picture B, conversely, captures a spontaneous street performance accessible to anyone walking past, fostering informal warmth and immediate connection between artist and crowd. In the streaming era, recorded royalties pay fractions of a cent, making live concerts and merchandise essential for musicians' livelihoods. While schools need not give music identical hours to math, preserving quality arts classes nurtures creativity, discipline, and emotional expression.",
      },
      part2: {
        topic: "Describe a memorable concert or live musical performance you attended.",
        bullets: [
          "What kind of music or performance it was",
          "Where you heard it and what the atmosphere was like",
          "Why the experience stayed in your memory",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Two summers ago, I attended an open-air fusion concert in a restored caravanserai courtyard that left a lasting impression on me. A small ensemble paired a classical cello and flute with traditional Uzbek instruments, including the dutar and doira. Because the venue held fewer than two hundred people, the atmosphere felt remarkably intimate—families, students, and elderly music lovers sat together under string lights as the evening cooled. Without heavy amplification, every delicate acoustic nuance carried clearly across the stone courtyard. What made the night unforgettable was seeing traditional folk motifs reimagined with fresh harmonic depth, reminding me that cultural heritage thrives best when artists are free to experiment.",
      },
      part3: {
        thesis: "Music streaming platforms have done more harm than good to the music industry.",
        for_points: [
          "Per-stream payouts are so tiny that independent musicians struggle to earn a sustainable income.",
          "Algorithmic playlists favor short, formulaic hooks over cohesive albums or experimental music.",
          "Listeners often treat songs as disposable background noise rather than focused art.",
        ],
        against_points: [
          "Dramatically reduced music piracy by offering affordable, legal access to global catalogs.",
          "Allows unknown artists in any country to reach international listeners without major-label gatekeepers.",
          "Empowers listeners to discover diverse genres, folk archives, and niche creators effortlessly.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Assessing streaming platforms requires separating listener convenience from artist sustainability. For audiences, streaming has been revolutionary: for a modest monthly fee, anyone can explore global folk traditions, classical symphonies, and independent bands legally, which also curbed widespread piracy. Yet for working musicians, the economic model remains deeply lopsided, with streaming royalties rarely covering studio costs unless an artist achieves massive viral numbers. Moreover, algorithms can reward predictable ten-second hooks over deeper storytelling. Reforming royalty transparency and supporting fair-pay ticketing for live shows would help preserve the obvious benefits of streaming without starving creative talent.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000015",
    part_label: "Full 4-Part Set",
    topic: "Architecture & Public Spaces",
    cue_card_bullets_json: [
      "Where the building is located and what it looks like",
      "What it is used for and who visits it",
      "Why its architectural design appeals to you",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Great architecture shapes how people feel in a city, turning ordinary daily walks into moments of quiet inspiration and civic pride. A building whose architecture I admire enormously is the Ulugbek Madrasah on Registan Square in Samarkand. Even after centuries, its towering portal, intricate turquoise tilework, and balanced courtyard proportions command immediate awe. Historically built as a center of higher learning in astronomy and mathematics, it now welcomes scholars, tourists, and local families who gather in the square at dusk. What appeals to me most is how functional engineering and artistic beauty coexist: the geometric mosaics are not mere decoration, but a visual celebration of mathematical harmony, while thick brick walls naturally moderate intense desert heat. In modern cities, preserving such cultural landmarks alongside well-insulated, human-scale affordable housing prevents urban skylines from becoming sterile while ensuring everyday neighborhoods remain shaded, welcoming, acoustically calm, and environmentally sustainable for residents of every income.",
    follow_up_questions_json: [
      "Do you prefer historic buildings or sleek modern architecture?",
      "What makes a public park or square inviting to spend time in?",
      "Are there any famous landmarks in your city that you enjoy visiting?",
      "Should modern buildings in historic districts match traditional styles?",
      "How does building design affect people's mood and well-being?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you prefer historic buildings or sleek modern architecture?",
          "What makes a public park or square inviting to spend time in?",
          "Are there any famous landmarks in your city that you enjoy visiting?",
        ],
        sample_answers: [
          "I appreciate both when executed thoughtfully, though historic buildings often feel warmer because of their natural stone, brickwork, and handcrafted detail.",
          "Ample shade, comfortable seating that isn't tied to buying coffee, safe pedestrian access, and water features that cool the air during summer.",
          "Yes, I love visiting older metro stations in Tashkent—each one feels like an underground gallery with unique ceramic murals, chandeliers, and marble columns.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Restored Historic Courtyard",
          setting: "A sunlit traditional brick building with carved wooden pillars",
          details: [
            "Intricate blue-and-white geometric ceramic tiles framing an archway",
            "Shaded wooden benches beside a small stone fountain",
            "Visitors admiring the craftsmanship in calm afternoon light",
          ],
        },
        picture_b: {
          title: "Contemporary Glass Civic Center",
          setting: "A sleek modern plaza with curved steel and glass facades",
          details: [
            "Floor-to-ceiling reflective glass panels mirroring the sky",
            "Wide concrete steps leading to an open public exhibition lobby",
            "Minimalist geometric planters with ornamental grasses",
          ],
        },
        comparison_prompt:
          "Compare and contrast traditional and contemporary architectural styles shown here.",
        follow_ups: [
          "Should modern buildings in historic districts match traditional styles?",
          "How does building design affect people's mood and well-being?",
        ],
        sample_answer:
          "These two photographs illustrate contrasting architectural philosophies across eras. Picture A showcases traditional regional craftsmanship—thick brickwork, shaded verandas, and intricate tilework engineered naturally for hot climates. Picture B presents contemporary glass-and-steel minimalism, emphasizing transparency, open spans, and dramatic visual lightness, though large glass facades can demand heavy air-conditioning in sunny regions. In historic districts, new buildings need not imitate ancient ornaments slavishly, yet they should respect surrounding heights, materials, and street proportions so they harmonize rather than clash. Thoughtful design profoundly shapes well-being: natural daylight, acoustic calm, and greenery measurably reduce daily stress.",
      },
      part2: {
        topic: "Describe a building or public landmark whose architecture you find impressive.",
        bullets: [
          "Where the building is located and what it looks like",
          "What it is used for and who visits it",
          "Why its architectural design appeals to you",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "One architectural landmark that never fails to impress me is the Ulugbek Madrasah in Samarkand's Registan Square. Standing on the western side of the plaza, it features a monumental arched portal inlaid with deep cobalt, turquoise, and gold mosaic tiles forming stars and interlocking geometric patterns. Originally founded in the fifteenth century as an academy for astronomy and philosophy, today it serves as a cultural monument visited by students, historians, and travelers from around the world. What captivates me is the marriage of intellect and aesthetics: the proportions feel monumental yet serene, and its shaded inner courtyard offers immediate relief from the midday sun.",
      },
      part3: {
        thesis: "Cities should prioritize affordable functional housing over expensive iconic architecture.",
        for_points: [
          "Rising urban housing costs leave young families and essential workers struggling to afford decent homes.",
          "Flashy prestige towers often consume public subsidies while remaining half-empty or elitist.",
          "Well-built, energy-efficient mid-rise apartments improve daily life for far more citizens.",
        ],
        against_points: [
          "Iconic civic landmarks—like opera houses or museums—define a city's identity and attract global tourism.",
          "Inspiring public architecture elevates civic pride and enriches everyday streetscapes.",
          "Functional housing does not have to be ugly; good design and affordability can coexist.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Balancing affordable housing against iconic landmark projects is one of urban planning's core dilemmas. When housing shortages push rents beyond reach, pouring public funds into extravagant vanity towers is rightly criticized as misplaced priority; every city needs safe, insulated, transit-connected homes first. At the same time, treating affordability and architectural beauty as opposites is a mistake. Historic public squares and well-designed libraries endure for generations, fostering civic pride and cultural tourism. The smartest approach is demanding high aesthetic and green standards in everyday mid-rise housing while reserving landmark budgets for genuinely inclusive public spaces.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000016",
    part_label: "Full 4-Part Set",
    topic: "Science, Research & Innovation",
    cue_card_bullets_json: [
      "What the scientific discovery or invention is",
      "How it works or how you first learned about it",
      "Why it has had such a major impact on everyday life",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Science becomes truly captivating when we connect rigorous laboratory discoveries to everyday human well-being and urgent global challenges. A scientific breakthrough I find truly extraordinary is mRNA vaccine technology, which I first read about in detail during university biology seminars. Unlike traditional vaccines that require growing weakened viruses in laboratories—a slow, delicate process—mRNA delivers a temporary genetic instruction teaching human cells to recognize a harmless viral protein and build immunity rapidly. What makes this innovation transformative is its speed and adaptability: researchers can update molecular templates in weeks rather than years, opening promising avenues against seasonal viruses and even personalized cancer therapies. More broadly, scientific progress relies heavily on patient, publicly funded basic research whose practical payoffs—much like GPS, medical imaging, or lithium-ion batteries—may take decades to appear. Maintaining a balanced portfolio of both urgent applied projects and curiosity-driven basic science, alongside clear public communication, is essential for long-term innovation.",
    follow_up_questions_json: [
      "Were science subjects engaging when you were at school?",
      "Do you enjoy reading popular science articles or watching science videos?",
      "Which modern scientific field do you think will advance fastest over the next decade?",
      "Why is basic curiosity-driven research important even without immediate profits?",
      "How can scientists communicate complex findings more clearly to the public?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Were science subjects engaging when you were at school?",
          "Do you enjoy reading popular science articles or watching science videos?",
          "Which modern scientific field do you think will advance fastest over the next decade?",
        ],
        sample_answers: [
          "Chemistry and biology came alive whenever we actually stepped into the lab to run experiments, though pure textbook memorization sometimes felt dry.",
          "Yes, I regularly listen to science explainers on physics and medicine because good science communicators turn intimidating equations into relatable stories.",
          "Probably biotechnology and battery chemistry—combining AI modeling with lab automation is accelerating both drug discovery and clean energy storage.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "University Molecular Biology Lab",
          setting: "A spotless research laboratory with stainless benches and microscopes",
          details: [
            "Two researchers in white lab coats and goggles using precision pipettes",
            "Glass flasks, centrifuges, and digital monitors displaying data graphs",
            "Bright clinical lighting and organized chemical storage shelves",
          ],
        },
        picture_b: {
          title: "Field Botanist in a Forest",
          setting: "A misty mountain woodland beside a mossy stream",
          details: [
            "A scientist kneeling to examine wild plants with a magnifying lens",
            "A waterproof notebook, sample bags, and a GPS device beside them",
            "Dense ferns and tall pines surrounding the study site",
          ],
        },
        comparison_prompt:
          "Compare and contrast laboratory research with outdoor fieldwork in science.",
        follow_ups: [
          "Why is basic curiosity-driven research important even without immediate profits?",
          "How can scientists communicate complex findings more clearly to the public?",
        ],
        sample_answer:
          "Both photographs depict scientific inquiry, yet they demonstrate how different disciplines gather evidence. Picture A shows a controlled molecular lab where variables like temperature and purity can be isolated precisely using advanced instruments. Picture B, by contrast, shows an ecologist conducting fieldwork in an unpredictable natural habitat, observing complex interactions among soil, plants, and climate that no test tube can fully replicate. Basic curiosity-driven research is vital because landmark breakthroughs—from lasers to antibiotics—often emerged from unplanned discoveries rather than commercial targets. To build public trust, scientists should avoid dense jargon, acknowledge uncertainty honestly, and collaborate with skilled journalists.",
      },
      part2: {
        topic: "Describe a modern scientific discovery or invention that has changed daily life.",
        bullets: [
          "What the discovery or invention is",
          "How it works or how you first learned about it",
          "Why it has had such a major impact on everyday life",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "One scientific innovation whose impact still amazes me is lithium-ion battery technology. I first studied how it operates in a high-school chemistry project: lightweight lithium ions shuttle back and forth between two electrodes through an electrolyte, packing far more energy into a compact, rechargeable cell than older lead-acid batteries. Although we rarely think about them, these batteries quietly power our smartphones, laptops, wireless medical monitors, and modern electric buses. By untethering computing and clean transportation from wall outlets, lithium-ion storage reshaped how billions of people work, navigate cities, and transition toward renewable solar grids.",
      },
      part3: {
        thesis: "Governments should only fund scientific research that promises clear practical or economic benefits.",
        for_points: [
          "Taxpayer budgets are finite and should prioritize urgent challenges like clean water, healthcare, and agriculture.",
          "Applied research yields measurable jobs, patents, and industrial competitiveness within a few years.",
          "Reduces the risk of public funds supporting obscure academic studies with narrow readership.",
        ],
        against_points: [
          "Many world-changing technologies—such as GPS, the internet, and MRI scanners—grew out of abstract basic science.",
          "Private corporations already fund short-term applied products, leaving fundamental science reliant on state support.",
          "Restricting inquiry purely to immediate profit narrows human knowledge and future breakthroughs.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Demanding immediate economic returns from every public research grant sounds fiscally prudent, yet history suggests it would be deeply shortsighted. Applied science rightly deserves robust funding to tackle pressing needs like drought-resistant crops and affordable diagnostics. However, private companies rarely finance decade-long fundamental physics or pure mathematics because the commercial payoff is too uncertain. Without publicly funded basic research, transformative inventions like medical imaging, GPS, and semiconductors would never have existed. Maintaining a balanced portfolio—supporting both urgent applied projects and curiosity-driven basic science—is essential for long-term innovation.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000017",
    part_label: "Full 4-Part Set",
    topic: "Personal Finance, Saving & Cashless Society",
    cue_card_bullets_json: [
      "What financial habit or budgeting method you follow",
      "How you learned it and what tools you use",
      "How it has helped you feel more secure or disciplined",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Managing personal finances thoughtfully gives young adults freedom from unnecessary stress while preparing them for unexpected expenses. A practical financial habit I adopted as a university student is the 'pay yourself first' rule paired with weekly expense tracking. Whenever I receive an allowance or freelance payment, I immediately transfer twenty percent into a separate savings account before spending on anything discretionary. I started this after noticing how small daily café visits and impulse app purchases quietly drained my balance by month-end. Using a simple banking app category tracker gave me instant visibility without tedious spreadsheets. As a result, I built an emergency cushion that removes constant anxiety over unexpected repairs or sudden expenses. Looking at society more broadly, cashless QR and card payments offer undeniable speed, hygiene, and tax transparency, yet preserving physical cash as a reliable fallback—alongside mandatory financial literacy classes in high schools—remains crucial for protecting elderly, rural, and unbanked citizens.",
    follow_up_questions_json: [
      "Do you prefer paying by card, mobile app, or physical cash?",
      "Are young people today good at managing their personal finances?",
      "What is the best age for children to start learning about saving money?",
      "What risks arise if a country becomes completely cashless?",
      "Should financial literacy be a mandatory high school subject?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you prefer paying by card, mobile app, or physical cash?",
          "Are young people today good at managing their personal finances?",
          "What is the best age for children to start learning about saving money?",
        ],
        sample_answers: [
          "I mostly use mobile QR payments and contactless cards because they automatically log every transaction, though I still carry some cash for small neighborhood markets.",
          "It varies widely: digital banking makes tracking easier, yet one-click 'buy now, pay later' schemes can tempt young adults into overspending.",
          "Around seven or eight, using small allowances—learning early that choosing one toy means waiting for another builds lifelong patience.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Contactless Mobile Payment at a Café",
          setting: "A modern coffee counter with a digital card terminal",
          details: [
            "A customer tapping a smartphone against a glowing payment reader",
            "A barista handing over a receipt and a paper cup",
            "Clean, minimalist counter without a traditional cash drawer visible",
          ],
        },
        picture_b: {
          title: "Counting Cash at a Local Market",
          setting: "An outdoor produce stall stacked with crates of vegetables",
          details: [
            "An elderly vendor handing paper banknotes as change to a shopper",
            "A metal cash box and handwritten cardboard price signs",
            "Warm, unhurried exchange between familiar neighborhood faces",
          ],
        },
        comparison_prompt:
          "Compare and contrast digital contactless payments with traditional cash transactions.",
        follow_ups: [
          "What risks arise if a country becomes completely cashless?",
          "Should financial literacy be a mandatory high school subject?",
        ],
        sample_answer:
          "These two photographs capture the coexistence of digital finance and traditional cash commerce. Picture A shows contactless mobile payment, prized for its speed, hygiene, and automatic expense records, though it depends entirely on electricity, internet connectivity, and banking access. Picture B depicts physical cash at a market stall, which works offline, protects privacy, and remains inclusive for people without smartphones, though counting change is slower. Eliminating cash altogether would leave citizens vulnerable during power outages or cyberattacks and exclude elderly or unbanked residents. Meanwhile, teaching practical financial literacy—budgeting, compound interest, and scam awareness—in high school is essential for every young citizen.",
      },
      part2: {
        topic: "Describe a useful financial habit or money-management lesson you learned.",
        bullets: [
          "What financial habit or budgeting method you follow",
          "How you learned it and what tools you use",
          "How it has helped you feel more secure or disciplined",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A financial habit that made an immediate difference in my life is separating my savings the very day I receive any income, rather than saving whatever happens to be left at the end of the month. I picked up this principle from a personal-finance podcast after repeatedly wondering where my student stipend disappeared. Now I use my banking app's automated sub-accounts: twenty percent goes straight into an emergency fund, and the rest covers groceries, transport, and modest leisure. Knowing my safety net is growing steadily removes the guilt of occasional treats and protects me from panic when unexpected expenses—like a laptop repair—inevitably arise.",
      },
      part3: {
        thesis: "A completely cashless society is inevitable and overwhelmingly beneficial.",
        for_points: [
          "Reduces tax evasion, money laundering, and street theft associated with carrying large banknotes.",
          "Lowers the physical cost of printing, transporting, and securing paper currency.",
          "Speeds up retail checkouts, cross-border transfers, and government benefit disbursements.",
        ],
        against_points: [
          "Excludes elderly, low-income, and rural populations who lack reliable smartphones or bank accounts.",
          "Creates single points of failure during power blackouts, network outages, or cyber incidents.",
          "Raises serious surveillance concerns if every personal purchase is permanently tracked.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "While digital payments are rapidly dominating urban commerce, declaring a fully cashless society universally beneficial overlooks critical vulnerabilities. Undeniably, electronic transactions curb shadow-economy tax evasion, cut currency-printing costs, and make everyday shopping effortless. However, erasing physical banknotes altogether would disenfranchise elderly residents, rural communities with patchy internet, and anyone experiencing banking glitches. Equally concerning, total digitization hands financial institutions and states unprecedented visibility into private spending, alongside heightened exposure to cyber disruptions. Preserving cash as a legal fallback alongside modern digital rails ensures both efficiency and resilience.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000018",
    part_label: "Full 4-Part Set",
    topic: "Transportation & Urban Mobility",
    cue_card_bullets_json: [
      "What mode of transport you used and where you were going",
      "What made the commute pleasant or frustrating",
      "How this experience reflects broader transport needs in your city",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Reliable, well-connected urban mobility shapes how productive, calm, and connected residents feel throughout an entire working week in modern cities. A commute I rely on regularly is taking the Tashkent Metro from the eastern suburbs into the city center during morning peak hours. What makes the journey remarkably pleasant is predictability: trains arrive every few minutes regardless of surface gridlock, and the cool, marble-lined stations offer welcome relief from intense summer heat while giving me thirty quiet minutes to read. The only frustration arises when feeder buses connecting to the station run irregularly without clear digital timetables, forcing passengers to crowd onto sidewalks or hail expensive taxis. Overall, that daily experience highlights a broader urban truth: commuters gladly leave private cars at home when public transit is punctual, clean, shaded, and seamlessly connected from doorstep to destination—proving that dedicated bus lanes and consistent service reliability matter far more than zero-fare policies alone.",
    follow_up_questions_json: [
      "What form of public transport do you use most often?",
      "Is cycling safe and practical in your hometown?",
      "What is the biggest traffic problem in cities today?",
      "How could cities encourage more commuters to switch from cars to public transit?",
      "Will autonomous electric vehicles solve urban traffic jams?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What form of public transport do you use most often?",
          "Is cycling safe and practical in your hometown?",
          "What is the biggest traffic problem in cities today?",
        ],
        sample_answers: [
          "I use the metro almost every day because it bypasses surface gridlock completely and runs on a reliable schedule.",
          "It is improving slowly in parks and along a few renovated avenues, but outside dedicated bike lanes heavy traffic makes daily cycling fairly intimidating.",
          "Probably the mismatch between rapidly rising private car ownership and narrow legacy intersections, worsened by illegal roadside parking.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Protected Urban Bike Lane",
          setting: "A sunlit city boulevard with a physically separated cycling path",
          details: [
            "Commuters in helmets riding city bikes along a green-painted lane",
            "Low concrete bollards separating cyclists from adjacent car traffic",
            "Shaded trees lining the sidewalk beside modern shops",
          ],
        },
        picture_b: {
          title: "Gridlocked Multi-Lane Highway",
          setting: "An elevated urban expressway at dusk",
          details: [
            "Bumper-to-bumper rows of private cars with glowing red brake lights",
            "Exhaust haze hanging faintly over concrete overpasses",
            "Drivers sitting alone inside stationary sedans",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two urban mobility scenes in terms of efficiency, space use, and commuter stress.",
        follow_ups: [
          "How could cities encourage more commuters to switch from cars to public transit?",
          "Will autonomous electric vehicles solve urban traffic jams?",
        ],
        sample_answer:
          "These two photographs illustrate the stark difference between space-efficient active mobility and car-centric gridlock. Picture A shows a protected bike lane moving dozens of commuters quietly through a green corridor, promoting physical health and zero emissions, though cycling suits shorter distances and mild weather. Picture B, by contrast, depicts single-occupancy cars consuming vast road space yet standing virtually motionless, wasting fuel and elevating driver stress. Cities can shift commuters out of cars by making buses and metro lines frequent, air-conditioned, and affordable while integrating unified fare cards. Notably, autonomous electric cars alone will not cure congestion—an electric traffic jam still occupies the exact same street space.",
      },
      part2: {
        topic: "Describe a regular journey or commute you make using public transportation.",
        bullets: [
          "What mode of transport you used and where you were going",
          "What made the commute pleasant or frustrating",
          "How this experience reflects broader transport needs in your city",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Almost every weekday morning, I take the metro into central Tashkent to attend classes and study at the library. Compared with sitting in surface traffic, riding underground saves me at least forty minutes each way. I genuinely appreciate the clean stations, steady air-conditioning, and the freedom to read a book instead of watching brake lights. The main frustration occurs during the 'last mile'—once I exit the station, connecting minibus routes can be crowded and lack clear digital timetables. This daily routine convinces me that expanding metro lines must go hand in hand with reliable feeder buses and shaded pedestrian walkways.",
      },
      part3: {
        thesis: "Public transportation should be completely free for all residents to reduce traffic and pollution.",
        for_points: [
          "Removes financial barriers for low-income commuters, students, and pensioners.",
          "Eliminates ticketing infrastructure costs and speeds up bus boarding times.",
          "Provides a strong financial incentive to leave private cars at home.",
        ],
        against_points: [
          "Requires substantial ongoing taxpayer subsidies that could otherwise fund new routes or fleet upgrades.",
          "Drivers rarely switch to free transit if buses remain slow, crowded, or infrequent.",
          "Zero-fare systems can sometimes suffer from overcrowding on short trips people would otherwise walk.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Making public transit completely free is an appealingly progressive idea, yet transit planners often warn that price is rarely the main reason drivers avoid buses. While free fares genuinely help low-income households and eliminate ticket-machine overhead, surveys consistently show that commuters prioritize frequency, reliability, and comfort over saving a small fare. If eliminating ticket revenue starves a transit agency of funds needed to buy electric buses or extend metro tracks, service quality can deteriorate. A more effective strategy is keeping fares modest, offering free passes to students and seniors, and investing heavily in dedicated bus lanes.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000019",
    part_label: "Full 4-Part Set",
    topic: "Family, Generations & Aging Society",
    cue_card_bullets_json: [
      "Who the older person is and your relationship to them",
      "What advice, story, or skill they shared with you",
      "How their perspective influenced your own attitude toward life",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Regular weekend visits and shared family meals keep intergenerational respect alive even amid fast-paced modern work schedules and urban migration. An older family member who has profoundly shaped my outlook is my maternal grandfather, a retired railway engineer. Whenever I visit him, he shares vivid stories about maintaining tracks across harsh desert winters with minimal equipment—not to boast, but to illustrate patience, resourcefulness, and craftsmanship. One piece of advice he repeats is never to rush a foundational step just because nobody is watching, since small shortcuts eventually surface under pressure. His calm steadiness taught me to value long-term integrity over instant applause in both my studies and friendships. More broadly, as life expectancy rises and young adults migrate to large cities for work, maintaining meaningful intergenerational bonds alongside publicly supported day-care centers, accessible clinics, and quality assisted living is essential so aging parents receive dignified medical care without exhausting family caregivers.",
    follow_up_questions_json: [
      "Do extended families still spend a lot of time together in your country?",
      "What can younger people learn from their grandparents' generation?",
      "How do family roles change when young adults move to another city for work?",
      "Why do some elderly people feel lonely in modern cities?",
      "Should governments or families bear the main responsibility for elder care?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do extended families still spend a lot of time together in your country?",
          "What can younger people learn from their grandparents' generation?",
          "How do family roles change when young adults move to another city for work?",
        ],
        sample_answers: [
          "Yes, weekend lunches and holiday visits remain central to family life, even if busy work schedules make midweek gatherings rarer than in the past.",
          "Resilience, frugality, and unhurried listening—older relatives remember eras without instant convenience and rarely panic over minor setbacks.",
          "Adult children often shift from daily physical help to financial support and frequent video calls, which keeps emotional ties alive despite distance.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Grandparent and Child Baking Together",
          setting: "A sunlit home kitchen dusted with flour",
          details: [
            "An elderly grandmother guiding a young boy's hands as they roll dough",
            "Bowls of ingredients, wooden rolling pins, and warm tea on the counter",
            "Expressions of concentration and quiet affection",
          ],
        },
        picture_b: {
          title: "Elderly Residents in a Community Garden",
          setting: "A bright courtyard beside a modern retirement residence",
          details: [
            "Three seniors tending raised flower beds and chatting on a bench",
            "Wheelchair-accessible paved paths and shaded pergolas",
            "A care worker smiling in the background",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two scenes depicting older adults' daily lives and social support.",
        follow_ups: [
          "Why do some elderly people feel lonely in modern cities?",
          "Should governments or families bear the main responsibility for elder care?",
        ],
        sample_answer:
          "Both photographs portray older adults leading active, dignified lives, yet in different social structures. Picture A illustrates traditional intergenerational family care, where grandparents pass down culinary skills and warmth within the home. Picture B shows a supportive community residence where seniors enjoy peer companionship, tailored accessibility, and professional care without burdening working relatives. In modern cities, elderly loneliness often stems from smaller apartments, fast-paced neighbors, and adult children relocating for jobs. Ideally, elder care should be a partnership: families provide irreplaceable emotional closeness, while governments fund accessible clinics, pensions, and community day centers.",
      },
      part2: {
        topic: "Describe an older person who has influenced you or taught you an important lesson.",
        bullets: [
          "Who the older person is and your relationship to them",
          "What advice, story, or skill they shared with you",
          "How their perspective influenced your own attitude toward life",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "The older person who has influenced me most is my grandfather, who spent nearly forty years working as a regional railway technician. As a child, I loved watching him repair household appliances with methodical patience, never forcing a jammed screw or tossing something out before understanding why it failed. He often told me that careful preparation is invisible when everything runs smoothly, yet it is the only thing preventing disasters later. Applying that mindset to my university studies cured my habit of last-minute cramming and taught me to respect quiet, steady effort over flashy shortcuts.",
      },
      part3: {
        thesis: "Adult children have a moral duty to care for aging parents at home rather than using care facilities.",
        for_points: [
          "Home care preserves deep emotional bonds, familiar surroundings, and cultural respect for elders.",
          "Grandparents living at home often enrich grandchildren's upbringing with wisdom and warmth.",
          "Institutional care can feel impersonal if facilities are understaffed.",
        ],
        against_points: [
          "Conditions such as dementia or severe mobility loss require specialized medical care families cannot safely provide.",
          "Expecting full-time unpaid caregiving often forces adult children—especially women—to quit their jobs.",
          "High-quality community centers and assisted living can offer richer peer socializing than an empty house during work hours.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Cultural expectations around elder care are evolving rapidly as demographics and work patterns shift. Caring for aging parents at home reflects deep filial gratitude and surrounds elders with familiar faces, which works wonderfully when relatives have flexible schedules and parents remain relatively healthy. However, framing professional care facilities as a moral failure ignores medical reality: managing complex conditions like dementia demands trained nurses and specialized equipment. Moreover, full-time caregiving can exhaust family members financially and emotionally. Combining strong family involvement with publicly supported day-care centers and quality assisted living respects both elders' dignity and caregivers' well-being.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000020",
    part_label: "Full 4-Part Set",
    topic: "Books, Reading & Libraries",
    cue_card_bullets_json: [
      "What the book is about and who wrote it",
      "Why you decided to read it",
      "What insights or feelings it left you with",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Although audiobooks are convenient on trains, I still love reading physical books in the evening because turning pages gives my eyes a welcome break from screens. A book that left an enduring mark on me is 'The Days Gone By' by Abdulla Qodiriy, a cornerstone of modern Uzbek literature. Set in nineteenth-century Tashkent and Margilan, the novel weaves a deeply moving love story into a vivid portrait of a society grappling with tradition, honor, and political turmoil. I picked it up after a literature professor praised its prose, and I was immediately struck by the elegance and emotional restraint of the dialogue. Reading it gave me a far richer appreciation of how historical fiction humanizes textbook eras and builds empathy across generations. In today's era of fleeting short-form feeds, deep reading trains sustained attention—and modern public libraries remain vital non-commercial spaces where students and residents of every income level can access books, digital archives, Wi-Fi, and quiet study rooms freely.",
    follow_up_questions_json: [
      "Do you prefer reading physical paper books, e-books, or listening to audiobooks?",
      "What kind of books do you enjoy reading in your free time?",
      "Did your parents read stories to you when you were young?",
      "Why do some young people find long novels harder to finish today?",
      "How can public libraries stay relevant in the digital age?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you prefer reading physical paper books, e-books, or listening to audiobooks?",
          "What kind of books do you enjoy reading in your free time?",
          "Did your parents read stories to you when you were young?",
        ],
        sample_answers: [
          "I still love paper books for deep evening reading because turning physical pages gives my eyes a break from screens, though audiobooks are great for long walks.",
          "I alternate between historical fiction and accessible non-fiction about urban history or psychology—stories that illuminate how people think and live.",
          "Yes, my mother read folktales to me almost every night, which sparked my curiosity about vocabulary long before I started school.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Quiet Historic Reading Room",
          setting: "A grand public library hall with tall wooden bookshelves",
          details: [
            "Readers seated at long oak tables illuminated by green glass desk lamps",
            "Stacks of hardcover volumes lining multi-tier galleries",
            "A peaceful, focused atmosphere free of phone calls",
          ],
        },
        picture_b: {
          title: "Reading an E-Reader on a Commute",
          setting: "A sunny window seat on an intercity train",
          details: [
            "A passenger holding a slim matte-screen e-reader with one hand",
            "Passing countryside fields blurred softly outside the window",
            "A compact backpack resting on the seat beside them",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two reading experiences in terms of convenience, atmosphere, and focus.",
        follow_ups: [
          "Why do some young people find long novels harder to finish today?",
          "How can public libraries stay relevant in the digital age?",
        ],
        sample_answer:
          "Both photographs capture the enduring pleasure of reading, yet in contrasting environments. Picture A shows a classic library reading room where the shared silence and physical presence of thousands of books inspire deep concentration, though it requires traveling to a fixed location. Picture B illustrates portable digital reading on a train, letting a traveler carry an entire library in a pocket and adjust font sizes effortlessly. Many young readers struggle with long novels today because constant smartphone notifications fragment attention spans into thirty-second bursts. To stay relevant, modern libraries are evolving into vibrant community hubs offering free Wi-Fi, co-working desks, digital archives, and author workshops.",
      },
      part2: {
        topic: "Describe a book you have read that you would strongly recommend to others.",
        bullets: [
          "What the book is about and who wrote it",
          "Why you decided to read it",
          "What insights or feelings it left you with",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A book I enthusiastically recommend is Abdulla Qodiriy's classic novel 'O'tkan kunlar'—'The Days Gone By.' Written in the early twentieth century, it follows Otabek and Kumush, two young people whose devotion is tested by family expectations, social intrigue, and turbulent historical change in Central Asia. I finally read it last summer after hearing elders quote passages from memory, and I was captivated by how poetic yet psychologically sharp the storytelling feels. Beyond its tragic romance, the novel left me with a profound sense of cultural continuity and empathy for ordinary people caught in times of political upheaval.",
      },
      part3: {
        thesis: "Public libraries are an outdated expense now that almost all books and articles are available online.",
        for_points: [
          "Maintaining large downtown buildings, heating, and physical collections is costly for municipalities.",
          "Digital databases and e-books allow instant access from home without commuting.",
          "Many students already rely exclusively on online journals and search engines for research.",
        ],
        against_points: [
          "Libraries provide free, quiet study space and internet access to low-income families and students.",
          "Not all reliable academic books, local archives, or licensed journals are free online.",
          "They serve as vital non-commercial community centers hosting literacy classes and senior clubs.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Assuming online search engines render public libraries obsolete misunderstands what libraries actually do. Yes, basic reference facts are now a click away, and maintaining historic buildings costs money. Yet libraries are among the very few indoor public spaces left where anyone—regardless of income—can sit all day in warmth and quiet without buying anything. For students in crowded apartments or jobseekers lacking home computers, free Wi-Fi, printers, and curated academic databases are lifelines. Rather than closing libraries, cities should modernize them with digital lending, maker labs, and community programs.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000021",
    part_label: "Full 4-Part Set",
    topic: "Art, Galleries & Public Creativity",
    cue_card_bullets_json: [
      "What the artwork or exhibition was and where you saw it",
      "What visual style, colors, or themes stood out",
      "Why it sparked your curiosity or emotion",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Visiting smaller curated art exhibitions offers a peaceful pause from urban noise while sharpening our eye for color, light, and emotion. Last winter, I visited a contemporary art exhibition at the State Museum of Arts in Tashkent featuring vibrant oil paintings inspired by rural Karakalpak landscapes. One large canvas in particular captivated me: using bold cobalt blues and ochre yellows, the artist depicted a lone fishing boat resting on cracked desert salt flats under an expansive twilight sky. What made the piece unforgettable was how it conveyed ecological loss without resorting to gloomy clichés—instead, there was quiet dignity and resilience in the textured brushstrokes. Experiencing art in person forces us to slow down and notice subtle textures that phone screens flatten. In public life, supporting free permanent museum collections, vibrant neighborhood murals, and transparent arts grants enriches everyday streetscapes and nurtures creative empathy across society even when experimental works initially challenge conventional tastes.",
    follow_up_questions_json: [
      "Do you enjoy visiting art galleries or exhibitions?",
      "Did you enjoy drawing or painting classes when you were a child?",
      "What kind of art do you find most appealing—realistic landscapes or abstract works?",
      "How does street art or public sculpture change the feel of a neighborhood?",
      "Should museum entry be free for all citizens?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you enjoy visiting art galleries or exhibitions?",
          "Did you enjoy drawing or painting classes when you were a child?",
          "What kind of art do you find most appealing—realistic landscapes or abstract works?",
        ],
        sample_answers: [
          "Yes, especially smaller curated exhibitions where you can spend a quiet hour examining twenty paintings properly rather than rushing through huge crowds.",
          "I loved watercolor sketching as a child—even though my proportions were terrible, mixing colors felt wonderfully relaxing.",
          "I lean toward impressionist and semi-abstract landscapes because they capture mood, light, and memory rather than mimicking a photograph.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Classical Art Gallery",
          setting: "A quiet museum room with high ceilings and framed oil paintings",
          details: [
            "Two visitors standing thoughtfully in front of a large landscape canvas",
            "Warm spotlighting illuminating ornate gilt frames along a white wall",
            "Polished wooden parquet floors reflecting soft natural light",
          ],
        },
        picture_b: {
          title: "Colorful Urban Street Mural",
          setting: "The brick side wall of an apartment building beside a pedestrian lane",
          details: [
            "A towering mural depicting stylized birds, pomegranates, and geometric patterns",
            "A young cyclist pausing to photograph the bright artwork",
            "Warm afternoon sun highlighting vivid turquoise and coral paint",
          ],
        },
        comparison_prompt:
          "Compare and contrast viewing art inside a formal gallery versus encountering street murals in public spaces.",
        follow_ups: [
          "How does street art or public sculpture change the feel of a neighborhood?",
          "Should museum entry be free for all citizens?",
        ],
        sample_answer:
          "Both photographs showcase visual art enriching human environments, yet they reach audiences through opposite channels. Picture A depicts a formal gallery offering climate-controlled preservation and quiet contemplation, though ticket prices and solemn atmospheres can deter casual visitors. Picture B shows a vibrant street mural woven directly into everyday urban life, democratizing art for commuters who might never step inside a museum. Thoughtful public murals can transform drab concrete alleys into proud neighborhood landmarks and deter vandalism. As for national museums, keeping permanent collections free for residents—while charging modest fees for special touring shows—ensures cultural heritage remains open to every income level.",
      },
      part2: {
        topic: "Describe a painting, sculpture, or art exhibition you saw and found memorable.",
        bullets: [
          "What the artwork or exhibition was and where you saw it",
          "What visual style, colors, or themes stood out",
          "Why it sparked your curiosity or emotion",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A visual artwork that left a deep impression on me was part of a regional exhibition I visited at the State Museum of Arts in Tashkent last December. The painting portrayed the shrinking Aral Sea through sweeping, textured layers of burnt sienna, pale salt-white, and deep indigo sky. Rather than feeling bleak, the composition highlighted the quiet endurance of the coastal towns and the stark beauty of the desert horizon. Seeing the thick palette-knife brushwork up close gave the scene a physical presence no digital thumbnail could convey. It stayed with me because great art can express complex environmental history in a single silent glance.",
      },
      part3: {
        thesis: "Governments should not spend taxpayer money on abstract or experimental art that most citizens do not understand.",
        for_points: [
          "Public funds are limited and should prioritize schools, hospitals, and essential infrastructure.",
          "Subsidizing niche art that appeals to a small elite can seem disconnected from ordinary taxpayers.",
          "Private collectors and commercial galleries already support experimental contemporary artists.",
        ],
        against_points: [
          "Many celebrated artistic movements—including Impressionism—were initially mocked or misunderstood by the public.",
          "Creative freedom and experimentation drive design, cinema, and cultural innovation broadly.",
          "Public arts grants represent a tiny fraction of national budgets while sustaining vibrant cultural ecosystems.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Debating public funding for experimental art often pits practical accountability against creative freedom. Taxpayers understandably question pricey installations that appear baffling when municipal roads or clinics need repairs. Yet judging art strictly by immediate majority approval is historically risky: many now-beloved classics were dismissed as incomprehensible in their own day. Moreover, arts grants typically account for less than a fraction of one percent of state budgets, while nurturing designers, illustrators, and filmmakers who enrich the wider economy. Pairing transparent grant panels with free public workshops helps bridge the gap between experimental artists and everyday citizens.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000022",
    part_label: "Full 4-Part Set",
    topic: "Fashion, Clothing & Personal Style",
    cue_card_bullets_json: [
      "What the garment or outfit looks like",
      "When and why you wear it",
      "Why you value it more than other clothes you own",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "When choosing clothes, I favor timeless, breathable natural fabrics over fleeting seasonal trends that look dated within months. A piece of clothing I genuinely treasure is a tailored navy linen blazer my grandmother helped me pick out before my first academic conference. Unlike stiff synthetic suits, the breathable natural fabric drapes comfortably in warm weather while still looking crisp and professional. I wear it for university presentations, formal dinners, and job interviews—moments when feeling composed matters most. Beyond its timeless cut, I value it because it reminds me that dressing thoughtfully shows respect for both the occasion and the people you meet, outlasting fleeting seasonal micro-trends. In the wider fashion world, choosing durable, repairable garments pushes back against disposable fast-fashion cycles that waste vast water and textile resources. Meanwhile, sensible, affordable school dress codes can similarly ease peer pressure over expensive designer brands without stifling young people's everyday individuality and creative self-expression.",
    follow_up_questions_json: [
      "Do you care much about current fashion trends when buying clothes?",
      "Do you prefer wearing casual comfortable outfits or dressing smartly?",
      "How does weather in your region influence what people wear?",
      "Why do many schools and workplaces enforce dress codes or uniforms?",
      "How can consumers reduce textile waste from fast fashion?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you care much about current fashion trends when buying clothes?",
          "Do you prefer wearing casual comfortable outfits or dressing smartly?",
          "How does weather in your region influence what people wear?",
        ],
        sample_answers: [
          "Not really—I prefer classic, neutral pieces that pair easily together rather than micro-trends that look dated after a single season.",
          "On ordinary study days I prioritize breathable comfort, though I enjoy dressing smartly for cultural events or presentations because it boosts my confidence.",
          "With scorching summers and brisk winters, wardrobes here have to be versatile—lightweight cotton and linen in July, followed by layered wool coats by December.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Tailor's Bespoke Workshop",
          setting: "A sunlit tailor's studio with bolts of wool and silk fabric",
          details: [
            "A tailor measuring a jacket sleeve with a yellow tape measure",
            "Chalk markings, wooden hangers, and vintage sewing shears on a workbench",
            "A customer standing calmly in front of a three-way mirror",
          ],
        },
        picture_b: {
          title: "Crowded Fast-Fashion Sale Rack",
          setting: "A brightly lit shopping-mall clothing store",
          details: [
            "Shoppers sifting through tightly packed racks with bright red discount signs",
            "Stacks of folded synthetic sweaters and plastic shopping bags",
            "Promotional posters advertising seasonal clearance deals",
          ],
        },
        comparison_prompt:
          "Compare and contrast bespoke tailoring with mass-market fast-fashion retail.",
        follow_ups: [
          "Why do many schools and workplaces enforce dress codes or uniforms?",
          "How can consumers reduce textile waste from fast fashion?",
        ],
        sample_answer:
          "These two photographs illustrate opposite approaches to clothing production and consumption. Picture A shows a bespoke tailor crafting a garment to an individual's exact measurements, emphasizing craftsmanship, superior fit, and decades of durability, albeit at a higher upfront price. Picture B, by contrast, captures a fast-fashion sale rack built around rapid trend turnover, low prices, and impulse volume, which makes trendy styles widely affordable yet often compromises stitching quality. Schools and offices often adopt dress codes to minimize visible socioeconomic gaps and reinforce shared professional focus. To curb textile waste, shoppers can repair minor tears, swap lightly worn coats, and invest in fewer, better-made essentials.",
      },
      part2: {
        topic: "Describe a favorite item of clothing you own and enjoy wearing.",
        bullets: [
          "What the garment or outfit looks like",
          "When and why you wear it",
          "Why you value it more than other clothes you own",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "My favorite item of clothing is a lightweight, navy-blue cotton-linen jacket I bought two years ago ahead of an inter-university debate tournament. It has a clean, unstructured cut with subtle horn buttons and breathable stitching, making it far more comfortable than rigid formal suits during warm spring afternoons. Whenever I have a presentation, an interview, or a family celebration, reaching for it immediately helps me feel poised and ready. I value it above trendier clothes not only because it pairs effortlessly with almost everything, but also because it has held its shape through countless wears—proving that quality fabric outlasts fleeting fashion.",
      },
      part3: {
        thesis: "School uniforms stifle students' individuality and should be abolished.",
        for_points: [
          "Prevents teenagers from expressing personal creativity and identity through everyday dress.",
          "Uniforms can be uncomfortable in extreme seasonal weather if made from cheap synthetic blends.",
          "Purchasing specialized uniforms from single suppliers can burden low-income families.",
        ],
        against_points: [
          "Reduces visible peer pressure and bullying over expensive designer brands.",
          "Saves families time and morning stress deciding what to wear to school.",
          "Fosters a sense of belonging, equality, and shared academic focus inside classrooms.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Whether school uniforms help or hinder students remains a lively debate among parents and educators. Opponents argue that uniform rules suppress healthy self-expression during adolescence and sometimes force families to buy pricey branded items. Yet supporters counter that removing uniforms rarely creates true freedom; instead, it often replaces school rules with intense social pressure to wear costly designer sneakers and logos. When uniforms are reasonably priced, breathable, and allow modest personal touches—like varied shoes or accessories—they can equalize classrooms and keep morning routines calm.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000023",
    part_label: "Full 4-Part Set",
    topic: "Weather, Seasons & Climate Resilience",
    cue_card_bullets_json: [
      "What time of year it is and what the weather is typically like",
      "What outdoor activities or routines you enjoy during this season",
      "Why this season suits you better than others",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Seasonal weather visibly shapes both my daily physical energy and the social rhythm of outdoor life across Central Asian cities. My favorite time of year is mid-autumn, particularly October, when scorching summer temperatures finally give way to crisp, golden mornings and cool, clear evenings. Across Tashkent's tree-lined streets, plane trees turn rich amber and rust, making ordinary walks feel cinematic. During those weeks, I love meeting friends for outdoor tea, hiking in the nearby Chimgan foothills before snow arrives, and visiting seasonal farmers' markets brimming with pomegranates and persimmons. Autumn suits me best because the mild air keeps my energy steady without the exhaustion of forty-degree heatwaves or icy winter commutes. Yet shifting climate patterns—longer summer droughts and erratic spring frosts—remind us that cities must pursue both rapid emissions reduction and practical climate adaptation simultaneously, investing in urban shade trees, reflective pavements, flood barriers, and resilient water storage for vulnerable communities.",
    follow_up_questions_json: [
      "What kind of weather makes you feel most energetic?",
      "Do extreme summer or winter temperatures affect daily life in your city?",
      "How do you usually adjust your routine on very hot or rainy days?",
      "How can cities adapt to increasingly intense summer heatwaves?",
      "Does weather have a noticeable impact on people's mood and productivity?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What kind of weather makes you feel most energetic?",
          "Do extreme summer or winter temperatures affect daily life in your city?",
          "How do you usually adjust your routine on very hot or rainy days?",
        ],
        sample_answers: [
          "Cool, sunny mornings around eighteen degrees—bright enough to lift your mood, yet brisk enough that walking uphill feels effortless.",
          "Definitely—during peak July heat, outdoor construction slows down at midday, and sudden winter cold snaps can strain heating networks and icy roads.",
          "In midsummer, I shift errands and exercise to early morning or after sunset, keeping midday hours strictly for indoor study.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Shaded Tree-Lined Promenade in Summer",
          setting: "A sunlit urban parkway beneath a dense canopy of mature plane trees",
          details: [
            "Pedestrians strolling comfortably in light summer clothes along a shaded path",
            "A stone drinking fountain and misting spray cooling the air",
            "Bright sunlight filtered softly through thick green leaves",
          ],
        },
        picture_b: {
          title: "Snowy Winter Street",
          setting: "A quiet residential avenue blanketed in fresh white snow",
          details: [
            "A pedestrian in a heavy parka and scarf clearing snow from a doorstep",
            "Cars moving cautiously along salted tire tracks",
            "Bare branches dusted with frost under a pale grey sky",
          ],
        },
        comparison_prompt:
          "Compare and contrast how extreme seasonal weather shapes urban routines and infrastructure.",
        follow_ups: [
          "How can cities adapt to increasingly intense summer heatwaves?",
          "Does weather have a noticeable impact on people's mood and productivity?",
        ],
        sample_answer:
          "These two photographs highlight how sharply contrasting seasons reshape city life. Picture A shows how mature urban tree canopies and water features make hot summer days livable by lowering street-level temperatures naturally. Picture B illustrates winter's demands—requiring insulated buildings, snow-clearing equipment, and cautious transit schedules. As heatwaves intensify globally, cities can adapt by replacing heat-trapping asphalt with reflective pavements, planting drought-tolerant shade trees, and opening air-conditioned public cooling centers. Weather unmistakably influences mood too: prolonged grey winters can trigger sluggishness, whereas gentle sunlight and fresh air often boost focus and optimism.",
      },
      part2: {
        topic: "Describe your favorite season of the year and what you enjoy doing then.",
        bullets: [
          "What time of year it is and what the weather is typically like",
          "What outdoor activities or routines you enjoy during this season",
          "Why this season suits you better than others",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "If I could extend one season indefinitely, it would be mid-autumn—roughly from late September through early November. After months of intense Central Asian summer heat, the air turns refreshingly crisp, daytime skies remain bright blue, and evenings call for just a light sweater. It is the ideal window for weekend mountain hikes in the Chimgan foothills, long evening walks through leaf-strewn parks, and enjoying seasonal produce like sweet melons and fresh figs. Autumn suits my temperament far better than midsummer or deep winter because I can move outdoors freely at any hour, which keeps both my physical energy and academic focus consistently high.",
      },
      part3: {
        thesis: "Building climate-resilient infrastructure is now more urgent than trying to slow global warming.",
        for_points: [
          "Extreme heatwaves, floods, and droughts are already damaging homes, crops, and power grids today.",
          "Local adaptation—such as flood barriers and drought-resistant irrigation—delivers immediate protection to citizens.",
          "Global emissions agreements move slowly, so vulnerable regions cannot afford to wait.",
        ],
        against_points: [
          "Without cutting greenhouse emissions, warming will eventually overwhelm any seawall or cooling system.",
          "Clean-energy transitions simultaneously reduce local air pollution and lower long-term fuel costs.",
          "Treating adaptation and mitigation as rivals ignores how green infrastructure—like urban forests—does both.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Framing climate adaptation and emissions reduction as competing priorities creates a dangerous false choice. Cities and farmers certainly need urgent resilience upgrades right now—drip irrigation, shaded transit stops, and reinforced power grids—because extreme weather is already disrupting livelihoods. However, relying solely on adaptation without curbing fossil-fuel emissions is like bailing water out of a boat without plugging the leak; unchecked warming will eventually outpace engineering fixes. Fortunately, many smart investments—such as urban tree canopies and solar microgrids—cool neighborhoods immediately while cutting carbon emissions simultaneously.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000024",
    part_label: "Full 4-Part Set",
    topic: "Hospitality, Accommodation & Cultural Exchange",
    cue_card_bullets_json: [
      "Where you stayed and what kind of accommodation it was",
      "What made the hosts or service stand out",
      "How the stay enriched your overall trip",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "When traveling, cleanliness, quiet rest, and genuine local hospitality matter far more to me than luxurious hotel lobbies. During a trip to Bukhara two years ago, I stayed at a small family-run guesthouse tucked inside a restored nineteenth-century courtyard house. Rather than a uniform hotel lobby, guests entered a tranquil garden shaded by mulberry trees, with carved wooden columns and handwoven suzani textiles brightening the dining terrace. What made the stay extraordinary was the hosts' genuine warmth: every morning they served homemade jam with warm flatbread and shared insider tips on quiet artisan workshops far from crowded souvenir streets. That personal connection transformed me from a passive sightseer into an engaged guest. In modern hospitality, while standardized chain hotels offer late-night predictability and consistent safety, locally owned guesthouses keep tourism revenue circulating directly within historic communities—provided municipalities regulate commercial short-term apartment conversions so long-term local residents are never priced out.",
    follow_up_questions_json: [
      "What matters most to you when choosing a place to stay on holiday?",
      "Have you ever stayed in a traditional guesthouse or homestay?",
      "How is hospitality regarded in your culture?",
      "Why do some travelers prefer international chain hotels over local guesthouses?",
      "How can short-term holiday rentals be regulated to protect local housing?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What matters most to you when choosing a place to stay on holiday?",
          "Have you ever stayed in a traditional guesthouse or homestay?",
          "How is hospitality regarded in your culture?",
        ],
        sample_answers: [
          "Cleanliness, a quiet night's sleep, and proximity to walkable neighborhoods or public transit matter far more to me than luxury lobbies.",
          "Yes, I stayed in a family guesthouse in Bukhara, and eating breakfast in their shaded courtyard felt infinitely warmer than a standard hotel.",
          "Hospitality is a cornerstone of Uzbek culture—welcoming guests generously with tea, fresh fruit, and the best seat at the table is a point of deep pride.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Traditional Courtyard Guesthouse",
          setting: "A historic mud-brick courtyard with carved wooden pillars",
          details: [
            "A host pouring green tea into ceramic bowls on a low tapchan daybed",
            "Colorful patterned cushions and hanging lanterns under a grapevine trellis",
            "Intimate, sunlit atmosphere with only a few guest rooms",
          ],
        },
        picture_b: {
          title: "Modern High-Rise Business Hotel",
          setting: "A sleek marble-floored hotel reception lobby",
          details: [
            "Uniformed receptionists checking in travelers with rolling suitcases",
            "Glossy elevators, digital flight-status boards, and glass revolving doors",
            "Standardized contemporary armchairs and bright recessed lighting",
          ],
        },
        comparison_prompt:
          "Compare and contrast these two accommodation styles in terms of comfort, authenticity, and service.",
        follow_ups: [
          "Why do some travelers prefer international chain hotels over local guesthouses?",
          "How can short-term holiday rentals be regulated to protect local housing?",
        ],
        sample_answer:
          "Both photographs depict hospitality venues, yet they cater to different traveler priorities. Picture A shows a traditional courtyard guesthouse offering cultural authenticity, personal storytelling, and home-cooked breakfasts, though amenities may be simpler. Picture B shows a modern chain hotel delivering twenty-four-hour reception, business centers, and guaranteed consistency, which can feel impersonal yet reassuring. Business travelers and families with young children often choose chain hotels for predictable safety standards and late-night check-ins. Meanwhile, to prevent short-term tourist rentals from pricing out local residents, cities can cap annual rental nights, require registration licenses, and tax commercial operators fairly.",
      },
      part2: {
        topic: "Describe a memorable place you stayed at while traveling.",
        bullets: [
          "Where you stayed and what kind of accommodation it was",
          "What made the hosts or service stand out",
          "How the stay enriched your overall trip",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "One of the most memorable places I have stayed was a small family-operated boutique guesthouse in Bukhara's old town. Housed in a restored merchant residence, its rooms opened onto a quiet central courtyard shaded by apricot trees. What made the experience unforgettable was the hospitality of the owners: noticing I was interested in regional history, the grandfather spent an evening sketching out a walking route of lesser-known mosques and explaining local architectural terms over hot tea. Their personal recommendations led me to authentic bakeries and workshops I would never have found in guidebooks, turning a brief weekend trip into a rich cultural memory.",
      },
      part3: {
        thesis: "Short-term holiday rental platforms do more harm than good to historic cities.",
        for_points: [
          "Investors buy up residential apartments for tourists, driving up rents and forcing locals out.",
          "Constant turnover of vacationers can disrupt quiet apartment buildings with noise and litter.",
          "Often bypasses hotel safety inspections and local tourism taxes.",
        ],
        against_points: [
          "Allows ordinary homeowners to earn supplemental income from spare rooms.",
          "Offers affordable, kitchen-equipped lodging for larger families visiting a city.",
          "Spreads tourist spending into residential neighborhoods outside main hotel zones.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Home-sharing platforms began with an appealing premise—letting residents rent spare rooms to curious travelers—yet rapid commercialization has strained historic city centers. When investment firms convert entire residential blocks into full-time holiday flats, housing supply shrinks and long-term residents are priced out of their own neighborhoods. At the same time, families traveling on a budget genuinely value apartment kitchens, and responsible hosts rely on extra income. Rather than banning short-term rentals outright, enforcing strict limits—allowing primary residents to host spare rooms while restricting commercial whole-apartment conversions—balances community stability with traveler choice.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000025",
    part_label: "Full 4-Part Set",
    topic: "Agriculture, Water & Food Security",
    cue_card_bullets_json: [
      "Where you saw this food or agricultural activity",
      "What techniques or natural resources were involved",
      "Why it made you appreciate where food comes from",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Urban shoppers rarely pause to consider the seasonal timing, careful soil management, and reliable irrigation behind fresh market produce. Two years ago, I visited a cousin's family orchard in the Fergana Valley during the autumn apple and pomegranate harvest. Walking among the neatly irrigated rows at dawn, I was struck by how much precise planning goes into every piece of fruit: workers carefully checked soil moisture around drip-irrigation lines and pruned branches by hand so sunlight reached every cluster. Watching crates of freshly picked fruit sorted gently before sunrise gave me a newfound respect for agricultural labor—food that appears effortlessly on city supermarket shelves actually depends on months of weather risk and water stewardship. In arid regions like Central Asia, modernizing leaky canals, rewarding water-saving precision farming and crop rotation, and cutting post-harvest waste are essential for achieving lasting food security without pushing everyday grocery prices beyond low-income families' reach.",
    follow_up_questions_json: [
      "Do you think city residents understand how much effort goes into growing food?",
      "Are locally grown seasonal fruits and vegetables popular in your area?",
      "Have you ever grown any herbs, vegetables, or flowers yourself?",
      "Why is efficient water management critical for agriculture in arid regions?",
      "Should countries prioritize food self-sufficiency or rely on global trade?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Do you think city residents understand how much effort goes into growing food?",
          "Are locally grown seasonal fruits and vegetables popular in your area?",
          "Have you ever grown any herbs, vegetables, or flowers yourself?",
        ],
        sample_answers: [
          "Often not fully—when produce is available year-round in supermarkets, it is easy to forget the water, labor, and weather risks behind every harvest.",
          "Very much so; people eagerly wait for spring cherries, summer melons, and autumn pomegranates because local seasonal produce tastes far richer than imported items.",
          "Only potted mint and basil on a sunny balcony, yet even caring for two small pots taught me how quickly plants suffer if you miss a day of watering.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Precision Drip-Irrigated Greenhouse",
          setting: "A bright, climate-controlled glass greenhouse",
          details: [
            "Rows of healthy tomato vines fed by thin black drip-irrigation tubes",
            "Digital humidity sensors and clean concrete walkways",
            "An agronomist inspecting leaves with a tablet",
          ],
        },
        picture_b: {
          title: "Traditional Open-Field Harvest",
          setting: "A golden sunlit orchard against distant mountain foothills",
          details: [
            "Farmers hand-picking ripe apples into woven baskets from wooden ladders",
            "A tractor pulling wooden crates along a dusty dirt track",
            "Clear blue sky and natural breeze across open farmland",
          ],
        },
        comparison_prompt:
          "Compare and contrast high-tech greenhouse farming with traditional open-field agriculture.",
        follow_ups: [
          "Why is efficient water management critical for agriculture in arid regions?",
          "Should countries prioritize food self-sufficiency or rely on global trade?",
        ],
        sample_answer:
          "Both photographs depict food production, yet they highlight contrasting agricultural scales and technologies. Picture A shows a modern greenhouse using drip irrigation and sensors to conserve water, shield crops from frost or pests, and extend growing seasons, though it requires steep upfront capital and electricity. Picture B captures traditional open-field harvesting, which relies on natural sunlight and seasonal labor, sustaining rural traditions while remaining exposed to droughts and hailstorms. In water-scarce regions like Central Asia, upgrading leaky canals to drip irrigation is vital so rivers and aquifers are not depleted. Meanwhile, countries should secure domestic staples while using international trade for crops unsuited to local climates.",
      },
      part2: {
        topic: "Describe a visit to a farm, orchard, or rural area where food is produced.",
        bullets: [
          "Where you saw this food or agricultural activity",
          "What techniques or natural resources were involved",
          "Why it made you appreciate where food comes from",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Last October, I spent a weekend helping relatives during the harvest at a small pomegranate orchard in the Fergana Valley. Unlike industrial monoculture, the orchard used targeted drip-irrigation hoses snaking along each tree row, delivering water straight to the roots while minimizing evaporation under the autumn sun. From six in the morning, family members carefully clipped ripe fruit by hand—since bruising even one skin ruins storage life—and packed them into ventilated crates. After just one day of lifting baskets, my shoulders ached, giving me deep respect for farmers who work tirelessly regardless of market prices and reminding me never to waste food casually.",
      },
      part3: {
        thesis: "Governments should subsidize organic farming even if it leads to higher food prices for consumers.",
        for_points: [
          "Reduces synthetic pesticide runoff, protecting groundwater, pollinators, and soil biodiversity.",
          "Supports long-term soil fertility rather than exhausting farmland for short-term yields.",
          "Encourages healthier rural environments for agricultural workers and nearby villages.",
        ],
        against_points: [
          "Organic farming typically produces lower yields per hectare, requiring more land to feed growing populations.",
          "Higher food prices hit low-income urban families hardest, who spend a large share of income on groceries.",
          "Targeted subsidies for water-saving precision agriculture can cut chemical use without shrinking harvests.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Promoting organic agriculture sounds environmentally ideal, yet subsidizing it at the expense of affordable food carries real social trade-offs. Reducing chemical runoff clearly benefits pollinators, soil microbes, and farmworkers' health. However, organic methods generally yield less per acre, and pushing grocery prices upward disproportionately squeezes low-income households. Rather than treating farming as strictly organic versus chemical-heavy, public subsidies should reward measurable outcomes—such as drip irrigation, crop rotation, and integrated pest management—that protect ecosystems while keeping nutritious food abundant and affordable.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000026",
    part_label: "Full 4-Part Set",
    topic: "Law, Civic Responsibility & Fair Rules",
    cue_card_bullets_json: [
      "What the rule or regulation is and where it applies",
      "Why it was introduced",
      "How people react to it and whether you think it is effective",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Clear, consistently enforced public rules allow strangers in crowded cities to share busy streets, public parks, and transit safely and respectfully every day. A local regulation I believe has made a genuinely positive difference is the mandatory seatbelt and speed-camera enforcement introduced on major urban avenues in recent years. Previously, many drivers treated speed limits as optional suggestions, making pedestrian crossings nerve-wracking for schoolchildren and elderly residents. Once automated cameras and clear fines were enforced consistently—without exceptions—driver behavior shifted noticeably within months: vehicles now slow down reliably before crosswalks, and front-seat seatbelt use has become second nature. While some motorists initially grumbled about fines, the visible drop in severe collisions won broad public acceptance. More broadly, fair laws work best when applied impartially regardless of personal wealth or status, paired with constructive community-service alternatives for minor youth offenses, clear public education, and convenient urban design that makes civic compliance intuitive.",
    follow_up_questions_json: [
      "Why do societies need clear rules even in small everyday spaces like libraries or parks?",
      "Are there any traffic or environmental laws in your country that you think work well?",
      "Do people obey rules better out of fear of fines or civic respect?",
      "Should minor youth offenses be punished with fines or community service?",
      "How does fair law enforcement build public trust in institutions?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Why do societies need clear rules even in small everyday spaces like libraries or parks?",
          "Are there any traffic or environmental laws in your country that you think work well?",
          "Do people obey rules better out of fear of fines or civic respect?",
        ],
        sample_answers: [
          "Clear rules prevent one person's convenience from spoiling everyone else's shared experience—silence in a library or keeping dogs leashed lets diverse strangers coexist peacefully.",
          "Automated speed cameras along wide city boulevards have noticeably calmed reckless driving and made pedestrian crossings much safer.",
          "Fines establish initial deterrence, yet lasting compliance comes when citizens understand why a rule exists and see that it applies equally to everyone.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Pedestrian Safety Crosswalk",
          setting: "A sunlit city street outside a primary school",
          details: [
            "A traffic officer in a reflective vest halting cars at a zebra crossing",
            "Children with backpacks walking safely across clearly painted white stripes",
            "Speed-limit signs and flashing amber warning lights overhead",
          ],
        },
        picture_b: {
          title: "Neighborhood Recycling Rules Sign",
          setting: "A clean courtyard beside residential apartment buildings",
          details: [
            "Color-coded waste bins labeled clearly for glass, plastic, paper, and organic waste",
            "An illustrated poster explaining sorting guidelines and collection hours",
            "A tidy pavement free of overflowing litter",
          ],
        },
        comparison_prompt:
          "Compare and contrast how public order and safety are maintained in these two everyday settings.",
        follow_ups: [
          "Should minor youth offenses be punished with fines or community service?",
          "How does fair law enforcement build public trust in institutions?",
        ],
        sample_answer:
          "Both photographs demonstrate how clear rules and visible infrastructure promote collective well-being. Picture A shows active traffic enforcement protecting vulnerable schoolchildren through human supervision and clear road markings, where non-compliance risks immediate physical harm. Picture B illustrates cooperative civic rules around waste sorting, relying on clear signage, accessible bins, and mutual neighborly respect rather than constant policing. For minor youth offenses—such as littering or graffiti—constructive community service works far better than fines, teaching accountability without saddling families with debt. Above all, public trust flourishes when citizens see rules enforced impartially regardless of wealth or status.",
      },
      part2: {
        topic: "Describe a law or public rule that you think has improved daily life in your community.",
        bullets: [
          "What the rule or regulation is and where it applies",
          "Why it was introduced",
          "How people react to it and whether you think it is effective",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A public regulation that noticeably improved everyday life in my city is the stricter enforcement of pedestrian-crossing priority and urban speed limits using automated roadside cameras. It was introduced to curb rising traffic accidents on wide multi-lane avenues where cars used to accelerate dangerously past crosswalks. Before enforcement, crossing the street often felt like a gamble; within a year of consistent camera fines, motorists began slowing down predictably whenever pedestrians stepped onto the curb. Although a few drivers complained at first, most residents welcome the calmer streets and safer walks to school—proving that consistent, impartial rules save lives.",
      },
      part3: {
        thesis: "Strict financial penalties are the most effective way to change citizens' everyday behavior.",
        for_points: [
          "Immediate economic consequences deter speeding, illegal dumping, and tax evasion far faster than polite slogans.",
          "Automated fines apply rules objectively without requiring endless police patrols.",
          "Penalty revenue can be reinvested directly into road safety or environmental clean-ups.",
        ],
        against_points: [
          "Flat fines punish low-income citizens harshly while barely deterring wealthy offenders.",
          "Heavy-handed fining without fixing underlying infrastructure—like lacking parking or bins—breeds resentment.",
          "Education, social norms, and convenient design often produce more durable voluntary habits.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Financial penalties are undeniably potent tools for shaping public behavior, yet relying on fines alone has clear limitations. When rules carry predictable consequences, reckless speeding or littering drops rapidly, especially when enforcement is automated and impartial. However, flat-rate fines create inequity: a modest ticket can devastate a low-wage worker while remaining trivial to a wealthy driver. Moreover, fining commuters for parking poorly when no transit exists feels punitive rather than constructive. Combining income-fair penalties with clear public education and convenient infrastructure achieves lasting civic cooperation.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000027",
    part_label: "Full 4-Part Set",
    topic: "History, Archaeology & Preserving the Past",
    cue_card_bullets_json: [
      "What the historic place is and which era it belongs to",
      "What you saw or learned during your visit",
      "Why preserving such sites matters for future generations",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "History comes alive most vividly when you stand among authentic physical ruins rather than merely reading dry textbook timelines in class. A historic site that left me deeply thoughtful is the ancient settlement of Afrasiyab on the northern edge of Samarkand. Unlike the gleaming restored domes of the city center, Afrasiyab appears at first glance as rolling earthen hills—yet beneath that quiet ground lie layers of Silk Road civilization stretching back over two and a half millennia. Inside the site museum, seeing the seventh-century painted murals depicting ambassadors from distant kingdoms made ancient diplomacy feel extraordinarily alive. Preserving archaeological sites like this matters immensely because they provide tangible proof of cultural exchange and remind future generations that our region has long been a crossroads of global ideas. With thoughtful urban planning, careful metro routing, and digital 3D reconstruction, growing cities can build modern transit and housing gracefully without erasing irreplaceable monuments.",
    follow_up_questions_json: [
      "Did you enjoy studying history at school, or did it feel like memorizing dates?",
      "Are there historic monuments near where you live?",
      "Why do people enjoy visiting ruins and ancient cities?",
      "Should ancient artifacts always be returned to their countries of origin?",
      "How can virtual reality help preserve fragile historical sites?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Did you enjoy studying history at school, or did it feel like memorizing dates?",
          "Are there historic monuments near where you live?",
          "Why do people enjoy visiting ruins and ancient cities?",
        ],
        sample_answers: [
          "I loved it whenever teachers connected dates to human motivations and trade routes—the Silk Road felt like an epic story rather than a dry timeline.",
          "Yes, Tashkent has historic ensembles like Hazrati Imam alongside nineteenth-century brick quarters that sit just minutes from modern avenues.",
          "Standing inside centuries-old ruins creates a humbling sense of scale, helping us imagine daily life long before modern technology existed.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Archaeological Excavation Site",
          setting: "An arid hillside marked with grid strings and shaded tarps",
          details: [
            "Archaeologists brushing dust off exposed ancient brick foundations",
            "Numbered wooden stakes, trowels, and measuring rods beside a trench",
            "Layered soil strata visible along the excavated wall",
          ],
        },
        picture_b: {
          title: "3D Digital Reconstruction Lab",
          setting: "A modern university studio with dual computer monitors",
          details: [
            "A historian rotating a detailed 3D digital model of an ancient fortress",
            "Laser-scan point clouds and archival sketches displayed side by side",
            "A clean desk with a stylus tablet and reference books",
          ],
        },
        comparison_prompt:
          "Compare and contrast physical excavation with digital reconstruction in historical preservation.",
        follow_ups: [
          "Should ancient artifacts always be returned to their countries of origin?",
          "How can virtual reality help preserve fragile historical sites?",
        ],
        sample_answer:
          "Both photographs depict vital stages of preserving human history, yet they rely on very different methods. Picture A shows patient physical excavation, where archaeologists uncover fragile material evidence directly from the earth, though exposure to air and weather can accelerate decay. Picture B illustrates digital 3D modeling, which lets researchers reconstruct vanished roofs and share fragile monuments globally without risking tourist wear. Regarding looted or colonially removed artifacts, returning culturally sacred pieces to well-equipped local museums restores rightful heritage while international loan agreements can still foster global scholarship. Meanwhile, virtual reality lets millions 'walk' inside delicate caves or ruins safely.",
      },
      part2: {
        topic: "Describe a historic place or archaeological site you visited or would like to visit.",
        bullets: [
          "What the historic place is and which era it belongs to",
          "What you saw or learned during your visit",
          "Why preserving such sites matters for future generations",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "A historic site that genuinely fascinated me is the ancient hill-settlement of Afrasiyab in Samarkand, which flourished from roughly the sixth century BCE until the Mongol conquest. Walking across the windswept earthen mounds, it is astonishing to realize that bustling workshops, palaces, and water channels once stood right beneath your feet. At the adjacent museum, seeing the famous seventh-century wall frescoes—showing foreign envoys arriving on horses and elephants—brought the cosmopolitan spirit of the Silk Road vividly to life. Protecting such sites is essential so future generations can study authentic physical evidence rather than relying solely on legends.",
      },
      part3: {
        thesis: "Developing modern cities is more important than spending huge sums preserving ancient ruins.",
        for_points: [
          "Growing urban populations urgently need hospitals, schools, clean water, and modern transit.",
          "Restoring crumbling mud-brick or stone monuments is extraordinarily expensive and ongoing.",
          "Strict preservation zones can block new housing or commercial infrastructure in city centers.",
        ],
        against_points: [
          "Historic heritage is irreplaceable; once bulldozed for concrete malls, it is lost forever.",
          "Well-preserved landmarks generate steady cultural tourism revenue that helps fund city services.",
          "Historical continuity gives citizens a shared sense of identity and civic pride.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Balancing urban modernization against heritage preservation is a challenge every historic city faces. Clearly, residents need reliable clinics, transit, and affordable housing—no city should freeze itself as a museum at the expense of living citizens. Yet demolishing irreplaceable archaeological sites for short-term real-estate profits is a false economy, because cultural landmarks attract sustainable tourism and anchor civic identity for centuries. Through thoughtful urban planning—such as routing metro tunnels carefully around sensitive zones and integrating historic courtyards into pedestrian parks—cities can modernize gracefully without erasing their past.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000028",
    part_label: "Full 4-Part Set",
    topic: "Psychology, Stress & Mental Well-Being",
    cue_card_bullets_json: [
      "What caused the stressful period in your life",
      "What practical strategies helped you cope with it",
      "What you learned about managing pressure in the future",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Unwinding with a quiet evening walk, journaling, or a pot of green tea helps me reset mentally after demanding academic days. During my final semester of undergraduate exams, I experienced intense stress while juggling thesis deadlines, part-time tutoring, and scholarship applications simultaneously. For a couple of weeks, constant worry disrupted my sleep and made even minor tasks feel paralyzing. What finally broke the cycle was stepping back to write a realistic priority list, cutting non-essential commitments, and enforcing a strict ten-p.m. screen curfew so my mind could actually rest. Talking openly with a close friend also reminded me that perfectionism was amplifying the pressure unnecessarily. Looking ahead, societies are rightly recognizing that mental well-being deserves the same preventive care as physical health: universities and employers who set realistic workloads, protect after-hours rest, and offer confidential counseling consistently achieve stronger, more sustainable creativity and noticeably lower staff turnover than burnout-driven workplaces.",
    follow_up_questions_json: [
      "What everyday activities help you unwind after a demanding day?",
      "Do you think students today face more stress than previous generations?",
      "How does social media affect young people's self-esteem?",
      "Why is there still stigma around discussing mental health in some communities?",
      "What can universities or employers do to reduce burnout?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "What everyday activities help you unwind after a demanding day?",
          "Do you think students today face more stress than previous generations?",
          "How does social media affect young people's self-esteem?",
        ],
        sample_answers: [
          "Brewing a pot of green tea, going for a slow evening walk without podcasts, or cooking a simple meal lets my brain switch off from analytical mode.",
          "In many ways yes—while older generations faced material hardships, today's students contend with intense academic competition and non-stop digital comparison.",
          "Curated highlight reels can distort reality, making ordinary setbacks feel like personal failures unless users consciously limit passive scrolling.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Quiet Mindfulness by a Lake",
          setting: "A calm wooden dock beside a still mountain lake at sunrise",
          details: [
            "A person sitting quietly with eyes closed, breathing in fresh morning air",
            "Gentle ripples reflecting pine trees and soft golden light",
            "Complete absence of phones, traffic, or urban clutter",
          ],
        },
        picture_b: {
          title: "Overwhelmed Worker Late at Night",
          setting: "A dimly lit home desk cluttered with papers and coffee mugs",
          details: [
            "An office worker rubbing their temples in front of a glowing laptop screen",
            "Sticky notes covering the monitor frame and an alarm clock reading midnight",
            "Slumped posture signaling exhaustion and mental fatigue",
          ],
        },
        comparison_prompt:
          "Compare and contrast the mental states and lifestyle habits depicted in these two scenes.",
        follow_ups: [
          "Why is there still stigma around discussing mental health in some communities?",
          "What can universities or employers do to reduce burnout?",
        ],
        sample_answer:
          "These two photographs present a vivid contrast between restorative calm and chronic burnout. Picture A captures intentional stillness in nature, illustrating how stepping away from screens lowers cortisol and restores emotional balance. Picture B, conversely, depicts late-night overwork, cluttered boundaries, and isolation—habits that quietly erode both judgment and health. Stigma around mental health persists in many communities because emotional struggles are mistakenly equated with personal weakness rather than treatable health challenges. Universities and employers can combat burnout by setting realistic workloads, respecting after-hours rest, and providing confidential counseling services.",
      },
      part2: {
        topic: "Describe a stressful situation you handled and what helped you overcome it.",
        bullets: [
          "What caused the stressful period in your life",
          "What practical strategies helped you cope with it",
          "What you learned about managing pressure in the future",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Last spring, I went through a particularly stressful month when my university thesis deadline collided with two major language exams and a family move. Initially, I tried powering through by sleeping five hours a night and drinking too much coffee, which only worsened my concentration. Realizing that approach was backfiring, I took one quiet evening to map every task onto a calendar, delegated a few errands, and committed to thirty minutes of daily walking no matter how busy I felt. Breaking a vague mountain of worry into small daily steps immediately lowered my anxiety and taught me to spot early burnout signs before they escalate.",
      },
      part3: {
        thesis: "Modern workplaces and schools should prioritize mental well-being over maximum productivity.",
        for_points: [
          "Chronic stress leads to costly sick leave, high staff turnover, and poor decision-making.",
          "Psychologically safe environments actually foster deeper creativity and long-term loyalty.",
          "Human dignity and health are ends in themselves, not mere inputs for corporate output.",
        ],
        against_points: [
          "Competitive global markets demand high efficiency and tight deadlines for businesses to survive.",
          "Academic rigor naturally involves challenging deadlines that prepare students for real-world pressure.",
          "Excessive focus on comfort can sometimes be misused to avoid constructive feedback or accountability.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Setting mental well-being against productivity often rests on a flawed assumption that exhausted people produce better work. In reality, sustainable high performance depends on rested minds: burnout triggers costly errors, absenteeism, and high turnover that hurt organizations far more than reasonable deadlines ever could. Of course, rigor and healthy challenge remain vital in schools and workplaces—resilience grows when people stretch their abilities with proper support. The sweet spot is pairing clear standards with predictable rest, psychological safety, and realistic workloads.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000029",
    part_label: "Full 4-Part Set",
    topic: "Foreign Languages & Multilingualism",
    cue_card_bullets_json: [
      "Which language you studied and why you started",
      "What obstacles you encountered along the way",
      "How speaking more than one language has opened doors for you",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Speaking multiple languages fluently opens academic, professional, and personal doors that no automated translation tool can ever fully replace in daily human life. Learning English to an advanced level has been one of the most rewarding investments of my life. I started in secondary school, motivated initially by wanting to read international science articles without waiting for translations. The hardest obstacle was bridging the gap between textbook grammar and natural spoken fluency—for years, I hesitated to speak aloud for fear of making awkward mistakes. Joining a weekly conversation club and shadowing podcast speakers gradually dissolved that self-consciousness. Today, multilingualism lets me access global scholarship, collaborate with international peers, and appreciate nuances across Uzbek, Russian, and English alike. Even as AI real-time translation tools grow remarkably capable for quick travel logistics, learning foreign languages directly—and protecting regional tongues—builds cognitive flexibility, cultural empathy, and personal trust that no automated earpiece can replicate.",
    follow_up_questions_json: [
      "How many languages can you speak or understand at present?",
      "What is the hardest part of learning a foreign language for you—grammar, vocabulary, or speaking?",
      "Do you think watching films with subtitles helps language learners?",
      "Why should countries still protect regional and minority languages?",
      "Will AI real-time translation tools eventually make learning foreign languages unnecessary?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "How many languages can you speak or understand at present?",
          "What is the hardest part of learning a foreign language for you—grammar, vocabulary, or speaking?",
          "Do you think watching films with subtitles helps language learners?",
        ],
        sample_answers: [
          "I speak Uzbek natively, am fluent in Russian and English, and can read basic Turkish thanks to shared Turkic roots.",
          "Undoubtedly speaking spontaneously under pressure—knowing vocabulary passively on paper is far easier than retrieving exact collocations mid-conversation.",
          "Yes, especially target-language subtitles, because they train your ear to link rapid natural pronunciation with written spelling.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "International Language Exchange Café",
          setting: "A lively café table with notebooks and cups of tea",
          details: [
            "Four young adults from diverse backgrounds laughing and gesturing mid-conversation",
            "Handwritten vocabulary cards and a small phrasebook on the table",
            "Warm, relaxed atmosphere encouraging fearless speaking practice",
          ],
        },
        picture_b: {
          title: "Solo Language App Practice",
          setting: "A quiet living room sofa with a person wearing headphones",
          details: [
            "A learner tapping flashcard prompts on a smartphone language app",
            "Progress streaks and pronunciation waveforms glowing on the screen",
            "A calm, solitary study environment free of social pressure",
          ],
        },
        comparison_prompt:
          "Compare and contrast social language-exchange clubs with solo mobile language apps.",
        follow_ups: [
          "Why should countries still protect regional and minority languages?",
          "Will AI real-time translation tools eventually make learning foreign languages unnecessary?",
        ],
        sample_answer:
          "Both photographs depict motivated language learners, yet they build complementary skills. Picture A shows a social exchange group where learners practice real-time listening, cultural humor, and spontaneous repair—essential for genuine fluency despite initial shyness. Picture B captures solo app study, ideal for drilling vocabulary and grammar conveniently during spare minutes without fear of embarrassment. Protecting regional and minority languages remains vital because each language encodes irreplaceable oral history, ecological knowledge, and community identity. Even as AI translators become remarkably accurate for travel or business logistics, speaking another person's language directly builds human trust and empathy that no earpiece can replicate.",
      },
      part2: {
        topic: "Describe a foreign language you learned and how it has benefited you.",
        bullets: [
          "Which language you studied and why you started",
          "What obstacles you encountered along the way",
          "How speaking more than one language has opened doors for you",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Studying English from middle school through university has transformed both my academic path and personal confidence. I began seriously in ninth grade because I wanted to follow international lectures and read original research instead of relying on delayed summaries. My biggest hurdle was overcoming perfectionism: I understood written articles well, yet froze whenever I tried speaking with native speakers. Consistent practice through debate clubs and recording short daily voice memos eventually broke that barrier. Today, English opens doors to global scholarships, international friendships, and diverse career options—reminding me that patience pays off in language learning.",
      },
      part3: {
        thesis: "Because AI translation is improving rapidly, schools should stop requiring students to learn foreign languages.",
        for_points: [
          "Real-time translation earbuds already handle everyday travel, shopping, and basic business conversations.",
          "School hours freed from mandatory language drills could be redirected to coding, math, or vocational skills.",
          "Many students study a foreign language for years without ever achieving practical fluency.",
        ],
        against_points: [
          "Learning a language builds cognitive flexibility, memory, and cross-cultural empathy beyond mere word conversion.",
          "Trust, humor, and subtle diplomacy in relationships and leadership cannot be outsourced to an algorithm.",
          "Automated translators still struggle with idioms, cultural context, and sensitive negotiations.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "While real-time AI translation is a marvel for tourists and emergency communication, dropping foreign languages from school curricula would be short-sighted. True language learning is not just mechanical word substitution; it trains cognitive flexibility, sharpens listening, and invites students inside another culture's worldview. In diplomacy, medicine, and lasting friendships, speaking directly without a robotic intermediary builds irreplaceable warmth and trust. Rather than abandoning language classes, schools should reform outdated rote-grammar methods toward communicative fluency while welcoming AI tools as helpful study aids.",
      },
    },
  },
  {
    id: "f1040000-0000-4000-8000-000000000030",
    part_label: "Full 4-Part Set",
    topic: "Space Exploration & Future Frontiers",
    cue_card_bullets_json: [
      "What the space mission or astronomical event was",
      "How you followed it and what fascinated you most",
      "Why space exploration continues to inspire humanity",
    ],
    prep_sec: 60,
    speak_sec: 120,
    sample_answer:
      "Space exploration has fascinated humanity for centuries, from Ulugbek's historic astronomical observatory in Samarkand to today's powerful orbital infrared space telescopes. A scientific milestone that genuinely thrilled me was seeing the first deep-field images released by the James Webb Space Telescope. Watching the livestreamed reveal with friends, I was astounded to learn that the tiny patch of sky captured in one frame—no bigger than a grain of sand held at arm's length—contained thousands of ancient galaxies formed shortly after the Big Bang. What fascinated me most was the sheer engineering precision required to unfold a gold-coated mirror a million miles from Earth. Beyond pure cosmic wonder, civilian space research accounts for a tiny fraction of national budgets compared to military defense while yielding practical dividends right here at home, from weather-forecasting satellites and agricultural drought monitoring to water-purification breakthroughs and medical imaging sensors that directly protect human life on Earth.",
    follow_up_questions_json: [
      "Did you ever dream of becoming an astronaut or astronomer as a child?",
      "What kind of space documentaries or sci-fi films do you enjoy?",
      "How do satellites affect everyday life on Earth without us noticing?",
      "Should private billionaires or international public agencies lead space exploration?",
      "Is spending billions on Mars missions justified when poverty exists on Earth?",
    ],
    part_data_json: {
      part1_1: {
        questions: [
          "Did you ever dream of becoming an astronaut or astronomer as a child?",
          "What kind of space documentaries or sci-fi films do you enjoy?",
          "How do satellites affect everyday life on Earth without us noticing?",
        ],
        sample_answers: [
          "Briefly, yes—visiting the Ulugbek Observatory in Samarkand as a child made stargazing feel magical, even though I later chose a more grounded career.",
          "I enjoy science-grounded films like 'The Martian' that highlight problem-solving, teamwork, and realistic physics rather than pure fantasy.",
          "Almost invisibly—GPS navigation, accurate storm warnings, synchronized banking timestamps, and crop-health mapping all depend on orbital satellites.",
        ],
      },
      part1_2: {
        picture_a: {
          title: "Orbital Satellite Launch",
          setting: "A coastal launchpad at dawn with billowing exhaust plumes",
          details: [
            "A tall white rocket ascending into a bright orange morning sky",
            "Telemetry antennas and engineers observing from a distant control tower",
            "Dramatic clouds of steam illuminating the launch complex",
          ],
        },
        picture_b: {
          title: "Ground-Based Radio Telescope Array",
          setting: "A high-altitude desert plateau beneath a starry night sky",
          details: [
            "Dozens of massive white parabolic dishes pointed uniformly upward",
            "The faint band of the Milky Way stretching across a dark, clear sky",
            "Quiet, remote landscape free of city light pollution",
          ],
        },
        comparison_prompt:
          "Compare and contrast launching spacecraft with ground-based astronomical observation.",
        follow_ups: [
          "Should private billionaires or international public agencies lead space exploration?",
          "Is spending billions on Mars missions justified when poverty exists on Earth?",
        ],
        sample_answer:
          "Both photographs capture humanity's quest to understand the cosmos, yet through distinct approaches. Picture A depicts an orbital rocket launch—costly, high-risk, and essential for deploying weather, communications, and Earth-observation satellites. Picture B shows a ground-based radio telescope array, which gathers deep-universe data quietly at a fraction of launch costs while remaining easier to upgrade. Private space companies have dramatically lowered launch expenses through reusable rockets, yet international public agencies remain vital for transparent scientific missions rather than commercial space tourism. Meanwhile, space budgets represent a tiny slice of global spending while driving innovations in solar cells, water recycling, and climate monitoring.",
      },
      part2: {
        topic: "Describe a space mission, astronomical event, or science news story that fascinated you.",
        bullets: [
          "What the space mission or astronomical event was",
          "How you followed it and what fascinated you most",
          "Why space exploration continues to inspire humanity",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "One astronomical milestone that captivated me was the release of the first full-color images from the James Webb Space Telescope. I watched the online briefing live and then spent an hour zooming into high-resolution views of distant nebulae and colliding galaxies. What struck me most was realizing that infrared sensors were peering through cosmic dust to reveal star nurseries and light that began traveling billions of years ago—essentially turning engineering into a time machine. Space exploration continues to inspire humanity because it unites nations around curiosity rather than borders, reminding us how fragile and precious our own blue planet truly is.",
      },
      part3: {
        thesis: "Spending billions on space exploration is irresponsible while urgent poverty and climate crises remain unsolved on Earth.",
        for_points: [
          "Massive public funds used for distant Mars probes could build schools, clinics, and clean water systems today.",
          "Rocket launches consume substantial fuel and contribute to upper-atmosphere emissions.",
          "Commercial space tourism risks widening inequality into an exclusive playground for the ultra-wealthy.",
        ],
        against_points: [
          "Space agencies receive a tiny fraction of national budgets compared to defense or consumer spending.",
          "Earth-observation satellites are indispensable for tracking deforestation, droughts, and disaster relief.",
          "Solving extreme engineering challenges in space regularly produces breakthroughs in water purification, solar power, and medicine.",
        ],
        prep_sec: 60,
        speak_sec: 120,
        sample_answer:
          "Critics of space spending raise a morally compelling question: why look to Mars while millions lack clean water on Earth? Yet the assumption that space budgets are stolen directly from poverty relief rarely holds up—civilian space agencies typically receive well under one percent of national budgets. Crucially, orbital satellites are among our sharpest tools for fighting earthly crises, guiding farmers through droughts, tracking wildfires, and coordinating hurricane rescues. While vanity space tourism warrants skepticism, disciplined public investment in space science consistently pays dividends back on Earth.",
      },
    },
  },
];

