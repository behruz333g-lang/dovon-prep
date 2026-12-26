import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // 35 Information and Ideas — Inferences (10 easy, 14 medium, 11 hard)
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Horticulturists studying cold-hardy apricot cultivars in the Fergana Valley monitored blossom survival after late March frosts. Trees grafted onto deep-rooted wild almond rootstocks delayed blooming by nine days compared with trees on shallow plum rootstocks, allowing buds to remain closed during the coldest nights. Consequently, orchardists aiming to minimize spring frost losses in northern mountain valleys would likely benefit most from ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "irrigating orchards heavily right before nightfall to accelerate bud opening.",
      B: "selecting wild almond rootstocks that delay flowering past typical frost periods.",
      C: "harvesting apricots nine days earlier regardless of blossom timing.",
      D: "replacing apricot trees entirely with winter wheat crops.",
    },
    correct_option: "B",
    explanation:
      "Since deep-rooted wild almond rootstocks delayed blooming by nine days so buds stayed closed during frosts, orchardists trying to cut frost losses would benefit from using those rootstocks. Option A would worsen frost damage by accelerating bud opening.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Public transit planners in Helsinki noticed that adding free bicycle lockers inside suburban rail stations doubled off-peak train ridership among commuters living three kilometers from a stop. When surveyed, riders reported that walking three kilometers in winter deterred train travel, whereas a ten-minute bike ride followed by secure storage made rail commuting practical. Therefore, planners concluded that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "most suburban commuters prefer driving even when bicycle lockers are free.",
      B: "the distance between homes and stations had been a major barrier to rail ridership.",
      C: "ticket prices were the primary reason residents avoided trains in summer.",
      D: "installing lockers reduced overall bicycle ownership across the city.",
    },
    correct_option: "B",
    explanation:
      "Doubling ridership once secure bike storage made a 3 km trip practical shows that reaching the station from home was previously a key barrier. Option C contradicts the survey, which pointed to the 3 km walk rather than ticket cost.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Marine biologist Dr. Naomi Takahashi tracked green sea turtles feeding on seagrass meadows in Okinawa. Because turtles selectively graze older, sediment-covered seagrass blades, meadows with active turtle populations showed faster growth of young shoots and fewer fungal infections than fenced plots from which turtles were excluded. This finding suggests that green sea turtle grazing ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "eliminates seagrass meadows within a single breeding season.",
      B: "helps maintain the overall health and productivity of seagrass habitats.",
      C: "causes fungal infections to spread rapidly among nearby coral reefs.",
      D: "prevents young seagrass shoots from receiving adequate sunlight.",
    },
    correct_option: "B",
    explanation:
      "Faster shoot growth and fewer fungal infections in grazed meadows than in fenced plots indicate that grazing supports seagrass health and productivity. Option A reverses the observed positive effect.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Curators conserving seventeenth-century Dutch oil paintings used X-ray fluorescence scanning to map lead-white pigments beneath visible brushstrokes. In three portraits attributed to workshop assistants rather than master painters, the scans revealed bold, confident underdrawings identical in chemical trace profile to signed works by the workshop's founder. Art historians therefore infer that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "the workshop founder likely sketched the underlying compositions before assistants painted.",
      B: "lead-white pigment was invented in the nineteenth century rather than the seventeenth.",
      C: "assistants routinely erased signed portraits and painted landscapes over them.",
      D: "X-ray fluorescence destroys the varnish layer on every portrait it scans.",
    },
    correct_option: "A",
    explanation:
      "Underdrawings matching the founder's chemical profile and style beneath paintings finished by assistants suggest the founder created the initial sketches. Option B is contradicted by the 17th-century context.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Economists reviewing mobile micro-loan repayment in rural Kenya found that borrowers who received automatic SMS reminders two days before due dates defaulted 40 percent less often than equally qualified borrowers who received no reminders. Interestingly, offering cash bonuses for early payment did not improve repayment rates any further than SMS alerts alone. Thus, the researchers concluded that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "simple memory prompts can be as effective as financial incentives in improving repayment.",
      B: "borrowers refused to read SMS messages unless cash rewards were attached.",
      C: "rural borrowers rarely owned mobile phones capable of receiving text messages.",
      D: "charging higher interest rates eliminated defaults without any reminders.",
    },
    correct_option: "A",
    explanation:
      "SMS reminders cut defaults by 40% while adding cash bonuses gave no extra gain, showing memory prompts can work as well as monetary incentives. Option B is directly refuted by the data.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Paleoclimatologist Henrik Lindqvist analyzed ancient pollen grains preserved in peat bogs across central Sweden. Layers dated to 5,000 years ago contained abundant oak and hazel pollen, whereas layers dated to 2,500 years ago shifted sharply toward cold-tolerant spruce and birch. Because spruce thrives in cooler, wetter summers than oak, Lindqvist inferred that central Sweden's climate ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "became noticeably cooler and wetter between 5,000 and 2,500 years ago.",
      B: "remained too dry to support any forest vegetation 2,500 years ago.",
      C: "was substantially colder 5,000 years ago than it was 2,500 years ago.",
      D: "could no longer preserve pollen grains in peat after oak declined.",
    },
    correct_option: "A",
    explanation:
      "The transition from warm-loving oak/hazel to cold-tolerant spruce/birch points directly to a cooler, wetter climate shift between those dates. Option C flips the timeline.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Food scientists testing solar food dryers in mango-growing cooperatives compared open-air sun drying with enclosed polycarbonate solar cabinets. Although both methods used only sunlight, cabinet-dried mango slices retained 85 percent of their vitamin C and showed zero dust contamination, whereas open-air slices lost half their vitamin C within two days. Accordingly, switching to enclosed solar cabinets allows cooperatives to ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "preserve significantly more nutrients while improving product hygiene.",
      B: "eliminate sunlight completely from the mango dehydration process.",
      C: "increase dust exposure so mangoes dry faster outdoors.",
      D: "abandon mango cultivation during sunny summer months.",
    },
    correct_option: "A",
    explanation:
      "Retaining 85% vs 50% vitamin C with zero dust contamination supports preserving nutrients and boosting hygiene. Option B falsely claims sunlight is eliminated.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Urban acoustics researchers placed noise sensors along two identical city avenues, one lined with dense London plane trees and the other completely treeless. Traffic volume and vehicle speed were virtually identical on both streets, yet peak afternoon sound levels measured four decibels lower on the tree-lined avenue because foliage absorbed and scattered tire-road noise. These results indicate that street trees ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "can measurably dampen urban traffic noise even when vehicle volume stays constant.",
      B: "force drivers to double their speed along residential corridors.",
      C: "amplify afternoon sound levels by reflecting tire vibrations.",
      D: "eliminate all traffic sounds across an entire metropolitan region.",
    },
    correct_option: "A",
    explanation:
      "With identical traffic volume and speed, the 4-decibel drop on the treed street demonstrates that trees dampen traffic noise. Option D overstates the local 4 dB reduction as total elimination.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Archaeologists excavating a Silk Road caravanserai in Bukhara discovered glazed ceramic lamps coated with traces of sesame oil alongside shipping tallies written in Sogdian and Arabic. Because the caravanserai sat on an arid trade route far from sesame-farming valleys, the sesame oil remnants most likely indicate that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "merchants transported agricultural lamp fuel along long-distance trade networks.",
      B: "sesame plants naturally grew wild inside stone caravanserai courtyards.",
      C: "Sogdian scribes refused to trade with Arabic-speaking travelers.",
      D: "glazed ceramic lamps burned without requiring any oil fuel.",
    },
    correct_option: "A",
    explanation:
      "Finding sesame oil in an arid outpost far from sesame farms implies traders carried agricultural goods/fuel across long-distance routes. Option B ignores that the site was arid and distant from farming valleys.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "easy",
    passage:
      "Sleep physiologists studied orchestra musicians before major evening concerts. Musicians who took a brief 25-minute afternoon nap showed faster fine-motor finger accuracy during complex passages than peers who rested quietly without sleeping, while musicians who napped for 90 minutes experienced brief grogginess that impaired early tempo control. Therefore, for musicians seeking sharper evening accuracy without grogginess, ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "a short 25-minute nap appears more beneficial than either no sleep or a 90-minute nap.",
      B: "a 90-minute nap guarantees peak tempo control immediately upon waking.",
      C: "avoiding all rest prior to evening concerts maximizes finger dexterity.",
      D: "sleeping during the concert itself improves ensemble synchronization.",
    },
    correct_option: "A",
    explanation:
      "25-minute naps beat waking rest on finger accuracy and avoided the grogginess caused by 90-minute naps. Option B directly contradicts the grogginess finding.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Ecologists studying desert tortoises in the Mojave noticed that juveniles shelter inside abandoned kangaroo rat burrows when daytime surface temperatures exceed 45°C. However, in regions where livestock grazing compacted sandy soils, kangaroo rats vanished and burrow density dropped by 70 percent. Consequently, even without directly hunting tortoises, heavy cattle grazing in arid zones can still threaten juvenile tortoise survival by ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "indirectly removing the thermal shelters created by burrowing rodents.",
      B: "increasing the number of kangaroo rats competing for tortoise nests.",
      C: "cooling daytime surface temperatures below optimal tortoise hatching levels.",
      D: "encouraging tortoises to dig deeper burrows in solid granite.",
    },
    correct_option: "A",
    explanation:
      "Compacting soil drives away kangaroo rats, reducing burrows by 70%—meaning cattle indirectly eliminate the thermal refuges juvenile tortoises rely on. Option B reverses the drop in kangaroo rats.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Geophysicist Dr. Mateo Alvarez examined volcanic ash beds sandwiched between fossilized hominid footprints in East Africa. Usually, potassium-argon dating gives imprecise ages for heavily weathered volcanic rock; however, pristine feldspar crystals trapped inside the dense ash layer yielded consistent ages across six independent laboratories. Alvarez therefore concluded that the footprints' age can be established with high confidence because ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "unweathered crystals within the surrounding ash preserved reliable radiometric clocks.",
      B: "potassium-argon dating works best on rock stripped of all feldspar minerals.",
      C: "hominid footprints themselves contain measurable amounts of molten volcanic glass.",
      D: "six laboratories deliberately averaged random guesses to match historical calendars.",
    },
    correct_option: "A",
    explanation:
      "Even though weathered rock yields imprecise dates, pristine feldspar crystals inside the ash gave consistent lab results, providing a reliable clock. Option B contradicts the passage's focus on feldspar crystals.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Cognitive psychologist Priya Ramanathan tested how bilingual children switch between sorting cards by color and sorting by shape. Children who routinely used both languages daily with different family members adjusted to sudden rule changes significantly faster than equally fluent bilingual children who strictly separated languages by setting—such as speaking one only at school and one at home. Ramanathan proposed that cognitive flexibility gains depend less on knowing two vocabularies than on ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "the frequency with which a speaker must actively switch between languages in daily life.",
      B: "memorizing larger dictionaries of technical scientific nouns in a single language.",
      C: "strictly prohibiting any translation between school and home environments.",
      D: "learning card-sorting games prior to acquiring spoken language.",
    },
    correct_option: "A",
    explanation:
      "Children who switched languages daily with different speakers outperformed strictly separated bilinguals, implying frequent active switching drives the cognitive flexibility gain. Option C describes the lower-scoring group.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Astronomers observing exoplanet K2-18b detected water vapor absorption lines alongside unexpected dips matching dimethyl sulfide, a gas primarily produced by marine phytoplankton on Earth. Yet laboratory photochemical experiments quickly demonstrated that high-energy ultraviolet flares from small red dwarf stars can synthesize trace sulfur compounds abiotically inside hydrogen-rich atmospheres. Therefore, astronomers cautioned that detecting sulfur gases on red-dwarf exoplanets does not automatically prove biological activity unless ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "abiotic ultraviolet chemical pathways can be ruled out for that planet's atmosphere.",
      B: "the host star cools down enough to become a yellow supergiant within ten years.",
      C: "all water vapor evaporates completely before telescopes record spectra.",
      D: "phytoplankton are physically transported to the planet via asteroids.",
    },
    correct_option: "A",
    explanation:
      "Because UV flares can produce sulfur compounds without life, biological proof requires ruling out those abiotic photochemical pathways first. Option C is unrelated to verifying biosignatures.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Industrial designers comparing packaging materials found that mushroom mycelium foam decomposes in garden soil within 45 days, whereas expanded polystyrene persists for centuries. Initially, mycelium packaging cost nearly twice as much per unit because agricultural husks had to be sterilized before inoculation. However, once regional rice mills began supplying already heat-treated husks as a zero-cost byproduct, mycelium unit costs dropped sharply, suggesting that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "partnering with food-processing facilities can make biodegradable packaging price-competitive.",
      B: "polystyrene foam biodegrades faster when buried next to rice husks.",
      C: "sterilizing agricultural husks became more expensive after rice mills joined.",
      D: "consumers prefer plastic foam whenever mycelium breaks down within 45 days.",
    },
    correct_option: "A",
    explanation:
      "Using heat-treated husks from rice mills cut the main sterilization cost, showing partnerships with processors can make eco-packaging affordable. Option B reverses the polystyrene fact.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "During the 1930s, many structural engineers assumed that suspension bridges failed mainly when vertical traffic loads snapped steel cables. Yet the 1940 collapse of the Tacoma Narrows Bridge occurred under modest winds and virtually no traffic because steady airflow created rhythmic twisting oscillations matching the deck's natural resonance frequency. Following this disaster, bridge designers realized that structural safety analyses must evaluate not only static weight capacity, but also ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "aerodynamic interactions between wind patterns and a bridge's vibrational resonance.",
      B: "whether painted steel cables reflect sunlight during summer afternoons.",
      C: "eliminating pedestrian sidewalks so bridges remain narrower than sailboats.",
      D: "replacing steel cables with rigid masonry arches across wide ocean straits.",
    },
    correct_option: "A",
    explanation:
      "Since wind-driven twisting resonance collapsed the bridge despite low weight loads, engineers learned to test aerodynamic resonance as well as static loads.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Botanists studying alpine wildflowers in the Tian Shan mountains compared seed germination at elevations of 2,200 meters and 3,400 meters. Seeds collected from high-elevation plants germinated only after enduring six continuous weeks of near-freezing moisture, whereas low-elevation seeds sprouted after just four days of spring warmth. This genetic difference protects high-elevation seedlings because without a strict cold-duration requirement, seeds exposed to a brief warm spell in January would ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "sprout prematurely and perish when severe winter freezes inevitably returned.",
      B: "grow twice as tall as trees before alpine snowpack melted in July.",
      C: "migrate downhill into valleys before pollination could occur.",
      D: "lose the ability to photosynthesize once spring sunlight arrived.",
    },
    correct_option: "A",
    explanation:
      "Requiring 6 weeks of cold prevents premature germination during a false mid-winter thaw that would freeze and kill tender seedlings. Option C makes no biological sense.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Historian Elena Rostova analyzed nineteenth-century municipal tax ledgers from three Baltic port cities. Cities that funded harbor dredging and public cranes consistently doubled merchant customs revenue within a decade, whereas neighboring towns that cut harbor maintenance to keep merchant taxes low lost shipping traffic to deeper ports. Rostova's ledger data suggest that nineteenth-century maritime merchants prioritized ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "reliable deep-water infrastructure and efficient unloading over marginal tax savings.",
      B: "docking in shallow harbors regardless of cargo handling delays.",
      C: "avoiding any port equipped with mechanical cranes.",
      D: "paying double taxes even when harbors silted over completely.",
    },
    correct_option: "A",
    explanation:
      "Shipping gravitated to cities funding dredging and cranes rather than low-tax unmaintained ports, indicating merchants valued infrastructure and efficiency over slightly lower taxes.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Neuroscientists studying pianist brain scans discovered enlarged motor cortex regions controlling individual finger movements compared with non-musicians. Critics initially wondered whether those anatomical differences were inherited traits that drew people to music rather than effects of practice. However, longitudinal scans of children starting lessons at age six showed no initial brain differences, followed by steady motor cortex expansion over three years of regular practice, demonstrating that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "sustained musical training directly induces structural brain adaptation.",
      B: "only children born with enlarged motor regions can learn piano scales.",
      C: "three years of practice shrinks finger-control regions to adult averages.",
      D: "brain imaging cannot detect cortical differences in six-year-olds.",
    },
    correct_option: "A",
    explanation:
      "No difference at age 6 followed by expansion after 3 years of training proves practice drives structural adaptation rather than pre-existing genetics.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Environmental engineers tested biochar—charcoal produced by heating crop residues in low-oxygen kilns—as a soil amendment on sandy farms. Plots mixed with two percent biochar retained 28 percent more rainwater after dry spells and cut synthetic fertilizer runoff into nearby streams by nearly half. Because biochar resists microbial decay for centuries, adding it once to degraded sandy soil could ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "deliver long-lasting improvements in both moisture retention and water quality.",
      B: "force farmers to reapply fresh charcoal every two weeks.",
      C: "accelerate fertilizer leaching into local rivers during droughts.",
      D: "eliminate all microorganisms needed for healthy root growth.",
    },
    correct_option: "A",
    explanation:
      "Higher moisture retention, halved runoff, and centuries-long persistence mean a single biochar application provides durable moisture and water-quality benefits.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Entomologists studying honeybee waggle dances observed foragers returning from pesticide-treated clover fields. Although the bees survived exposure and flew back to the hive without visible paralysis, their dance angles became erratic, sending recruit bees toward empty pasture instead of the clover patch. This behavioral disruption implies that sublethal pesticide doses can still harm colony survival by ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "impairing spatial communication needed for efficient collective foraging.",
      B: "causing clover flowers to produce twice as much nectar overnight.",
      C: "instantly paralyzing every forager before leaving the treated field.",
      D: "eliminating the hive's need to send recruit bees outward.",
    },
    correct_option: "A",
    explanation:
      "Erratic dance angles misdirecting recruits show sublethal exposure disrupts communication essential for efficient foraging, even without immediate death.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Literary scholar Dr. Kwame Mensah compared early twentieth-century radio plays with stage dramas written by the same playwrights. In stage scripts, writers frequently relied on silent visual gestures and costume shifts to convey sudden shifts in loyalty, whereas their radio scripts packed vivid sound effects and explicit verbal confrontations into short scenes. Mensah concluded that writing for an audio-only medium prompted dramatists to ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "translate unspoken visual subtext into audible dialogue and acoustic cues.",
      B: "abandon dramatic conflict altogether in favor of silent pantomime.",
      C: "require radio listeners to attend live theater rehearsals before broadcasts.",
      D: "eliminate all spoken lines whenever costumes changed.",
    },
    correct_option: "A",
    explanation:
      "Replacing silent visual cues with sound effects and explicit verbal confrontations shows audio broadcasting pushed writers to externalize subtext audibly.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Aquaculture researchers tested integrating kelp lines beside coastal salmon pens. Because salmon waste releases dissolved nitrogen that otherwise fuels toxic algal blooms, kelp fronds positioned down-current absorbed excess nitrogen rapidly, growing 30 percent heavier while keeping surrounding water oxygen levels stable. These trials indicate that co-culturing seaweed alongside finfish farms can ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "convert aquaculture nutrient pollution into a valuable secondary harvest.",
      B: "starve kelp fronds of nitrogen unless synthetic fertilizers are dumped offshore.",
      C: "trigger severe oxygen depletion around every coastal salmon cage.",
      D: "prevent salmon from swimming inside net enclosures.",
    },
    correct_option: "A",
    explanation:
      "Kelp absorbed nitrogen pollution to grow 30% heavier while stabilizing oxygen, turning fish waste into productive harvest.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "medium",
    passage:
      "Materials chemists engineered window glass coated with vanadium dioxide nanoparticles. Below 28°C, the coating stays transparent to infrared heat, letting winter sunlight warm rooms naturally; once outdoor temperatures exceed 28°C, the crystal structure shifts within milliseconds to reflect infrared radiation while still admitting visible daylight. Unlike tinted sunglasses glass that stays dark year-round, this smart coating enables buildings to ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "adapt passively to seasonal heat swings without sacrificing natural indoor lighting.",
      B: "block all visible daylight permanently regardless of outdoor temperature.",
      C: "consume grid electricity whenever winter sunlight strikes the windowpane.",
      D: "heat rooms exclusively during peak summer heatwaves.",
    },
    correct_option: "A",
    explanation:
      "Letting winter warmth in, blocking summer infrared heat above 28°C automatically, and keeping visible light clear allows passive seasonal adaptation without darkening rooms.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Behavioral economists ran a field experiment across sixty coffee shops to test reusable-cup adoption. Offering a 25-cent discount for bringing a personal mug lifted reusable usage from 3 percent to 5 percent, whereas imposing a visible 25-cent surcharge on disposable cups pushed reusable usage to 24 percent—even though the price gap between bringing a mug and taking a paper cup was identical in both designs. This asymmetry reinforces the theory that consumers respond far more strongly to ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "avoiding an explicit perceived loss than capturing an economically equivalent gain.",
      B: "discounts printed on paper cups than charges printed on receipts.",
      C: "the total price of espresso beans rather than cup fees.",
      D: "environmental slogans posted silently behind cash registers.",
    },
    correct_option: "A",
    explanation:
      "A 25-cent surcharge produced nearly 5× the effect of a 25-cent discount despite identical net price differences, illustrating loss aversion (avoiding perceived loss beats equivalent gain).",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Population geneticists sequenced DNA from isolated mountain frogs living across fragmented cloud forests in Ecuador. Surprisingly, populations separated by deep dry valleys shared fewer mutations than expected, yet populations separated by 40 kilometers along high misty ridges showed remarkable genetic similarity. Because adult frogs avoid crossing sun-baked valley floors, the researchers inferred that gene flow across the region occurs primarily through ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "cool, humid high-elevation ridge corridors connecting distant forest patches.",
      B: "seasonal migration straight across arid lowland valley floors.",
      C: "spontaneous identical mutations arising independently in dry riverbeds.",
      D: "human transport of valley frogs onto mountain summits every autumn.",
    },
    correct_option: "A",
    explanation:
      "Genetic similarity across 40 km of misty ridges contrasted with isolation across dry valleys shows high-elevation moist ridges act as dispersal corridors.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Acoustic physicists analyzing Stradivarius violins found that the spruce top plates were treated with mineral solutions rich in borax and aluminum salts—compounds once used across northern Italy to deter wood-boring beetles. Mechanical resonance tests on modern spruce treated identically revealed slightly stiffer wood fibers and lower internal damping, closely matching the acoustic signature of historic instruments. Consequently, Stradivari's celebrated tonal clarity may partially owe its origin not to secret musical formulas, but to ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "practical chemical wood-preservation practices intended to stop insect damage.",
      B: "deliberately softening spruce plates so beetles could carve resonant tunnels.",
      C: "avoiding all northern Italian mineral treatments in favor of synthetic varnish.",
      D: "modern concert hall microphones amplifying seventeenth-century wood decay.",
    },
    correct_option: "A",
    explanation:
      "Mineral salts applied to stop wood-boring beetles also stiffened fibers and improved resonance, indicating pest preservation accidentally enhanced acoustics.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Political scientists tracking municipal voter turnout across twenty countries noted that mandatory voting laws with tiny fines boosted turnout above 85 percent. Critics predicted that forcing unengaged citizens to cast ballots would produce chaotic, random voting patterns. Instead, studies comparing precincts before and after mandatory-voting repeal found that policy preferences among overall winners shifted noticeably toward low-income household priorities when mandatory voting was active, indicating that voluntary-only systems tend to ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "underrepresent the policy priorities of lower-income residents who abstain at higher rates.",
      B: "generate completely random election outcomes unless hefty fines are enforced.",
      C: "push voter turnout above 95 percent solely among affluent neighborhoods.",
      D: "prevent low-income citizens from registering regardless of election laws.",
    },
    correct_option: "A",
    explanation:
      "If universal turnout shifts outcomes toward low-income priorities (and repeal shifts away), voluntary systems must disproportionately miss lower-income voters.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Microbiologists investigating permafrost soil samples from Siberia thawed 30,000-year-old sediment cores in sterile incubators. While dormant bacteria revived slowly and consumed trace organic sugars, methane-producing archaea multiplied rapidly only after iron-reducing microbes depleted dissolved oxygen pockets inside the mud. Thus, climate models estimating future permafrost methane surges must account not solely for rising soil temperatures, but also for ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "sequential microbial interactions that alter oxygen availability inside thawed soils.",
      B: "whether dormant Siberian bacteria immediately convert methane back into sterile ice.",
      C: "complete elimination of all organic sugars prior to planetary warming.",
      D: "archaeal extinction caused by iron-reducing microbes consuming permafrost mud.",
    },
    correct_option: "A",
    explanation:
      "Methane-producing archaea surged only after iron-reducers consumed oxygen, showing microbial succession and oxygen dynamics govern methane timing.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Art conservators studying ancient Roman frescoes in Pompeii noticed that vivid cinnabar red murals along exposed courtyards darkened into dull gray-black patches over decades, whereas identical cinnabar murals sealed behind collapsed volcanic ash until modern excavation retained their scarlet brilliance. Lab spectroscopy showed that airborne chloride ions combined with sunlight catalyze cinnabar's surface conversion into metallic mercury compounds. Conservators therefore concluded that displaying excavated cinnabar murals under bright gallery skylights without filtration risks ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "accelerating photochemical darkening unless UV light and salt-laden air are controlled.",
      B: "reversing gray-black patches back into scarlet pigment through sunlight exposure.",
      C: "proving Roman painters never used cinnabar pigments in open courtyards.",
      D: "causing collapsed volcanic ash to solidify over gallery glass roofs.",
    },
    correct_option: "A",
    explanation:
      "Sunlight + chloride ions turn cinnabar dark, so bright unfiltered skylights invite photochemical darkening unless light/air contaminants are controlled.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Forest hydrologists compared two adjacent mountain watersheds in Oregon after selective logging. Contrary to textbook assumptions that removing canopy trees always decreases watershed stream flow in summer, the lightly thinned watershed actually delivered 12 percent higher August stream flows than the unlogged dense forest for five consecutive dry years, because dense old-growth canopies had previously intercepted and evaporated nearly a third of winter snowfall before it ever reached the soil. Consequently, in snowy mountain basins, moderate forest thinning can paradoxically ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "increase late-summer water availability downstream by allowing more snowpack to reach soil.",
      B: "prevent winter snowfall from melting until dense canopies grow back.",
      C: "reduce August stream flow to zero whenever snowpack accumulates underground.",
      D: "cause unlogged dense forests to stop transpiring moisture in dry years.",
    },
    correct_option: "A",
    explanation:
      "Because dense canopies intercepted and evaporated snowfall, thinning let more snow reach soil and melt into groundwater, boosting August stream flow.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Economic historians examining fifteenth-century Venetian marine insurance contracts noticed that premium rates for voyages sailing in armed state-organized merchant convoys were less than one-third the rate charged to solo private vessels crossing the exact same Aegean routes in the same month. Yet solo captains still accounted for nearly forty percent of departures during peak spice-price surges. The researchers reasoned that solo captains willingly absorbed steep insurance premiums whenever ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "arriving ahead of slow state convoys promised trading profits exceeding the extra insurance cost.",
      B: "armed convoys charged higher premiums than uninsured private ships.",
      C: "Aegean winds prevented solo ships from leaving harbor during spice surges.",
      D: "Venetian insurers refused to cover cargoes transported inside state convoys.",
    },
    correct_option: "A",
    explanation:
      "Sailing solo despite 3× insurance fees during price surges implies fast solo arrival yielded higher spice profits that outweighed the insurance penalty.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Plant physiologists discovered that tomato plants chewed by caterpillars release airborne methyl jasmonate, prompting neighboring undamaged tomato plants to synthesize protease inhibitors that ruin caterpillar digestion. Critics asked whether plants were communicating intentionally or merely leaking distress chemicals that neighbors eavesdrop on. When researchers blocked airflow toward the upper leaves of receiver plants while leaving soil fungal networks intact, nearby plants failed to build defenses unless airborne gases reached their stomata, strongly indicating that ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "volatile airborne cues—rather than underground fungal links—trigger the defense response.",
      B: "soil fungal networks rapidly carry methyl jasmonate even when leaf airflow is sealed.",
      C: "undamaged tomato plants synthesize protease inhibitors only when chewed directly.",
      D: "caterpillars avoid eating plants whose stomata remain open to fresh air.",
    },
    correct_option: "A",
    explanation:
      "Blocking airflow prevented defense buildup even with fungal networks intact, proving airborne gases (not soil fungi) drive the defense trigger.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Astronomers calibrated distant Type Ia supernovae to measure cosmic expansion rates. Because dust inside host galaxies dims and reddens supernova light, uncorrected brightness measurements make galaxies look farther away than they truly are. Even after applying standard Milky Way dust corrections, high-redshift supernovae located in starburst galaxies with unusually fine silicate dust particles still appeared systematically dimmer than peers in dust-poor elliptical galaxies. This discrepancy implies that accurate cosmological distance calculations must ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "account for differences in dust-grain composition across host galaxy types rather than applying a uniform curve.",
      B: "discard every supernova observation collected from dust-poor elliptical galaxies.",
      C: "assume host-galaxy dust makes distant supernovae appear brighter and bluer than nearby stars.",
      D: "treat Milky Way silicate particles as identical to every galaxy across cosmic history.",
    },
    correct_option: "A",
    explanation:
      "Standard Milky Way corrections left systematic dimming in starburst galaxies with fine silicate dust, showing distance models must adjust for host-specific dust properties.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    difficulty: "hard",
    passage:
      "Sociologists examining remote-work transitions across forty software firms tracked cross-team bug resolution times over two years. Within tightly knit six-person squads, email and chat kept code delivery speed unchanged. However, communication logs revealed a 35 percent drop in spontaneous message exchanges between engineers in separate departments, accompanied by more frequent duplicate utility modules being coded independently. These patterns suggest that full-time remote arrangements may preserve short-term squad output while gradually eroding ______",
    question_text: "Which choice most logically completes the text?",
    options: {
      A: "informal cross-departmental knowledge sharing that prevents duplicated engineering work.",
      B: "the ability of six-person squads to open daily email messages.",
      C: "technical reliability inside every isolated coding squad.",
      D: "overall hiring rates across unrelated technology industries.",
    },
    correct_option: "A",
    explanation:
      "A 35% decline in cross-department chats paired with duplicated modules indicates remote work can hurt informal cross-team knowledge sharing.",
  },

  // 15 Standard English Conventions — Boundaries (5 easy, 6 medium, 4 hard)
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Bioluminescent phytoplankton glow electric blue whenever ocean waves disturb their cell membranes. In coastal bays along Puerto Rico, these microscopic organisms congregate in warm mangrove ______ visitors paddling kayaks at night trace luminous ribbons across the dark water.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "lagoons, as a result,",
      B: "lagoons; as a result,",
      C: "lagoons as a result,",
      D: "lagoons, as a result",
    },
    correct_option: "B",
    explanation:
      "Two complete independent clauses surround the transition 'as a result', requiring a semicolon (or period) before it and a comma after it. Choices A and C create comma splices/run-ons.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Architect Balkrishna Doshi designed low-cost housing complexes across western India by blending modernist concrete frames with shaded courtyards. His Aranya settlement in Indore accommodates over eighty thousand residents through flexible ______ stone plinths, open verandas, and shared neighborhood wells.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "features:",
      B: "features;",
      C: "features",
      D: "features.",
    },
    correct_option: "A",
    explanation:
      "An independent clause introduces a specific list of three noun phrases ('stone plinths, open verandas, and shared neighborhood wells'), so a colon correctly links the clause to its list. A semicolon (B) cannot introduce a non-clause list.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "In 1928, Scottish bacteriologist Alexander Fleming returned from holiday to examine discarded Petri dishes stacked beside his laboratory sink. One dish showed a halo of clear liquid surrounding a patch of blue-green ______ that mold, Penicillium notatum, soon revolutionized modern medicine.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "mold,",
      B: "mold",
      C: "mold;",
      D: "mold, and,",
    },
    correct_option: "C",
    explanation:
      "Both halves ('One dish showed... mold' and 'that mold... revolutionized modern medicine') are independent clauses, so a semicolon joins them cleanly. Option A creates a comma splice.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "During the late 1960s, oceanographers struggled to record clear vocalizations from individual whales amid the constant rumble of cargo ship propellers. Addressing this acoustic barrier, ______ pioneered directional underwater microphones capable of isolating humpback whale songs across noisy North Pacific shipping lanes.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "marine engineer Dr. Sylvia Vance,",
      B: "marine engineer Dr. Sylvia Vance",
      C: "marine engineer Dr. Sylvia Vance:",
      D: "marine engineer Dr. Sylvia Vance;",
    },
    correct_option: "B",
    explanation:
      "'marine engineer' is an essential title immediately preceding 'Dr. Sylvia Vance', together forming the main clause subject before the verb 'pioneered'. Putting a comma, colon, or semicolon between subject and verb breaks Standard English conventions.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "High-altitude Andean farmers preserve potatoes by exposing tubers to cycles of nocturnal frost and daytime sunlight for five days. The resulting product—known locally as ______ can remain edible in dry stone granaries for more than four years without refrigeration.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "chuño,",
      B: "chuño—",
      C: "chuño;",
      D: "chuño:",
    },
    correct_option: "B",
    explanation:
      "Because the nonessential aside begins with an em-dash ('—known locally as'), Standard English requires a matching em-dash at the end ('chuño—'). Option A mismatches a dash with a comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Astronomers tracking interstellar comet 2I/Borisov in 2019 measured unusually high concentrations of carbon monoxide gas streaming from its icy nucleus. Because solar-system comets typically contain far less carbon ______ scientists concluded that 2I/Borisov likely condensed inside the frigid outer disk of another star.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "monoxide;",
      B: "monoxide,",
      C: "monoxide",
      D: "monoxide:",
    },
    correct_option: "B",
    explanation:
      "'Because solar-system comets typically contain far less carbon monoxide' is an introductory dependent clause followed by an independent clause, requiring a comma. Semicolons (A) and colons (D) cannot follow a dependent clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Textile historians examining fifteenth-century Samarkand silk fragments identified gold-wrapped threads wound tightly around dyed mulberry cores. Analyzing chemical trace dyes allowed researchers to verify each workshop's ______ whether crimson pigment came from madder roots or imported cochineal insects.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "origin, specifically,",
      B: "origin; specifically,",
      C: "origin: specifically,",
      D: "origin specifically",
    },
    correct_option: "C",
    explanation:
      "The first part is an independent clause ('Analyzing... origin'), while what follows ('specifically, whether crimson pigment came...') is a dependent noun phrase specifying what 'origin' means—not an independent clause—so a colon works cleanly, whereas a semicolon (B) requires a full independent clause after it.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Microbiologist Carl Woese reshaped evolutionary taxonomy in 1977 by sequencing ribosomal RNA from obscure methane-producing microbes. Previously grouped with ordinary bacteria, these single-celled ______ Woese argued, belonged to an entirely distinct domain of life now called Archaea.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "organisms,",
      B: "organisms",
      C: "organisms;",
      D: "organisms:",
    },
    correct_option: "A",
    explanation:
      "'Woese argued' is a parenthetical interrupter between subject ('these single-celled organisms') and verb ('belonged'), so it must be enclosed by commas on both sides.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Urban planners in Ljubljana banned private cars from twelve central cobblestone blocks in 2007 and planted dozens of linden trees along the riverfront. Shopkeepers initially feared pedestrianization would hurt retail ______ within two years, foot traffic and cafe revenues climbed by more than thirty percent.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "sales, however,",
      B: "sales; however,",
      C: "sales however",
      D: "sales, however",
    },
    correct_option: "B",
    explanation:
      "'However' joins two complete independent clauses as a conjunctive adverb, so it requires a semicolon before it and a comma after it. Option A is a classic comma splice.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "When marine archaeologist Dr. Leila Mansour mapped sunken Phoenician hulls off Sicily, she noticed thin sheets of lead nailed over cedar planking below the waterline. Shipwrights hammered those metallic ______ shipworm larvae from boring into timber during months-long Mediterranean voyages.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "plates onto hulls, deterring",
      B: "plates onto hulls; deterring",
      C: "plates onto hulls. Deterring",
      D: "plates onto hulls deterring,",
    },
    correct_option: "A",
    explanation:
      "A comma cleanly attaches the participial phrase 'deterring shipworm larvae...' to the preceding independent clause. Choices B and C improperly detach the participial modifier with a semicolon/period.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Botanical illustrator Marianne North traveled solo across six continents during the late 1800s to paint rare orchids and pitcher plants in their native habitats. Refusing the standard Victorian practice of flattening dead specimens in ______ North painted vibrant oil studies outdoors before colors faded.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "scrapbooks;",
      B: "scrapbooks",
      C: "scrapbooks,",
      D: "scrapbooks:",
    },
    correct_option: "C",
    explanation:
      "The opening participial phrase ('Refusing the standard Victorian practice of flattening dead specimens in scrapbooks') requires a single comma separating it from the main subject 'North'.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Economists studying nineteenth-century British canal networks discovered that freight rates plunged once competing private waterways opened between industrial towns. Although historians once credited steam locomotives alone with sparking cheap bulk ______ canal records reveal that barge competition had already cut coal transport prices in half by 1815.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "shipping,",
      B: "shipping;",
      C: "shipping:",
      D: "shipping",
    },
    correct_option: "A",
    explanation:
      "'Although historians once credited steam locomotives alone with sparking cheap bulk shipping' is a long introductory subordinate clause, so a comma must separate it from the main independent clause ('canal records reveal...').",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Geologists drilling beneath Antarctica's Ross Ice Shelf recovered sediment cores containing microscopic pollen from ancient beech forests. Because Antarctica today lies locked beneath kilometers of glacial ______ finding thriving tree pollen from forty million years ago provides striking physical evidence of how dramatically global climate zones can shift.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "ice;",
      B: "ice",
      C: "ice,",
      D: "ice:",
    },
    correct_option: "C",
    explanation:
      "The introductory dependent clause ('Because Antarctica today lies locked beneath kilometers of glacial ice') requires a comma before the gerund-subject main clause ('finding thriving tree pollen... provides...').",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Classical violinist Midori Goto regularly performs in rural public schools alongside formal symphony appearances. Her foundation supplies instruments, sheet music, and visiting ______ an outreach model designed to keep youth string programs alive despite municipal budget cuts.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "mentors;",
      B: "mentors—",
      C: "mentors.",
      D: "mentors, it is",
    },
    correct_option: "B",
    explanation:
      "'an outreach model designed to keep youth string programs alive...' is an explanatory noun appositive phrase—not an independent clause—so an em-dash attaches it cleanly to 'mentors'. Semicolons (A), periods (C), and comma splices (D) fail.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Computer scientist Grace Hopper championed machine-independent programming languages at a time when most engineers assumed computers could execute only numeric assembly codes. Her early compiler translated English-like instructions into binary ______ a breakthrough that broadened software engineering beyond hardware specialists.",
    question_text: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "commands,",
      B: "commands;",
      C: "commands.",
      D: "commands, this was",
    },
    correct_option: "A",
    explanation:
      "A comma cleanly links the noun phrase appositive ('a breakthrough that broadened software engineering...') to the main independent clause. Options B and C turn the noun phrase into a fragment, while D creates a comma splice.",
  },
];
