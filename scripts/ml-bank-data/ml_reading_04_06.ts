import type { MlReadingPart } from "./types.ts";

export const ML_READING_04_06: MlReadingPart[] = [
  // ============================================================================
  // PAPER 4
  // ============================================================================
  {
    passage_group_id: "ml-r-04-p1",
    passage_title: "Cooking with Sunlight",
    part_number: 1,
    difficulty: "easy",
    passage_text: `In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Blank [1]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "mirrors",
        explanation:
          "Reflective 'mirrors' or foil-lined panels direct sunlight onto the cooking pot; 'mirrors' fits the plural verb 'direct' and the optical description.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [2]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "heat",
        explanation:
          "A transparent cover creates a greenhouse effect that traps 'heat' inside the box.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [3]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "smoke",
        explanation:
          "Open wood fires create indoor 'smoke' that harms respiratory health; solar cookers eliminate it.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [4]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "fuel",
        explanation:
          "People gather 'fuel' (such as wood or twigs) from forests; 'fuel' fits the uncountable noun slot after 'gather'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [5]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "clouds",
        explanation:
          "Plural 'clouds' pairs with 'dust storms' and the plural-compatible 'block direct rays'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [6]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "villages",
        explanation:
          "'Rural villages' is the natural collocation matching 'residents' and regions across Central Asia and East Africa.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-04-p2",
    passage_title: "City Language Cafes",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.`,
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Dilnoza wants to practice English on Sunday mornings. She is a university student looking for free entry and prefers casual conversation led by native speakers.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Silk Road Espresso (B) runs English circles on Sunday mornings, offers free entry for students, and has native-speaker volunteers leading casual discussions.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "2. Timur is an advanced English speaker preparing for job interviews. He works during the day and can only attend Monday or Friday evenings for structured debate.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Courtyard Books & Tea (F) holds English debate evenings on Mondays and Fridays (18:00–20:00) specifically for upper-intermediate/advanced speakers preparing for interviews.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "3. Kamola has just started learning Spanish and is free on Tuesday evenings. She wants a beginner-friendly table where she can also order coffee.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Polyglot Corner (A) offers Spanish on Tuesday evenings, has a beginner table, and includes a hot drink.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "4. Sardor wants to practice Arabic with a native speaker in a one-on-one format. He is only free on Saturday mornings and does not mind booking ahead.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Cedar & Mint (I) holds Arabic and English exchange on Saturday mornings, pairs learners one-on-one with native speakers, and requires advance registration.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "5. Madina speaks intermediate French and prefers a strict immersion rule with no translation. She is available on Wednesday evenings.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Veranda Bistro (D) offers French on Wednesday evenings for at least intermediate learners with no translation permitted.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "6. Jasur is a beginner in French who needs a relaxed Sunday afternoon session. He also needs a place where his young daughter can stay nearby.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "Nomad Table (H) meets Sunday afternoons for beginner-friendly French and has an adjacent play corner for children.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Malika wants to improve her English grammar in the afternoon, and she also likes playing board games with other learners at the end of the week.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Maple Leaf Lounge (C) runs daily afternoon English sessions with a Wednesday grammar clinic and Friday board games.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Bobur is an intermediate Korean learner who wants to practice understanding everyday slang on Thursday nights and plans to drive there.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Lantern Room (J) runs Thursday evening Korean tables for intermediate learners focusing on listening and slang, with parking behind the building.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-04-p3",
    passage_title: "The Engineering of Canals",
    part_number: 3,
    difficulty: "medium",
    passage_text: `Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Paragraph I",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph I describes ancient gravity-fed irrigation channels built to water dry fields and support agriculture.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph II",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph II explains how pound locks lift barges up hilly terrain to overcome changes in elevation.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph III",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph III focuses on how canals dramatically lowered the cost of transporting heavy bulk goods like coal and iron.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph IV",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph IV discusses how sand and clay (sediment) settle on the canal bed and must be dredged to maintain depth.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph V",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph V describes how linking separate water basins allows invasive species to spread and disrupt ecosystems.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph VI",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph VI explains how ultrasonic gauges and automated spillways manage modern canals in real time.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-04-p4",
    passage_title: "Pricing Human Focus in the Attention Economy",
    part_number: 4,
    difficulty: "hard",
    passage_text: `In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.`,
    questions: [
      {
        question_type: "mcq",
        question_text:
          "1. Why does the author quote Herbert Simon in the first paragraph?",
        options_json: [
          "A. To show that smartphones were already predicted in the 1970s",
          "B. To establish that human attention becomes scarce when information is abundant",
          "C. To criticize economists for ignoring digital advertising",
          "D. To argue that data duplication is too expensive for platforms",
        ],
        correct_answer: "B. To establish that human attention becomes scarce when information is abundant",
        explanation:
          "Simon's quote introduces the core economic principle that abundant information makes human attention the scarce, valuable resource.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "2. According to the third paragraph, why are pull-to-refresh feeds so habit-forming?",
        options_json: [
          "A. They guarantee a reward every single time the user refreshes",
          "B. They block all negative or polarizing content",
          "C. Their unpredictable outcomes trigger dopamine-driven checking",
          "D. They require users to pay a small fee per session",
        ],
        correct_answer: "C. Their unpredictable outcomes trigger dopamine-driven checking",
        explanation:
          "The passage explains that variable-ratio reinforcement creates unpredictable outcomes, triggering dopamine bursts that encourage habitual checking.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "3. What is 'attention residue' as described in paragraph four?",
        options_json: [
          "A. A lingering decline in mental performance after switching tasks",
          "B. The physical eye strain caused by bright smartphone screens",
          "C. Unused advertising space left on a social media page",
          "D. A technique used by researchers to measure reading speed",
        ],
        correct_answer: "A. A lingering decline in mental performance after switching tasks",
        explanation:
          "Attention residue is defined as 'a lingering mental drag that impairs reading comprehension and complex problem-solving' after interruptions.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "4. What concern do defenders of personalized platforms raise in the final paragraph?",
        options_json: [
          "A. Chronological timelines are too difficult to program",
          "B. Removing ad-funded models could make digital services unaffordable for many",
          "C. Independent creators prefer paying for television commercials",
          "D. Minors should be banned from using educational websites",
        ],
        correct_answer: "B. Removing ad-funded models could make digital services unaffordable for many",
        explanation:
          "Defenders warn that eliminating ad-funded platforms could restrict quality services to wealthy subscribers and widen the knowledge gap.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "5. Most major social networks earn money primarily by charging users a monthly subscription fee.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that rather than charging a subscription fee, they offer services free of charge and sell targeted advertising.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "6. Algorithms optimized for engagement tend to promote emotional content over calm analysis.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 states that algorithms tuned for engagement often amplify emotionally charged content because outrage and fear hold attention longer.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "7. Herbert Simon was the first researcher to conduct laboratory experiments on smartphone notifications.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 1 explicitly notes that Simon wrote in 1971, 'long before smartphones or social media feeds existed.'",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "8. Some European authorities have passed rules limiting manipulative interface designs for young users.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 5 states that several European jurisdictions have introduced rules restricting 'dark patterns', especially in products used by minors.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "9. A majority of technology companies have already agreed to replace algorithmic feeds with chronological ones by 2030.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Chronological timelines are mentioned as a proposal by advocates, but no agreement or 2030 deadline by technology companies is mentioned.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-04-p5",
    passage_title: "The Quiet Crisis of Pollinator Decline",
    part_number: 5,
    difficulty: "hard",
    passage_text: `When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen's ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage for each answer.\n\n1. Large-scale ________ farming replaces diverse meadows with a single crop, leaving wild bees without enough food.",
        options_json: null,
        correct_answer: "monoculture",
        explanation:
          "Paragraph 2 refers to 'industrial monoculture—vast fields planted with a single crop'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "2. Trace amounts of neonicotinoid ________ can damage a bee's navigation and immune system even without killing it immediately.",
        options_json: null,
        correct_answer: "insecticides",
        explanation:
          "Paragraph 3 describes neonicotinoids as 'a class of systemic insecticides'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "3. Rising temperatures can cause a timing mismatch when flowers open before hibernating ________ emerge.",
        options_json: null,
        correct_answer: "insects",
        explanation:
          "Paragraph 4 states that 'some hibernating insects emerge according to day length or deeper soil warmth'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "4. Simple steps like cutting down on park mowing and planting native ________ strips can quickly boost wild bee populations.",
        options_json: null,
        correct_answer: "wildflower",
        explanation:
          "Paragraph 5 recommends 'Planting native wildflower strips along field margins'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "5. Why does the author mention fungicides in the third paragraph?",
        options_json: [
          "A. To show they are an effective substitute for neonicotinoids",
          "B. To demonstrate that chemicals once thought safe can still harm bees indirectly",
          "C. To explain how farmers protect hedgerows from frost",
          "D. To argue that gut parasites only affect managed honeybees",
        ],
        correct_answer: "B. To demonstrate that chemicals once thought safe can still harm bees indirectly",
        explanation:
          "Paragraph 3 notes that fungicides, 'once assumed harmless to insects,' increase bee susceptibility to lethal gut parasites.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "6. What is the overall tone of the final paragraph?",
        options_json: [
          "A. Cautiously optimistic about practical recovery measures",
          "B. Doubtful that local parks can support native insects",
          "C. Critical of farmers who grow food crops for export",
          "D. Resigned to the permanent loss of wild pollinators",
        ],
        correct_answer: "A. Cautiously optimistic about practical recovery measures",
        explanation:
          "The final paragraph opens with 'Encouragingly' and highlights that local interventions yield 'rapid, measurable results.'",
        difficulty: "medium",
      },
    ],
  },

  // ============================================================================
  // PAPER 5
  // ============================================================================
  {
    passage_group_id: "ml-r-05-p1",
    passage_title: "Life After Sunset: The Night Market",
    part_number: 1,
    difficulty: "easy",
    passage_text: `From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Blank [1]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "lanterns",
        explanation:
          "'Strings of glowing lanterns' (or lights) fits the atmospheric description of evening market stalls.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [2]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "heat",
        explanation:
          "Shopping after sunset in warm climates gives relief from intense daytime 'heat'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [3]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "desserts",
        explanation:
          "'Sweet desserts made from seasonal fruit' contrasts naturally with savory flatbreads and skewered meats.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [4]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "artisans",
        explanation:
          "People selling handmade jewelry, ceramics, and textiles are 'artisans' (plural noun after 'small').",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [5]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "disposal",
        explanation:
          "'Waste disposal systems' is the standard collocation matching 'stay clean and safe'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [6]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "hubs",
        explanation:
          "'Vibrant social hubs' completes the closing description of markets as community gathering spaces.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-05-p2",
    passage_title: "Choosing a Fitness Club",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.`,
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Aziza is a mother of a five-year-old boy who wants to join a gym with group cycling classes. She plans to drive there and needs supervised childcare while she exercises.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Family Fit Club (F) offers group cycling, free parking, and a supervised kids' playroom for ages 3–10.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "2. Rustam works irregular hospital shifts and often finishes at 2:00 a.m. He wants a gym open around the clock with heavy free weights for powerlifting.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Ironworks Gym (A) is open 24/7, features Olympic lifting platforms and heavy dumbbells, and suits night-shift schedules.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "3. Nargiza prefers a women-only environment where she can practice Pilates after work. She commutes by metro and does not own a yoga mat.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Lotus Studio (D) is women-only, offers evening Pilates, provides cushioned mats, and is two minutes from the metro.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "4. Farrukh is training for a half-marathon and wants access to a proper running track as well as strength equipment. He also needs occasional advice from a physiotherapist.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "GreenTrack Athletics (H) has a weight room, outdoor running track, and an on-site sports physiotherapist on Thursdays.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "5. Lola works in an office downtown and only has time for a quick 30-minute workout during her lunch break. She does not want to sign a monthly contract.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "Metro Express Fitness (G) offers 30-minute lunchtime classes in the Business District with pay-per-visit pricing and no monthly contracts.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "6. Ravshan is 64 years old and recovering from knee surgery. He wants gentle resistance machines, balance training, and a calm atmosphere.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "SilverStride Wellness (I) is designed for older adults and injury recovery, featuring low-impact machines, balance workshops, and quiet music.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Bekzod wants to try indoor rock climbing for the first time on a Saturday afternoon. He does not own climbing shoes yet.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Peak Climb & Core (C) specializes in bouldering, rents climbing shoes, and holds beginner orientations on Saturday afternoons.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Sevara wants to swim laps early in the morning before work and relax in a sauna afterward. She would also like to book a few sessions with a coach to fix her stroke.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "AquaPulse Center (B) opens at 06:00, has a 25-meter heated lap pool, a sauna, and certified swim coaches.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-05-p3",
    passage_title: "A Brief History of Paper",
    part_number: 3,
    difficulty: "medium",
    passage_text: `Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand's pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Paragraph I",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph I recounts Cai Lun's standardization of papermaking in Han China using plant and hemp fibers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph II",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph II highlights Samarkand's emergence as a major Silk Road papermaking hub supplying the Islamic world.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph III",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph III describes how water-powered mills in Spain and Italy mechanized fiber beating and lowered costs.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph IV",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph IV explains why 19th-century shortages of linen rags led factories to adopt wood pulp.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph V",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph V focuses on the acidic degradation of wood-pulp paper and chemical deacidification used by archivists.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph VI",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph VI examines modern packaging demand and the technical limits of repeatedly recycling short cellulose fibers.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-05-p4",
    passage_title: "Young Founders and the New Entrepreneurship",
    part_number: 4,
    difficulty: "hard",
    passage_text: `Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.`,
    questions: [
      {
        question_type: "mcq",
        question_text:
          "1. Why is it easier for young people to test a business idea today than twenty years ago?",
        options_json: [
          "A. Banks no longer ask borrowers for credit histories",
          "B. Digital tools like cloud hosting and social storefronts reduce startup costs",
          "C. Universities guarantee a salary to all student founders",
          "D. Corporate experience is now illegal to require for loans",
        ],
        correct_answer: "B. Digital tools like cloud hosting and social storefronts reduce startup costs",
        explanation:
          "Paragraph 1 explains that cloud hosting, no-code builders, and social media storefronts lower the barriers to digital prototyping.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "2. How do opportunity-driven startups differ from necessity-driven ones over five years?",
        options_json: [
          "A. They are more likely to employ extra workers and adopt new technology",
          "B. They earn less household income in emerging economies",
          "C. They rely exclusively on family savings rather than grants",
          "D. They close twice as fast when formal jobs become available",
        ],
        correct_answer: "A. They are more likely to employ extra workers and adopt new technology",
        explanation:
          "Paragraph 2 states that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over five years.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "3. According to the fifth paragraph, what is a frequent cause of small-business closure?",
        options_json: [
          "A. Refusing to use social media advertising",
          "B. Weak financial recordkeeping",
          "C. Hiring too many university graduates",
          "D. Excessive government seed grants",
        ],
        correct_answer: "B. Weak financial recordkeeping",
        explanation:
          "Paragraph 5 notes that roughly half of small businesses close within five years, 'often due to poor financial recordkeeping rather than a weak product.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "4. What is the author's main conclusion in the final paragraph?",
        options_json: [
          "A. Every secondary school student should be required to start a company",
          "B. Entrepreneurship flourishes when education, capital, and fair rules work together",
          "C. Corporate jobs are always safer and better than founding a startup",
          "D. Digital literacy is only useful for software agencies",
        ],
        correct_answer: "B. Entrepreneurship flourishes when education, capital, and fair rules work together",
        explanation:
          "Paragraph 6 argues that sustainable youth entrepreneurship requires a balanced support system of practical skills, affordable capital, mentorship, and fair regulation.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "5. Traditional banks eagerly lend large sums to young founders who have no property or credit history.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 3 states that traditional banks are 'understandably cautious' about lending to borrowers lacking credit histories or collateral.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "6. Microfinance institutions sometimes use group accountability instead of physical collateral.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 3 mentions uncollateralized loans 'backed by peer-group accountability rather than physical assets.'",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "7. In cultures that strongly stigmatize business failure, talented graduates often prefer stable corporate or government jobs.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 explains that when bankruptcy is seen as a permanent stain, graduates gravitate toward safe civil-service or corporate roles.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "8. Over 80 percent of university-incubated startups in Europe survive beyond ten years.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage mentions that roughly half of small businesses close within five years, but gives no survival statistic for European university incubators over ten years.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "9. All young founders enjoy flexible schedules and low stress compared with office employees.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 highlights sixty-hour workweeks, unpredictable cash flow, and high burnout rates among young founders.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-05-p5",
    passage_title: "Listening to the Deep Ocean",
    part_number: 5,
    difficulty: "hard",
    passage_text: `Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean's soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another's calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage for each answer.\n\n1. Because seawater is much ________ than air, sound waves move about four times faster underwater.",
        options_json: null,
        correct_answer: "denser",
        explanation:
          "Paragraph 1 states: 'Because water is far denser than air, acoustic waves travel roughly four times faster underwater'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "2. The SOFAR channel bends sound waves inward, allowing signals to travel thousands of kilometers with minimal ________ loss.",
        options_json: null,
        correct_answer: "energy",
        explanation:
          "Paragraph 2 notes that a pulse can travel thousands of kilometers 'with remarkably little energy loss'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "3. Commercial ships and seismic airguns create ________ noise that overlaps with whale communication.",
        options_json: null,
        correct_answer: "continuous",
        explanation:
          "Paragraph 4 states that commercial ships and seismic airguns 'generate continuous low-frequency noise'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "4. Scientists anchor underwater microphones known as ________ to the ocean floor to record soundscapes.",
        options_json: null,
        correct_answer: "hydrophones",
        explanation:
          "Paragraph 5 states: 'scientists deploy networks of underwater microphones called hydrophones anchored to the seabed.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "5. Why does the author compare shipping noise to a loud crowd in a cafe?",
        options_json: [
          "A. To illustrate how background noise reduces the range of whale communication",
          "B. To show that whales prefer gathering in busy coastal ports",
          "C. To argue that dolphins are unaffected by commercial vessels",
          "D. To explain why snapping shrimp are louder than cargo ships",
        ],
        correct_answer: "A. To illustrate how background noise reduces the range of whale communication",
        explanation:
          "The cafe analogy explains 'acoustic masking'—how background shipping noise shrinks the distance over which whales can hear each other.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "6. What did recordings during maritime traffic slowdowns demonstrate?",
        options_json: [
          "A. Whales stopped singing completely when ships left the area",
          "B. Lower ambient noise was linked to reduced stress hormones in whales",
          "C. Hydrophones cannot function properly without passing cargo vessels",
          "D. Slower ship speeds permanently damage propeller blades",
        ],
        correct_answer: "B. Lower ambient noise was linked to reduced stress hormones in whales",
        explanation:
          "Paragraph 5 states that during traffic slowdowns, 'stress-hormone levels in whale populations drop noticeably when ambient noise falls.'",
        difficulty: "medium",
      },
    ],
  },

  // ============================================================================
  // PAPER 6
  // ============================================================================
  {
    passage_group_id: "ml-r-06-p1",
    passage_title: "Growing Food on City Rooftops",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Blank [1]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "beds",
        explanation:
          "'Raised wooden beds' is the standard gardening term for framed soil planters.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [2]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "nutrients",
        explanation:
          "Freshly harvested vegetables retain more 'nutrients' (vitamins/minerals) and flavor than long-distance shipped produce.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [3]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "cooler",
        explanation:
          "Absorbing solar radiation keeps top-floor apartments 'cooler' during heatwaves, lowering air-conditioning bills.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [4]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "rainwater",
        explanation:
          "During heavy storms, garden soil soaks up excess 'rainwater' before it floods street drains.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [5]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "recipes",
        explanation:
          "Gardeners share seeds, tools, and cooking 'recipes' with their neighbors.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Blank [6]: Complete the text using ONE WORD ONLY.",
        options_json: null,
        correct_answer: "plant",
        explanation:
          "'Plant cycles' (or growth cycles) fits science lessons alongside insects in a garden.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-06-p2",
    passage_title: "National Museum Guided Tours",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.`,
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Dilshod is taking his seven-year-old son to the museum on Sunday morning. He wants a short, interactive tour where kids can touch real fossils.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Giants of the Cretaceous (D) runs Sunday mornings at 10:30 for ages 5–10, lasts 45 minutes, and includes a fossil touch-table.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "2. Gulnora uses a wheelchair and wants to learn about medieval ceramics on a weekday morning. She prefers listening to commentary in Uzbek.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Glazed Earth (A) runs daily at 11:00, covers medieval pottery/ceramics, has step-free elevator access, and offers Uzbek audio headsets.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "3. Otabek works until 17:30 on weekdays and is fascinated by ancient astronomy. He would love to look through a telescope on a Thursday evening.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Starlight & Astrolabes (B) runs Thursday evenings at 18:30, covers ancient astronomy, and includes rooftop telescope viewing.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "4. Zarina studies textile design and is only free on weekends. She wants a small-group tour that includes a practical dyeing demonstration.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Threads of Oasis (C) runs on weekends, caps groups at 10, and ends with a hands-on fabric dyeing demonstration.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "5. Shohruh is an art history student who wants to see calligraphy and miniature paintings on Monday morning without paying an entry fee.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Miniature Worlds (I) runs Mondays at 11:30, showcases calligraphy and miniature paintings, and is free for university art students.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "6. Nodira is a retired librarian who wants to see how museum specialists repair old manuscripts. She is happy to register ahead for an evening weekend visit.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "Twilight Behind the Scenes (G) runs Saturday evenings, visits the manuscript conservation lab, and requires advance registration.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Akmal loves classical folk music and wants to hear live traditional instruments on a Sunday afternoon. He is accompanying a friend who uses a wheelchair.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Soundscapes of Heritage (J) runs Sundays at 16:00, features live dutar and tanbur performances, and is wheelchair accessible.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Feruza is a numismatics collector who wants a quiet, detailed look at ancient silver coins on a Wednesday afternoon.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Coins of the Caravans (F) runs Wednesdays at 15:00, focuses on ancient coinage with magnifying glasses, and has a quiet pace.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-06-p3",
    passage_title: "Navigating the Changing Arctic",
    part_number: 3,
    difficulty: "medium",
    passage_text: `Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Paragraph I",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph I describes how declining summer sea ice has opened seasonal shipping corridors.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph II",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph II compares distances between East Asia and Europe, showing how Arctic routes cut voyage length and fuel use.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph III",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph III explains why shifting ice floes force merchant ships to rely on expensive icebreaker escorts.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph IV",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph IV focuses on black carbon (soot) settling on white ice, reducing reflectivity and accelerating melting.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph V",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph V highlights the lack of ports, charts, and rapid rescue capacity along remote Arctic coasts.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Paragraph VI",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph VI summarizes the Polar Code, an international safety and environmental treaty for polar shipping.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-06-p4",
    passage_title: "Inside the Bilingual Brain",
    part_number: 4,
    difficulty: "hard",
    passage_text: `For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child's weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.`,
    questions: [
      {
        question_type: "mcq",
        question_text:
          "1. Why did early twentieth-century psychologists mistakenly believe bilingualism caused mental confusion?",
        options_json: [
          "A. Brain scans at the time showed damaged prefrontal cortexes",
          "B. Intelligence tests were often given in the child's weaker language",
          "C. Bilingual children refused to speak in school classrooms",
          "D. Early researchers only studied adults over the age of sixty",
        ],
        correct_answer: "B. Intelligence tests were often given in the child's weaker language",
        explanation:
          "Paragraph 1 states that early intelligence tests were 'often administered unfairly in a child's weaker language,' producing misleading claims.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "2. According to the third paragraph, what does fluent code-switching demonstrate?",
        options_json: [
          "A. A speaker's inability to remember basic grammar rules",
          "B. A deliberate, rule-governed skill that expresses nuance and identity",
          "C. A sign that the prefrontal cortex is failing to inhibit words",
          "D. A habit found only among late adult language learners",
        ],
        correct_answer: "B. A deliberate, rule-governed skill that expresses nuance and identity",
        explanation:
          "Paragraph 3 explains that fluent bilinguals switch at precise structural boundaries, obeying both languages' grammar to convey nuance or identity.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "3. What have larger meta-analyses revealed about the 'bilingual advantage' on laboratory puzzles?",
        options_json: [
          "A. The advantages are smaller and less consistent than early studies claimed",
          "B. Bilinguals perform significantly worse than monolinguals on all attention tasks",
          "C. Only people who speak four or more languages show any executive control",
          "D. Laboratory puzzles accurately predict dementia onset in young adults",
        ],
        correct_answer: "A. The advantages are smaller and less consistent than early studies claimed",
        explanation:
          "Paragraph 5 notes that larger meta-analyses found differences on artificial lab tasks to be 'modest or inconsistent across populations.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "4. How does lifelong bilingualism appear to affect aging brains in paragraph six?",
        options_json: [
          "A. It completely prevents physical brain pathology from forming",
          "B. It delays the outward symptoms of dementia by building cognitive reserve",
          "C. It forces older adults to forget their first language",
          "D. It works only for people who learned their second language after retirement",
        ],
        correct_answer: "B. It delays the outward symptoms of dementia by building cognitive reserve",
        explanation:
          "Paragraph 6 explains that bilingualism builds cognitive reserve, helping the brain compensate and delaying dementia symptoms by four to five years.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "5. When a bilingual person speaks one language, the other language is completely switched off in the brain.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that 'both languages remain simultaneously active in the brain, even if the conversation uses only one of them.'",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "6. Adult learners often pick up explicit grammar rules faster than young children.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 states that 'adults often grasp explicit grammar rules and abstract vocabulary faster because their analytical skills are already mature.'",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "7. Most European governments now require primary schools to teach at least three languages.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage does not mention European government school curriculum mandates.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "8. Regular daily practice is more important than age alone in achieving long-term fluency.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 explicitly states: 'In both groups, regular daily use—rather than age alone—determines long-term fluency.'",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "9. Clinical studies of dementia delay were conducted exclusively in North American hospitals.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 6 mentions 'Multiple clinical reviews of hospital records across different continents.'",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-06-p5",
    passage_title: "Tapping Earth's Internal Heat: Geothermal Power",
    part_number: 5,
    difficulty: "hard",
    passage_text: `Beneath the planet's cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth's formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland's capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage for each answer.\n\n1. Earth's internal heat comes from its formation as well as the radioactive ________ of mantle minerals.",
        options_json: null,
        correct_answer: "decay",
        explanation:
          "Paragraph 1 mentions 'the slow radioactive decay of minerals in the mantle'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "2. Because it does not depend on weather, geothermal power provides reliable ________ electricity around the clock.",
        options_json: null,
        correct_answer: "baseload",
        explanation:
          "Paragraph 2 states that 'geothermal plants deliver steady baseload electricity twenty-four hours a day'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "3. Enhanced Geothermal Systems pump pressurized water into deep dry rock to create small ________.",
        options_json: null,
        correct_answer: "fractures",
        explanation:
          "Paragraph 3 states that EGS projects 'inject high-pressure water to open tiny fractures'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "4. To prevent noticeable tremors, modern operators rely on real-time ________ monitoring and careful pressure control.",
        options_json: null,
        correct_answer: "seismic",
        explanation:
          "Paragraph 4 explains that operators 'use real-time seismic monitoring and gradual pressure adjustments'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "5. Why does the author mention the Swiss pilot project in paragraph four?",
        options_json: [
          "A. To show that Europe has no natural hot springs",
          "B. To give a real example of induced seismicity halting a project",
          "C. To praise Switzerland for generating all its power geothermally",
          "D. To explain why steel drill bits are cheaper in mountainous regions",
        ],
        correct_answer: "B. To give a real example of induced seismicity halting a project",
        explanation:
          "Paragraph 4 cites the suspension of the Swiss EGS pilot project as an example of induced seismicity caused by fluid injection.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "6. What advantage do shallow ground-source heat pumps have according to the final paragraph?",
        options_json: [
          "A. They can heat and cool homes almost anywhere, even without deep volcanic reservoirs",
          "B. They produce more baseload electricity than nuclear reactors",
          "C. They eliminate the need for any electrical wiring in buildings",
          "D. They prevent earthquakes along tectonic plate boundaries",
        ],
        correct_answer: "A. They can heat and cool homes almost anywhere, even without deep volcanic reservoirs",
        explanation:
          "Paragraph 5 notes that even where electricity generation is too costly, shallow heat pumps can heat and cool buildings almost anywhere on Earth.",
        difficulty: "medium",
      },
    ],
  },
];
