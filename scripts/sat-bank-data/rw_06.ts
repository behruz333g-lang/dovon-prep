import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // Information and Ideas — Central Ideas and Details (40 Qs: 12 easy, 16 medium, 12 hard)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "Every autumn, monarch butterflies east of the Rocky Mountains fly up to three thousand miles to overwinter in central Mexico's oyamel fir forests. Because a single monarch lives only a few weeks during summer breeding, no butterfly making the southward journey has ever seen Mexico before. Scientists have found that monarchs stay on course using an internal circadian clock paired with a sun compass in their antennae that adjusts automatically as the sun moves across the sky.",
    question_text: "According to the text, how do migrating monarch butterflies navigate to central Mexico despite never having made the trip before?",
    options: {
      A: "By following older butterflies that survived the previous winter's journey",
      B: "By combining a biological clock with a sun-tracking compass in their antennae",
      C: "By memorizing the scent of oyamel fir forests carried northward on spring winds",
      D: "By resting east of the Rocky Mountains until overcast skies clear",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the final sentence states monarchs navigate using 'an internal circadian clock paired with a sun compass in their antennae.' Option A is the strongest distractor, directly contradicting the fact that no butterfly making the trip has ever seen Mexico before.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "Before nineteenth-century chemist Louis Pasteur developed pasteurization for milk, silk growers in southern France summoned him in 1865 to investigate a mysterious blight wiping out silkworm nurseries. After months peering through his microscope, Pasteur identified two distinct microscopic parasites infecting both caterpillars and moths. By advising farmers to isolate healthy moths' eggs and discard any batch showing dark spores under magnification, he rescued the regional silk industry from collapse.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Louis Pasteur rescued French silk farming by identifying microscopic parasites and teaching growers how to select healthy eggs.",
      B: "Pasteur originally invented milk pasteurization to eliminate dark spores in silkworm nurseries.",
      C: "Silk growers in southern France refused to use microscopes until 1865.",
      D: "Two distinct parasites infected silkworms because farmers failed to clean caterpillar baskets.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the text recounts how Pasteur diagnosed two parasites and advised microscopic egg screening, saving the silk industry. Option B is the strongest distractor, reversing the chronology ('Before... Pasteur developed pasteurization for milk') and distorting the method used.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "In medieval West Africa, the city of Timbuktu grew famous not only as a crossroads for salt and gold caravans crossing the Sahara, but also as a major center of Islamic scholarship. By the sixteenth century, private family libraries and mosque schools housed hundreds of thousands of handwritten manuscripts covering astronomy, medicine, law, and poetry. Many scholars traveled from Cairo and Fez solely to copy rare treatises preserved by Timbuktu's scribes.",
    question_text: "Based on the text, what is true about sixteenth-century Timbuktu?",
    options: {
      A: "Its economy depended entirely on exporting paper to Cairo and Fez.",
      B: "It attracted visiting scholars because of its vast collections of manuscripts across many fields.",
      C: "Caravan merchants banned astronomical and medical texts from city schools.",
      D: "Private families hid their libraries inside desert caves away from mosque schools.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text states Timbuktu housed hundreds of thousands of manuscripts on astronomy, medicine, law, and poetry, drawing scholars from Cairo and Fez to copy rare works. Option A is the strongest distractor, inventing a paper-export economy.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "Unlike modern steel suspension bridges that rely on heavy concrete anchor blocks, Inca rope bridges—such as the Queshuachaca span across Peru's Apurímac River—are woven entirely from twisted mountain grass called ichu. Because natural fibers gradually fray under sun and rain, neighboring Andean villages gather every June for a three-day festival to braid fresh grass cables, cut away the weathered span, and lash a brand-new bridge safely across the gorge.",
    question_text: "According to the text, why do Andean villagers rebuild the Queshuachaca bridge each June?",
    options: {
      A: "Summer river floods wash away concrete anchor blocks every spring.",
      B: "Twisted ichu grass fibers weather outdoors and must be replaced regularly for safety.",
      C: "Modern steel cables are too heavy to transport across the Apurímac gorge.",
      D: "Neighboring villages compete to weave the longest bridge during the festival.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage explains that natural ichu grass gradually frays under sun and rain, prompting villagers to weave a fresh span every June. Option C is the strongest distractor, introducing transportation difficulties for steel not mentioned in the text.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "Astronomers long thought the bright outer rings of Uranus were too faint and dusty to notice from Earth without space probes. In 1977, however, researchers flying aboard the Kuiper Airborne Observatory watched Uranus pass directly in front of a distant star. Moments before and after the planet blocked the star, the star's light blinked five times on each side—unexpectedly revealing a system of narrow, dark rings circling Uranus.",
    question_text: "According to the text, how did astronomers discover Uranus's rings in 1977?",
    options: {
      A: "By launching an unmanned space probe directly through the planet's outer dust clouds",
      B: "By observing a background star briefly dim multiple times as Uranus passed in front of it",
      C: "By photographing bright reflected sunlight off Uranus's icy moons",
      D: "By analyzing radio waves emitted from dark rocks inside Uranus's atmosphere",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage explains that astronomers watched Uranus pass in front of a star and noticed the starlight blink five times on either side, revealing the rings. Option A is the strongest distractor, contradicting the first sentence ('without space probes').",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "When marine ecologists studied reef-dwelling cleaner wrasses off Australia, they observed that large predatory fish such as barracudas patiently hover motionless at coral 'cleaning stations' while tiny wrasses nibble away dead skin and parasites. Even though a barracuda could swallow a wrasse in one snap, it keeps its mouth propped gently open so the little fish can clean inside its gills safely—a truce maintained because healthy, parasite-free predators return regularly for repeat service.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Barracudas refrain from eating cleaner wrasses because both species gain long-term benefits from parasite cleaning.",
      B: "Cleaner wrasses swim too quickly inside coral reefs for large predatory barracudas to catch them.",
      C: "Predatory reef fish gather at coral stations mainly to hunt smaller fish attracted to dead skin.",
      D: "Australian cleaner wrasses survive exclusively on parasites found inside barracuda gills.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the text highlights the cooperative truce: predators spare the tiny wrasses so they can receive ongoing parasite removal. Option B is the strongest distractor, attributing survival to speed rather than mutual benefit.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "During the 1940s, Hollywood actress Hedy Lamarr teamed up with avant-garde composer George Antheil to solve a pressing wartime problem: radio-guided torpedoes were easily jammed when enemy ships broadcast interference on a single fixed frequency. Inspired by how perforated piano rolls synchronize rapid note changes, the pair patented a 'frequency-hopping' system that switched radio signals across eighty-eight frequencies in a secret sequence, laying conceptual groundwork for today's Wi-Fi and Bluetooth.",
    question_text: "According to the text, what problem did Hedy Lamarr and George Antheil's invention aim to solve?",
    options: {
      A: "Player pianos drifted out of tune during wartime stage performances.",
      B: "Enemy interference on a single radio frequency could disrupt guided torpedoes.",
      C: "Early Wi-Fi and Bluetooth networks lacked enough frequencies for eighty-eight users.",
      D: "Submarines could not receive radio signals underwater without perforated paper rolls.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage states single-frequency radio signals for guided torpedoes were easily jammed by enemies, motivating their frequency-hopping patent. Option C is the strongest distractor, anachronistically turning modern applications (Wi-Fi/Bluetooth) into the 1940s problem.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "The following text is adapted from an 1899 memoir of a lighthouse keeper. Every storm taught me to listen rather than look. When fog swallowed the headland and rain rattled the lantern panes, my eyes could judge neither distance nor wave height. Instead, I tracked the tide by the deep bass boom inside the granite sea cave below the tower—and knew the gale was breaking when that booming softened to a steady hiss.",
    question_text: "Based on the text, how did the narrator judge the severity of storms during heavy fog?",
    options: {
      A: "By watching the height of waves breaking against the tower's lantern panes",
      B: "By listening to changes in the sound echoing from a sea cave below the lighthouse",
      C: "By measuring how much rainwater collected outside the granite tower",
      D: "By timing how long fog lingered over the headland each morning",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the narrator states sight failed in fog and rain, so he tracked the tide and storm's end by listening to the boom inside the granite sea cave softening to a hiss. Option A is the strongest distractor, contradicting the statement 'my eyes could judge neither distance nor wave height.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "In many dry regions, giant saguaro cacti appear to sprout randomly across rocky slopes, yet desert ecologists notice young saguaros almost always grow directly beneath desert shrubs such as palo verde trees. These 'nurse plants' shelter delicate cactus seedlings from lethal summer sun, slow down moisture evaporation from shallow soil, and hide tiny green sprouts from hungry jackrabbits until the saguaros grow thick protective spines of their own.",
    question_text: "According to the text, why are young saguaro cacti most often found growing under palo verde trees?",
    options: {
      A: "Palo verde roots pump extra nutrients directly into saguaro seedlings.",
      B: "Jackrabbits carry saguaro seeds exclusively to shady desert shrubs.",
      C: "The overhanging shrubs protect young cacti from harsh heat, drying soil, and herbivores.",
      D: "Saguaro spines damage palo verde bark unless the cacti grow directly underneath.",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because the text identifies three protective benefits of nurse plants: shading from lethal sun, slowing moisture loss, and hiding seedlings from jackrabbits. Option A is the strongest distractor, inventing underground nutrient pumping.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "Although acoustic guitars and violins both amplify string vibrations through hollow wooden bodies, classical guitar makers inside nineteenth-century Spain faced a distinct structural dilemma. Thick spruce tops resisted the heavy pull of guitar strings but sounded muffled and quiet. Master luthier Antonio de Torres resolved this trade-off by gluing thin, fan-shaped wooden braces beneath a lightweight soundboard, giving the guitar both structural strength and rich, resonant projection.",
    question_text: "Based on the text, what did Antonio de Torres's fan-shaped bracing accomplish?",
    options: {
      A: "It replaced hollow wooden guitar bodies with solid steel frames.",
      B: "It allowed a thinner guitar top to withstand string tension while projecting louder, richer sound.",
      C: "It made acoustic guitars sound identical to nineteenth-century violins.",
      D: "It eliminated the need to glue spruce soundboards onto guitar frames.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because fan bracing let Torres use a lightweight top that remained strong enough for string pull while producing rich projection. Option D is the strongest distractor, contradicting the detail that Torres glued the braces beneath the soundboard.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "While honeybees famously dance inside dark hives to indicate where distant flowers lie, nocturnal bull ants in Australia navigate back to their nests using polarized light patterns scattered across the twilight sky. Even when clouds hide the setting sun itself, specialized photoreceptors in the ants' upper eyes detect the subtle alignment of skylight waves, letting solo foragers march straight home across featureless eucalyptus scrub.",
    question_text: "According to the text, what enables Australian nocturnal bull ants to navigate home on cloudy evenings?",
    options: {
      A: "Scent trails left behind by fellow ants during daylight hours",
      B: "Specialized eye receptors that sense polarized light patterns in the sky",
      C: "Memory of specific eucalyptus trees lining their path",
      D: "Dances performed by scout ants outside the nest entrance",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage states upper-eye photoreceptors detect polarized skylight alignment even when clouds obscure the sun. Option C is the strongest distractor, contradicting the phrase 'featureless eucalyptus scrub.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "easy",
    passage:
      "Before refrigerated railcars transformed American meatpacking in the 1880s, ice harvesters turned frozen New England ponds into booming winter industries. Workers sawed clear blocks of lake ice using horse-drawn plows, packed them in insulating sawdust inside wooden schooners, and shipped them as far south as New Orleans and Calcutta. By the 1850s, natural ice cooled hospital wards, preserved dairy butter, and sweetened summer drinks across tropical ports.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Refrigerated railcars ended New England's dairy industry in the 1880s.",
      B: "Nineteenth-century harvesters built a global trade by cutting, insulating, and shipping natural pond ice to warm regions.",
      C: "Wooden schooners could carry lake ice safely only to nearby ports like New Orleans.",
      D: "Tropical hospitals relied on New England ice solely to cool summer beverages.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because it summarizes the entire passage: cutting pond ice, packing it in sawdust, and shipping it globally for cooling, dairy preservation, and drinks. Option C is the strongest distractor, ignoring the explicit mention of Calcutta and tropical ports.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "Paleontologists studying amber deposits from Myanmar discovered a 99-million-year-old feathered dinosaur tail alongside dozens of beetles and tiny fern fronds. Unlike bird tails, whose fused vertebrae form a short stump supporting fan-like tail feathers, this Cretaceous specimen preserved eight slender vertebrae lined with delicate, loosely branching filaments. The find confirms that decorative plumage evolved well before modern birds' aerodynamic tail fans.",
    question_text: "Based on the text, how did the amber-preserved tail differ from a modern bird's tail?",
    options: {
      A: "It lacked any bone structure and consisted solely of hardened plant resin.",
      B: "It retained a row of unfused vertebrae bearing loose filaments rather than fused bones supporting a feather fan.",
      C: "It belonged to a Cretaceous bird that had lost the ability to glide between ferns.",
      D: "It showed dense, stiff flight feathers identical to those on contemporary bird wings.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text contrasts birds' fused tail stumps supporting fan feathers with the fossil's eight slender vertebrae and loosely branching filaments. Option D is the strongest distractor, directly contradicting the description of 'loosely branching filaments.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "In a recent study of urban noise, bioacoustician Dr. Samuel Chen compared recordings of European blackbirds living in bustling city centers with blackbirds in quiet rural woodlands. City birds not only sang at noticeably higher pitches—cutting above low-frequency traffic rumble—but also began their dawn chorus up to forty minutes earlier than woodland peers, likely taking advantage of streetlights and calmer pre-rush-hour streets to be heard by mates.",
    question_text: "According to the text, what two behavioral adjustments did urban blackbirds make compared with rural blackbirds?",
    options: {
      A: "They sang louder during midday rush hour and migrated away from bright streetlights.",
      B: "They pitched their songs higher and started singing earlier before morning traffic peaked.",
      C: "They shortened their dawn chorus by forty minutes and imitated woodland birds.",
      D: "They stopped singing near busy streets and nested exclusively in quiet city parks.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text details both higher-pitched songs (rising above low-frequency traffic noise) and starting the dawn chorus up to forty minutes earlier. Option C is the strongest distractor, distorting 'forty minutes earlier' into 'shortened... by forty minutes.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "When European porcelain first arrived at Dutch ports in the seventeenth century, local potters in Delft could not match the translucent white clay firing temperatures of Chinese kilns. Instead of giving up, Delft workshops coated inexpensive local earthenware with opaque white tin glaze and painted cobalt-blue motifs inspired by Ming vases onto the surface. Though technically distinct from true porcelain, 'Delftware' became wildly fashionable across Europe for its crisp blue-and-white aesthetic.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Dutch potters successfully imitated the visual appeal of Chinese porcelain by glazing local earthenware when they could not replicate Chinese firing methods.",
      B: "Chinese kilns imported cobalt-blue glaze from Delft workshops during the seventeenth century.",
      C: "Delftware proved more durable than translucent Ming porcelain at high temperatures.",
      D: "Dutch consumers rejected tin-glazed earthenware once genuine Chinese porcelain became affordable.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the passage explains how Delft potters overcame kiln-temperature limits using tin-glazed local clay and cobalt-blue patterns, creating a fashionable style. Option C is the strongest distractor, inventing a durability comparison.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "In cognitive psychology, the 'testing effect' describes a counterintuitive finding: students who spend an hour quizzing themselves from memory retain far more material a week later than peers who spend that same hour rereading highlighted textbook chapters. Even when self-quizzing feels frustrating and produces mistakes initially, actively pulling facts out of memory strengthens neural retrieval pathways far more reliably than passive familiarity with printed pages.",
    question_text: "According to the text, why is self-quizzing more effective for long-term retention than rereading highlighted notes?",
    options: {
      A: "Self-quizzing eliminates early mistakes during the first hour of study.",
      B: "Rereading textbook chapters takes longer than answering practice questions.",
      C: "Actively retrieving information from memory reinforces neural recall pathways better than passive review.",
      D: "Highlighted pages distract students from understanding main textbook ideas.",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because the final sentence states actively pulling facts out of memory strengthens neural retrieval pathways more reliably than passive familiarity. Option A is the strongest distractor, reversing the explicit note that self-quizzing 'produces mistakes initially.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "Throughout the 1920s, African American blues singer Gertrude 'Ma' Rainey toured Southern tent shows backed by small jazz combos rather than solo acoustic guitarists. Even after northern record executives urged her to adopt smoother, pop-oriented phrasing for urban radio audiences, Rainey insisted on recording with raw brass horns, moaning slide guitar, and humor-laced lyrics about rural rail depots and floodwaters—preserving vernacular Southern life on commercial shellac discs.",
    question_text: "Based on the text, what is true about Ma Rainey's recording choices in the 1920s?",
    options: {
      A: "She resisted pressure to smooth out her sound, keeping traditional Southern instrumentation and themes.",
      B: "She replaced her touring jazz combos with solo acoustic guitarists when recording for northern labels.",
      C: "She abandoned tent shows to pursue pop-oriented radio broadcasts in northern cities.",
      D: "She wrote lyrics solely about urban factory work to appeal to commercial record buyers.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because despite pressure from northern executives for smoother pop phrasing, Rainey recorded with raw horns, slide guitar, and rural Southern themes. Option B is the strongest distractor, contradicting the opening sentence.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "When civil engineers designed early suspension bridges, they treated wind primarily as a steady horizontal push against steel cables. That assumption shattered in 1940 when moderate forty-mile-per-hour gusts twisted Washington's Tacoma Narrows Bridge into violent waves until its deck snapped into Puget Sound. Aerodynamic tests later revealed that solid plate girders along the roadway acted like airplane wings, trapping alternating air vortices that fed rhythmic oscillation—prompting modern bridges to use open-truss decks that let wind pass straight through.",
    question_text: "According to the text, what caused the 1940 collapse of the Tacoma Narrows Bridge?",
    options: {
      A: "Hurricanes stronger than any previously recorded in Puget Sound snapped the steel cables.",
      B: "Solid roadway girders generated alternating air vortices that amplified destructive twisting oscillations.",
      C: "Open-truss decks allowed too much horizontal wind to push against the concrete towers.",
      D: "Heavy truck traffic overloaded the suspension cables during a windstorm.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because aerodynamic testing showed solid plate girders trapped alternating vortices that fed rhythmic oscillation in moderate 40 mph winds. Option C is the strongest distractor, confusing the modern solution (open-truss decks) with the cause of the collapse.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "In arid Australian deserts, thorny devil lizards survive weeks without standing water by turning their own bumpy skin into a microscopic plumbing network. Whenever morning dew condenses on the lizard's back or a rare rain puddle wets its belly, tiny grooves etched between overlapping scales draw water swiftly upward through capillary action straight toward the corners of the reptile's mouth, letting it drink effortlessly without tilting its head.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Thorny devil lizards gather near desert puddles every morning to absorb moisture through their mouths.",
      B: "Overlapping scales prevent thorny devil lizards from losing body water under harsh desert sun.",
      C: "Microscopic channels across the thorny devil's skin draw scarce moisture directly to its mouth via capillary action.",
      D: "Australian desert reptiles rely solely on morning dew rather than occasional rainstorms for hydration.",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because the passage explains how grooves between scales pull dew or puddle water by capillary action straight to the corners of the lizard's mouth. Option B is the strongest distractor, turning a water-collection mechanism into water retention.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "Economists studying nineteenth-century patent records in Britain and the United States noticed a striking divergence in who registered new mechanical inventions. Because US patent fees were set far lower than hefty British registration charges—and clerks checked applications by mail rather than requiring expensive London legal agents—skilled machinists, rural blacksmiths, and small shopkeepers filed patents at high rates in America, broadening technological tinkering beyond wealthy gentlemen investors.",
    question_text: "According to the text, why did ordinary American artisans file patents more frequently than their British counterparts?",
    options: {
      A: "British patent offices prohibited rural blacksmiths from submitting mechanical drawings.",
      B: "Lower filing costs and mail-based application access made US patents affordable for working artisans.",
      C: "Wealthy American investors funded free legal agents for small-town shopkeepers.",
      D: "American machinists invented simpler machines that required less paperwork to register.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage credits lower US fees and mail-in applications (avoiding expensive legal agents) for enabling skilled tradespeople to file patents. Option C is the strongest distractor, inventing wealthy patron funding not mentioned in the text.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "Botanists tracking wild orchids in European meadows found that certain species—such as the early spider orchid—produce no sweet nectar at all to reward visiting bees. Instead, the flower's velvety dark lip mimics both the shape and mating scent of a female solitary bee. Male bees attempting to mate with the blossom unwittingly brush against pollen sacs, carrying them to the next deceptive orchid before realizing they have been tricked.",
    question_text: "Based on the text, what is true about the early spider orchid?",
    options: {
      A: "It attracts male bees through visual and chemical mimicry without offering nectar.",
      B: "It produces thicker nectar than meadow flowers to lure female solitary bees.",
      C: "It relies on wind currents whenever solitary bees learn to avoid its dark lip.",
      D: "It rewards pollinating bees with shelter inside its velvety petals overnight.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the text states the orchid makes no nectar and instead mimics the shape and mating scent of a female bee to trick males into transferring pollen. Option D is the strongest distractor, inventing overnight shelter.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "During the 1960s, computer pioneer Grace Hopper grew frustrated that programmers had to rewrite software from scratch in cryptic binary codes for every brand of mainframe machine. Championing the idea that computers should understand English-like instructions, she led the team behind COBOL—a standardized business programming language whose commands such as ADD and MOVE could be translated by a compiler into machine code across competing manufacturers' hardware.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Grace Hopper helped develop COBOL so human-readable programs could run across different computer brands without binary rewrites.",
      B: "Mainframe manufacturers in the 1960s refused to adopt compilers written in binary code.",
      C: "COBOL outperformed binary code in calculation speed on early business mainframes.",
      D: "Grace Hopper designed business hardware that understood spoken English commands.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the text highlights Hopper's push to replace machine-specific binary rewrites with COBOL's portable, English-like commands translated by compilers. Option C is the strongest distractor, inventing a speed comparison with binary code.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "The following text is adapted from a 1921 novel. All winter, Julian kept his grandfather's brass surveyor's transit locked inside its mahogany case on the study shelf, telling visitors he lacked time to map the back pasture. Yet whenever snow melted off the ridge, he opened the clasp, breathed in the faint cedar oil, and traced the tarnished focusing wheel with his thumb—dreading not the chilly survey work itself, but the moment dividing the land would make his brothers' departure final.",
    question_text: "According to the text, why did Julian delay surveying the back pasture?",
    options: {
      A: "The brass transit's focusing wheel had rusted shut inside the mahogany case.",
      B: "Deep winter snow prevented him from walking safely across the ridge.",
      C: "He feared that mapping the property boundary would formalize his brothers' leaving.",
      D: "Visitors frequently interrupted his study time during the winter months.",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because the final clause reveals Julian dreaded 'not the chilly survey work itself, but the moment dividing the land would make his brothers' departure final.' Option B is the strongest distractor, ignoring that he hesitated even when snow melted.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "Archaeologists investigating ancient Polynesian navigation marveled at how double-hulled voyaging canoes crossed thousands of miles of open Pacific without magnetic compasses or sextants. Observing master navigators from Satawal Atoll in the 1970s, anthropologist David Lewis documented a 'star compass' learned through oral chants: navigators memorized where over two hundred stars rose and set along the horizon, steering by ocean swell rhythms whenever clouds obscured the night sky.",
    question_text: "According to the text, how did Satawal navigators stay on course when clouds hid the stars?",
    options: {
      A: "By consulting magnetic compasses traded from passing European ships",
      B: "By tracking the rhythmic patterns of ocean swells beneath their canoe hulls",
      C: "By dropping weighted sounding lines to feel underwater coral reefs",
      D: "By pausing their voyage at sea until memorized horizon stars reappeared",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text explicitly states navigators steered 'by ocean swell rhythms whenever clouds obscured the night sky.' Option D is the strongest distractor, inventing a pause at sea not mentioned in the text.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "Biologists studying leafcutter ants in Panamanian rainforests once wondered why giant colonies cut millions of fresh leaf fragments when ants cannot digest raw cellulose. Close inspection of subterranean chambers revealed the ants never eat the leaves directly; instead, workers chew the greenery into damp pulp to fertilize underground gardens of a specialized white fungus, which breaks down tough plant fibers and produces protein-rich swellings that feed the entire colony.",
    question_text: "Based on the text, what is true about the leaves harvested by leafcutter ants?",
    options: {
      A: "They provide direct cellulose nutrition for adult worker ants during rainy seasons.",
      B: "They serve as compost cultivating a fungus that actually nourishes the ant colony.",
      C: "They line subterranean chamber walls to keep underground fungus gardens dry.",
      D: "They repel predatory beetles from entering the ants' underground nests.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because workers chew leaves into pulp to feed a fungus garden, and the fungus produces protein-rich swellings that feed the colony. Option A is the strongest distractor, contradicting the first sentence ('cannot digest raw cellulose').",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "In modern hospitals, surgical instruments are sterilized using high-pressure steam autoclaves, yet standard chemical disinfectants can leave lingering spores on heat-sensitive fiber-optic scopes. Looking for a gentler alternative, microbiologist Dr. Elena Alvarez tested cold atmospheric plasma—an electrically energized gas operating near room temperature. Within ninety seconds, reactive oxygen molecules in the plasma ruptured bacterial cell walls without warping delicate plastic lenses or optical adhesives.",
    question_text: "According to the text, what advantage does cold atmospheric plasma offer for medical sterilization?",
    options: {
      A: "It destroys microbes rapidly at low temperatures without damaging heat-sensitive optical gear.",
      B: "It operates at higher steam pressures than traditional hospital autoclaves.",
      C: "It coats plastic lenses in chemical disinfectants that prevent future bacterial growth.",
      D: "It requires no electrical energy to generate reactive oxygen molecules.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because cold atmospheric plasma operates near room temperature and kills bacteria in 90 seconds without warping delicate plastic lenses or adhesives. Option B is the strongest distractor, conflating plasma with steam autoclaves.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "When film editors assemble a dramatic conversation, viewers rarely notice the cuts between close-ups even though camera angles jump abruptly every few seconds. Eye-tracking experiments led by cognitive scientist Tim Smith explain this illusion, known as 'edit blindness': editors time cuts right as an actor blinks, turns a head, or reaches for a teacup, hijacking the viewer's natural attention shift so the brain stitches separate shots into seamless motion.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Viewers overlook abrupt camera cuts because editors align edits with natural physical movements that redirect attention.",
      B: "Eye-tracking experiments show that audiences prefer slow conversations with very few close-up cuts.",
      C: "Actors blink more frequently during dramatic scenes to help editors hide awkward camera angles.",
      D: "Cognitive scientists invented 'edit blindness' to train viewers to spot abrupt film transitions.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Smith's experiments show editors mask cuts by timing them with blinks, head turns, or gestures that capture attention shifts. Option C is the strongest distractor, reversing agency by claiming actors blink intentionally to help editors.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "medium",
    passage:
      "While towering medieval cathedrals in France relied on flying buttresses to brace thin stone walls outward, Roman architects centuries earlier solved the weight of the Pantheon's massive concrete dome in Rome using careful material gradation. Builders poured dense travertine stone aggregate near the heavy base, switched to lighter volcanic tuff midway up, and mixed airy pumice stone around the open central oculus—dramatically reducing outward thrust without exterior braces.",
    question_text: "According to the text, how did Roman builders keep the Pantheon's concrete dome stable without flying buttresses?",
    options: {
      A: "By reinforcing the central oculus with thick travertine stone blocks",
      B: "By progressively mixing lighter rock aggregates into the concrete toward the top of the dome",
      C: "By carving thin stone walls directly into natural volcanic cliffs",
      D: "By eliminating concrete entirely from the upper half of the ceiling",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because builders shifted from dense travertine at the base to lighter volcanic tuff in the middle and airy pumice near the oculus, lowering outward thrust. Option A is the strongest distractor, reversing where heavy travertine and light pumice were placed.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "In 2021, researchers analyzing ice cores drilled from Greenland glaciers discovered faint traces of lead pollution dating not to the Industrial Revolution, but to the height of the Roman Republic around 100 BCE. Using atmospheric circulation models, paleoclimatologists traced the heavy metal particles to silver-smelting furnaces across ancient Spain—demonstrating that preindustrial metallurgy altered hemispheric air chemistry nearly two millennia before coal-fired factories existed.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Coal-fired factories during the Industrial Revolution emitted less lead than Roman silver smelters.",
      B: "Greenland ice cores reveal that ancient Roman silver smelting measurably polluted Arctic air long before industrialization.",
      C: "Atmospheric circulation models failed to explain how lead from Spain reached Greenland during the Roman Republic.",
      D: "Roman smelters abandoned silver mining in Spain around 100 BCE because of heavy metal pollution.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage links Greenland ice-core lead from ~100 BCE to Spanish silver smelting, showing preindustrial metallurgy altered hemispheric air chemistry. Option A is the strongest distractor, inventing a comparison of total emissions with the Industrial Revolution.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "Many economists warn that rising automation will steadily eliminate routine clerical jobs, yet historical employment studies by David Autor reveal a more nuanced trajectory after automated teller machines (ATMs) proliferated in the 1970s. Rather than vanishing, human bank tellers actually increased slightly in number for decades: because ATMs slashed the cost of operating each branch, banks opened far more neighborhood locations and reassigned tellers to higher-value personal advising and small-business lending.",
    question_text: "According to the text, why did the spread of ATMs fail to reduce overall bank teller employment in the decades after the 1970s?",
    options: {
      A: "Customers refused to deposit checks at automated machines without teller supervision.",
      B: "Lower branch operating costs encouraged banks to open more offices and shift tellers into advisory roles.",
      C: "Banks kept teller headcount unchanged due to strict labor union contracts.",
      D: "Early ATMs broke down frequently and required full-time tellers to repair them.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text explicitly explains that lower branch operating costs led banks to open more branches and reassign tellers to personal advising and small-business lending. Option A is the strongest distractor, inventing customer refusal.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "When marine geologists mapped deep trenches along the Pacific Ocean floor, they assumed abyssal mud two miles beneath sunlit waves would contain almost no living bacteria. Yet sediment cores retrieved from the Mariana Trench harbored microbial activity twice as intense as shallower ocean plains nearby. Because steep trench walls funnel sunken plankton carcasses and organic silt into narrow V-shaped troughs, the deepest ocean floor becomes an unexpected nutritional sink fueling dense microbial food webs.",
    question_text: "According to the text, why is microbial activity unexpectedly high at the bottom of the Mariana Trench?",
    options: {
      A: "Sunlight penetrates farther down steep V-shaped trench walls than over flat ocean plains.",
      B: "Steep trench geometry concentrates drifting organic debris and dead plankton at the bottom.",
      C: "Volcanic vents inside the Mariana Trench heat abyssal mud to surface temperatures.",
      D: "Predatory fish cannot survive two miles down, allowing bacteria to multiply unchecked.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text explains that steep trench walls funnel sunken plankton and organic silt into narrow troughs, creating a rich nutritional sink. Option C is the strongest distractor, importing hydrothermal vents from general marine biology knowledge not found in the passage.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "Literary scholars studying Renaissance marginalia—handwritten notes scribbled in margins of printed books—found that sixteenth-century readers rarely treated printed volumes as sacred, finished texts. Lawyers, merchants, and students routinely cross-referenced passages across multiple books, glued custom paper flaps over printer errors, and even sliced apart classical histories to paste moral maxims into personal notebooks, treating reading as an active workshop for assembling fresh arguments.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Sixteenth-century printers deliberately left wide margins so lawyers could correct legal errors.",
      B: "Renaissance readers actively altered, annotated, and recombined printed books as working tools rather than passive objects.",
      C: "Personal notebooks replaced printed classical histories among merchants during the Renaissance.",
      D: "Marginalia reveals that sixteenth-century students distrusted the accuracy of all printed books.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage shows readers cross-referenced, patched errors, and cut up books for notebooks, treating reading as an active workshop. Option D is the strongest distractor, overstating occasional error-patching into universal distrust.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "For years, neuroscientists observed that octopuses rapidly rewrite their own RNA sequences—the molecular messengers translating DNA into proteins—at rates tens of thousands of times higher than mammals do. That genetic flexibility initially seemed puzzling, since frequent RNA editing risks damaging vital cellular machinery. Yet comparing cold-water and tropical octopuses revealed that RNA recoding surges sharply when water chills, dynamically reshaping nerve-cell ion channels so octopuses can keep thinking and hunting smoothly across shifting ocean temperatures.",
    question_text: "Based on the text, what functional benefit does extensive RNA editing provide to octopuses?",
    options: {
      A: "It protects DNA sequences from mutating permanently in freezing polar waters.",
      B: "It lets octopuses adjust nerve-cell protein function rapidly in response to changing water temperatures.",
      C: "It allows tropical octopuses to evolve new body shapes faster than cold-water species.",
      D: "It prevents damaged cellular machinery from producing proteins during hunting.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage states RNA recoding surges in cold water to reshape nerve-cell ion channels so octopuses function smoothly across temperature shifts. Option A is the strongest distractor, confusing RNA protein adjustment with permanent DNA protection.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "When city planners in Medellín, Colombia, constructed outdoor escalators and aerial cable cars linking steep mountainside neighborhoods to the valley metro in the 2000s, skeptics dismissed transit investments as cosmetic compared with policing or job subsidies. Follow-up spatial surveys, however, documented steep drops in commute times alongside thriving sidewalk bakeries, sunlit libraries, and community clinics clustered around station plazas—showing that physical mobility opened neglected hillsides to both civic investment and everyday commerce.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Aerial cable cars proved more affordable to build in Medellín than valley metro lines.",
      B: "Connecting isolated hillside neighborhoods via public transit spurred broader economic and civic revitalization around stations.",
      C: "Outdoor escalators replaced policing and job subsidies across Medellín during the 2000s.",
      D: "Skeptics argued that mountainside residents preferred walking to valley metro stations.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text contrasts skepticism with survey evidence showing transit cut commutes and drew bakeries, libraries, and clinics to station plazas. Option C is the strongest distractor, overstating transit's impact as replacing policing and job subsidies.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "During the 1930s, ecologist G. Evelyn Hutchinson posed a famous puzzle called the 'paradox of the plankton': how can dozens of microscopic algae species coexist in the same sunlit bucket of lake water when ecological theory predicts the single fastest-growing species should starve all competitors of phosphorus and nitrogen? Long-term lake sampling solved the riddle by showing that seasonal wind mixing, shifting water temperatures, and selective grazing constantly reshuffle which species holds the advantage before any one microbe can monopolize the pond.",
    question_text: "According to the text, how is the 'paradox of the plankton' resolved in natural lakes?",
    options: {
      A: "Competing algae species voluntarily divide phosphorus and nitrogen evenly at different depths.",
      B: "Continuously changing environmental conditions and grazing prevent one dominant species from wiping out rivals.",
      C: "Microscopic algae grow too slowly to deplete nutrients inside sunlit lake water.",
      D: "Selective grazing removes only rare plankton species while leaving fast-growing competitors intact.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text explains that wind mixing, temperature shifts, and selective grazing keep changing which species is favored before a single winner can monopolize nutrients. Option D is the strongest distractor, reversing how grazing prevents monopolization.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "Historians once viewed early medieval European monasteries as quiet retreats completely detached from commercial banking. Yet surviving abbey cartularies from eleventh-century Burgundy reveal that monks routinely accepted landed estates as collateral for silver loans during local famines. Because church canons barred collecting explicit interest, abbeys collected the farm's annual grain harvests instead until borrowers repaid the principal—effectively functioning as rural credit institutions while remaining technically compliant with religious law.",
    question_text: "Based on the text, what is true about eleventh-century Burgundian monasteries?",
    options: {
      A: "They lent silver against land collateral and collected harvests in place of formal interest.",
      B: "They openly defied church bans on charging interest during severe famines.",
      C: "They avoided all financial dealings with local landowners outside the abbey walls.",
      D: "They distributed free grain harvests to borrowers who could not repay silver loans.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the text describes monks taking estates as collateral for silver loans and taking annual grain harvests instead of formal interest to stay within church law. Option B is the strongest distractor, contradicting the statement 'technically compliant with religious law.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "When robotics engineers build soft grippers out of flexible silicone instead of rigid aluminum claws, they gain safer handling for ripe berries or glass vials—at the cost of mathematical predictability. Because soft rubber bends smoothly in infinite curves rather than around fixed hinges, traditional kinematic equations fail to track where the fingertip sits in space. New control systems bypass complex physics simulations by using embedded optical fibers that measure light loss along curved channels to infer exact finger posture in real time.",
    question_text: "According to the text, how do engineers determine the position of a flexible silicone gripper without relying on rigid hinge math?",
    options: {
      A: "By stiffening the silicone fingers with hidden aluminum hinges",
      B: "By measuring light attenuation through optical fibers embedded inside the bending silicone",
      C: "By running faster kinematic simulations designed for ripe berries and glass vials",
      D: "By attaching external cameras above the robotic arm to track infinite curves",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the final sentence states new control systems use 'embedded optical fibers that measure light loss along curved channels to infer exact finger posture.' Option C is the strongest distractor, contradicting the phrase 'bypass complex physics simulations.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "Linguists studying Nicaraguan Sign Language witnessed a rare phenomenon beginning in the late 1970s, when hundreds of deaf children—previously raised in hearing households using only isolated home gestures—gathered together for the first time at new Managua schools. Without adult sign-language instructors guiding their grammar, the younger children spontaneously systematized peers' loose gestures into consistent verb agreements and spatial word orders within two generations, offering direct evidence of humans' innate drive to build structured language.",
    question_text: "Which choice best states the main idea of the text?",
    options: {
      A: "Adult instructors in Managua taught deaf students standardized spatial grammar in the late 1970s.",
      B: "Deaf children in Nicaragua independently transformed informal gestures into a rule-governed sign language when brought together in community.",
      C: "Isolated home gestures are already grammatically identical to fully developed sign languages.",
      D: "Nicaraguan Sign Language took centuries of formal schooling to develop consistent verb agreements.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text describes how deaf children gathered in Managua schools spontaneously forged loose home gestures into a structured sign language without adult instructors. Option A is the strongest distractor, directly contradicting 'Without adult sign-language instructors.'",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "Geochemists dating ancient zircon crystals in Western Australia uncovered microscopic graphite specks locked inside minerals formed 4.1 billion years ago—long before the oldest known fossilized bacterial mats. Measuring carbon isotopes within that trapped graphite revealed an unusually high proportion of light carbon-12 relative to carbon-13, a chemical signature typically left behind when living organisms process carbon. While non-biological reactions cannot yet be ruled out entirely, the crystals hint that life may have emerged far earlier than classic fossil beds record.",
    question_text: "Based on the text, why do scientists view the 4.1-billion-year-old Australian zircon crystals as potential evidence of very early life?",
    options: {
      A: "The crystals preserve intact fossilized bacterial mats inside ancient Australian bedrock.",
      B: "Graphite trapped inside the minerals displays a carbon-isotope ratio characteristic of biological activity.",
      C: "Non-biological chemical reactions are incapable of producing any form of carbon-12.",
      D: "The zircon crystals formed several hundred million years after the oldest known bacterial fossils.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the graphite shows an enrichment of carbon-12 over carbon-13, a ratio typically produced by living organisms. Option C is the strongest distractor, overstating 'cannot yet be ruled out entirely' into an absolute impossibility.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    difficulty: "hard",
    passage:
      "In nineteenth-century Paris, city engineer Eugène Belgrand built a vast underground sewer network whose wide brick vaults not only carried wastewater away from cholera-plagued neighborhoods, but also doubled as accessible public utilities corridors. By hanging pressurized drinking-water pipes, telegraph cables, and pneumatic mail tubes neatly along the dry upper ledges of those tunnels, municipal crews could repair leaks without tearing up paved boulevards—an integrated design model still admired by modern urban planners.",
    question_text: "According to the text, what practical benefit did Eugène Belgrand's multi-use sewer tunnels provide to Paris?",
    options: {
      A: "They allowed workers to service water, telegraph, and mail lines underground without excavating city streets.",
      B: "They mixed pressurized drinking water with wastewater to flush brick vaults more quickly.",
      C: "They eliminated the need to pave Parisian boulevards above underground utility corridors.",
      D: "They carried pneumatic mail tubes directly from cholera hospitals to telegraph offices.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because hanging water pipes, telegraph wires, and mail tubes along upper tunnel ledges let crews fix leaks without tearing up paved boulevards. Option B is the strongest distractor, inventing a dangerous mixing of drinking water and wastewater.",
  },

  // =========================================================================
  // Information and Ideas — Command of Evidence (10 Qs: 3 easy, 4 medium, 3 hard)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "easy",
    passage:
      "The 1916 novel The Salt Marsh by Helen Abbott follows Clara, a young botanist spending the summer cataloging coastal grasses along a remote Maine estuary. A literary critic claims that although Clara initially expects the marsh to feel bleak and monotonous, she quickly grows captivated by its hidden vitality.",
    question_text: "Which quotation from The Salt Marsh most effectively illustrates the critic's claim?",
    options: {
      A: "“Every morning at six, Clara packed her wooden specimen press and laced her canvas boots before stepping onto the damp floorboards of the porch.”",
      B: "“From the train window the flats had looked like an endless gray carpet, yet knee-deep in cordgrass she found fiddler crabs, silver minnows, and salt-purple blooms pulsing with life.”",
      C: "“By late August, fog rolled in off the bay so thickly that the lighthouse horn echoed continuously through the kitchen shutters.”",
      D: "“She mailed three boxes of dried sedge specimens back to her university department chair without enclosing a personal note.”",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because it explicitly contrasts Clara's first bleak impression ('endless gray carpet') with her discovery of teeming life ('pulsing with life') once inside the marsh. Option C is the strongest distractor, describing coastal atmosphere without showing Clara's shift in perception.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "easy",
    passage:
      "In the 1928 short story “The Clockmaker's Apprentice” by David Morales, elderly watchmaker Mateo teaches his grandson Tomas the trade inside a quiet neighborhood shop. A literature student argues that Mateo values patient attentiveness far more than working quickly.",
    question_text: "Which quotation from “The Clockmaker's Apprentice” most effectively illustrates the student's claim?",
    options: {
      A: "“The brass pendulum behind the counter had kept steady rhythm since the winter Mateo first unlocked the oak storefront.”",
      B: "“Tomas swept tiny curls of brass shavings from the workbench into a porcelain saucer before lunch.”",
      C: "“‘Anyone can force a mainspring shut before noon,’ Mateo murmured, handing Tomas the magnifying loupe, ‘but a hurried repair steals ten quiet years from the gear.’”",
      D: "“By five o'clock, streetcars clanged outside the frosted window as factory workers walked past toward the river.”",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because Mateo directly contrasts rushing ('force a mainspring shut before noon' / 'hurried repair') with lasting craftsmanship, illustrating his priority on patience over speed. Option A is the strongest distractor, showing longevity of a clock without voicing Mateo's attitude toward work pace.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "easy",
    passage:
      "In the 1934 play Lanterns Over Harbor Street by Miriam Chen, two sisters, Mei and Lin, debate whether to sell their late father's struggling herbalist shop. A theater reviewer claims that Mei feels deeply bound to the shop because it preserves her father's living memory within the community.",
    question_text: "Which quotation from Lanterns Over Harbor Street most effectively illustrates the reviewer's claim?",
    options: {
      A: "“MEI: Every cedar drawer still holds his handwriting on the paper labels, and Mrs. Wong still walks three blocks just to ask for the tea he blended for her cough.”",
      B: "“MEI: If we repaint the front awning before October, the landlord might agree to lower our winter heating bill.”",
      C: "“LIN: Look at the ledger, Mei—we owe two wholesalers by Friday, and half the jars on the top shelf are empty.”",
      D: "“MEI: Father never liked counting coins after dark; he always locked the register before dusk.”",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Mei highlights both physical traces of her father (handwritten labels) and neighbors still seeking his remedies, directly supporting the claim about preserving his memory in the community. Option D is the strongest distractor, mentioning her father's habit without connecting it to Mei's attachment to keeping the shop.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "medium",
    passage:
      "In the 1904 novel The Iron Foundry by Arthur Vance, steelworker Elias ponders leaving his smoky industrial town for western farmland. A scholar notes that although Elias resents the factory's soot and deafening hammers, he feels an unexpected pride in the monumental bridges forged by his crew.",
    question_text: "Which quotation from The Iron Foundry most effectively illustrates the scholar's claim?",
    options: {
      A: "“Elias coughed coal dust onto his sleeve at dawn, cursing the steam whistles that woke the whole row of brick cottages.”",
      B: "“He had saved forty dollars in a tin box beneath his mattress, enough for a second-class rail ticket west past the river.”",
      C: "“When the foundry bells rang out at noon, men crowded the courtyard benches to unwrap cold pork sandwiches from wax paper.”",
      D: "“Blackened by furnace glare and deafened by trip-hammers he hated, Elias still pointed down the valley whenever a train thundered over the steel span his shift had riveted.”",
    },
    correct_option: "D",
    explanation:
      "Option D is correct because it captures both sides of the scholar's claim: Elias's hatred of the soot and hammers alongside his visible pride in pointing out the bridge his crew built. Option A is the strongest distractor, capturing only his resentment without his pride.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "medium",
    passage:
      "In the 1952 poem “Map of the Orchard” by Clara Novak, the speaker returns to a childhood farmhouse sold to strangers decades earlier. A critic asserts that the speaker realizes memory outlasts physical alteration, because familiar sensory landmarks endure even where buildings have been torn down.",
    question_text: "Which quotation from “Map of the Orchard” most effectively illustrates the critic's assertion?",
    options: {
      A: "“A gravel driveway now cuts cleanly across the meadow where my uncle once stacked cedar fence posts each autumn.”",
      B: "“The barn has vanished into neat lawn, yet the sour snap of green windfall apples and the slant of afternoon shadow still draw the old fence line intact.”",
      C: "“I parked outside the white gate for ten minutes, unsure whether the new owners kept dogs along the lane.”",
      D: "“No brass plaque marks the year my grandfather planted three rows of russet trees along the northern creek.”",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because even though the barn is gone ('vanished into neat lawn'), sensory details—the taste of green apples and shadow angles—keep the vanished boundary vivid in memory. Option A is the strongest distractor, describing physical change without showing memory enduring.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "medium",
    passage:
      "In the 1887 novel The Violinist's Ledger by Samuel Grant, young conservatory student Nora performs at a wealthy patron's parlor recital. A literary historian claims that Nora silently rejects the patron's view of music as polite social decoration, treating her performance instead as an exacting personal discipline.",
    question_text: "Which quotation from The Violinist's Ledger most effectively illustrates the historian's claim?",
    options: {
      A: "“Silk gowns rustled near the fireplace as guests praised the gilded frame of a landscape painting above the mantel.”",
      B: "“Nora bowed politely to the hostess, accepting a porcelain cup of lemon tea before opening her scarred leather violin case.”",
      C: "“While the hostess introduced her as a charming evening ornament, Nora fixed her eyes on the bow's balance point, measuring every shift of wrist weight as strictly as a surgeon.”",
      D: "“After the final chord faded, several gentlemen applauded warmly before returning to their conversation about railway bonds.”",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because it contrasts the hostess treating her as 'a charming evening ornament' with Nora's intense, surgical focus on bow technique and wrist control. Option D is the strongest distractor, showing guests' casual attitude without capturing Nora's inner seriousness.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "medium",
    passage:
      "In the 1961 short story “Red Dust, Blue Sky” by Amara Osei, retired meteorologist Kofi watches his teenage granddaughter trace weather maps on his veranda. A critic writes that Kofi passes on scientific curiosity not by lecturing her on formulas, but by inviting her to question ordinary signs in the sky.",
    question_text: "Which quotation from “Red Dust, Blue Sky” most effectively illustrates the critic's observation?",
    options: {
      A: "“Kofi kept forty years of barometric logbooks stacked neatly on teak shelves inside the hallway.”",
      B: "“Instead of opening his textbook on pressure gradients, Kofi pointed to the flat anvil cloud over the acacia trees and asked, ‘Tell me why the wind just turned cool before a single drop fell.’”",
      C: "“His granddaughter sharpened three colored pencils and copied the coastal tide table onto fresh graph paper.”",
      D: "“Every afternoon at four, rain clouds gathered behind the western ridge while crickets began chirping beneath the veranda steps.”",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because Kofi explicitly sets aside his textbook ('Instead of opening his textbook...') and prompts his granddaughter to investigate an immediate natural sign—cool wind ahead of rain. Option A is the strongest distractor, showing his archive rather than his teaching style.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "hard",
    passage:
      "In the 1922 novel Winter Harbour by Henrik Lind, lighthouse inspector Martin visits an isolated island station during a supply shortage. A scholar contends that Martin's outward bureaucratic composure conceals genuine moral unease over enforcing strict supply rules on families cut off by ice.",
    question_text: "Which quotation from Winter Harbour most effectively illustrates the scholar's contention?",
    options: {
      A: "“Martin clicked his fountain pen briskly and initialed the kerosene ration sheet with crisp strokes, all the while staring past the ledger at the keeper's children sharing one wool coat by the stove.”",
      B: "“Ice floes jammed the outer channel for three weeks, forcing mail steamers to turn back twenty miles south of the harbor.”",
      C: "“The station log recorded every gallon of lamp oil burned between October and March without a single mathematical discrepancy.”",
      D: "“Before boarding the cutter, Martin reminded the keeper to polish the brass reflector twice weekly regardless of weather.”",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Martin's brisk, crisp pen strokes convey outward bureaucratic composure while his lingering gaze at children sharing one wool coat reveals quiet moral discomfort. Option D is the strongest distractor, showing strictness without any sign of inner unease.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "hard",
    passage:
      "In the 1947 essay collection Notes from a Coastal Garden by Hannah Brooks, the author reflects on cultivating salt-tolerant roses along a windswept Atlantic bluff. A reviewer observes that Brooks portrays setbacks from sea spray not as failures of gardening, but as lessons revealing which plants genuinely belong in that harsh landscape.",
    question_text: "Which quotation from Notes from a Coastal Garden most effectively illustrates the reviewer's observation?",
    options: {
      A: "“Each November, salt gusts strip every bronze leaf from the trellis within a single afternoon of northeast gales.”",
      B: "“When I planted delicate inland hybrids beside the seawall, the Atlantic tore them to black sticks in one week, proving far more instructive than any nursery catalog about what roots can keep hold on chalk and wind.”",
      C: "“Local fishermen often paused along the cliff path to admire the yellow blossoms blooming behind my drystone wall in June.”",
      D: "“I ordered four crates of bone meal and composted seaweed from the mainland co-op every spring before planting season.”",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because Brooks calls the storm-killed hybrids 'far more instructive than any nursery catalog about what roots can keep hold,' reframing loss as ecological knowledge of what belongs there. Option A is the strongest distractor, describing storm damage without Brooks's reflective lesson.",
  },
  {
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence",
    difficulty: "hard",
    passage:
      "In the 1973 novel The Archivist's Daughter by Sofia Alvarez, young historian Elena sorts through boxes of unmarked letters donated to a city museum. A critic argues that Elena's fascination with historical documents stems less from famous public events than from the fleeting, unguarded voices of ordinary people overlooked by official chronicles.",
    question_text: "Which quotation from The Archivist's Daughter most effectively illustrates the critic's argument?",
    options: {
      A: "“Elena cataloged each ribbon-tied bundle by decade, recording ink color and postmark towns in the museum's leather accession book.”",
      B: "“Mayoral proclamations filled three mahogany drawers, each signed in sweeping script beneath embossed municipal seals.”",
      C: "“She skimmed past the governor's speeches and lingered instead over a laundress's grocery list scribbled on the back of a theater ticket—a crooked pencil note worrying about winter coal and a daughter's boots.”",
      D: "“By midnight, the reading room radiator hissed softly while Elena locked the vault door and switched off the brass desk lamp.”",
    },
    correct_option: "C",
    explanation:
      "Option C is correct because Elena explicitly passes over official speeches ('governor's speeches') to linger on an everyday laundress's personal pencil note about coal and boots, directly illustrating the critic's claim. Option B is the strongest distractor, highlighting official documents without Elena's preference.",
  },
];
