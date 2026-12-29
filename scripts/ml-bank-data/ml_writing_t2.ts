import type { MlWritingPrompt } from "./types.ts";

export const ML_WRITING_T2: MlWritingPrompt[] = [
  {
    id: "f1030000-0000-4000-8000-000000000001",
    task_type: "ml_t2",
    title: "AI Tools in Secondary Schools",
    prompt_text:
      "You are participating in an online education forum. A recent post asks: 'Many high school students now rely on generative AI tools to draft essays and solve homework problems. Should schools ban these tools completely, or teach students how to use them responsibly?' Write an opinion essay for the forum giving your views and supporting reasons.",
    min_words: 180,
    sample_answer:
      "The rapid rise of generative artificial intelligence has sparked fierce debate in education. While some educators advocate an outright ban to protect academic integrity, I firmly believe schools should integrate AI literacy into the curriculum rather than prohibit it.\n\nBanning AI tools is both impractical and shortsighted. Students already have unrestricted access to these technologies on their personal devices outside school hours, making enforcement nearly impossible. More importantly, future workplaces will expect graduates to collaborate effectively with automated systems. Denying young people supervised exposure at school leaves them unprepared for modern professional realities.\n\nInstead, teachers should redesign assessments to emphasize critical thinking, oral defense, and process-based writing. When students learn how to fact-check AI outputs, identify algorithmic bias, and refine prompts ethically, technology becomes a catalyst for deeper learning rather than a shortcut. Schools can also establish clear citation rules so that AI functions like a digital tutor or brainstorming partner rather than an uncredited ghostwriter.\n\nIn conclusion, prohibition only drives misuse underground. By teaching responsible, transparent engagement with AI, schools can uphold rigorous academic standards while equipping students with essential skills for an evolving digital economy.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear thesis statement addressing whether to ban or integrate AI",
        "Two developed body paragraphs with practical educational reasoning",
        "Cohesive C1 linking devices and formal-to-neutral blog register",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000002",
    task_type: "ml_t2",
    title: "Remote Work vs. Office Attendance",
    prompt_text:
      "On a career discussion blog, a reader wrote: 'Even though remote work proved successful for many companies, employers are increasingly demanding a full return to the office. Is in-person attendance necessary for productivity and team spirit, or should hybrid work become the permanent standard?' Write an essay sharing your opinion for the blog.",
    min_words: 180,
    sample_answer:
      "The debate over whether employees belong in traditional offices or can thrive remotely remains one of the defining workplace questions of our era. In my view, a structured hybrid model offers far greater benefits than either rigid office mandates or permanent isolation.\n\nAdmittedly, physical workplaces foster spontaneous collaboration and mentorship that video calls struggle to replicate. Junior staff, in particular, often absorb unwritten professional norms by observing experienced colleagues in person. Periodic face-to-face meetings also strengthen trust and prevent misunderstandings across departments.\n\nHowever, forcing employees to commute five days a week ignores substantial gains in autonomy and focus. Many knowledge workers report higher productivity at home, where open-plan office noise and frequent interruptions are absent. Eliminating daily transit also saves hours of personal time, reduces urban traffic congestion, and allows companies to recruit talent beyond their immediate geographic area. A balanced schedule—such as three collaborative office days and two remote focus days—captures the strengths of both environments.\n\nUltimately, effective management relies on measurable outcomes rather than physical presence. By adopting flexible hybrid policies, organizations can sustain strong team culture while respecting employee well-being and modern work realities.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Balanced concession acknowledging office mentorship benefits",
        "Clear preference for a structured hybrid model with concrete examples",
        "Consistent paragraphing and advanced workplace vocabulary",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000003",
    task_type: "ml_t2",
    title: "Investing in Public Transport",
    prompt_text:
      "A city lifestyle forum recently posted this question: 'Traffic congestion and air pollution are worsening in major cities. Some argue that governments should make public transport completely free, while others say ticket revenue is needed to improve service quality. What is your opinion?' Write a well-structured essay for the forum.",
    min_words: 180,
    sample_answer:
      "Urban gridlock and deteriorating air quality have prompted many municipalities to rethink how public transit is funded. Although fare-free transport sounds appealing as a way to attract drivers out of private cars, I believe heavily subsidized, reliable service is more effective than eliminating fares altogether.\n\nZero-fare policies can inadvertently strain municipal budgets without solving the core reasons people avoid buses and trains. Commuters rarely abandon their cars merely to save a modest ticket price; instead, they prioritize punctuality, safety, and route coverage. If removing ticket revenue forces transit agencies to delay fleet upgrades or cut off-peak routes, overall ridership may actually stagnate or decline.\n\nBy contrast, keeping fares affordable while investing ticket income into faster metro lines, dedicated bus lanes, and electric vehicles delivers tangible improvements. Targeted discounts or free passes can still be reserved for students, pensioners, and low-income residents, ensuring social equity without depriving the system of vital maintenance funds. When public transit becomes cleaner and faster than driving, car owners switch willingly.\n\nIn summary, quality and convenience matter more than zero cost. Strategic subsidies combined with modest, reinvested fares offer the most sustainable path toward greener, less congested cities.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Direct evaluation of both free fares and service-quality investment",
        "Nuanced policy compromise for vulnerable groups",
        "Precise urban-planning lexis and logical progression",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000004",
    task_type: "ml_t2",
    title: "Youth Entrepreneurship Before University",
    prompt_text:
      "You saw the following prompt on a youth entrepreneurship blog: 'More young people are launching small online businesses straight after school instead of entering university immediately. Do you think starting a business early is a wise alternative to higher education, or is a degree still essential?' Write an opinion essay responding to this post.",
    min_words: 180,
    sample_answer:
      "With e-commerce platforms and digital marketing tools widely accessible, launching a startup straight out of high school has never been easier. While early entrepreneurship offers invaluable hands-on experience, I contend that higher education remains a crucial foundation for long-term resilience.\n\nRunning a small venture at eighteen certainly accelerates practical maturity. Young founders learn budgeting, customer negotiation, and time management far faster than students who only study theory. Even if an early business fails, the lessons gained from real market feedback often build confidence and adaptability.\n\nNevertheless, bypassing university entirely carries significant risks. Rapidly growing businesses eventually demand deeper expertise in finance, law, data analysis, or engineering—areas where structured academic training provides a decisive edge. Moreover, university campuses offer more than lectures; they connect aspiring entrepreneurs with mentors, research laboratories, and diverse peers who often become future co-founders. Without formal credentials, young people whose ventures stall may also face limited fallback options in competitive job markets.\n\nTherefore, the wisest path is not an either-or choice. Young people can test small entrepreneurial ideas while pursuing a degree, combining academic depth with real-world initiative to secure sustainable success.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear stance weighing hands-on startup skills against degree value",
        "Well-illustrated arguments covering both opportunity and risk",
        "Cohesive conclusion synthesizing a practical middle ground",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000005",
    task_type: "ml_t2",
    title: "Regulating Teen Social Media Use",
    prompt_text:
      "An online parenting and technology forum asks: 'Several countries are considering strict age limits and algorithm restrictions on social media for teenagers under sixteen. Should governments regulate teen social media use, or should families alone set digital boundaries?' Write an opinion essay for the forum.",
    min_words: 180,
    sample_answer:
      "Growing evidence linking excessive social media use to adolescent anxiety and sleep deprivation has intensified calls for state intervention. Although parents undoubtedly play the primary role in guiding children, I believe government regulation of platform design is both justified and necessary.\n\nRelying solely on household rules places an unfair burden on families. Modern social media platforms employ sophisticated algorithms engineered to maximize screen time through endless scrolling and targeted notifications. Even attentive parents struggle to monitor devices constantly, especially when peer pressure makes opting out socially isolating for teenagers.\n\nTargeted legislation can address these structural pressures without censoring healthy online expression. Governments can require platforms to disable addictive autoplay features for minors, enforce stricter data-privacy defaults, and verify age more reliably. Similar to safety standards for toys or nutritional labeling on food, such rules create a safer baseline environment. Families can then focus on meaningful conversations about digital citizenship, empathy, and balanced daily routines.\n\nIn conclusion, protecting young minds in the digital age requires shared responsibility. Sensible regulation of tech companies empowers parents rather than replacing them, ensuring teenagers enjoy online connection without sacrificing mental well-being.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Persuasive argument distinguishing platform design from family discipline",
        "Effective analogy supporting regulatory standards",
        "Accurate C1 vocabulary related to digital well-being",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000006",
    task_type: "ml_t2",
    title: "Banning Single-Use Plastics",
    prompt_text:
      "A sustainability blog posted the following topic: 'Supermarkets and cafes still rely heavily on disposable plastic packaging. Should governments ban single-use plastics immediately, or focus on consumer education and recycling incentives?' Share your opinion in a forum essay.",
    min_words: 180,
    sample_answer:
      "Plastic waste continues to clog waterways and threaten marine wildlife, prompting fierce debate over the fastest way to curb disposable packaging. In my opinion, phased legal bans on unnecessary single-use plastics are far more effective than relying on voluntary recycling alone.\n\nDecades of awareness campaigns have shown that goodwill rarely changes convenience-driven habits at scale. Moreover, municipal recycling systems cannot process most thin films, mixed-material cups, and contaminated food wrappers, meaning much of what consumers sort diligently still ends up in landfills or incinerators. Placing the entire responsibility on individual shoppers ignores how retail supply chains shape everyday choices.\n\nBy contrast, clear legislation compels manufacturers and supermarkets to innovate quickly. When plastic bags, straws, and foam containers are restricted, businesses rapidly adopt reusable containers, sturdy paper alternatives, or deposit-return schemes. Of course, bans should be introduced gradually alongside affordable substitutes so small neighborhood vendors are not penalized unfairly. Essential medical plastics must also remain exempt for strict hygiene reasons.\n\nUltimately, structural problems demand structural solutions. Combining decisive bans on non-essential disposables with ongoing public education will reduce environmental waste far more reliably than recycling appeals alone.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear critique of relying solely on consumer recycling",
        "Practical caveats regarding phased bans and medical exemptions",
        "Strong cause-and-effect linking and formal tone",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000007",
    task_type: "ml_t2",
    title: "Urban Parks vs. Housing Development",
    prompt_text:
      "On a local community forum, residents are discussing: 'As our city population grows, developers want to build apartment blocks on underused green spaces. Should cities protect every urban park, or sacrifice some parkland to ease the housing shortage?' Write an opinion essay for the discussion.",
    min_words: 180,
    sample_answer:
      "Rapid urbanization has created a painful dilemma in many growing cities: how to house newcomers affordably without eroding the green spaces that make neighborhoods livable. While expanding housing supply is urgent, I strongly believe cities must protect existing parks and build upward on previously developed land instead.\n\nSacrificing urban parkland offers only temporary relief at a permanent ecological cost. Trees and open lawns absorb stormwater, cool densely paved streets during heatwaves, and provide free recreational spaces for families who cannot afford private gardens. Once a park is paved over for apartments, it is almost impossible to restore, leaving future generations with hotter, more crowded neighborhoods.\n\nFortunately, housing shortages can be addressed without destroying nature. Municipalities can rezone underused industrial sites, vacant parking lots, and low-rise commercial corridors for medium- and high-density residential buildings. Encouraging mixed-use development near transit stations accommodates far more residents per hectare while preserving vital green lungs across the city.\n\nIn short, housing and nature need not be treated as enemies. By prioritizing smart urban infill over parkland conversion, cities can grow sustainably and safeguard residents' long-term physical and mental health.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear position defending urban parks with ecological and social reasons",
        "Constructive alternative solutions such as brownfield infill",
        "Natural C1 collocations and cohesive paragraph transitions",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000008",
    task_type: "ml_t2",
    title: "Digital E-Books vs. Printed Books",
    prompt_text:
      "A book lovers' blog asks: 'With e-readers, tablets, and audiobooks becoming cheaper and more convenient, some predict printed books will soon disappear from schools and homes. Do digital formats offer a better reading experience, or do printed books still hold irreplaceable value?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Digital reading formats have transformed how people access literature, sparking widespread speculation about the future of traditional print. Although e-books and audiobooks offer unmatched portability, I believe printed books retain distinct cognitive and cultural advantages that ensure their long-term survival.\n\nDigital formats undeniably excel in everyday convenience. Travelers can carry hundreds of novels on a single lightweight device, university students can search dense textbooks instantaneously, and adjustable fonts make reading more accessible for people with visual impairments. Audiobooks also enable busy commuters to enjoy complex stories while exercising or riding public transit.\n\nNevertheless, research consistently suggests that paper fosters deeper comprehension, especially for demanding academic texts. Turning physical pages creates spatial memory cues that help readers recall key arguments and locate passages effortlessly. Furthermore, printed books eliminate harsh screen glare and distracting pop-up notifications, encouraging sustained concentration. Beyond cognition, physical books carry genuine emotional warmth—lined shelves invite curiosity at home, and handwritten margins preserve personal reflections across decades.\n\nIn conclusion, digital and printed media complement rather than replace each other. While screens serve speed and convenience brilliantly, paper remains irreplaceable for deep focus, reflection, and tactile enjoyment.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Fair recognition of digital accessibility and portability",
        "Evidence-based defense of print for comprehension and focus",
        "Expressive yet controlled blog-essay style",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000009",
    task_type: "ml_t2",
    title: "Taking a Gap Year Before University",
    prompt_text:
      "On a student advice forum, a school leaver asks: 'I am considering taking a gap year to work and travel before starting university, but my parents worry I will lose academic momentum. Is a gap year beneficial for young adults, or is it better to enter university straight away?' Write an essay sharing your view.",
    min_words: 180,
    sample_answer:
      "Deciding whether to transition directly from secondary school to university or pause for a gap year is a pivotal choice for many young adults. Provided the year is thoughtfully structured, I believe taking time off before higher education brings substantial personal and academic rewards.\n\nMany students enter university exhausted from years of exam preparation and uncertain about their career direction. A purposeful gap year—spent working, volunteering, or learning a language abroad—allows young people to recover from burnout and gain financial independence. Experiencing real workplace expectations often clarifies which degree genuinely aligns with their interests, reducing costly major switches later on.\n\nCritics rightly warn that an aimless year spent drifting online can erode study habits. However, this risk is easily avoided by setting concrete goals before leaving school, such as securing an internship, saving a set amount of money, or completing a community project. Admissions officers frequently note that gap-year students arrive on campus more focused, self-reliant, and engaged in class discussions.\n\nUltimately, a gap year is neither a delay nor a guaranteed advantage on its own. When planned with clear purpose, it transforms hesitant school leavers into motivated, mature university students.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Conditional thesis emphasizing structured planning",
        "Direct rebuttal of the 'lost momentum' concern",
        "Smooth transitions and natural academic-advisory tone",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000010",
    task_type: "ml_t2",
    title: "Moving Toward a Cashless Society",
    prompt_text:
      "A personal finance blog posted this debate: 'Mobile wallets and contactless cards are rapidly replacing banknotes and coins. Would a completely cashless society make life safer and more efficient, or does eliminating physical cash create serious risks?' Write an opinion essay for the blog.",
    min_words: 180,
    sample_answer:
      "Digital payment systems have revolutionized everyday commerce, leading some economists to envision a future entirely free of banknotes. While electronic transactions offer undeniable speed and transparency, I argue that abolishing physical cash altogether would create unacceptable social and technical vulnerabilities.\n\nAdmittedly, cashless economies streamline daily life. Shoppers avoid counting change, small merchants spend less time managing safes, and electronic records make tax evasion and money laundering harder to conceal. In urban centers with reliable internet, mobile payments have become second nature for younger generations.\n\nHowever, eliminating cash completely would marginalize vulnerable citizens. Elderly residents, low-income households without bank accounts, and rural communities with unstable connectivity still depend on physical currency for basic purchases. Moreover, a fully digital system is fragile: power blackouts, cyberattacks, or banking software outages could instantly halt commerce across an entire region. Cash also preserves privacy in lawful everyday transactions and helps many people budget tangibly when money feels real in their hands.\n\nIn conclusion, societies should embrace digital convenience without outlawing banknotes. Maintaining cash as a reliable backup ensures financial inclusion, personal privacy, and resilience during technological disruptions.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear distinction between digital efficiency and total cash abolition",
        "Strong points on inclusion, privacy, and infrastructure resilience",
        "Cohesive C1 sentence variety",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000011",
    task_type: "ml_t2",
    title: "Bilingual Education in Primary Schools",
    prompt_text:
      "An educational policy forum asks: 'Some educators advocate teaching core subjects like science and mathematics in two languages from primary school, while others worry this slows down subject mastery in the mother tongue. Should primary schools adopt bilingual education?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "In an increasingly interconnected world, parents and policymakers frequently debate the ideal age to introduce bilingual instruction. Although teaching complex subjects in a second language requires careful pacing, I believe well-designed bilingual primary programs deliver lasting cognitive and economic advantages.\n\nYoung children possess remarkable linguistic flexibility, enabling them to absorb pronunciation and grammar naturally without the self-consciousness that often hinders older learners. Beyond communication skills, bilingualism strengthens executive functions such as attention control, problem-solving, and mental adaptability. When pupils encounter concepts in two languages, they often develop a deeper grasp of meaning rather than merely memorizing fixed terms.\n\nNevertheless, poorly implemented programs can indeed confuse children if teachers lack fluency or if the native language is neglected. To prevent academic gaps, schools should ensure strong literacy in the mother tongue during the earliest grades while gradually introducing a second language through interactive subjects like art, geography, or elementary science. Ongoing teacher training and appropriate bilingual textbooks are equally essential.\n\nIn summary, bilingual education succeeds when quality comes before speed. With proper support, primary schools can nurture confident global citizens without compromising foundational subject knowledge.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Well-reasoned support for early bilingualism grounded in cognitive benefits",
        "Practical safeguards protecting mother-tongue literacy",
        "Clear four-paragraph essay architecture",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000012",
    task_type: "ml_t2",
    title: "The Four-Day Workweek",
    prompt_text:
      "A business opinion blog recently asked readers: 'Pilot trials of a four-day workweek with no reduction in pay have reported happier staff and steady output. Should companies adopt a four-day week permanently, or is it unrealistic for most industries?' Write an essay giving your opinion.",
    min_words: 180,
    sample_answer:
      "As burnout rates climb across modern economies, the four-day workweek has emerged as an intriguing alternative to traditional schedules. In my view, shorter workweeks can boost productivity and morale in many sectors, though universal adoption requires flexible adaptation rather than a one-size-fits-all mandate.\n\nTrials in office-based industries demonstrate that employees often accomplish just as much in thirty-two focused hours as in forty. Knowing they have an extra day off motivates teams to eliminate pointless meetings, curb procrastination, and streamline workflows. Healthier, well-rested workers also take fewer sick days and remain loyal to their employers, saving companies substantial recruitment costs.\n\nHowever, applying this model identically to hospitals, retail stores, or manufacturing plants poses genuine challenges. Customer-facing and round-the-clock services cannot simply close for three days without inconveniencing the public or hiring additional staff, which smaller businesses may struggle to afford. In such sectors, staggered four-day shifts or compressed schedules offer a more realistic compromise than simultaneous closures.\n\nUltimately, the four-day week is a promising reform rather than a universal formula. Companies that tailor shorter hours to their operational needs can achieve both higher well-being and sustainable performance.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Balanced analysis contrasting office sectors with essential services",
        "Concrete operational examples (staggered shifts, fewer meetings)",
        "Cohesive discourse markers and concise conclusion",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000013",
    task_type: "ml_t2",
    title: "Electric Scooters in City Centers",
    prompt_text:
      "On a municipal transport forum, citizens are debating: 'Shared electric scooters have become popular for short trips, yet pedestrians complain about reckless riding and cluttered pavements. Should cities ban rental e-scooters or regulate them more strictly?' Write an opinion essay for the forum.",
    min_words: 180,
    sample_answer:
      "Rental electric scooters have rapidly reshaped short-distance urban travel, yet their sudden arrival has frustrated many pedestrians. Rather than banning e-scooters outright, I believe cities should enforce strict safety regulations and build dedicated infrastructure to integrate them responsibly.\n\nProhibiting e-scooters would discard a genuinely useful clean-mobility option. For commuters covering the final kilometer between a metro station and home, scooters reduce reliance on short car rides and taxis, helping ease traffic and emissions. Banning them simply pushes travelers back toward more polluting alternatives.\n\nAt the same time, current laissez-faire conditions on crowded sidewalks are unacceptable. Municipalities must mandate speed limiters in pedestrian zones, require riders to park exclusively in marked bays, and penalize underage or tandem riding through app-based verification. Expanding protected bike-and-scooter lanes physically separates fast-moving riders from walkers, eliminating most collision risks. Private operators who fail to clear improperly parked scooters promptly should face fines or license revocation.\n\nIn conclusion, poor behavior stems from weak rules rather than the technology itself. Firm enforcement paired with designated lanes allows cities to enjoy convenient micro-mobility while keeping pavements safe and accessible for everyone.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear preference for strict regulation over an outright ban",
        "Specific, actionable municipal measures",
        "Effective contrast and problem-solution structure",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000014",
    task_type: "ml_t2",
    title: "Mandatory Financial Literacy in High School",
    prompt_text:
      "A youth education blog asks: 'Many young adults leave school knowing advanced mathematics yet struggling to manage a budget, understand loans, or avoid online scams. Should financial literacy be a mandatory high school subject?' Write an opinion essay responding to this question.",
    min_words: 180,
    sample_answer:
      "Every year, millions of school leavers enter adulthood unprepared for routine financial decisions that profoundly affect their stability. I strongly believe that practical financial literacy should be a compulsory subject in all secondary schools.\n\nModern young people encounter complex financial products earlier than previous generations. Buy-now-pay-later apps, student loans, credit cards, and targeted online investment schemes can trap inexperienced consumers in years of avoidable debt. While academic subjects develop analytical thinking, few curricula explicitly teach how compound interest, taxes, insurance, or emergency savings work in everyday life.\n\nOpponents sometimes argue that money management should be taught at home or that school timetables are already overcrowded. Yet relying on families perpetuates inequality, since parents themselves may lack accurate financial knowledge or feel uncomfortable discussing debt. Schools do not need to invent an entirely separate department; practical budgeting and consumer-protection modules can be integrated into existing mathematics or social-studies lessons.\n\nIn conclusion, equipping teenagers to manage money wisely is just as vital as preparing them for exams. Mandatory financial education empowers young adults to make informed choices, resist scams, and build secure futures.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Compelling rationale grounded in modern digital finance risks",
        "Direct refutation of timetable and family-responsibility objections",
        "Clear, persuasive C1 register",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000015",
    task_type: "ml_t2",
    title: "Fast Fashion vs. Sustainable Clothing",
    prompt_text:
      "A lifestyle and ethics forum posted: 'Ultra-cheap fast fashion allows young consumers to refresh their wardrobes constantly, but at a severe environmental and labor cost. How can society best reduce fast-fashion waste—through consumer boycotts or stricter industry laws?' Write your opinion essay.",
    min_words: 180,
    sample_answer:
      "The explosion of ultra-cheap online clothing brands has turned garments into near-disposable items, generating mountains of textile waste. While mindful consumer choices matter, I am convinced that meaningful reform requires strict government regulation of the fashion industry rather than relying solely on shopper boycotts.\n\nIndividual consumers face powerful economic and psychological barriers to ethical shopping. Sustainable brands often cost several times more than fast-fashion alternatives, making them unaffordable for students and low-income families. Furthermore, constant social-media trend cycles and opaque supply chains make it difficult for ordinary buyers to verify which companies genuinely pay fair wages or use eco-friendly dyes.\n\nLegislation, by contrast, establishes a level playing field. Governments can ban the destruction of unsold inventory, enforce mandatory supply-chain transparency, and require manufacturers to fund textile recycling programs. Setting minimum durability standards and penalizing misleading 'green' marketing claims also steers companies away from disposable production models. Consumers can still reinforce these laws by buying secondhand, repairing worn clothes, and favoring timeless quality.\n\nUltimately, lasting sustainability cannot rest on individual guilt alone. Binding industry rules paired with conscious consumer habits offer the most reliable path toward ethical fashion.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Nuanced view on affordability barriers facing young shoppers",
        "Concrete policy proposals for supply-chain accountability",
        "Strong cohesion and precise environmental vocabulary",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000016",
    task_type: "ml_t2",
    title: "Online Degrees vs. Campus Universities",
    prompt_text:
      "An international student forum asks: 'Accredited online university degrees are now widely available at lower tuition fees than traditional campus programs. Will online degrees eventually become equal to on-campus education, or do physical universities offer irreplaceable benefits?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Higher education is undergoing a major transformation as respected universities expand fully online degree programs. Although virtual degrees dramatically widen access to specialized knowledge, I believe traditional campus study still offers irreplaceable interpersonal and practical advantages.\n\nOnline education excels at flexibility and affordability. Working professionals, parents, and students in remote regions can attend lectures from top institutions without relocating or paying steep urban accommodation costs. Recorded seminars and structured digital discussion boards also allow learners to review complex material at their own pace.\n\nNevertheless, university life encompasses far more than absorbing lecture slides on a laptop. Disciplines such as chemistry, medicine, and mechanical engineering demand hands-on laboratory equipment and supervised clinical practice that screens cannot replicate. Equally important is the informal social learning that occurs on campus: debating peers after class, joining student clubs, and building lifelong professional networks. Studying solely from a bedroom can feel deeply isolating, testing motivation even for disciplined learners.\n\nIn conclusion, online degrees are a valuable complement that democratizes education, particularly for mature students. Yet for comprehensive personal growth, collaborative research, and practical training, physical university campuses will remain unmatched.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Balanced comparison of accessibility vs. hands-on campus life",
        "Specific subject examples (labs, clinical practice)",
        "Well-paced C1 prose with natural transitions",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000017",
    task_type: "ml_t2",
    title: "Educational Video Games in Classrooms",
    prompt_text:
      "A teachers' forum is discussing: 'Some educators use gamified apps and educational video games to teach history, coding, and languages, while critics claim games trivialize learning and shorten attention spans. Should schools embrace game-based learning?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Integrating video games and gamified platforms into school lessons has sparked lively debate among educators and parents alike. In my opinion, thoughtfully chosen educational games can powerfully enhance student motivation and comprehension when used to supplement, rather than replace, traditional instruction.\n\nWell-designed games turn passive memorization into active problem-solving. Language apps that reward daily streaks encourage consistent practice, while historical or economic simulations let pupils test strategic decisions and observe their consequences firsthand. Instant feedback allows learners to correct mistakes privately without the embarrassment of failing in front of peers, building confidence among quieter students.\n\nHowever, critics rightly caution against overusing points, digital badges, and flashing rewards. If every classroom task becomes a competition for virtual prizes, students may lose patience for slow, unglamorous work such as reading long novels or writing extended analytical essays. Teachers must therefore select games with clear pedagogical goals, limit screen duration, and follow gameplay with structured group reflection.\n\nUltimately, game-based learning is a tool whose value depends entirely on instructional design. Used selectively alongside rigorous reading and discussion, it can make challenging subjects both engaging and memorable.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear distinction between active simulation and superficial rewards",
        "Balanced acknowledgment of attention-span concerns",
        "Cohesive argumentation and accurate educational lexis",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000018",
    task_type: "ml_t2",
    title: "Mandatory Volunteering for Students",
    prompt_text:
      "On a civic engagement blog, a reader asks: 'Some high schools require students to complete forty hours of unpaid community service before graduating. Does mandatory volunteering build genuine civic responsibility, or does forcing students to volunteer defeat its purpose?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Requiring secondary students to complete community service hours has become a popular graduation policy in many school districts. Although critics argue that forced kindness is a contradiction in terms, I believe mandatory service programs introduce young people to civic life in ways that often spark lasting commitment.\n\nWithout a formal requirement, many teenagers never step outside their familiar social circles to witness local needs. Assisting at a neighborhood library, planting trees, or tutoring younger pupils builds empathy and practical teamwork skills that classroom textbooks rarely cultivate. Even students who initially participate only to earn credit frequently discover unexpected satisfaction and continue helping afterward.\n\nThat said, poorly organized programs can indeed breed resentment. If schools treat service merely as a bureaucratic checkbox, or fail to accommodate students who already work part-time to support their families, the requirement feels punitive. Offering diverse, flexible placements—and allowing students to propose projects aligned with their own interests—ensures the experience feels meaningful rather than coercive.\n\nIn conclusion, structured encouragement is often the gateway to voluntary habit. When thoughtfully managed, school service requirements nurture active, compassionate citizens.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Thoughtful engagement with the paradox of 'mandatory volunteering'",
        "Fair consideration of working students and flexible placement options",
        "Crisp C1 phrasing and clear paragraph unity",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000019",
    task_type: "ml_t2",
    title: "Food Delivery Apps and Home Cooking",
    prompt_text:
      "A health and culture forum asks: 'On-demand food delivery apps have made ordering restaurant meals effortless, but fewer young people are cooking at home. Is the rise of delivery culture a harmless convenience, or a worrying trend for health and budgets?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Within a single decade, smartphone delivery apps have turned restaurant meals from an occasional treat into a daily routine for millions of urban residents. While these platforms offer welcome convenience during hectic weeks, I believe overreliance on delivery culture poses serious drawbacks for personal health, finances, and social traditions.\n\nConvenience is undeniably the main appeal. Busy professionals, students preparing for exams, and tired parents appreciate having hot food arrive at their door in thirty minutes. Delivery platforms also help independent neighborhood restaurants reach wider audiences without hiring their own drivers.\n\nNevertheless, frequent takeout carries hidden costs. Restaurant meals typically contain far more salt, sugar, and oil than home-cooked dishes, contributing to weight gain and long-term health issues. Financially, service fees and markups quietly drain young adults' monthly budgets, money that could otherwise go toward savings. Beyond nutrition and cost, cooking at home teaches self-reliance and preserves cultural recipes shared across generations around the family table.\n\nIn summary, delivery apps work best as an occasional convenience rather than a lifestyle default. Reclaiming simple home cooking protects both physical well-being and household finances.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Multi-dimensional critique covering health, budget, and culinary heritage",
        "Balanced recognition of convenience and local restaurant reach",
        "Natural blog-essay tone with strong topic sentences",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000020",
    task_type: "ml_t2",
    title: "Preserving Local Languages in a Global World",
    prompt_text:
      "On a cultural heritage forum, members are discussing: 'As English dominates global business, science, and the internet, some fear regional and national languages are losing prestige among youth. How important is it to actively protect local languages alongside learning global ones?' Write an essay.",
    min_words: 180,
    sample_answer:
      "Globalization and digital media have elevated English into an indispensable bridge for international commerce, diplomacy, and scientific research. While mastering a global language opens vast opportunities, I firmly believe societies must invest equally in preserving and modernizing their local languages.\n\nA language is never merely a neutral tool for exchanging data; it embodies centuries of poetry, humor, historical memory, and community identity. When young people abandon their mother tongue in professional or creative spaces, subtle cultural nuances gradually disappear, creating an unnecessary gap between generations. Thriving national languages anchor citizens in a shared sense of belonging even as they engage globally.\n\nProtecting local languages does not require rejecting international communication. Instead, governments and educators can promote genuine multilingualism by funding high-quality local-language digital content, localized software interfaces, modern scientific terminology, and contemporary literature. When teenagers see their native language used confidently in technology, popular podcasts, and modern cinema, they view it as vibrant and relevant rather than outdated.\n\nIn conclusion, linguistic diversity and global integration reinforce rather than oppose each other. Supporting local languages alongside international ones enriches both cultural heritage and meaningful global dialogue.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Strong cultural argument connecting language to identity and modernity",
        "Concrete modernization strategies (tech interfaces, podcasts, cinema)",
        "Elevated C1 vocabulary and cohesive flow",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000021",
    task_type: "ml_t2",
    title: "Car-Free City Centers",
    prompt_text:
      "A city planning blog asks: 'Several historic cities have banned private cars from their central districts to create pedestrian plazas, though some shopkeepers worry about losing customers. Should city centers be closed to private vehicles?' Write an opinion essay sharing your perspective.",
    min_words: 180,
    sample_answer:
      "Reclaiming historic downtown streets from private automobiles has become one of the boldest trends in modern urban planning. Despite understandable anxieties among some small business owners, I strongly support pedestrianizing city centers, provided accessible transit alternatives are firmly in place.\n\nRemoving private cars transforms congested, noisy districts into vibrant, welcoming public spaces. Cleaner air and quieter streets encourage residents and tourists to linger, walk safely, and dine outdoors. Contrary to initial fears, studies from pedestrianized European and Asian cities repeatedly show that retail foot traffic often increases once wider sidewalks and public plazas replace rows of parked cars.\n\nOf course, abrupt street closures without careful planning can cause genuine hardship. Elderly visitors, people with mobility impairments, and delivery vans supplying local shops still require practical, reliable access. Cities can resolve these concerns by allowing scheduled early-morning deliveries, operating frequent electric shuttle buses around the perimeter, and ensuring smooth, step-free pavements.\n\nUltimately, city centers belong to people rather than parked metal. With thoughtful transit links and well-managed delivery windows, car-free districts foster healthier communities, stronger local commerce, and more memorable urban life.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Direct response to shopkeeper concerns with urban evidence",
        "Practical exemptions for accessibility and morning deliveries",
        "Vivid yet formal C1 writing style",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000022",
    task_type: "ml_t2",
    title: "Mental Health Days for Students and Staff",
    prompt_text:
      "On a workplace and study forum, a user posted: 'A growing number of schools and companies now allow a limited number of excused mental health days without requiring a doctor's note. Is this a progressive step toward well-being, or could the policy be easily abused?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Recognizing psychological well-being as equal in importance to physical health has led some progressive institutions to introduce dedicated mental health days. In my view, offering a modest number of self-declared rest days is a compassionate, practical policy whose benefits far outweigh minor risks of misuse.\n\nChronic stress rarely announces itself with a high fever, yet prolonged exhaustion severely impairs concentration, sound judgment, and physical immunity. Allowing a student or employee to take an occasional restorative day before reaching total burnout prevents far longer absences later in the year. Removing the requirement for an official clinic visit also avoids overwhelming busy doctors with routine stress notes.\n\nSkeptics worry that some individuals might treat mental health days as extra unscheduled holidays. While isolated abuse is certainly possible, capping such leave at two or three days per term or year keeps expectations transparent. In truth, organizations that trust their members typically foster higher honesty, accountability, and loyalty than workplaces governed by rigid suspicion.\n\nIn conclusion, treating mental fatigue proactively strengthens both human welfare and long-term productivity. Clear limits paired with institutional trust make mental health days a sensible modern standard.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear thesis defending mental health days with sensible caps",
        "Practical point on reducing unnecessary clinic burden",
        "Cohesive, empathetic, and analytical register",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000023",
    task_type: "ml_t2",
    title: "Transparency in Influencer Marketing",
    prompt_text:
      "A media literacy forum asks: 'Social media influencers regularly promote skincare, gadgets, and financial apps to young followers without always stating they are being paid. Should strict disclosure laws and penalties apply to online influencers just like traditional advertisers?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Influencer marketing has steadily blurred the boundary between authentic personal recommendations and paid commercial advertising. Because young social media audiences often view favorite creators as trusted friends, I firmly believe influencers should face strict legal disclosure rules comparable to traditional media outlets.\n\nWhen a television commercial airs, viewers instinctively recognize its persuasive commercial intent. By contrast, a casual video recorded in a creator's bedroom disguises paid sponsorship as spontaneous, disinterested enthusiasm. Without clear labels, followers—especially impressionable teenagers—may purchase ineffective beauty products, dubious supplements, or risky financial services believing the endorsement is purely objective.\n\nEnforcing clear advertising rules protects consumers without stifling creative freedom. Regulators and platforms can require prominent, unambiguous tags such as 'Paid Partnership' at the very start of posts and short videos, backed by meaningful financial fines for repeat offenders. Honest creators actually benefit from transparency too, since clear disclosure builds lasting credibility with audiences who value personal integrity over hidden deals.\n\nIn summary, online influence carries real commercial responsibility. Applying consistent advertising standards to social media ensures fair market competition and empowers young consumers to evaluate sponsored content critically.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Sharp contrast between traditional ads and parasocial influencer trust",
        "Clear regulatory and platform-level remedies",
        "Accurate media-literacy vocabulary",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000024",
    task_type: "ml_t2",
    title: "Subsidizing Household Solar Energy",
    prompt_text:
      "An energy and environment blog asks: 'Installing rooftop solar panels remains expensive for ordinary families, even in sunny regions. Should governments use public funds to subsidize household solar panels, or invest only in large utility-scale power plants?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Transitioning away from fossil fuels requires massive investment in renewable electricity, yet policymakers frequently disagree on where public funds achieve the greatest impact. In my opinion, governments should support both utility-scale solar farms and targeted subsidies for household rooftops.\n\nLarge solar plants undeniably generate electricity at lower cost per megawatt than individual home installations. However, relying exclusively on distant power stations leaves communities vulnerable to grid bottlenecks and long-distance transmission losses. Rooftop panels generate clean power directly where it is consumed, easing peak daytime demand on aging local transformers during scorching summer afternoons.\n\nBecause steep upfront installation costs deter middle- and low-income families, smart public support is essential. Rather than offering flat rebates that mainly benefit wealthy homeowners, governments can provide zero-interest green loans, targeted tax credits, and fair feed-in tariffs that pay households for surplus electricity sent back to the grid. Over time, falling monthly utility bills repay the initial investment and build lasting public enthusiasm for clean energy.\n\nIn conclusion, decentralized rooftop generation complements large-scale renewables effectively. Targeted household subsidies accelerate national decarbonization while making energy networks more resilient and equitable.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Technical awareness of transmission losses and peak grid demand",
        "Equitable financing suggestions (zero-interest loans, feed-in tariffs)",
        "Cohesive C1 analytical writing",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000025",
    task_type: "ml_t2",
    title: "Standardized Exams vs. Holistic Admissions",
    prompt_text:
      "An education debate forum posted: 'Many universities select applicants almost entirely through standardized entrance exams, while others also consider essays, interviews, and extracurricular achievements. Which admission system is fairer and more effective?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "How universities select incoming students shapes not only campus quality but also fairness across society. While holistic admissions aim to evaluate the whole person, I believe standardized entrance exams—supplemented by limited qualitative checks—remain the fairer foundation for most education systems.\n\nStandardized tests provide an objective, transparent benchmark that compares applicants from vastly different schools on equal terms. A talented student from a modest rural background who achieves top exam scores cannot easily be overlooked due to subjective bias or lack of prestigious connections. Clear scoring criteria also minimize corruption and nepotism in competitive degree programs.\n\nAdmittedly, a single exam day cannot measure creativity, perseverance, or teamwork, and wealthy families can afford expensive test-prep tutors. Purely holistic systems, however, often widen inequality even further: expensive extracurriculars, polished essays, and unpaid internships favor affluent applicants far more than transparent academic tests. A balanced model—relying primarily on standardized scores while using interviews or portfolios only for specialized fields like architecture or medicine—captures the strengths of both approaches.\n\nIn conclusion, objective testing remains the strongest safeguard of meritocracy when paired with targeted assessments where genuinely relevant.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Nuanced defense of standardized exams on equity and anti-bias grounds",
        "Acknowledgment of test-prep inequality and specialized exceptions",
        "Logical progression and C1 academic register",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000026",
    task_type: "ml_t2",
    title: "Co-Living Spaces for Young Professionals",
    prompt_text:
      "An urban lifestyle blog asks: 'With city rents rising rapidly, purpose-built co-living apartments—offering private bedrooms alongside shared kitchens and workspaces—are becoming popular among young professionals. Are co-living spaces a positive housing solution or a sign of declining living standards?' Write your essay.",
    min_words: 180,
    sample_answer:
      "Skyrocketing urban rents have forced many young workers to delay independent living or endure exhausting daily commutes. In this context, modern co-living developments have emerged as a pragmatic housing model that offers genuine social and financial benefits, provided basic quality standards are strictly maintained.\n\nFor newcomers arriving in an expensive city, co-living solves several practical headaches at once. Flexible leases, inclusive utility bills, and furnished common areas lower upfront moving costs dramatically. Shared lounges and quiet coworking rooms also combat the social loneliness that frequently affects young remote workers living alone in cramped studio flats.\n\nCritics legitimately worry that commercial developers might use co-living as an excuse to shrink private living space while charging high per-square-meter prices. Furthermore, shared kitchens and noise levels rarely suit families with children or residents seeking long-term stability. Municipalities should therefore enforce minimum bedroom sizes, proper soundproofing rules, and transparent pricing so co-living remains an affordable stepping stone rather than an exploitative trend.\n\nUltimately, co-living is neither a universal housing ideal nor a failure. When properly regulated, it provides young professionals with an accessible, community-oriented entry point into vibrant city life.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear evaluation of affordability and anti-loneliness benefits",
        "Fair critique of micro-unit exploitation and family unsuitability",
        "Balanced conclusion with regulatory conditions",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000027",
    task_type: "ml_t2",
    title: "Citizen Science in Environmental Monitoring",
    prompt_text:
      "A science and society blog asks: 'From tracking bird migrations to reporting local air quality via smartphone apps, ordinary citizens are increasingly contributing data to scientific research. How valuable is citizen science, and should scientists rely on public data?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Digital tools have opened scientific research to millions of enthusiastic amateurs through collaborative projects known as citizen science. While data collected by non-specialists certainly requires careful verification, I believe public participation is an invaluable asset to modern environmental monitoring.\n\nProfessional researchers face strict limits on funding, staff, and travel, making continuous nationwide observation nearly impossible. Mobilizing thousands of trained volunteers across neighborhoods, forests, and coastlines allows scientists to gather vast datasets spanning multiple seasons and continents. Ordinary residents are often the very first to notice unusual algal blooms, declining insect populations, or illegal industrial dumping near their homes.\n\nSkeptics rightly point out that amateur observations can contain species identification errors or uneven geographic coverage. Fortunately, modern verification methods address these weaknesses effectively. Smartphone apps can require timestamped photographs, cross-check entries with automated recognition algorithms, and route uncertain sightings to expert reviewers. In addition, participating in real research deepens public scientific literacy, turning passive citizens into informed environmental stewards.\n\nIn conclusion, citizen science does not replace rigorous laboratory work; it amplifies it. When paired with smart validation protocols, public collaboration strengthens both ecological knowledge and community engagement.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear explanation of scale advantages in ecological monitoring",
        "Practical data-validation solutions addressing accuracy concerns",
        "Precise scientific and civic vocabulary",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000028",
    task_type: "ml_t2",
    title: "Automated Chatbots vs. Human Support",
    prompt_text:
      "A consumer tech forum is debating: 'Banks, airlines, and online stores increasingly rely on automated chatbots before letting customers speak to a human agent. Do chatbots improve customer service efficiency, or do they mainly frustrate users?' Write an opinion essay for the forum.",
    min_words: 180,
    sample_answer:
      "Automated customer-service chatbots have become unavoidable across banking, travel, and e-commerce platforms. Although well-designed bots handle simple inquiries efficiently, I believe companies undermine customer trust when they trap users in endless automated loops without easy access to human agents.\n\nFor routine tasks, automation genuinely benefits both sides. Checking a parcel's delivery status, resetting a password, or confirming opening hours takes seconds via a chatbot, sparing customers long telephone queues at midnight. Automating repetitive questions also frees human staff to focus on intricate problems that require judgment.\n\nFrustration arises when corporations treat chatbots as a total replacement for human empathy rather than a first filter. When a flight is canceled or an unauthorized charge appears, rigid scripts cannot interpret urgency or offer creative exceptions. Worse still, hiding phone numbers or forcing users to repeat details multiple times signals that a company values cost-cutting over customer care. A clear 'speak to an agent' option should always remain one click away.\n\nIn summary, chatbots work best as helpful assistants for simple queries. Blending fast automation with accessible human expertise creates truly responsive service.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Balanced distinction between routine automation and complex empathy",
        "Relatable consumer examples (canceled flights, billing errors)",
        "Crisp, engaging forum-essay prose",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000029",
    task_type: "ml_t2",
    title: "Transforming Public Libraries into Digital Hubs",
    prompt_text:
      "A community development blog asks: 'With information available instantly online, some argue public libraries are outdated and expensive to maintain. Should cities close traditional libraries, or transform them into modern digital and community hubs?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "As search engines and e-books make information accessible from home, some fiscal critics question the relevance of public libraries. Far from being obsolete relics, I firmly believe libraries remain vital civic anchors that should be modernized into inclusive digital and community hubs.\n\nNot every resident enjoys quiet study space, high-speed internet, or expensive software at home. Public libraries provide free computers, reliable Wi-Fi, and calm reading rooms where students can prepare for exams and job seekers can draft applications. Unlike cafes or shopping malls, libraries are among the few remaining indoor spaces where citizens are welcome without spending money.\n\nModernizing libraries does not mean abandoning printed collections; rather, it expands their mission. Cities can equip branches with podcast studios, coding workshops for children, digital-literacy classes for seniors, and local history archives. Trained librarians also play an essential role in helping citizens navigate misinformation and locate credible sources in an overwhelming digital landscape.\n\nIn conclusion, closing libraries would widen educational and social inequality. Investing in libraries as adaptable community hubs preserves free access to knowledge, technology, and human connection for everyone.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Strong defense of libraries as rare non-commercial public spaces",
        "Concrete modernization ideas (coding workshops, senior digital literacy)",
        "Cohesive C1 structure and persuasive conclusion",
      ],
    },
  },
  {
    id: "f1030000-0000-4000-8000-000000000030",
    task_type: "ml_t2",
    title: "Eco-Tourism and Heritage Preservation",
    prompt_text:
      "A travel and sustainability forum asks: 'Historic Silk Road cities and fragile natural sites attract growing numbers of international tourists, boosting local incomes yet risking overcrowding and wear. How can regions balance tourism growth with cultural and environmental preservation?' Write an opinion essay.",
    min_words: 180,
    sample_answer:
      "Rising international travel brings welcome jobs and global visibility to historic cities and scenic landscapes, yet unchecked visitor numbers can quickly erode the very treasures travelers come to admire. In my view, sustainable tourism requires shifting focus from sheer visitor volume toward high-value, carefully managed eco-tourism.\n\nMass tourism frequently overwhelms fragile local infrastructure. Historic monuments suffer physical wear from constant crowds, seasonal water supplies face severe strain, and traditional neighborhoods risk losing their authentic character when artisan workshops are replaced by identical souvenir stalls. Short-term economic gains mean very little if irreplaceable heritage sites deteriorate permanently.\n\nFortunately, thoughtful management can align local profit with long-term preservation. Authorities can introduce timed entry tickets at sensitive monuments, cap daily visitor numbers in fragile mountain valleys, and reinvest tourism taxes directly into conservation and traditional craftsmanship. Encouraging travelers to visit during quieter shoulder seasons and stay in locally owned guesthouses spreads income more evenly across communities while reducing peak overcrowding.\n\nIn conclusion, tourism growth and heritage preservation need not conflict. By prioritizing quality over quantity and empowering local residents, destinations can share their culture proudly with future generations.",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 2 (Forum Opinion Essay)",
      key_features: [
        "Clear distinction between mass-volume tourism and sustainable management",
        "Actionable solutions (timed entry, shoulder-season travel, local guesthouses)",
        "Rich C1 lexis and smooth paragraph coherence",
      ],
    },
  },
];
