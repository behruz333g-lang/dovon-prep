import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // EASY (15 Questions)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Between 1969 and 1971, Apollo astronauts left three mirror arrays called retroreflectors on the Moon.\n- Earth-based observatories fire laser pulses at those arrays and time how long the light takes to bounce back.\n- Because the speed of light is constant, travel time reveals the Earth–Moon distance within a millimeter.\n- Decades of laser measurements show the Moon is receding from Earth by 3.8 centimeters per year.",
    question_text:
      "The student wants to explain how Apollo retroreflectors work and cite a key quantitative finding they produced. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Apollo astronauts placed three mirror arrays on the Moon between 1969 and 1971.",
      B: "Earth-based observatories time laser pulses bounced off Apollo lunar retroreflectors to measure the Earth–Moon distance, revealing that the Moon drifts 3.8 centimeters farther from Earth each year.",
      C: "Because the speed of light never changes, astronomers can use lasers to calculate distances across space within a single millimeter.",
      D: "Long-term astronomical observations confirm that the Moon is steadily moving away from Earth at a rate of 3.8 centimeters per year.",
    },
    correct_option: "B",
    explanation:
      "Choice B fulfills both parts of the goal: it explains how retroreflectors work (timing laser pulses bounced off the lunar mirrors to measure distance) and cites the quantitative finding (the Moon recedes 3.8 centimeters per year). Choice A omits both mechanism and finding; Choice C omits the retroreflectors and the 3.8-centimeter finding; and Choice D omits how the retroreflectors work.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- The Venus flytrap (Dionaea muscipula) grows in nutrient-poor bogs in North and South Carolina.\n- Each hinged leaf lobe bears tiny sensory trigger hairs on its inner red surface.\n- Touching a single hair once does not close the trap, preventing false alarms from raindrops or windblown debris.\n- Two touches within roughly twenty seconds generate electrical signals that snap the lobes shut in under a second.",
    question_text:
      "The student wants to explain why a Venus flytrap requires two separate touches before snapping shut. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Native to nutrient-poor bogs in the Carolinas, the Venus flytrap features sensory trigger hairs on the inner surface of its hinged leaf lobes.",
      B: "When triggered twice within about twenty seconds, a Venus flytrap generates electrical signals that close its lobes in less than a second.",
      C: "Requiring two touches within roughly twenty seconds helps the Venus flytrap avoid false alarms from raindrops or debris before snapping shut.",
      D: "Because Carolina bog soils lack essential nutrients, Venus flytraps capture insects using specialized hinged leaves.",
    },
    correct_option: "C",
    explanation:
      "Choice C directly explains why the plant requires two touches (to avoid false alarms from raindrops or debris). Choice A mentions habitat and anatomy without the two-touch requirement; Choice B describes the speed of closure rather than why two touches are required; and Choice D focuses on nutrient-poor soil.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- European Romanesque churches (c. 1000–1150) relied on thick, solid stone walls to support heavy rounded barrel vaults.\n- Those load-bearing walls allowed only small, narrow window openings.\n- Later Gothic cathedrals introduced exterior arched stone supports called flying buttresses.\n- By transferring roof weight outward away from the walls, flying buttresses enabled tall cathedrals filled with expansive stained-glass windows.",
    question_text:
      "The student wants to contrast how Romanesque churches and Gothic cathedrals supported their roofs and how that affected window design. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Romanesque churches built between 1000 and 1150 used thick stone walls to hold up heavy rounded barrel vaults.",
      B: "Flying buttresses were exterior arched stone supports that carried the roof weight of medieval Gothic cathedrals.",
      C: "Whereas Romanesque churches depended on thick solid walls that restricted windows to narrow openings, Gothic cathedrals used exterior flying buttresses to shift roof weight outward and allow expansive stained glass.",
      D: "Gothic cathedrals were taller than earlier Romanesque churches and became famous for their colorful stained-glass windows.",
    },
    correct_option: "C",
    explanation:
      "Choice C contrasts both structural systems (thick solid walls vs. exterior flying buttresses) and connects each to window design (narrow openings vs. expansive stained glass). Choices A and B describe only one architectural style each, and Choice D omits the structural cause behind the larger windows.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Hildegard von Bingen (1098–1179) was a German Benedictine abbess, composer, and natural philosopher.\n- She wrote more than seventy surviving liturgical chants, including the sung morality play Ordo Virtutum.\n- Unlike most medieval chants with narrow vocal ranges, her melodies soar across two octaves.\n- Alongside her music, Hildegard authored Causae et Curae, a medical treatise cataloging herbal remedies.",
    question_text:
      "The student wants to introduce Hildegard von Bingen and highlight the unusual breadth of her medieval work. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Twelfth-century German abbess Hildegard von Bingen demonstrated remarkable versatility, composing over seventy soaring liturgical chants alongside the herbal medical treatise Causae et Curae.",
      B: "Hildegard von Bingen's liturgical chants span two full octaves, setting them apart from most medieval melodies.",
      C: "In addition to serving as a Benedictine abbess in Germany, Hildegard von Bingen wrote the sung morality play Ordo Virtutum.",
      D: "Causae et Curae is a twelfth-century medical treatise that catalogs traditional herbal remedies.",
    },
    correct_option: "A",
    explanation:
      "Choice A introduces Hildegard von Bingen with her era and role and highlights her breadth by pairing her musical output (over seventy liturgical chants) with her medical writing (Causae et Curae). Choices B and C mention only her music, and Choice D mentions only the medical book without naming Hildegard.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Between 1200 and 400 BCE, the Olmec civilization carved seventeen monumental basalt heads in Gulf Coast Mexico.\n- Each helmeted portrait stands up to 3.4 meters tall and weighs between 6 and 50 metric tons.\n- Geologists traced the volcanic basalt to quarries in the Tuxtla Mountains.\n- Because the Olmec lacked wheeled carts and draft animals, crews likely hauled the boulders over 80 kilometers on wooden sledges and river rafts.",
    question_text:
      "The student wants to emphasize the logistical scale of transporting the Olmec colossal heads using specific measurements from the notes. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Carved between 1200 and 400 BCE, seventeen Olmec basalt heads depict helmeted figures in Gulf Coast Mexico.",
      B: "Olmec stone portraits reach heights of up to 3.4 meters and are famous across Mesoamerican archaeology.",
      C: "Geologists determined that the volcanic stone used in Olmec monuments originated in the Tuxtla Mountains.",
      D: "Without wheeled carts or draft animals, Olmec crews moved basalt boulders weighing 6 to 50 metric tons more than 80 kilometers from the Tuxtla Mountains using wooden sledges and rafts.",
    },
    correct_option: "D",
    explanation:
      "Choice D captures the logistical scale with specific measurements (6 to 50 metric tons moved more than 80 kilometers) and notes the absence of wheels or draft animals. Choices A, B, and C omit the transport distance and weight metrics.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Nitinol is a nickel–titanium metal alloy first developed in 1959 at the Naval Ordnance Laboratory.\n- It is a shape-memory alloy, meaning it can be bent out of shape when cool and snap back to its original form when warmed.\n- In medicine, surgeons chill nitinol wire stents to thread them easily through narrow blood vessels.\n- Once warmed by body heat inside an artery, the stent expands to prop the vessel open.",
    question_text:
      "The student wants to introduce nitinol to readers unfamiliar with shape-memory alloys and explain how doctors use that property in surgery. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Developed in 1959 at the Naval Ordnance Laboratory, nitinol is an alloy composed of nickel and titanium.",
      B: "Surgeons thread chilled wire stents through narrow blood vessels so the devices can expand inside blocked arteries.",
      C: "Nitinol is a shape-memory alloy—a metal that snaps back to its preset shape when warmed—allowing doctors to thread chilled, compressed stents into narrow arteries where body heat makes them expand.",
      D: "Because nitinol stents expand automatically at body temperature, they are widely used in modern vascular medicine.",
    },
    correct_option: "C",
    explanation:
      "Choice C introduces nitinol, defines 'shape-memory alloy' for unfamiliar readers, and explains the surgical application (threading chilled stents that expand upon warming by body heat). Choice A omits both the definition and medical use; Choice B omits nitinol and the definition; and Choice D omits the definition and cool-threading step.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Eastern North Pacific gray whales undertake one of the longest migrations of any mammal.\n- Each year they travel roughly 16,000 to 20,000 kilometers round-trip between Mexico and the Arctic.\n- In winter, whales give birth in warm, shallow lagoons along Baja California, where calves are shielded from predators.\n- In summer, they swim north to the Bering and Chukchi seas to scoop nutrient-rich amphipods from seafloor mud.",
    question_text:
      "The student wants to state the total distance of the eastern gray whale's annual migration and explain why the whales visit both regions. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Eastern North Pacific gray whales travel 16,000 to 20,000 kilometers round-trip each year, calving in Baja California's sheltered lagoons during winter and feeding on Arctic seafloor amphipods in summer.",
      B: "Eastern North Pacific gray whales hold the record for one of the longest migrations among all mammals.",
      C: "During summer months in the Bering and Chukchi seas, gray whales scoop nutrient-rich amphipods out of the seafloor mud.",
      D: "Warm, shallow lagoons in Baja California protect newborn gray whale calves from ocean predators.",
    },
    correct_option: "A",
    explanation:
      "Choice A gives the exact annual round-trip distance (16,000 to 20,000 kilometers) and explains the purpose of both destinations (calving in Baja California lagoons and feeding on Arctic amphipods). Choices B, C, and D omit either the distance or one of the two destinations.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In July 1944, delegates from forty-four Allied nations met in Bretton Woods, New Hampshire.\n- Seeking to prevent the currency wars of the 1930s, they designed a postwar international monetary system.\n- Under the Bretton Woods agreement, participating currencies were pegged to the US dollar, which was convertible to gold at 35 dollars per ounce.\n- The conference also established the International Monetary Fund and the World Bank.",
    question_text:
      "The student wants to explain the main goal of the 1944 Bretton Woods conference and how the resulting currency system worked. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Delegates from forty-four Allied nations met in Bretton Woods, New Hampshire, in July 1944 to establish the World Bank.",
      B: "To prevent a repeat of 1930s currency wars, the 1944 Bretton Woods conference created a postwar monetary system that pegged participating currencies to a US dollar convertible to gold at 35 dollars per ounce.",
      C: "Under the Bretton Woods system, the International Monetary Fund monitored international exchange rates.",
      D: "During the 1930s, competing currency devaluations destabilized trade among major industrial nations.",
    },
    correct_option: "B",
    explanation:
      "Choice B states the conference's goal (preventing 1930s currency wars via a stable postwar system) and explains how the system operated (pegging currencies to the US dollar, backed by gold at 35 dollars per ounce). Choices A, C, and D omit either the purpose or the dollar-gold mechanism.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Mary Shelley published her Gothic novel Frankenstein in January 1818 when she was twenty years old.\n- The 1818 first edition appeared anonymously, with a preface written by her husband, poet Percy Bysshe Shelley.\n- Many early reviewers assumed Percy Shelley had authored the novel himself.\n- Mary Shelley's name did not appear on the title page until a second edition was issued in 1823.",
    question_text:
      "The student wants to highlight why early readers misattributed Frankenstein and when Mary Shelley was first credited on the title page. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Mary Shelley was only twenty years old when her Gothic novel Frankenstein appeared in print in January 1818.",
      B: "The second edition of Frankenstein was published in 1823, five years after its initial release.",
      C: "Poet Percy Bysshe Shelley contributed the preface to the 1818 first edition of Frankenstein.",
      D: "Because Frankenstein was published anonymously in 1818 with a preface by Percy Bysshe Shelley, many reviewers assumed he wrote it; Mary Shelley was not credited on the title page until the 1823 second edition.",
    },
    correct_option: "D",
    explanation:
      "Choice D explains why readers misattributed the novel (anonymous 1818 publication plus Percy Shelley's preface) and specifies when Mary Shelley's name first appeared (the 1823 second edition). Choices A, B, and C omit either the misattribution reason or the 1823 credit.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Every autumn, millions of eastern North American monarch butterflies fly up to 4,800 kilometers south to oyamel fir forests in central Mexico.\n- Unlike migrating birds, no single monarch completes the full round-trip journey.\n- Overwintering monarchs fly north into Texas in spring, lay eggs on milkweed, and die.\n- Three to four successive short-lived generations continue northward before the 'super generation' hatches in late summer to make the long flight back to Mexico.",
    question_text:
      "The student wants to contrast how monarch butterflies complete their annual round-trip migration with how birds do. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Eastern monarch butterflies spend the winter clustered in oyamel fir forests in central Mexico after flying up to 4,800 kilometers.",
      B: "Whereas individual birds make the entire round-trip migration, monarchs require three to four successive spring and summer generations to travel north before a late-summer generation returns to Mexico.",
      C: "Monarch butterflies lay their eggs exclusively on milkweed plants during their spring journey into Texas.",
      D: "The late-summer 'super generation' of monarchs flies thousands of kilometers south each autumn.",
    },
    correct_option: "B",
    explanation:
      "Choice B directly contrasts bird migration (completed by a single individual) with monarch migration (requiring multiple successive generations to go north before a late-summer generation flies south). Choices A, C, and D describe monarch habits without contrasting them with birds.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Marshallese navigators in the Pacific historically crafted stick charts called mattang and rebbelib from coconut palm fronds and cowrie shells.\n- Curved palm ribs represented intersecting ocean swells refracted around islands, while shells marked island locations.\n- Unlike European paper charts scaled to fixed compass bearings, stick charts were memorized on land and left behind before voyages.\n- Navigators piloted canoes at sea by feeling subtle wave rhythms against the hull.",
    question_text:
      "The student wants to contrast Marshallese stick charts with European paper charts in terms of how navigators used them. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Marshallese stick charts used curved coconut palm ribs to depict ocean swells and cowrie shells to mark islands.",
      B: "European mariners relied on paper charts drawn to scale with fixed compass bearings when crossing open oceans.",
      C: "Skilled Marshallese navigators could detect subtle changes in ocean swells simply by feeling wave motion against their canoe hulls.",
      D: "Unlike European paper charts used at sea with fixed compass bearings, Marshallese stick charts mapped wave-swell patterns to be memorized on land before navigators guided canoes by hull rhythms alone.",
    },
    correct_option: "D",
    explanation:
      "Choice D contrasts both chart traditions in terms of practical navigation: European paper charts with compass bearings carried at sea vs. Marshallese stick charts mapping wave swells, memorized on land and left behind. Choices A and C describe only Marshallese methods, while Choice B describes only European charts.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Yellowstone National Park contains roughly half of the world's active geysers, including Old Faithful.\n- Beneath the park lies a massive volcanic magma chamber that heats deep underground water.\n- Narrow fractures in surrounding volcanic rock trap rising steam and superheated water under high pressure.\n- When pressure finally overcomes the weight of the overlying water column, a geyser erupts through the surface vent.",
    question_text:
      "The student wants to explain the geological cause of geyser eruptions in Yellowstone National Park. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "In Yellowstone, a deep volcanic magma chamber superheats groundwater trapped in narrow rock fractures until rising pressure forces water and steam out through a surface vent.",
      B: "Yellowstone National Park is home to Old Faithful and roughly half of all active geysers on Earth.",
      C: "Old Faithful erupts regularly in Yellowstone National Park, drawing visitors from around the world.",
      D: "Narrow fractures in volcanic rock surround deep underground reservoirs beneath Yellowstone National Park.",
    },
    correct_option: "A",
    explanation:
      "Choice A explains the complete geological cause: a magma chamber heats groundwater, narrow rock fractures trap it under pressure, and pressure forces an eruption. Choices B, C, and D omit either the magma heat source or the pressure-buildup mechanism.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Kente cloth is a handwoven silk-and-cotton textile created by Akan and Ewe weavers in Ghana and Togo.\n- Weavers produce narrow strips about 10 centimeters wide on horizontal wooden looms and sew them together into large cloths.\n- More than three hundred named geometric patterns carry specific proverbs, historical stories, or moral concepts.\n- Gold threads symbolize wealth and royalty, while green represents renewal and spiritual growth.",
    question_text:
      "The student wants to explain how kente cloth conveys meaning through its designs and colors. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Akan and Ewe weavers in Ghana and Togo sew 10-centimeter handwoven silk-and-cotton strips into larger kente cloths.",
      B: "Traditional kente cloth incorporates over three hundred distinct geometric motifs developed by West African weavers.",
      C: "Horizontal wooden looms are used by artisans in Ghana and Togo to weave narrow strips of silk and cotton.",
      D: "Kente cloth conveys proverbs, histories, and moral ideas through over three hundred named geometric patterns and symbolic colors such as gold for royalty and green for renewal.",
    },
    correct_option: "D",
    explanation:
      "Choice D directly addresses how kente cloth conveys meaning using both designs (over three hundred named patterns carrying proverbs, histories, and moral ideas) and colors (gold for royalty, green for renewal). Choices A and C focus on construction techniques, and Choice B omits color symbolism and proverbs.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Beneath the dome of London's St. Paul's Cathedral runs a circular stone walkway 32 meters across, known as the Whispering Gallery.\n- A person whispering softly against one wall can be heard clearly by someone standing 32 meters away on the opposite side.\n- Physicists explain that sound waves cling to the smooth concave stone wall rather than scattering into the open rotunda.\n- Lord Rayleigh analyzed this acoustic effect in 1878, naming it 'whispering-gallery waves.'",
    question_text:
      "The student wants to explain the acoustic phenomenon behind St. Paul's Whispering Gallery. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Built beneath the dome of St. Paul's Cathedral in London, the Whispering Gallery is a circular stone walkway measuring 32 meters across.",
      B: "In 1878, physicist Lord Rayleigh coined the term 'whispering-gallery waves' after visiting London.",
      C: "In St. Paul's Whispering Gallery, a soft whisper travels 32 meters to the opposite side because smooth concave stone walls guide sound waves along the curve instead of letting them scatter.",
      D: "Visitors to St. Paul's Cathedral can stand on opposite sides of a circular walkway 32 meters apart.",
    },
    correct_option: "C",
    explanation:
      "Choice C states the phenomenon (a whisper carries 32 meters across the gallery) and explains its acoustic cause (smooth concave walls guide sound waves along the curve instead of scattering them). Choices A, B, and D omit the acoustic mechanism.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "easy",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In 1967, graduate student Jocelyn Bell Burnell analyzed miles of paper chart data from a new radio telescope in Cambridge, England.\n- She noticed a faint, unusually regular radio pulse repeating exactly every 1.337 seconds.\n- Initially nicknamed 'LGM-1' ('Little Green Men') in jest, the signal proved to come from a rapidly spinning, ultra-dense neutron star.\n- Today these cosmic beacons are known as pulsars.",
    question_text:
      "The student wants to introduce Jocelyn Bell Burnell's 1967 discovery and identify what caused the signal. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "In 1967, graduate student Jocelyn Bell Burnell discovered the first pulsar—a rapidly spinning, ultra-dense neutron star—after spotting a radio signal pulsing every 1.337 seconds in Cambridge telescope data.",
      B: "A new radio telescope in Cambridge, England, produced miles of paper chart recordings in 1967.",
      C: "Astronomers jokingly called a repeating 1967 radio signal 'LGM-1,' short for 'Little Green Men.'",
      D: "Pulsars are rapidly spinning neutron stars that emit steady pulses of radio waves.",
    },
    correct_option: "A",
    explanation:
      "Choice A introduces Jocelyn Bell Burnell and her 1967 discovery (the repeating 1.337-second pulse in Cambridge data) and identifies its true source (a rapidly spinning neutron star, or pulsar). Choices B, C, and D omit either Burnell or the pulsar identification.",
  },

  // =========================================================================
  // MEDIUM (20 Questions)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Paleontologists Neil Shubin, Ted Daeschler, and Farish Jenkins discovered Tiktaalik roseae in 375-million-year-old Arctic rock in 2004.\n- Tiktaalik had fishlike scales, gills, and webbed fins, yet its front fins contained sturdy wrist bones capable of supporting weight.\n- Unlike typical fish, Tiktaalik also possessed a flattened, crocodile-like skull and a flexible neck.\n- Scientists classify Tiktaalik as a key transitional fossil linking lobe-finned fish to four-legged land vertebrates (tetrapods).",
    question_text:
      "The student wants to introduce Tiktaalik roseae to an audience unfamiliar with transitional fossils and explain why scientists consider it an evolutionary bridge. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Discovered in 2004 in 375-million-year-old Arctic rock, Tiktaalik roseae combined fish features like gills and scales with tetrapod traits like a flexible neck and weight-bearing wrist bones, marking an evolutionary bridge between fish and land vertebrates.",
      B: "Paleontologists Neil Shubin, Ted Daeschler, and Farish Jenkins excavated Tiktaalik roseae from Arctic rock in 2004.",
      C: "Unlike typical fish, Tiktaalik roseae had a flattened skull resembling a crocodile's and could move its neck independently.",
      D: "Lobe-finned fish lived in ancient waterways roughly 375 million years ago before four-legged tetrapods colonized land.",
    },
    correct_option: "A",
    explanation:
      "Choice A introduces Tiktaalik with its discovery context and explicitly illustrates why it is an evolutionary bridge—showing how it combined fish features (gills, scales) with land-vertebrate traits (flexible neck, weight-bearing wrist bones) without assuming prior knowledge of 'transitional fossils.' Choices B, C, and D leave out either the mixed anatomy or the evolutionary link to land vertebrates.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Founded in Florence in 1397, the Medici Bank grew into Europe's largest financial institution during the fifteenth century.\n- Unlike earlier merchant partnerships, the Medici organized branches across London, Bruges, and Geneva as semi-independent subsidiaries.\n- Medici clerks relied on double-entry bookkeeping, recording every transaction as matching debits and credits.\n- They also issued bills of exchange, allowing merchants to settle foreign debts without hauling heavy gold coins along bandit-prone roads.",
    question_text:
      "The student wants to explain two financial innovations that helped the Medici Bank operate safely and effectively across Europe. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Founded in Florence in 1397, the Medici Bank operated branches in European cities including London, Bruges, and Geneva.",
      B: "The Medici Bank strengthened fifteenth-century European operations by tracking debits and credits through double-entry bookkeeping and issuing bills of exchange that spared merchants from transporting gold on dangerous roads.",
      C: "By structuring branches as semi-independent subsidiaries, the Medici Bank avoided the partnership model used by earlier merchants.",
      D: "Bills of exchange let fifteenth-century European merchants settle debts abroad without carrying heavy gold coins.",
    },
    correct_option: "B",
    explanation:
      "Choice B identifies two specific financial innovations (double-entry bookkeeping and bills of exchange) and explains how they improved accuracy and safety across Europe. Choice A mentions only locations; Choice C mentions only subsidiary structure; and Choice D omits the Medici Bank and a second innovation.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- To feed Tenochtitlan's population of over 200,000, Aztec engineers built chinampas—artificial islands woven from reeds and anchored by willow trees in shallow Lake Texcoco.\n- Farmers dredged nutrient-rich lake-bottom muck onto the plots, creating naturally irrigated soil.\n- Chinampas yielded up to seven harvests per year, compared with one or two harvests on rain-fed mainland fields.\n- Maize, squash, beans, and amaranth grown on chinampas supplied an estimated half to two-thirds of the capital's food.",
    question_text:
      "The student wants to explain how chinampas boosted agricultural productivity in Tenochtitlan using quantitative evidence from the notes. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Aztec engineers anchored reed-woven chinampas in shallow Lake Texcoco using willow trees.",
      B: "Rain-fed mainland fields in central Mexico typically produced only one or two harvests per year.",
      C: "Tenochtitlan's population grew past 200,000 residents who ate maize, squash, beans, and amaranth.",
      D: "By dredging fertile lakebed muck onto irrigated Lake Texcoco islands, Aztec chinampas produced up to seven harvests a year—versus one or two on mainland fields—and supplied half to two-thirds of Tenochtitlan's food.",
    },
    correct_option: "D",
    explanation:
      "Choice D explains how chinampas worked (lakebed muck on irrigated islands) and uses the quantitative comparisons from the notes (up to seven harvests vs. one or two, supplying half to two-thirds of the city's food). Choices A, B, and C omit the productivity comparison and food-supply figures.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Forest ecologist Suzanne Simard investigated underground connections among Douglas fir and paper birch trees in British Columbia.\n- Microscopic fungal filaments called mycorrhizae link the root tips of different trees into vast subterranean networks.\n- Simard injected trees with radioactive carbon isotopes to trace nutrient movement.\n- She found that shaded fir seedlings received significant carbon from sun-drenched birch trees through these shared fungal conduits.",
    question_text:
      "The student wants to introduce Suzanne Simard and her experimental finding to an audience unfamiliar with mycorrhizae. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Using radioactive carbon isotopes, forest ecologist Suzanne Simard demonstrated that sunlit birch trees transfer carbon to shaded fir seedlings through mycorrhizae—microscopic fungal filaments linking tree roots underground.",
      B: "Suzanne Simard conducted forestry experiments in British Columbia involving Douglas fir and paper birch trees.",
      C: "Radioactive carbon tracing revealed that shaded Douglas fir seedlings absorb nutrients from neighboring trees.",
      D: "Mycorrhizae form vast subterranean networks across forests in British Columbia.",
    },
    correct_option: "A",
    explanation:
      "Choice A introduces Simard, states her experimental finding (birches transferring carbon to shaded fir seedlings via isotope tracing), and defines mycorrhizae ('microscopic fungal filaments linking tree roots underground') for an unfamiliar audience. Choices B, C, and D omit either the definition or Simard's finding.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Sun-dried earthen adobe bricks are made from clay, sand, and straw and require minimal fuel to produce.\n- Kiln-fired clay bricks must be baked at around 1,000 degrees Celsius, consuming large amounts of wood or fossil fuel.\n- However, adobe walls easily erode in prolonged heavy rain unless coated with protective lime plaster.\n- Fired bricks resist water damage far better, making them more durable in wet climates.",
    question_text:
      "The student wants to compare the environmental and structural trade-offs between sun-dried adobe and kiln-fired brick. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Because kiln-fired clay bricks are baked at roughly 1,000 degrees Celsius, producing them demands substantial fuel.",
      B: "Sun-dried adobe uses clay, sand, and straw and must be coated with lime plaster in rainy regions.",
      C: "While sun-dried adobe requires far less production fuel than kiln-fired bricks baked at 1,000 degrees Celsius, fired bricks resist wet-weather erosion much better than unplastered adobe.",
      D: "Kiln-fired bricks are widely favored in wet climates because they withstand prolonged heavy rain.",
    },
    correct_option: "C",
    explanation:
      "Choice C captures both sides of the comparison: the environmental trade-off (adobe requires minimal fuel compared with 1,000°C kiln firing) and the structural trade-off (fired brick resists rain erosion better than unplastered adobe). Choices A, B, and D each focus on only one material or one dimension.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Igor Stravinsky's ballet score The Rite of Spring premiered in Paris on May 29, 1913.\n- Its jagged, dissonant chords and pounding asymmetric rhythms shocked audiences accustomed to Romantic ballet.\n- Shouting and whistling broke out in the theater, forcing choreographer Vaslav Nijinsky to yell tempo counts from the wings.\n- Just one year later, a Paris concert performance without choreography drew a rapturous ovation, and the score is now a staple of the orchestral repertoire.",
    question_text:
      "The student wants to highlight the surprisingly rapid shift in how audiences received The Rite of Spring between 1913 and 1914. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "At the May 1913 Paris premiere of The Rite of Spring, audience shouting was so loud that choreographer Vaslav Nijinsky had to shout counts from the wings.",
      B: "Igor Stravinsky's The Rite of Spring featured jagged chords and asymmetric rhythms that departed sharply from Romantic ballet.",
      C: "After sparking shouts and whistles at its tumultuous 1913 Paris premiere, Stravinsky's The Rite of Spring earned a rapturous ovation in a 1914 concert performance just one year later.",
      D: "Today, Igor Stravinsky's 1913 score The Rite of Spring is performed regularly by orchestras worldwide.",
    },
    correct_option: "C",
    explanation:
      "Choice C emphasizes the rapid shift in reception over a single year—from audience uproar in May 1913 to a rapturous concert ovation in 1914. Choices A and B mention only the 1913 premiere, while Choice D mentions only modern popularity.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In 1982, residents of Apo Island in the Philippines closed 10 percent of their coral reef to all fishing as a no-take reserve.\n- Marine biologist Angel Alcala tracked fish populations inside and outside the sanctuary over two decades.\n- By 2001, biomass of large predatory reef fish inside the reserve had tripled.\n- Rather than shrinking local incomes, spillover of adult fish into adjacent open waters raised nearby catch rates and helped sustain the island's fishery.",
    question_text:
      "The student wants to explain how Apo Island's fishing ban benefited local fishers, citing specific findings from Angel Alcala's research. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "In 1982, Apo Island residents set aside 10 percent of their surrounding coral reef as a no-take marine reserve.",
      B: "Tracking Apo Island's 1982 no-take reserve, marine biologist Angel Alcala found that large predatory fish biomass tripled inside the sanctuary by 2001, creating spillover that boosted catch rates in nearby open waters.",
      C: "Angel Alcala studied coral reef fisheries in the Philippines for two decades starting in the 1980s.",
      D: "Marine reserves protect coral reef habitats by prohibiting commercial and local fishing within designated boundaries.",
    },
    correct_option: "B",
    explanation:
      "Choice B connects the reserve directly to fishers' benefit (spillover raising catch rates in open waters) and cites Alcala's quantitative findings (10 percent reserve, tripled predatory fish biomass by 2001). Choices A, C, and D omit the spillover mechanism and Alcala's specific findings.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Silica aerogel is a synthetic solid formed by removing liquid from a silica gel while preserving its delicate pore network.\n- Up to 99.8 percent of an aerogel block's volume consists of air trapped inside nanometer-scale pores.\n- Because gas molecules inside those tiny pores cannot easily collide or transfer heat, aerogel is an extraordinary thermal insulator.\n- NASA used aerogel tiles on Mars rovers to keep electronics warm during minus-90-degree-Celsius Martian nights.",
    question_text:
      "The student wants to introduce silica aerogel to an unfamiliar audience by explaining its structure, why it insulates so well, and a real-world application. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Silica aerogel—a synthetic solid made up of up to 99.8 percent air trapped in nanometer pores that block heat transfer—was used by NASA to insulate Mars rover electronics against minus-90-degree-Celsius nights.",
      B: "NASA engineers protected Mars rover electronics from freezing temperatures during minus-90-degree-Celsius Martian nights.",
      C: "Silica aerogel is created when liquid is carefully extracted from a silica gel without collapsing its microscopic structure.",
      D: "Because tiny pores restrict gas collisions, silica aerogel conducts very little thermal energy.",
    },
    correct_option: "A",
    explanation:
      "Choice A accomplishes all three parts of the goal: it explains aerogel's structure (synthetic solid, 99.8% air in nanometer pores), explains why it insulates (pores block heat transfer), and provides the NASA Mars rover application. Choices B, C, and D cover only one element each.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Around 1008 CE, Japanese courtier Murasaki Shikibu completed The Tale of Genji.\n- Spanning fifty-four chapters and more than four hundred characters, the narrative traces psychological nuance across three generations of Heian nobles.\n- Scholars widely regard The Tale of Genji as the world's first full-length novel.\n- By comparison, Miguel de Cervantes's Don Quixote—often called Europe's first modern novel—did not appear until 1605, nearly six centuries later.",
    question_text:
      "The student wants to emphasize the early chronology of The Tale of Genji relative to European literary history. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Murasaki Shikibu's The Tale of Genji spans fifty-four chapters and portrays over four hundred characters in Japan's Heian court.",
      B: "Scholars admire The Tale of Genji for its subtle psychological portraits of three generations of Japanese aristocrats.",
      C: "Miguel de Cervantes published Don Quixote in 1605, establishing a landmark in European novel writing.",
      D: "Completed around 1008 CE, Murasaki Shikibu's The Tale of Genji is widely considered the world's first full-length novel, predating Europe's Don Quixote (1605) by nearly six centuries.",
    },
    correct_option: "D",
    explanation:
      "Choice D clearly highlights the early chronology by placing The Tale of Genji around 1008 CE and explicitly contrasting it with Don Quixote in 1605—nearly six centuries later. Choices A and B omit Don Quixote and the comparative timeline, while Choice C omits The Tale of Genji.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Paleoclimatologists reconstruct ancient Earth conditions using natural archives such as tree rings and Antarctic ice cores.\n- Tree-ring widths record annual growing-season rainfall and temperature, typically extending back several thousand years.\n- Ice cores drilled in Antarctica trap microscopic bubbles of ancient air alongside frozen water isotopes.\n- Because Antarctic ice accumulates over hundreds of millennia, ice cores provide direct samples of atmospheric carbon dioxide dating back 800,000 years.",
    question_text:
      "The student wants to emphasize two methodological differences between tree-ring and ice-core climate records. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Paleoclimatologists rely on natural archives such as tree rings and Antarctic ice cores to study past climates.",
      B: "Antarctic ice cores preserve tiny bubbles of ancient air that let scientists measure atmospheric carbon dioxide directly.",
      C: "Whereas tree rings indirectly track local temperature and rainfall over a few thousand years, Antarctic ice cores capture direct air samples dating back 800,000 years.",
      D: "Tree-ring widths vary from year to year depending on local growing-season rainfall and temperature.",
    },
    correct_option: "C",
    explanation:
      "Choice C contrasts both methodologies across two dimensions: what they measure (indirect rainfall/temperature proxies vs. direct ancient air samples) and their time span (several thousand years vs. 800,000 years). Choices A, B, and D lack the direct methodological comparison.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Beginning in 2016, Barcelona urban planners grouped nine city blocks into pedestrian-focused 'superblocks.'\n- Through-traffic was restricted to perimeter avenues, while interior streets became car-free plazas and playgrounds.\n- Researchers at the Barcelona Institute for Global Health evaluated air quality in the Sant Antoni superblock.\n- After implementation, nitrogen dioxide levels fell by 25 percent and particulate matter dropped by 17 percent on interior streets.",
    question_text:
      "The student wants to explain Barcelona's superblock strategy and report its measured impact on air pollution. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Starting in 2016, Barcelona converted interior streets within nine-block 'superblocks' into car-free plazas, cutting nitrogen dioxide by 25 percent and particulate matter by 17 percent in Sant Antoni.",
      B: "Barcelona's Sant Antoni neighborhood participated in a public health study conducted by the Barcelona Institute for Global Health.",
      C: "Inside Barcelona's superblocks, former roadways were redesigned as community plazas and children's playgrounds.",
      D: "Air-quality sensors in Barcelona recorded a 25 percent decline in nitrogen dioxide emissions across selected streets.",
    },
    correct_option: "A",
    explanation:
      "Choice A describes the superblock strategy (grouping blocks to make interior streets car-free) and reports both measured pollution reductions (25 percent nitrogen dioxide and 17 percent particulate matter in Sant Antoni). Choices B, C, and D omit either the strategy or the specific pollution data.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In 1796, English physician Edward Jenner introduced cowpox vaccination to protect patients against smallpox.\n- Histories often credit Jenner with pioneering preventive inoculation against smallpox.\n- Yet seventy-five years earlier, in 1721, writer Lady Mary Wortley Montagu introduced variolation to London after observing Ottoman physicians in Constantinople.\n- Variolation deliberately exposed healthy people to fluid from mild smallpox blisters, lowering death rates compared with natural infection.",
    question_text:
      "The student wants to highlight an overlooked earlier chronology in the history of smallpox prevention. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Edward Jenner introduced cowpox vaccination in 1796, earning fame for protecting patients against smallpox.",
      B: "Ottoman physicians in Constantinople practiced variolation by exposing healthy individuals to fluid from mild smallpox blisters.",
      C: "Although Edward Jenner's 1796 cowpox vaccine is often treated as the starting point of smallpox prevention, Lady Mary Wortley Montagu had introduced Ottoman variolation to London seventy-five years earlier in 1721.",
      D: "Variolation reduced smallpox mortality rates compared with catching the disease naturally.",
    },
    correct_option: "C",
    explanation:
      "Choice C directly highlights the overlooked chronology by contrasting Jenner's well-known 1796 milestone with Montagu's introduction of variolation seventy-five years earlier in 1721. Choices A, B, and D each omit the chronological contrast between the two figures.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- During the fourteenth-century Yuan dynasty, kilns in Jingdezhen, China, pioneered iconic blue-and-white porcelain.\n- Potters painted cobalt-oxide designs onto translucent white kaolin clay before firing the vessels under clear glaze.\n- Crucially, the finest cobalt ore—known in China as 'Mohammedan blue'—was imported overland and by sea from mines in Kashan, Persia.\n- Merchants then exported finished Jingdezhen porcelain across Southeast Asia, the Middle East, and Europe.",
    question_text:
      "The student wants to show how global trade both supplied the raw material for Yuan-era Jingdezhen porcelain and distributed the finished art. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Fourteenth-century potters in Jingdezhen painted blue designs onto white kaolin clay vessels before applying a clear glaze.",
      B: "Yuan-era Jingdezhen potters relied on cobalt ore imported from Persia to paint their blue-and-white porcelain, which merchants then exported across Asia, the Middle East, and Europe.",
      C: "Cobalt ore mined in Kashan, Persia, was prized by Chinese ceramicists under the name 'Mohammedan blue.'",
      D: "Finished blue-and-white porcelain from Jingdezhen became sought after by collectors throughout the Middle East and Europe.",
    },
    correct_option: "B",
    explanation:
      "Choice B covers both sides of the global trade loop: importing raw cobalt from Persia and exporting finished porcelain to Asia, the Middle East, and Europe. Choices A, C, and D omit one or both halves of that trade exchange.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Silbo Gomero is a whistled register of Spanish practiced on the rugged Canary Island of La Gomera.\n- Rather than inventing separate words, whistlers translate Spanish syllables into two distinct whistled vowels and four consonants.\n- Deep volcanic ravines on the island block ordinary shouting within a few hundred meters.\n- Silbo Gomero's high-pitched frequencies carry clearly up to 5 kilometers across steep valleys, letting shepherds relay messages without hiking for hours.",
    question_text:
      "The student wants to introduce Silbo Gomero to an unfamiliar audience and explain how it solves a geographic communication challenge. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Silbo Gomero—a whistled form of Spanish on La Gomera that converts syllables into pitched vowels and consonants—carries up to 5 kilometers across deep volcanic ravines where ordinary shouts quickly fade.",
      B: "On La Gomera, whistlers encode Spanish speech using two distinct whistled vowels and four whistled consonants.",
      C: "Steep volcanic ravines on the Canary Island of La Gomera make hiking between villages time-consuming.",
      D: "High-pitched whistles travel farther through open mountain air than spoken words.",
    },
    correct_option: "A",
    explanation:
      "Choice A introduces Silbo Gomero clearly (a whistled form of Spanish encoding syllables into vowels and consonants) and explains how it overcomes La Gomera's steep ravines (carrying up to 5 kilometers where shouts fail). Choices B, C, and D omit either the geographic problem or the linguistic explanation.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In the 1970s, astronomer Vera Rubin and colleague Kent Ford measured the speeds of stars orbiting the outer edges of spiral galaxies.\n- Based on visible starlight and gas, Newton's laws predicted outer stars should orbit much more slowly than inner stars.\n- Instead, Rubin found that outer stars orbited just as rapidly as stars near galactic centers.\n- Her flat rotation curves provided compelling evidence that galaxies are embedded in vast halos of unseen 'dark matter' whose gravity holds fast-moving outer stars in orbit.",
    question_text:
      "The student wants to introduce Vera Rubin's 1970s astronomical finding and explain why it pointed to dark matter for readers unfamiliar with galaxy rotation. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "In the 1970s, astronomer Vera Rubin found that stars at the edges of spiral galaxies orbited just as fast as inner stars—contradicting predictions from visible matter alone and pointing to unseen 'dark matter' providing extra gravity.",
      B: "Vera Rubin and Kent Ford spent the 1970s using spectrographs to measure orbital velocities in spiral galaxies.",
      C: "According to Newton's laws of gravity, stars far from a galaxy's bright center ought to move more slowly than inner stars.",
      D: "Dark matter is an invisible substance whose gravitational pull helps hold spiral galaxies together.",
    },
    correct_option: "A",
    explanation:
      "Choice A introduces Rubin and her 1970s finding (outer stars orbiting as fast as inner stars), explains why that contradicted predictions from visible matter, and connects it to unseen dark matter providing extra gravity. Choices B, C, and D each omit either the contradiction or Rubin's finding.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Over 2,500 years ago, Persian engineers developed qanats—gently sloping underground tunnels tapping mountain aquifers to bring water to arid plains.\n- Unlike open surface canals, qanats shield flowing water beneath soil and rock.\n- Because tunnels prevent desert sun and wind from evaporating water, qanats deliver water across tens of kilometers with minimal loss.\n- Relying purely on gravity, qanats require no mechanical pumps and avoid depleting groundwater faster than mountain rain refills it.",
    question_text:
      "The student wants to emphasize two advantages of ancient Persian qanats compared with open surface canals or pumped wells. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Over 2,500 years ago, Persian engineers excavated gently sloping underground tunnels called qanats into mountain aquifers.",
      B: "Qanats can transport mountain groundwater across tens of kilometers to irrigate dry lowland farms.",
      C: "In arid regions, open surface canals lose substantial volumes of water to desert sun and dry wind.",
      D: "Shielded underground from desert evaporation unlike open surface canals, ancient Persian qanats move water by gravity alone without mechanical pumps or over-depleting aquifers.",
    },
    correct_option: "D",
    explanation:
      "Choice D highlights two clear advantages relative to surface canals and pumped wells: shielding water from desert evaporation (unlike open canals) and operating purely by gravity without mechanical pumps or over-depleting aquifers. Choices A, B, and C omit the comparative advantages.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- The nocturnal Hawaiian bobtail squid hunts shrimp in shallow moonlit waters.\n- Normally, moonlight would cast a dark silhouette of the squid onto the sandy seafloor, alerting predators below.\n- However, the squid houses colonies of bioluminescent Vibrio fischeri bacteria inside a specialized light organ on its underside.\n- By adjusting the organ's shutters to match downwelling moonlight intensity, the squid erases its own shadow—a camouflage tactic called counterillumination.",
    question_text:
      "The student wants to explain how the Hawaiian bobtail squid uses symbiotic bacteria to avoid predators while hunting at night. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "The nocturnal Hawaiian bobtail squid forages for shrimp in shallow coastal waters lit by moonlight.",
      B: "To hide its silhouette from predators below while hunting in moonlight, the Hawaiian bobtail squid houses glowing Vibrio fischeri bacteria in an underside light organ whose glow matches overhead light and erases its shadow.",
      C: "Vibrio fischeri is a bioluminescent marine bacterium that lives inside a specialized organ in the Hawaiian bobtail squid.",
      D: "Counterillumination is a marine camouflage strategy used by animals that hunt near the ocean surface at night.",
    },
    correct_option: "B",
    explanation:
      "Choice B explains the complete predator-avoidance mechanism: housing glowing Vibrio fischeri bacteria in an underside organ and matching downwelling moonlight to erase the squid's shadow. Choices A, C, and D omit either the shadow-erasing mechanism or the symbiotic bacteria.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In eleventh-century Sichuan, merchants faced heavy iron coins that made long-distance silk trade cumbersome.\n- Song dynasty officials in 1024 took over a private merchant system to issue jiaozi, the world's first government-backed paper currency.\n- Printed from woodblocks with official seals to deter counterfeiters, jiaozi notes could be redeemed for metal coin.\n- By contrast, Europe's earliest official paper banknotes were not issued until Sweden's Stockholms Banco printed them in 1661.",
    question_text:
      "The student wants to highlight China's early lead in paper currency and explain why the currency was originally created. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Created in Song dynasty China in 1024 to spare merchants from hauling heavy iron coins, government-backed jiaozi paper currency predated Europe's first official banknotes (1661) by more than six centuries.",
      B: "Song dynasty officials printed jiaozi notes from woodblocks stamped with official seals to discourage counterfeiting.",
      C: "Sweden's Stockholms Banco became the first institution in Europe to issue official paper banknotes in 1661.",
      D: "Eleventh-century merchants in Sichuan struggled to carry bulky iron coins when trading silk over long distances.",
    },
    correct_option: "A",
    explanation:
      "Choice A addresses both parts of the goal: it explains why jiaozi was created (to replace cumbersome heavy iron coins in long-distance trade) and highlights China's early lead (1024 vs. Europe's first official banknotes in 1661). Choices B, C, and D omit either the origin reason or the chronological comparison with Europe.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In classical Japanese Noh theater, lead actors wear carved cypress-wood masks whose features appear neutral at eye level.\n- Because actors cannot move a wooden mask's mouth or brow, they rely on precise angles of the head to convey emotion.\n- Tilting the mask slightly upward, a movement called terashi ('brightening'), catches stage light and suggests joy or hope.\n- Dipping the chin downward, called kumori ('clouding'), casts shadows across the eyes and cheekbones to express sorrow.",
    question_text:
      "The student wants to explain how Noh actors express contrasting emotions using a static wooden mask. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Carved from cypress wood, classical Japanese Noh masks feature neutral expressions when viewed straight on.",
      B: "Although Noh masks are rigid wood, actors express contrasting emotions by tilting the mask upward (terashi) to catch light for joy or downward (kumori) to cast shadows for sorrow.",
      C: "In Noh theater, a downward tilt of the head called kumori creates shadows over the actor's cheekbones.",
      D: "Lead performers in classical Japanese Noh theater spend years mastering subtle posture and stage lighting.",
    },
    correct_option: "B",
    explanation:
      "Choice B clearly explains how actors convey contrasting emotions with an unmoving mask by detailing both terashi (tilting upward into light for joy) and kumori (dipping downward into shadow for sorrow). Choices A, C, and D omit one or both of the contrasting movements.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "medium",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Indigenous Haudenosaunee farmers perfected the 'Three Sisters' polyculture, planting maize, climbing beans, and squash together in mounded soil.\n- Maize stalks provide vertical trellises for bean vines, while beans host root bacteria that fix atmospheric nitrogen into soil fertilizer.\n- Broad, prickly squash leaves shade the ground, retaining moisture and suppressing weeds.\n- Agronomists find that Three Sisters plots consistently produce higher combined nutrition per hectare than single-crop monocultures grown separately.",
    question_text:
      "The student wants to explain how the Three Sisters crops assist one another and contrast the system's yield with monoculture farming. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Haudenosaunee farmers planted maize, climbing beans, and squash together in mounded soil.",
      B: "Agronomists have studied Indigenous Haudenosaunee planting methods to understand nitrogen fixation in legumes.",
      C: "Broad squash leaves shade agricultural soil, helping retain moisture and curb weed growth.",
      D: "In Three Sisters polyculture, maize supports climbing beans, beans enrich soil nitrogen, and squash leaves block weeds—yielding higher combined nutrition per hectare than single-crop monocultures.",
    },
    correct_option: "D",
    explanation:
      "Choice D specifies each crop's cooperative role (maize supports beans, beans fix nitrogen, squash shades soil/blocks weeds) and contrasts the system's yield with monocultures (higher combined nutrition per hectare). Choices A, B, and C omit either the mutual roles or the yield comparison.",
  },

  // =========================================================================
  // HARD (15 Questions)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- For decades, Maya archaeologists mapped ancient cities by cutting machete trails through dense Guatemalan jungle and recording visible stone mounds.\n- Because tree canopies hid low earthworks, surveys often underestimated rural housing and agricultural terraces.\n- In 2018, researchers flew airplanes firing lidar laser pulses over 2,100 square kilometers of the Petén basin, digitally stripping away forest cover.\n- Lidar revealed over 61,000 previously unmapped structures, raising population estimates for the Late Classic Maya lowlands to 7–11 million.",
    question_text:
      "The student wants to emphasize how lidar differed methodologically from traditional Maya surveys and cite the quantitative impact of that shift. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "In 2018, airborne lidar pulses scanned 2,100 square kilometers of Guatemala's Petén basin beneath the jungle canopy.",
      B: "Unlike traditional machete-trail surveys that missed canopy-hidden earthworks, airborne lidar digitally penetrated forest cover across 2,100 square kilometers, uncovering over 61,000 structures and lifting Late Classic lowland population estimates to 7–11 million.",
      C: "Traditional Maya ground surveys relied on cutting trails through dense Guatemalan jungle, which led archaeologists to underestimate rural terraces.",
      D: "Lidar surveys in 2018 led researchers to estimate that between 7 and 11 million people inhabited the Late Classic Maya lowlands.",
    },
    correct_option: "B",
    explanation:
      "Choice B captures both the methodological contrast (machete-trail ground surveys hampered by canopy vs. airborne laser pulses digitally stripping away forest cover) and the quantitative impact (61,000 new structures across 2,100 sq km, raising population estimates to 7–11 million). Choices A, C, and D each omit either the methodological comparison or the full quantitative impact.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Kevlar is a synthetic aramid fiber famous for tensile strength and used in ballistic armor.\n- Kevlar absorbs kinetic energy by resisting stretching, breaking after elongating only about 3 to 4 percent.\n- Golden orb-weaver spider dragline silk has lower peak tensile strength than Kevlar but can stretch up to 35 percent before snapping.\n- Because toughness measures both strength and stretch before fracture, spider dragline silk is roughly three times tougher by weight than Kevlar.",
    question_text:
      "The student wants to resolve the apparent paradox of how spider silk can be tougher than Kevlar despite having lower tensile strength. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Synthetic Kevlar fibers are widely used in ballistic armor because of their exceptional tensile strength.",
      B: "Golden orb-weaver spider dragline silk stretches up to 35 percent before breaking, far more than Kevlar's 3 to 4 percent.",
      C: "Although spider dragline silk has lower peak tensile strength than Kevlar, it stretches up to 35 percent before snapping—compared with Kevlar's 3 to 4 percent—making it roughly three times tougher by weight.",
      D: "Materials scientists define toughness as the total energy a fiber absorbs before fracturing.",
    },
    correct_option: "C",
    explanation:
      "Choice C resolves the paradox directly: even though spider silk has lower peak tensile strength, its far greater elasticity (35 percent stretch vs. Kevlar's 3 to 4 percent) gives it roughly three times Kevlar's toughness by weight. Choices A, B, and D each state isolated pieces without resolving the strength-versus-toughness paradox.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- During the Great Depression, countries adhering to the gold standard kept interest rates high to defend gold reserves, deepening deflation.\n- Economists Barry Eichengreen and Jeffrey Sachs compared industrial recovery across countries that left gold early versus those that stayed on gold.\n- Britain abandoned the gold standard in September 1931, allowing currency depreciation and lower interest rates.\n- By 1935, British industrial production stood 10 percent above its 1929 peak, whereas France—which clung to gold until 1936—remained 22 percent below 1929 output.",
    question_text:
      "The student wants to use Eichengreen and Sachs's comparative data to argue that leaving the gold standard earlier aided Depression-era recovery. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Barry Eichengreen and Jeffrey Sachs compared industrial output among nations that kept or abandoned the gold standard in the 1930s.",
      B: "After abandoning the gold standard in September 1931, Britain allowed its currency to depreciate and lowered domestic interest rates.",
      C: "Countries on the gold standard during the Great Depression maintained high interest rates to protect gold reserves, worsening deflation.",
      D: "Supporting Eichengreen and Sachs's comparison, Britain left the gold standard in 1931 and saw industrial output reach 10 percent above its 1929 peak by 1935, whereas France—staying on gold until 1936—lagged 22 percent below 1929 levels.",
    },
    correct_option: "D",
    explanation:
      "Choice D uses Eichengreen and Sachs's comparative quantitative data (Britain leaving gold in 1931 and hitting +10% above 1929 industrial output by 1935 vs. France staying on gold until 1936 and sitting at -22%) to demonstrate that earlier exit aided recovery. Choices A, B, and C omit the comparative output figures.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Coast redwoods tower over 100 meters along northern California's fog belt, yet receive almost no rain during dry summer months.\n- Plant physiologist Todd Dawson measured stable hydrogen and oxygen isotopes in redwood sap to distinguish rainwater from summer fog.\n- He found that redwoods not only absorb fog moisture directly through their needles, but also drip condensed fog onto forest soil.\n- Fog drip supplied roughly 34 percent of the annual water uptake for redwoods and understory ferns during dry summers.",
    question_text:
      "The student wants to introduce Todd Dawson's isotope study and explain how it solved the puzzle of coast redwoods thriving through rainless summers. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Coast redwoods in northern California regularly grow past 100 meters despite experiencing dry, rainless summers.",
      B: "By tracing isotopes in redwood sap, plant physiologist Todd Dawson showed that coast redwoods survive dry summers by absorbing fog through needles and dripping condensed fog to the soil, supplying roughly 34 percent of annual water.",
      C: "Todd Dawson measured hydrogen and oxygen isotopes to tell the difference between winter rainwater and coastal summer fog.",
      D: "Understory ferns growing beneath coast redwoods rely on moisture dripping from tall canopy branches during summer.",
    },
    correct_option: "B",
    explanation:
      "Choice B introduces Dawson and his isotope method, ties it to the puzzle (surviving rainless summers), and explains both fog uptake pathways plus the 34 percent water contribution. Choices A, C, and D omit either the puzzle resolution or Dawson's dual-pathway findings.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Poet Emily Dickinson published fewer than a dozen poems during her lifetime (1830–1886), stitching nearly 800 more into forty hand-sewn booklets called fascicles.\n- When editors Thomas Wentworth Higginson and Mabel Loomis Todd issued Poems (1890) posthumously, they smoothed Dickinson's unconventional dashes into commas and altered rhymes to fit Victorian norms.\n- Readers knew only those heavily edited versions for over sixty years.\n- Not until 1955 did scholar Thomas H. Johnson publish a complete variorum edition restoring Dickinson's original punctuation, capitalization, and line breaks.",
    question_text:
      "The student wants to trace the delayed publication history that kept readers from seeing Emily Dickinson's unedited poetry until 1955. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Although Emily Dickinson left nearly 800 poems in hand-sewn fascicles, her 1890 posthumous editors altered her dashes and rhymes to suit Victorian tastes, delaying an edition restoring her original punctuation and line breaks until 1955.",
      B: "Emily Dickinson hand-sewed nearly 800 poems into forty booklets called fascicles while publishing fewer than twelve in her lifetime.",
      C: "In 1890, editors Thomas Wentworth Higginson and Mabel Loomis Todd replaced Emily Dickinson's unconventional dashes with standard commas.",
      D: "Scholar Thomas H. Johnson's 1955 variorum edition preserved Emily Dickinson's idiosyncratic capitalization and punctuation.",
    },
    correct_option: "A",
    explanation:
      "Choice A traces the entire chronological arc from Dickinson's unpublished fascicles through the 1890 editorial alterations to the 1955 restoration of her original punctuation and line breaks. Choices B, C, and D capture only single stages of that history.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Commercial gillnets often accidentally entangle endangered sea turtles and dolphins as unintended bycatch.\n- Acoustic 'pingers' attached to nets emit high-frequency sounds that warn echolocating dolphins away, yet sea turtles largely ignore acoustic signals.\n- Marine conservationist Jesse Senko tested clipping battery-powered green LED lights along gillnet floats off Baja California.\n- Illuminated nets cut accidental sea turtle bycatch by 63 percent without reducing fishers' target halibut catch.",
    question_text:
      "The student wants to explain why Jesse Senko used a different bycatch-reduction method than acoustic pingers and highlight the quantitative success of Senko's approach. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Acoustic pingers emit high-frequency sounds that deter echolocating dolphins from becoming tangled in commercial gillnets.",
      B: "Off Baja California, Jesse Senko tested battery-powered green LED lights along commercial gillnet floats.",
      C: "Because sea turtles largely ignore the acoustic pingers that deter dolphins, Jesse Senko attached green LED lights to gillnets, cutting sea turtle bycatch by 63 percent without lowering target halibut catches.",
      D: "Commercial gillnet fisheries can reduce sea turtle mortality by adopting new conservation gear tested in Mexico.",
    },
    correct_option: "C",
    explanation:
      "Choice C explains why acoustic pingers fell short for turtles (turtles ignore acoustic signals) and contrasts that with Senko's green LED method and its quantitative success (63 percent drop in turtle bycatch with no loss of target halibut catch). Choices A, B, and D omit either the reason for the methodological shift or the 63 percent result.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Built in Rome around 125 CE, the Pantheon features an unreinforced concrete dome spanning 43.3 meters—still the world's largest.\n- To keep the dome from collapsing under its own weight, Roman builders varied aggregate density from heavy travertine stone at the base to featherweight volcanic pumice near the crown.\n- Inside, five rings of sunken square coffers thinned the concrete without sacrificing stiffness.\n- At the apex, a 9-meter open circle called the oculus eliminates the heaviest crown compression while admitting daylight.",
    question_text:
      "The student wants to explain how multiple engineering techniques worked together to prevent the Pantheon's massive unreinforced dome from collapsing. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Completed around 125 CE, the Roman Pantheon holds the world's largest unreinforced concrete dome at 43.3 meters across.",
      B: "Builders used lightweight volcanic pumice near the upper tiers of the Pantheon's concrete dome.",
      C: "The 9-meter circular oculus at the top of the Pantheon admits natural daylight into the Roman temple's interior.",
      D: "Roman builders kept the Pantheon's 43.3-meter unreinforced concrete dome standing by grading aggregates from heavy travertine to light pumice, carving weight-saving coffers, and leaving a 9-meter oculus open at the crown.",
    },
    correct_option: "D",
    explanation:
      "Choice D synthesizes all three structural weight-reduction strategies (graded aggregate from travertine to pumice, sunken coffers, and the 9-meter open oculus) and ties them to preventing the 43.3-meter dome from collapsing. Choices A, B, and C mention only single features.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In 'just intonation,' musical intervals are tuned to pure whole-number frequency ratios, producing beatless, resonant chords in a single key.\n- However, pure ratios accumulate a slight pitch discrepancy—called the Pythagorean comma—when musicians modulate into distant keys.\n- 'Equal temperament' resolves this problem by dividing the octave into twelve mathematically uniform semitones.\n- Every interval except the octave is slightly impure in equal temperament, yet keyboards can play smoothly in all twelve keys without retuning.",
    question_text:
      "The student wants to contrast the acoustic trade-off between just intonation and equal temperament. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Just intonation tunes chords to pure whole-number frequency ratios that sound exceptionally resonant in a single key.",
      B: "Whereas just intonation achieves pure, beatless chords in one key at the cost of going out of tune in distant keys, equal temperament accepts slight interval impurity so musicians can modulate freely across all twelve keys.",
      C: "Equal temperament divides the octave into twelve uniform semitones so keyboard players never have to retune between pieces.",
      D: "When musicians modulate across distant keys under pure frequency ratios, a discrepancy known as the Pythagorean comma emerges.",
    },
    correct_option: "B",
    explanation:
      "Choice B captures the core trade-off for both systems: just intonation offers pure chords in one key but fails on distant modulations, while equal temperament sacrifices pure intervals for universal playability across all twelve keys. Choices A, C, and D present only one side of the trade-off.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- For nearly two millennia, European astronomy followed Aristotle's doctrine that the starry heavens above the Moon were eternal and unchanging.\n- On November 11, 1572, Danish astronomer Tycho Brahe spotted a blazing 'new star' in Cassiopeia outshining Venus.\n- Using precise sextant sightings over eighteen months, Brahe proved the object showed no daily parallax shift.\n- Because lack of parallax placed the star far beyond the Moon, Brahe's observations shattered Aristotelian dogma that celestial spheres never alter.",
    question_text:
      "The student wants to explain how Tycho Brahe's 1572 measurements overturned a two-millennium-old astronomical belief. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "On November 11, 1572, Danish astronomer Tycho Brahe observed a bright new star in the constellation Cassiopeia.",
      B: "For almost two thousand years, European scholars accepted Aristotle's view that the heavens beyond the Moon never changed.",
      C: "By proving his 1572 'new star' showed no parallax and therefore lay far beyond the Moon, Tycho Brahe overturned Aristotle's two-millennium-old doctrine of an unchanging starry sky.",
      D: "Tycho Brahe tracked a bright celestial object for eighteen months using precision sextant measurements.",
    },
    correct_option: "C",
    explanation:
      "Choice C links Brahe's measurement (no parallax, placing the 1572 star beyond the Moon) directly to its historical consequence (overturning Aristotle's 2,000-year-old doctrine of unchanging heavens). Choices A, B, and D each omit either the parallax proof or the Aristotelian belief it disproved.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Roughly 56 million years ago, Earth experienced an abrupt warming spike called the Paleocene–Eocene Thermal Maximum (PETM).\n- Deep-sea sediment cores show a sharp drop in carbon-13 isotopes, indicating massive releases of carbon into oceans and air.\n- Global average temperatures climbed 5 to 8 degrees Celsius within a few thousand years.\n- Acidified seawater dissolved calcium carbonate shells across the deep ocean floor, wiping out 30 to 50 percent of deep-sea foraminifera species.",
    question_text:
      "The student wants to explain the chain of cause and ecological impact during the PETM using specific quantitative details from the notes. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Deep-sea sediment cores from 56 million years ago preserve evidence of a sharp shift in carbon-13 isotopes.",
      B: "During the PETM 56 million years ago, massive carbon releases drove global warming of 5 to 8 degrees Celsius and acidified oceans, dissolving seafloor shells and killing 30 to 50 percent of deep-sea foraminifera species.",
      C: "The Paleocene–Eocene Thermal Maximum was an ancient episode of rapid planetary warming that occurred 56 million years ago.",
      D: "Ocean acidification during ancient warming intervals dissolved calcium carbonate shells resting on the deep seafloor.",
    },
    correct_option: "B",
    explanation:
      "Choice B traces the full causal chain (massive carbon release -> 5–8°C warming and ocean acidification -> shell dissolution) and ends with the quantitative ecological impact (30 to 50 percent loss of deep-sea foraminifera species). Choices A, C, and D omit either the quantitative figures or the causal chain.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In 1966, microbiologist Thomas Brock sampled boiling hot springs in Yellowstone National Park.\n- He isolated Thermus aquaticus, an extremophile bacterium thriving at temperatures above 70 degrees Celsius.\n- Later, biochemist Kary Mullis needed an enzyme that would not break down during the 95-degree-Celsius heating cycles of polymerase chain reaction (PCR), a technique for copying DNA.\n- Using heat-stable Taq polymerase from Brock's Yellowstone bacterium enabled automated PCR, revolutionizing medical diagnostics and forensics.",
    question_text:
      "The student wants to introduce Thomas Brock's discovery to an audience unfamiliar with PCR and explain how an extremophile bacterium enabled a major medical technology. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Microbiologist Thomas Brock discovered Thermus aquaticus in Yellowstone National Park hot springs in 1966.",
      B: "Polymerase chain reaction (PCR) is a widely used laboratory method in medical diagnostics and forensic science.",
      C: "Biochemist Kary Mullis relied on Taq polymerase during high-temperature laboratory cycles reaching 95 degrees Celsius.",
      D: "In 1966, Thomas Brock isolated Thermus aquaticus from boiling Yellowstone springs; its heat-stable enzyme later kept DNA-copying cycles (PCR) from failing at 95 degrees Celsius, revolutionizing medical diagnostics and forensics.",
    },
    correct_option: "D",
    explanation:
      "Choice D introduces Brock and his 1966 discovery of Thermus aquaticus, defines PCR simply for unfamiliar readers ('DNA-copying cycles'), and explains how the bacterium's heat-stable enzyme solved the 95°C bottleneck to revolutionize diagnostics and forensics. Choices A, B, and C omit either the DNA-copying explanation or the link from Brock to PCR.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- In 1863, archaeologist Giuseppe Fiorelli poured liquid plaster into hollow voids left in compacted volcanic ash at Pompeii, revealing haunting casts of victims.\n- However, opaque plaster fused permanently with embedded bones and obscured subtle skeletal fractures.\n- Beginning in 2015, conservation teams switched to CT scanning existing casts and testing translucent epoxy resins on new excavations.\n- Noninvasive CT scans let researchers examine victims' teeth, bone health, and clothing metal without damaging the fragile casts.",
    question_text:
      "The student wants to contrast Giuseppe Fiorelli's 1863 plaster method with modern imaging techniques used on Pompeii's casts. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Giuseppe Fiorelli invented a method in 1863 of pouring liquid plaster into ash cavities at Pompeii to cast ancient victims.",
      B: "Beginning in 2015, conservationists at Pompeii used medical CT scanners to examine ancient plaster casts.",
      C: "While Giuseppe Fiorelli's 1863 opaque plaster casts permanently encased bones and hid fractures, modern CT scanning lets researchers inspect teeth, bone health, and metal artifacts inside fragile casts noninvasively.",
      D: "Translucent epoxy resins have been tested on recent excavations in Pompeii to document fragile archaeological voids.",
    },
    correct_option: "C",
    explanation:
      "Choice C contrasts Fiorelli's 1863 plaster technique and its drawback (opaque plaster fusing with bones and hiding fractures) against modern CT scanning and its benefit (noninvasively inspecting teeth, bones, and metal inside fragile casts). Choices A, B, and D describe only one method each.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Johannes Gutenberg introduced movable metal type in Mainz, Germany, around 1450, sparking rapid European printing.\n- More than four centuries earlier, around 1040, Chinese inventor Bi Sheng crafted reusable movable type from baked clay.\n- Bi Sheng's clay characters could be arranged on an iron plate coated in pine resin and wax, then melted free for reuse.\n- Yet because classical Chinese used thousands of distinct logograms rather than a compact alphabet, woodblock carving remained faster and more economical in East Asia.",
    question_text:
      "The student wants to highlight Bi Sheng's chronological priority over Gutenberg while explaining why movable type initially caught on differently in East Asia than in Europe. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Johannes Gutenberg launched movable metal printing in Mainz, Germany, around 1450, transforming European book production.",
      B: "Bi Sheng arranged reusable baked-clay characters onto an iron plate coated with pine resin and wax.",
      C: "Around 1040, Chinese inventor Bi Sheng baked clay movable type—four centuries before Gutenberg's 1450 metal press—yet woodblocks remained more practical in East Asia because Chinese required thousands of characters rather than a small alphabet.",
      D: "Because European languages use compact alphabets, movable metal type proved efficient for fifteenth-century German printers.",
    },
    correct_option: "C",
    explanation:
      "Choice C establishes Bi Sheng's chronological lead (c. 1040 vs. Gutenberg c. 1450) and explains why movable type spread differently in East Asia (thousands of logograms made woodblocks more economical than movable type, unlike compact European alphabets). Choices A, B, and D miss either the chronology or the linguistic/economic explanation.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- By 1995, habitat fragmentation had reduced the wild Florida panther population to roughly 20 to 30 individuals.\n- Severe inbreeding caused kinked tails, cowlicks, heart defects, and poor reproductive health.\n- Wildlife biologists introduced eight female pumas from Texas to restore genetic diversity.\n- Within fifteen years, genetic heterozygosity doubled, heart defects declined sharply, and the wild panther population tripled to more than 100 cats.",
    question_text:
      "The student wants to summarize the 1995 Florida panther genetic rescue and quantify both its genetic and demographic success. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "By 1995, severe inbreeding among the remaining 20 to 30 Florida panthers had caused heart defects and kinked tails.",
      B: "To rescue a severely inbred population of 20 to 30 Florida panthers in 1995, biologists introduced eight Texas pumas, doubling genetic heterozygosity and tripling the wild population to over 100 cats within fifteen years.",
      C: "Biologists relocated eight female pumas from Texas to southern Florida in 1995 to help protect an endangered subspecies.",
      D: "After conservation intervention in the 1990s, wild Florida panther numbers grew beyond 100 individuals.",
    },
    correct_option: "B",
    explanation:
      "Choice B summarizes the 1995 genetic rescue (introducing eight Texas pumas to an inbred population of 20–30 panthers) and quantifies both the genetic outcome (doubling heterozygosity) and demographic outcome (tripling the population to over 100). Choices A, C, and D omit either the intervention or one of the quantitative outcomes.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    difficulty: "hard",
    passage:
      "While researching a topic, a student has taken the following notes:\n- Male humpback whales sing complex, twenty-minute vocalizations that evolve gradually within a population.\n- Marine biologist Ellen Garland recorded humpback songs across six South Pacific islands over eleven years.\n- Rather than changing slowly, entire populations abruptly abandoned old songs and adopted brand-new melodies from neighboring groups.\n- Garland documented these 'cultural revolutions' sweeping eastward from eastern Australia to French Polynesia across 6,000 kilometers in just two years.",
    question_text:
      "The student wants to introduce Ellen Garland's research and explain what makes South Pacific humpback song changes unexpected to readers unfamiliar with whale song. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: {
      A: "Male humpback whales perform intricate songs lasting around twenty minutes across South Pacific breeding grounds.",
      B: "New humpback whale melodies traveled from eastern Australia toward French Polynesia across open ocean.",
      C: "Ellen Garland spent eleven years recording humpback whale vocalizations at six different island sites in the South Pacific.",
      D: "Over eleven years in the South Pacific, biologist Ellen Garland found that male humpback whales—whose complex songs usually evolve gradually—abruptly abandon old tunes in rapid 'cultural revolutions' sweeping 6,000 kilometers eastward in two years.",
    },
    correct_option: "D",
    explanation:
      "Choice D introduces Garland and her eleven-year study, explains what whale song normally does (gradually evolving twenty-minute/complex male songs) for unfamiliar readers, and highlights the unexpected finding (abrupt 'cultural revolutions' spreading 6,000 kilometers eastward in two years). Choices A, B, and C omit either Garland or the contrast between gradual evolution and abrupt revolutions.",
  },
];
