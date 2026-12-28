import type { IeltsReadingPassage } from "./types.ts";

export const READING_04_06: IeltsReadingPassage[] = [
  // ============================================================================
  // SET 4 — PASSAGE 1 (Part 1, Easy, 13 Questions, Paragraphs A–F)
  // ============================================================================
  {
    passage_group_id: "ielts-r-04-p1",
    passage_title: "Escaping the Sundial: The Rise of Mechanical Timekeeping",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
For millennia, human societies measured the passage of daylight using instruments tethered to the elements. Sundials cast shifting shadows across carved stone, while water clocks—known in antiquity as clepsydrae—tracked hours through the steady drip of liquid from calibrated vessels. Both systems suffered from obvious environmental frailties: overcast skies rendered sundials useless, and winter frosts could freeze a water clock solid overnight. Monastic communities across medieval Europe felt these limitations acutely, because their daily liturgy demanded precise prayer vigils before dawn, when neither sunlight nor flowing water could be relied upon.

Paragraph B
The decisive breakthrough arrived in the late thirteenth century with the invention of the verge-and-foliot escapement. Unlike a free-falling weight that accelerates continuously under gravity, an escapement interrupts that fall in tiny, rhythmic increments. A toothed crown wheel, driven by a suspended stone or lead weight, pushed against two small metal paddles called pallets mounted on a vertical spindle. At the top of the spindle hung a horizontal crossbar, the foliot, carrying adjustable weights at either end. Each time a pallet arrested and released a tooth, the mechanism produced a distinct mechanical tick, dividing time into uniform beats independent of weather or season.

Paragraph C
Early turret clocks installed in cathedral towers and town halls across northern Italy and England rarely possessed dials or hands. Instead, they announced the hour by striking a massive bronze bell, a function reflected in the English word "clock," derived from the Medieval Latin clocca, meaning bell. Because these iron mechanisms suffered from friction and uneven gear teeth, they commonly gained or lost fifteen to thirty minutes each day. Nevertheless, public bells transformed urban life: merchants opened markets, weavers began shifts, and city gates closed according to an audible, civic rhythm rather than the variable length of seasonal daylight.

Paragraph D
Portable timekeeping remained impractical until the fifteenth century, when locksmiths in Nuremberg and Blois replaced heavy hanging weights with a coiled strip of tempered steel known as the mainspring. As the spring unwound, however, its torque weakened steadily, causing early pocket watches to run fast immediately after winding and sluggishly hours later. To compensate, artisans devised the fusee—a grooved, cone-shaped pulley connected to the mainspring barrel by a fine catgut cord or miniature chain—which equalized the force delivered to the gear train throughout the day.

Paragraph E
In 1656, the Dutch mathematician Christiaan Huygens revolutionized stationary clocks by introducing the pendulum, exploiting Galileo Galilei's observation that a swinging weight takes roughly the same time to complete an arc regardless of its amplitude. Daily error plunged from fifteen minutes to under fifteen seconds. Nearly two decades later, Huygens applied a comparable oscillatory principle to portable watches by pairing a tiny balance wheel with a delicate spiral hairspring, laying the mechanical foundation for pocket chronometers capable of surviving jostling in a coat pocket.

Paragraph F
The ultimate test of mechanical horology unfolded on the open ocean, where determining longitude required knowing the exact time at a ship's home port. Rolling swells, humidity, and dramatic temperature shifts wrecked conventional pendulum clocks at sea. Working largely outside the academic establishment, Yorkshire carpenter John Harrison spent over three decades crafting marine timekeepers. His fourth design, the H4 sea watch completed in 1759, featured a high-frequency balance wheel and temperature-compensating bimetallic strips, losing barely five seconds during an eighty-one-day voyage to Jamaica and ushering in an era of global maritime precision.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Ancient water clocks continued to operate reliably during freezing winter weather.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that winter frosts could freeze a water clock solid overnight, proving they did not operate reliably in freezing weather.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Medieval European monks needed accurate timekeeping to observe pre-dawn religious prayers.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A explains that monastic communities felt timekeeping limitations acutely because their liturgy demanded precise prayer vigils before dawn.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The inventor of the verge-and-foliot escapement was an Italian cathedral blacksmith.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph B mentions the invention of the verge-and-foliot escapement in the late thirteenth century, and Paragraph C notes early turret clocks in northern Italy and England, but no specific inventor or profession is named.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The earliest public tower clocks in Europe usually lacked clock faces and pointers.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that early turret clocks installed in cathedral towers and town halls rarely possessed dials or hands, instead striking a bronze bell.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Christiaan Huygens collaborated directly with Galileo Galilei to build the first pendulum clock.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E states that Huygens exploited Galileo's earlier observation about pendulums in 1656, not that they collaborated directly to build the clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In the verge-and-foliot mechanism, two metal paddles called ______ alternately stopped and released teeth on the crown wheel.",
        options_json: null,
        correct_answer: "pallets",
        explanation: "Paragraph B explicitly identifies the two small metal paddles mounted on the vertical spindle as pallets.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: The English word for a timepiece originates from clocca, a Medieval Latin term meaning ______.",
        options_json: null,
        correct_answer: "bell",
        explanation: "Paragraph C notes that the English word 'clock' derives from the Medieval Latin clocca, meaning bell.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Portable watches became feasible when artisans replaced hanging weights with a coiled steel strip called the ______.",
        options_json: null,
        correct_answer: "mainspring",
        explanation: "Paragraph D states that fifteenth-century locksmiths replaced heavy hanging weights with a coiled strip of tempered steel known as the mainspring.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Early marine navigators needed an accurate clock to calculate ______ while crossing the ocean.",
        options_json: null,
        correct_answer: "longitude",
        explanation: "Paragraph F explains that determining longitude on the open ocean required knowing the exact time at a ship's home port.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how a cone-shaped pulley solved the problem of declining spring power?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Paragraph D describes the fusee—a grooved, cone-shaped pulley—that equalized the weakening torque of the unwinding mainspring.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes how audible time signals reshaped the daily schedules of city residents?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Paragraph C details how public bells led merchants to open markets, weavers to begin shifts, and city gates to close by civic rhythm.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why did early mechanical tower clocks gain or lose up to half an hour every day?",
        options_json: [
          "They were exposed to freezing temperatures in cathedral towers.",
          "Their iron components experienced friction and irregular gear teeth.",
          "Bell ringers frequently forgot to reset the hanging weights.",
          "Seasonal changes in daylight altered the speed of the crown wheel.",
        ],
        correct_answer: "Their iron components experienced friction and irregular gear teeth.",
        explanation: "Paragraph C explicitly attributes the daily inaccuracy of fifteen to thirty minutes to friction and uneven gear teeth in the iron mechanisms.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What enabled John Harrison's H4 sea watch to remain accurate during its voyage to Jamaica?",
        options_json: [
          "A sealed water-clock reservoir resistant to ocean swells",
          "A heavy pendulum suspended inside a wooden cabinet",
          "A fast-oscillating balance wheel and temperature-compensating strips",
          "A larger fusee chain imported from locksmiths in Nuremberg",
        ],
        correct_answer: "A fast-oscillating balance wheel and temperature-compensating strips",
        explanation: "Paragraph F states that the H4 sea watch featured a high-frequency balance wheel and temperature-compensating bimetallic strips.",
        difficulty: "easy",
      },
    ],
  },

  // ============================================================================
  // SET 4 — PASSAGE 2 (Part 2, Medium, 13 Questions, Paragraphs A–G)
  // ============================================================================
  {
    passage_group_id: "ielts-r-04-p2",
    passage_title: "Skyward Harvests: Promise and Limits of Vertical Farming",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
As urban populations swell and arable topsoil erodes under erratic weather, agronomists have increasingly looked upward—literally—to secure metropolitan food supplies. Vertical farming relocates crop production from open fields into multi-tiered racks inside repurposed warehouses, shipping containers, or purpose-built glass towers. Rather than relying on sunlight and rainfall, these indoor facilities operate as closed-loop ecosystems in which temperature, humidity, carbon dioxide concentration, and spectral light are calibrated to the exact physiological preferences of each cultivar.

Paragraph B
At the core of most commercial vertical farms are soil-free cultivation techniques. In hydroponic systems, plant roots are suspended in troughs of oxygenated water enriched with dissolved mineral salts, allowing growers to recycle up to ninety-five percent of irrigation water compared with conventional field agriculture. Aeroponics goes a step further by misting exposed roots hanging in air with a nutrient-laden fog, accelerating oxygen uptake and trimming water usage even further. A third variant, aquaponics, pairs plant beds with freshwater fish tanks: bacterial colonies convert fish waste into nitrates that nourish leafy greens, which in turn purify the water returning to the tanks.

Paragraph C
Replacing the sun requires banks of light-emitting diodes (LEDs) tuned to narrow wavelengths. Plants absorb red and blue photons most efficiently for photosynthesis, while green light is largely reflected; consequently, many indoor grow rooms glow an eerie magenta. Modern programmable LEDs allow cultivators to manipulate plant morphology and flavor—delivering bursts of ultraviolet-adjacent blue light before harvest, for instance, can thicken basil leaves and concentrate aromatic essential oils.

Paragraph D
Controlled-environment agriculture offers undeniable ecological and logistical advantages. Sealed grow rooms eliminate agricultural runoff, banish synthetic pesticides, and shield harvests from hailstorms, droughts, and seasonal frosts. Because produce is grown inside or adjacent to cities, supply chains shrink from thousands of kilometers to a few dozen, curbing refrigerated freight emissions and extending shelf life. Furthermore, vertical stacking multiplies output per square meter of land by tenfold or more, freeing degraded rural acreage for reforestation.

Paragraph E
Yet the economics of indoor farming remain stubbornly unforgiving. Unlike outdoor crops that receive solar radiation free of charge, vertical farms must purchase vast quantities of electricity to power LED arrays, dehumidifiers, and climate-control chillers. Even with falling LED prices, energy typically represents the single largest operating expense, alongside steep urban real-estate rents and automated robotics hardware. Over the past five years, several high-profile startups in North America and Europe have filed for bankruptcy after discovering that wholesale grocery prices could not cover their kilowatt-hour bills.

Paragraph F
This energy bottleneck sharply restricts which species make financial sense indoors. Fast-maturing, high-margin crops with high water content—such as butterhead lettuce, arugula, microgreens, strawberries, and culinary herbs—thrive in vertical racks because nearly the entire plant is sellable and turns over every few weeks. By contrast, staple calorie crops like wheat, maize, rice, and soybeans require immense photon volumes to synthesize dense carbohydrates and proteins. Calculating the electricity needed to grow a single loaf of bread indoors reveals a cost several times higher than its retail price, ruling out vertical farms as a wholesale substitute for broadacre grain belts.

Paragraph G
Consequently, agricultural economists increasingly view vertical farming not as a replacement for conventional farming, but as a specialized complement to it. When paired with cheap renewable electricity—such as geothermal power in Iceland or surplus off-peak hydroelectricity—or co-located next to industrial facilities to capture waste heat and carbon dioxide, indoor farms can anchor resilient local diets in arid or high-latitude regions. The future of food security will likely blend vast sunlit fields for staples with precision urban towers for perishable greens.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph compares three distinct soil-free methods for delivering nutrients to plant roots?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Paragraph B details hydroponic troughs, aeroponic nutrient-laden fog, and aquaponic fish-and-plant loops.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why indoor grow rooms often appear purple or pink to the human eye?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "C",
        explanation: "Paragraph C notes that plants absorb red and blue wavelengths most efficiently, causing LED-lit grow rooms to glow an eerie magenta.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph highlights recent business failures caused by high electricity and property costs?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Paragraph E mentions that several high-profile startups in North America and Europe filed for bankruptcy because grocery prices could not cover kilowatt-hour bills.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph discusses how pairing indoor farms with clean energy or factories can improve viability?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Paragraph G describes pairing vertical farms with geothermal or hydroelectricity, or co-locating them beside industrial facilities for waste heat and carbon dioxide.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Aquaponic systems rely on bacteria to transform fish waste into nutrients that plants can absorb.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B states that in aquaponics, bacterial colonies convert fish waste into nitrates that nourish leafy greens.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Adjusting LED light spectra can alter both the physical thickness and the flavor of culinary herbs.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C explains that bursts of blue light before harvest can thicken basil leaves and concentrate aromatic essential oils.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Vertical farms currently supply more than half of the leafy greens consumed in major European cities.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "While Paragraph D mentions shrinking urban supply chains and Paragraph E notes European startups, no figure is given for the market share of leafy greens in European cities.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Growing staple grains indoors is economically unviable because of the enormous light energy required.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph F explains that wheat, maize, rice, and soybeans require immense photon volumes, making indoor bread several times costlier than its retail price.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Hydroponic cultivation can recycle up to ninety-five percent of ______ compared with traditional open-field farming.",
        options_json: null,
        correct_answer: "irrigation water",
        explanation: "Paragraph B explicitly states that hydroponics allows growers to recycle up to ninety-five percent of irrigation water.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Because indoor farms are sealed, they completely prevent agricultural ______ and eliminate the need for synthetic pesticides.",
        options_json: null,
        correct_answer: "runoff",
        explanation: "Paragraph D states that sealed grow rooms eliminate agricultural runoff and banish synthetic pesticides.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Alongside urban real-estate rents, ______ typically constitutes the largest ongoing operational cost for a vertical farm.",
        options_json: null,
        correct_answer: "energy",
        explanation: "Paragraph E notes that energy typically represents the single largest operating expense, alongside steep urban real-estate rents.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do fast-growing crops like lettuce and microgreens suit vertical farming better than wheat or rice?",
        options_json: [
          "They require higher concentrations of carbon dioxide to survive.",
          "Nearly the entire plant is marketable and harvests occur every few weeks.",
          "They can be grown without any artificial lighting or climate chillers.",
          "Their roots are too delicate to survive in conventional rural soil.",
        ],
        correct_answer: "Nearly the entire plant is marketable and harvests occur every few weeks.",
        explanation: "Paragraph F explains that high-margin, fast-maturing crops thrive indoors because nearly the entire plant is sellable and turns over every few weeks.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the main conclusion drawn by agricultural economists in Paragraph G?",
        options_json: [
          "Vertical farming will soon make traditional sunlit agriculture obsolete.",
          "Indoor farms should focus exclusively on fish farming rather than plants.",
          "Vertical farming will serve as a targeted supplement to open-field farming.",
          "Governments should ban vertical farms in regions without geothermal power.",
        ],
        correct_answer: "Vertical farming will serve as a targeted supplement to open-field farming.",
        explanation: "Paragraph G states that economists view vertical farming not as a replacement for conventional farming, but as a specialized complement to it.",
        difficulty: "medium",
      },
    ],
  },

  // ============================================================================
  // SET 4 — PASSAGE 3 (Part 3, Hard, 14 Questions, Paragraphs A–H)
  // ============================================================================
  {
    passage_group_id: "ielts-r-04-p3",
    passage_title: "Spectrums of Thought: Linguistic Relativity and Color Perception",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
Does the language we speak merely label a pre-existing reality, or does it subtly sculpt how we perceive the physical world? This question lies at the heart of linguistic relativity, an idea popularized in the mid-twentieth century by Benjamin Lee Whorf. In its strongest, deterministic form—the claim that language imprisons thought and prevents speakers from grasping concepts absent from their vocabulary—Whorfianism was largely dismantled by cognitive scientists. Yet a subtler, empirical neo-Whorfianism has staged a remarkable comeback, nowhere more vividly than in the laboratory study of color perception.

Paragraph B
To the physicist, visible light is a continuous electromagnetic spectrum ranging smoothly from roughly 380 to 700 nanometers, devoid of natural boundaries. Human languages, however, carve this continuum into discrete lexical categories in strikingly diverse ways. While English distinguishes eleven basic color terms—including separate words for blue and green—many languages, such as Tarahumara in northern Mexico or Himba in Namibia, group both hues under a single "grue" category. Conversely, Russian, Greek, and Turkish mandate an obligatory lexical boundary between lighter and darker shades of blue: in Russian, goluboy (light blue) and siniy (dark blue) are as distinct as red and pink are to an English speaker.

Paragraph C
For decades, universalist anthropologists led by Brent Berlin and Paul Kay argued that color naming reflects hardwired neurophysiology rather than cultural arbitrariness. Surveying dozens of languages in 1969, they demonstrated that vocabularies evolve along a predictable hierarchy: if a language has only two color terms, they invariably denote dark-cool and light-warm; a third term is always red, followed by yellow or green, then blue. Because human retinas contain three types of cone cells tuned to short, medium, and long wavelengths, Berlin and Kay contended that focal colors are biologically anchored, leaving little room for language to alter perception itself.

Paragraph D
That consensus began to fracture in the late 2000s when cognitive psychologist Jonathan Winawer and colleagues tested Russian and English speakers on a rapid color-discrimination task. Participants viewed three blue squares arranged in a triangle and had to decide as quickly as possible which of the bottom two matched the top square. Crucially, the task required no verbal naming—only visual matching. Russian speakers responded significantly faster when the two squares straddled the goluboy–siniy boundary than when both fell within the same Russian category, even when the physical wavelength difference was identical. English speakers, lacking an obligatory linguistic division in that region of the spectrum, showed no such cross-boundary speed advantage.

Paragraph E
Even more revealing was what happened when Winawer introduced a secondary task. When participants simultaneously rehearsed a string of digits silently—occupying the brain's verbal working memory—the Russian cross-boundary advantage vanished, whereas a non-verbal spatial interference task left the advantage intact. This dissociation suggested that language does not permanently rewire the retina; rather, online linguistic labels are automatically recruited during visual decision-making, sharpening perceptual boundaries in real time.

Paragraph F
Neuroimaging experiments have corroborated this rapid interplay between lexicon and sight. Electroencephalography (EEG) studies conducted by Guillaume Thierry and colleagues measured brain responses while Greek and English speakers passively watched colored shapes flash on a screen without performing any naming task. Greek speakers, whose language separates ghalazio (light blue) from ble (dark blue), exhibited a larger visual mismatch negativity—an electrical brain wave firing roughly 150 to 200 milliseconds after stimulus onset—when a deviant shape crossed their linguistic blue boundary, compared with an equally distant shift within green. Because this neural signature occurs pre-attentively in the visual cortex, it implies that lifelong linguistic habits tune early perceptual sensitivity.

Paragraph G
Hemispheric lateralization adds a further layer of nuance. Because visual input from the right visual field projects initially to the language-dominant left cerebral hemisphere, researchers at the University of California, Berkeley found that cross-category color discrimination advantages are markedly stronger when targets appear on the right side of a screen than on the left. When the same stimuli are presented to the left visual field, processed first by the non-verbal right hemisphere, the linguistic boost diminishes substantially.

Paragraph H
Taken together, contemporary findings neither vindicate radical linguistic determinism nor support pure biological universalism. Human trichromatic vision establishes a shared physiological canvas, yet habitual language acts as an attentional spotlight, amplifying differences that a community's lexicon obliges speakers to notice while letting uncoded distinctions recede into the background. Far from trapping the mind, language serves as an internal cognitive tool that biases how rapidly and effortlessly we parse the sensory world.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Modern cognitive scientists generally accept the strongest deterministic version of Whorf's hypothesis.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that the strongest, deterministic form of Whorfianism was largely dismantled by cognitive scientists.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "In the Russian language, light blue and dark blue are treated as fundamentally separate color categories rather than mere variations of one hue.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B explains that Russian mandates an obligatory lexical boundary between goluboy and siniy, making them as distinct as red and pink are to English speakers.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "According to Berlin and Kay's 1969 survey, languages with only three basic color terms always include blue as the third term.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states that the third term in the hierarchy is always red, followed by yellow or green, and only later blue.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Jonathan Winawer's color-matching experiment required participants to speak the name of each square aloud.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D explicitly notes that Winawer's task required no verbal naming—only visual matching.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "The Himba people of Namibia are more accurate at distinguishing shades of green than English speakers.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph B mentions that Himba groups blue and green under a single 'grue' category, but no claim is made about their accuracy in distinguishing shades of green.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how occupying verbal memory eliminated the Russian speakers' speed advantage?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation: "Paragraph E describes how silently rehearsing a string of digits occupied verbal working memory and caused the Russian cross-boundary advantage to vanish.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph presents brain-wave evidence that linguistic categories influence visual processing before conscious attention?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation: "Paragraph F details Guillaume Thierry's EEG study showing a pre-attentive visual mismatch negativity at 150 to 200 milliseconds.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph links color-discrimination speed to which side of the brain initially receives the visual signal?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation: "Paragraph G explains hemispheric lateralization, noting that right-visual-field targets project to the language-dominant left hemisphere and show stronger linguistic boosts.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Physically, visible light forms an unbroken ______ spectrum with no inherent divisions between colors.",
        options_json: null,
        correct_answer: "electromagnetic",
        explanation: "Paragraph B states that to the physicist, visible light is a continuous electromagnetic spectrum devoid of natural boundaries.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Berlin and Kay proposed that focal colors are rooted in human biology because our retinas possess three kinds of ______.",
        options_json: null,
        correct_answer: "cone cells",
        explanation: "Paragraph C notes that human retinas contain three types of cone cells tuned to short, medium, and long wavelengths.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In Winawer's follow-up test, a non-verbal ______ interference task did not erase the Russian speakers' cross-boundary advantage.",
        options_json: null,
        correct_answer: "spatial",
        explanation: "Paragraph E explicitly states that a non-verbal spatial interference task left the advantage intact.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What did Winawer's digit-rehearsal experiment demonstrate about language and color perception?",
        options_json: [
          "Speaking Russian physically alters the structure of retinal cone cells.",
          "Linguistic labels are actively engaged during visual judgment rather than permanently rewiring the eye.",
          "Spatial memory is more important than verbal memory when matching blue squares.",
          "English speakers can match Russian performance if they memorize digit strings.",
        ],
        correct_answer: "Linguistic labels are actively engaged during visual judgment rather than permanently rewiring the eye.",
        explanation: "Paragraph E concludes that language does not permanently rewire the retina; instead, online linguistic labels are automatically recruited during visual decision-making.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why was the EEG response observed in Greek speakers by Guillaume Thierry considered significant?",
        options_json: [
          "It showed that Greek speakers consciously named every color they saw on the screen.",
          "It occurred in the visual cortex before conscious attention, indicating ingrained perceptual tuning.",
          "It proved that Greek speakers could not distinguish between different shades of green.",
          "It only appeared when stimuli were presented exclusively to the left visual field.",
        ],
        correct_answer: "It occurred in the visual cortex before conscious attention, indicating ingrained perceptual tuning.",
        explanation: "Paragraph F explains that the visual mismatch negativity occurred pre-attentively at 150–200 ms in the visual cortex, implying lifelong linguistic habits tune early perceptual sensitivity.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Which statement best summarizes the author's overall conclusion in Paragraph H?",
        options_json: [
          "Biological universalism fully explains human color perception without any cultural input.",
          "Radical linguistic determinism has been vindicated by modern neuroimaging.",
          "Language functions within shared biology as a tool that directs attention to certain distinctions.",
          "People whose languages lack separate words for blue and green are clinically color-blind.",
        ],
        correct_answer: "Language functions within shared biology as a tool that directs attention to certain distinctions.",
        explanation: "Paragraph H states that trichromatic vision provides a shared physiological canvas while language acts as an attentional spotlight and internal cognitive tool.",
        difficulty: "hard",
      },
    ],
  },

  // ============================================================================
  // SET 5 — PASSAGE 1 (Part 1, Easy, 13 Questions, Paragraphs A–F)
  // ============================================================================
  {
    passage_group_id: "ielts-r-05-p1",
    passage_title: "Reading the Swells: Polynesia's Wayfinding Navigators",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Long before European mariners ventured out of sight of land with magnetic compasses and sextants, Polynesian voyagers settled an oceanic triangle stretching from Hawai'i to Aotearoa (New Zealand) and Rapa Nui (Easter Island). Covering roughly twenty-five million square kilometers of the Pacific, this dispersal was not the result of accidental drift. Archaeological evidence and oral histories confirm that double-hulled canoes sailed deliberately across thousands of kilometers of open water without a single metallic instrument on board.

Paragraph B
Central to this feat was a non-instrument navigation system known as wayfinding. Apprentice navigators memorized a mental "star compass," dividing the horizon into thirty-two directional houses named after bright stars and constellations. Because stars rise in the east and set in the west along predictable arcs, a wayfinder could hold a steady course at night by aligning the canoe's bow with a succession of rising or setting stars near the horizon. When clouds obscured the night sky, navigators relied on the sun's azimuth at dawn and dusk, adjusting for seasonal shifts.

Paragraph C
Even more remarkable was the wayfinders' mastery of ocean swells. Unlike local wind waves that rise and vanish within hours, deep-ocean swells are generated by distant storm systems and maintain a consistent direction for days. By lying flat on the canoe deck or trailing a hand in the water, an experienced navigator could feel the subtle pitch and roll produced by three or four intersecting swell patterns simultaneously. Recognizing how a primary swell refracted around unseen islands allowed wayfinders to detect land well beyond visual range.

Paragraph D
As a canoe approached an archipelago, subtle biological and atmospheric clues multiplied. Shore-roosting seabirds such as the white tern and brown noddy fly out to fish at dawn and return to their nesting islands at dusk; observing their flight paths late in the afternoon pointed directly toward land. In addition, shallow turquoise lagoons reflect light onto the undersides of cumulus clouds, casting a faint greenish tint known as cloud loom, while floating driftwood and tangled seaweed signaled nearby reefs.

Paragraph E
During the twentieth century, skeptical anthropologists—most famously Thor Heyerdahl and Andrew Sharp—argued that Pacific settlement must have occurred via one-way accidental drift voyages driven by prevailing winds and currents. To test whether deliberate two-way voyaging was genuinely possible, the Polynesian Voyaging Society constructed Hōkūleʻa, a replica traditional double-hulled canoe, in 1975. Because traditional navigation knowledge had nearly vanished in Hawai'i, the crew invited Mau Piailug, a master navigator from Satawal in Micronesia, to guide the vessel.

Paragraph F
In 1976, Mau Piailug successfully navigated Hōkūleʻa over four thousand kilometers from Hawai'i to Tahiti without charts, compasses, or modern electronics, hitting the target island with pinpoint accuracy. That landmark voyage sparked a cultural renaissance across the Pacific, inspiring a new generation of navigators—including Nainoa Thompson—to revive and document non-instrument wayfinding. Today, traditional voyaging canoes continue to cross oceans, demonstrating that indigenous empirical science rivaled the finest European cartography of its era.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Polynesian settlers populated islands across the Pacific mainly because storms blew their canoes off course.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that this dispersal was not the result of accidental drift and that double-hulled canoes sailed deliberately across open water.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The Polynesian star compass was a physical wooden ring carved with thirty-two directional notches.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that apprentice navigators memorized a mental 'star compass' dividing the horizon into thirty-two directional houses, rather than using a physical wooden ring.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Deep-ocean swells retain their direction longer than temporary waves caused by local winds.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C contrasts local wind waves that vanish within hours with deep-ocean swells that maintain a consistent direction for days.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Mau Piailug learned his navigation skills from written textbooks preserved in Hawai'i.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E states that traditional navigation knowledge had nearly vanished in Hawai'i, so the crew invited Mau Piailug from Satawal in Micronesia.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Nainoa Thompson later sailed Hōkūleʻa all the way to Rapa Nui without any modern instruments.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph F mentions Nainoa Thompson reviving and documenting wayfinding and notes canoes continue to cross oceans, but does not specify a voyage by Thompson to Rapa Nui.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: When clouds hid the stars, navigators used the position of the ______ at sunrise and sunset to stay on course.",
        options_json: null,
        correct_answer: "sun",
        explanation: "Paragraph B states that when clouds obscured the night sky, navigators relied on the sun's azimuth at dawn and dusk.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: By lying flat on the canoe ______, navigators could sense multiple intersecting swell patterns beneath the hull.",
        options_json: null,
        correct_answer: "deck",
        explanation: "Paragraph C describes how an experienced navigator lay flat on the canoe deck to feel the pitch and roll of intersecting swells.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Light bouncing off shallow lagoons creates a greenish glow on cloud undersides called ______.",
        options_json: null,
        correct_answer: "cloud loom",
        explanation: "Paragraph D identifies the faint greenish tint reflected onto cumulus clouds by shallow turquoise lagoons as cloud loom.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In 1976, Hōkūleʻa completed a four-thousand-kilometer voyage from Hawai'i to ______ using only traditional methods.",
        options_json: null,
        correct_answer: "Tahiti",
        explanation: "Paragraph F states that Mau Piailug successfully navigated Hōkūleʻa over four thousand kilometers from Hawai'i to Tahiti in 1976.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes how seabirds and floating debris helped navigators locate nearby islands?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Paragraph D details shore-roosting seabirds flying home at dusk, cloud loom, floating driftwood, and tangled seaweed.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph introduces two scholars who doubted that Polynesians could navigate intentionally?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "E",
        explanation: "Paragraph E names Thor Heyerdahl and Andrew Sharp as skeptical anthropologists who argued for accidental one-way drift voyages.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why did wayfinders observe the flight direction of white terns and brown noddies in the late afternoon?",
        options_json: [
          "These birds only fly when a distant storm is approaching.",
          "They return to their island nesting sites at dusk, indicating land.",
          "Their wingbeats reveal the speed of prevailing ocean currents.",
          "They follow schools of fish that live exclusively in deep open water.",
        ],
        correct_answer: "They return to their island nesting sites at dusk, indicating land.",
        explanation: "Paragraph D explains that shore-roosting seabirds fly out at dawn and return to their nesting islands at dusk, so afternoon flight paths pointed toward land.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What was the broader significance of Hōkūleʻa's 1976 voyage?",
        options_json: [
          "It proved that European sextants were inaccurate in tropical waters.",
          "It ended all archaeological research into Pacific island settlement.",
          "It triggered a revival of traditional non-instrument navigation across the Pacific.",
          "It showed that double-hulled canoes were faster than modern motorboats.",
        ],
        correct_answer: "It triggered a revival of traditional non-instrument navigation across the Pacific.",
        explanation: "Paragraph F notes that the landmark voyage sparked a cultural renaissance and inspired a new generation to revive and document wayfinding.",
        difficulty: "easy",
      },
    ],
  },

  // ============================================================================
  // SET 5 — PASSAGE 2 (Part 2, Medium, 13 Questions, Paragraphs A–G)
  // ============================================================================
  {
    passage_group_id: "ielts-r-05-p2",
    passage_title: "Tapping the Mantle: Geothermal Power in Iceland and Kenya",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Unlike wind and solar power, which fluctuate with passing clouds and calm afternoons, geothermal energy draws upon the steady thermal reservoir beneath Earth's crust. Where tectonic plates pull apart or collide, magma rises close to the surface, superheating underground aquifers. By drilling deep production wells into these permeable rock formations, engineers channel high-pressure steam to spin turbines and generate baseload electricity around the clock. Two nations sitting atop dramatic rift zones—Iceland in the North Atlantic and Kenya in East Africa—have emerged as global pioneers in harnessing this subterranean heat, though their geological settings and economic priorities differ markedly.

Paragraph B
Iceland straddles the Mid-Atlantic Ridge, where the North American and Eurasian plates slowly diverge. Roughly ninety percent of Icelandic homes are heated by geothermal district heating networks that pipe naturally hot water beneath city streets, keeping sidewalks snow-free in Reykjavik during winter. On the electrical grid, geothermal plants supply approximately a quarter of the nation's power, complementing abundant hydroelectricity. Because Iceland's electricity is both cheap and virtually carbon-free, energy-intensive aluminum smelters and data centers have clustered on the island, turning volcanic geology into an industrial magnet.

Paragraph C
Beyond electricity and domestic heating, Iceland has pioneered cascading uses of geothermal brine. At the Hellisheiði power station, superheated steam first drives high-pressure turbines; the leftover warm water then heats greenhouses growing tomatoes and cucumbers year-round before finally warming mineral-rich bathing lagoons. More recently, Icelandic researchers partnered with Swiss engineers on the CarbFix project, dissolving captured carbon dioxide in water and injecting it into porous basalt rock, where chemical reactions mineralize the gas into solid carbonate within two years.

Paragraph D
Half a world away, Kenya sits astride the Great Rift Valley, a colossal fracture tearing through eastern Africa. Unlike Iceland, which enjoys surplus electricity for heavy industry, Kenya turned to geothermal power out of urgent necessity: recurring droughts periodically crippled its hydroelectric dams, triggering rolling blackouts and forcing reliance on expensive imported diesel generators. Beginning with the Olkaria I plant in 1981—Africa's first geothermal power station—Kenya aggressively expanded its Rift Valley capacity. Today, geothermal energy generates nearly half of Kenya's total electricity, making the country a continental leader in renewable baseload power.

Paragraph E
Developing geothermal fields in Kenya has required navigating complex social and environmental terrain. Much of the richest steam resource lies beneath Hell's Gate National Park and ancestral lands inhabited by Maasai pastoralists. Early drilling projects sparked disputes over grazing access, noise, and resettlement. In response, the state-backed Kenya Electricity Generating Company (KenGen) established community liaison committees, funded local schools and water pipelines, and redesigned well pads using directional drilling so multiple wells could radiate from a single surface footprint, minimizing disruption to wildlife corridors.

Paragraph F
Technical hurdles also persist in both nations. Geothermal fluids often carry corrosive hydrogen sulfide gas and dissolved silica, which can clog pipes with mineral scale if temperatures drop too quickly. Reinjection wells are therefore essential: pumping cooled brine back underground sustains reservoir pressure and prevents toxic heavy metals from contaminating surface rivers. Meanwhile, high upfront drilling costs—a single exploratory well can exceed five million dollars with no guarantee of hitting productive steam—deter private investors in poorer rift nations unless international development banks absorb early exploration risk.

Paragraph G
Even with these constraints, the contrasting trajectories of Iceland and Kenya illustrate geothermal energy's versatility. In the Arctic North, it underpins low-carbon industry and winter warmth; near the equator, it shields a rapidly industrializing economy from drought-induced power crises. As drilling technologies borrowed from the oil and gas sector mature, tapping deeper, hotter rock formations could extend subterranean power well beyond volcanic rift valleys.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph describes how leftover heat from power generation is reused for agriculture and carbon storage?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "C",
        explanation: "Paragraph C explains cascading uses at Hellisheiði (heating greenhouses and lagoons) and the CarbFix project mineralizing carbon dioxide in basalt.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why drought-related energy shortages motivated Kenya to invest in geothermal plants?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Paragraph D states that recurring droughts crippled Kenya's hydroelectric dams, causing blackouts and forcing reliance on imported diesel before Olkaria I.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines engineering and financial obstacles such as pipe scaling and risky exploratory drilling?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Paragraph F discusses corrosive hydrogen sulfide, silica mineral scale, reinjection wells, and five-million-dollar exploratory well risks.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph details how a Kenyan utility worked with local communities and wildlife authorities to reduce surface impact?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Paragraph E describes KenGen's community liaison committees, funding for schools and water pipelines, and directional drilling to protect wildlife corridors.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Geothermal power plants can only generate electricity when weather conditions are favorable.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A contrasts wind and solar with geothermal energy, which generates baseload electricity around the clock.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Geothermal power provides a larger percentage of total national electricity in Kenya than in Iceland.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B notes geothermal supplies about a quarter (25%) of Iceland's electricity, whereas Paragraph D states it generates nearly half (50%) of Kenya's total electricity.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Iceland exports bottled geothermal water from its bathing lagoons to European supermarkets.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C mentions mineral-rich bathing lagoons, but there is no mention of bottling or exporting geothermal water to European supermarkets.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Pumping cooled geothermal water back underground helps maintain pressure inside the subterranean reservoir.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph F explicitly states that pumping cooled brine back underground via reinjection wells sustains reservoir pressure.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In Reykjavik, pipes carrying hot geothermal water beneath the streets keep ______ clear of snow in winter.",
        options_json: null,
        correct_answer: "sidewalks",
        explanation: "Paragraph B notes that geothermal district heating networks pipe hot water beneath city streets, keeping sidewalks snow-free in Reykjavik.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In the CarbFix project, dissolved carbon dioxide injected into porous ______ turns into solid carbonate rock within two years.",
        options_json: null,
        correct_answer: "basalt",
        explanation: "Paragraph C states that dissolved carbon dioxide is injected into porous basalt rock, where it mineralizes into solid carbonate.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: To avoid disturbing Maasai lands and wildlife routes, KenGen used ______ so several wells could share one surface site.",
        options_json: null,
        correct_answer: "directional drilling",
        explanation: "Paragraph E explains that KenGen redesigned well pads using directional drilling so multiple wells could radiate from a single surface footprint.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why have aluminum smelters and data centers established operations in Iceland?",
        options_json: [
          "Icelandic law requires heavy industries to use geothermal greenhouses.",
          "The island offers abundant, inexpensive, and nearly carbon-free electricity.",
          "Volcanic basalt can be mined directly to manufacture computer chips.",
          "Kenya exported its excess geothermal turbines to Icelandic factories.",
        ],
        correct_answer: "The island offers abundant, inexpensive, and nearly carbon-free electricity.",
        explanation: "Paragraph B states that because Iceland's electricity is both cheap and virtually carbon-free, energy-intensive aluminum smelters and data centers have clustered there.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What prevents private companies from investing in geothermal exploration in some developing rift countries?",
        options_json: [
          "Geothermal reservoirs in tropical regions cool down too rapidly.",
          "Oil and gas companies hold exclusive legal patents on deep drilling.",
          "Initial exploratory wells are extremely expensive and may fail to find steam.",
          "International development banks prohibit the construction of reinjection wells.",
        ],
        correct_answer: "Initial exploratory wells are extremely expensive and may fail to find steam.",
        explanation: "Paragraph F notes that a single exploratory well can exceed five million dollars with no guarantee of hitting productive steam, deterring private investors.",
        difficulty: "medium",
      },
    ],
  },

  // ============================================================================
  // SET 5 — PASSAGE 3 (Part 3, Hard, 14 Questions, Paragraphs A–H)
  // ============================================================================
  {
    passage_group_id: "ielts-r-05-p3",
    passage_title: "Bittersweet Anchors: The Psychology of Nostalgia and Memory",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
When Swiss physician Johannes Hofer coined the term "nostalgia" in 1688—combining the Greek nostos (homecoming) and algos (pain)—he diagnosed it not as a harmless sentiment, but as a potentially fatal neurological affliction. Observing Swiss mercenaries stationed far from the Alps, Hofer cataloged symptoms ranging from persistent weeping and insomnia to cardiac palpitations. Throughout the eighteenth and nineteenth centuries, military doctors treated nostalgia as a form of pathological homesickness, prescribing leeches, opium, or immediate repatriation. Only in the late twentieth century did psychologists rescue the concept from clinical obscurity, reframing it as a nearly universal, largely adaptive emotional experience.

Paragraph B
Contemporary social psychologists, led by Constantine Sedikides and Tim Wildschut at the University of Southampton, define nostalgia as a bittersweet, predominantly positive sentimental longing for one's personally experienced past. Crucially, experimental content analyses of thousands of nostalgic narratives reveal a consistent emotional arc: memories often begin with a setback, separation, or sense of loss, yet conclude on an uplifting note of belonging and redemption. Far from trapping individuals in melancholic regret, nostalgic reflection typically elevates positive affect, bolsters self-esteem, and fosters a sense of existential meaning.

Paragraph C
To understand why people spontaneously turn to the past, researchers investigated the triggers of nostalgic reverie. Rather than occurring randomly, nostalgia surges during moments of psychological threat—specifically loneliness, boredom, cold ambient temperatures, and existential uncertainty. In controlled laboratory studies, participants induced to feel socially excluded reported significantly stronger nostalgic longing than control groups. Paradoxically, this nostalgic response acted as a homeostatic buffer: recalling cherished childhood gatherings or supportive friendships restored perceived social connectedness, effectively counteracting the sting of exclusion.

Paragraph D
Nostalgia's relationship with autobiographical memory is equally intricate, for the past we savor is rarely an unedited video recording. Cognitive neuroscientists emphasize that human memory is reconstructive rather than reproductive; each time an episode is retrieved, it is subtly reshaped by current emotional needs and self-concepts. Psychologist Frederick Bartlett demonstrated nearly a century ago that recall conforms to mental schemas, omitting dissonant details while smoothing narrative gaps. Consequently, nostalgia often applies a "rosy filter," magnifying warmth and agency while muting past anxieties—a distortion that, while factually imprecise, serves a vital motivational purpose.

Paragraph E
Neuroimaging studies illuminate how the brain stitches together these emotionally resonant recollections. Functional magnetic resonance imaging (fMRI) experiments conducted by Kentaro Oba and colleagues found that viewing nostalgia-evoking childhood images co-activated two distinct networks: the autobiographical memory system centered in the hippocampus and medial prefrontal cortex, and the dopaminergic reward circuitry, including the ventral striatum and substantia nigra. Notably, the degree of co-activation between memory and reward regions correlated with participants' reported sense of resilience, suggesting that nostalgic recall literally rewards the brain for retrieving self-affirming narratives.

Paragraph F
Beyond individual mood regulation, nostalgia appears to orient people toward the future rather than locking them in stasis. Experimental work by Clay Routledge demonstrates that prompting participants to reflect on a nostalgic memory increases optimism about upcoming challenges, boosts inspiration, and strengthens charitable generosity toward strangers. By reminding individuals that they have navigated adversity before and remain anchored in enduring social bonds, nostalgia supplies the psychological courage needed to pursue uncertain goals.

Paragraph G
Yet psychologists caution that nostalgia is not uniformly benign. Its benefits depend heavily on individual attachment styles and coping habits. For people high in attachment anxiety or clinical depression, dwelling on an idealized past can backfire, sharpening the painful contrast between a vibrant youth and an impoverished present. Moreover, collective or "restorative" nostalgia—when political movements weaponize a mythic, sanitized national past—can fuel xenophobia and resistance to social change, shifting focus from personal warmth to exclusionary grievance.

Paragraph H
Thus, three centuries after Hofer classified homesickness as a malady of displaced soldiers, behavioral science has arrived at a more nuanced appraisal. Nostalgia is neither a sign of cognitive decline nor a retreat from reality; rather, it is an evolved psychological resource—a bridge linking who we were, who we are, and who we dare to become—provided it remains a gentle anchor rather than a rigid cage.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Johannes Hofer originally viewed nostalgia as a severe medical condition affecting soldiers far from home.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that Hofer diagnosed nostalgia in 1688 as a potentially fatal neurological affliction after observing Swiss mercenaries stationed far from the Alps.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Modern content analyses show that most nostalgic memories end with feelings of sadness and regret.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B notes that although nostalgic narratives often begin with a setback or loss, they typically conclude on an uplifting note of belonging and redemption.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Experimental subjects who experienced social exclusion became less likely to feel nostalgic afterward.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states the opposite: participants induced to feel socially excluded reported significantly stronger nostalgic longing than control groups.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Frederick Bartlett discovered that human memory functions like an exact digital recording of past events.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D explains that memory is reconstructive rather than reproductive, and Bartlett demonstrated that recall conforms to schemas, omitting details and smoothing gaps.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Elderly adults experience nostalgic memories more frequently than university students.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraphs C and G discuss triggers, neuroimaging, and attachment styles in nostalgia, but no paragraph compares frequency between elderly adults and university students.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how brain scans link nostalgic images to both memory circuits and reward centers?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation: "Paragraph E describes fMRI experiments by Kentaro Oba showing co-activation of the autobiographical memory system and dopaminergic reward circuitry.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph presents evidence that reflecting on the past can make people more hopeful and generous?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation: "Paragraph F cites Clay Routledge's work showing nostalgia increases optimism, boosts inspiration, and strengthens charitable generosity.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph warns that idealized collective memories can be exploited for political exclusion?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation: "Paragraph G cautions that collective or 'restorative' nostalgia can weaponize a mythic national past and fuel xenophobia.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In earlier centuries, army physicians sometimes treated severe nostalgia with leeches, opium, or rapid ______.",
        options_json: null,
        correct_answer: "repatriation",
        explanation: "Paragraph A states that military doctors prescribed leeches, opium, or immediate repatriation.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Alongside loneliness and boredom, physically cold ______ temperatures can trigger a surge in nostalgic feelings.",
        options_json: null,
        correct_answer: "ambient",
        explanation: "Paragraph C lists loneliness, boredom, cold ambient temperatures, and existential uncertainty as triggers of nostalgic reverie.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Kentaro Oba's neuroimaging study linked memory-and-reward co-activation to participants' sense of ______.",
        options_json: null,
        correct_answer: "resilience",
        explanation: "Paragraph E notes that the degree of co-activation correlated with participants' reported sense of resilience.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph C, how does nostalgia function as a 'homeostatic buffer'?",
        options_json: [
          "It erases painful memories of social rejection from the hippocampus.",
          "It restores feelings of social connection when people face loneliness or exclusion.",
          "It lowers body temperature during periods of psychological stress.",
          "It prevents individuals from forming new friendships in unfamiliar places.",
        ],
        correct_answer: "It restores feelings of social connection when people face loneliness or exclusion.",
        explanation: "Paragraph C explains that recalling cherished gatherings or friendships restored perceived social connectedness, counteracting the sting of exclusion.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why does the author mention the 'rosy filter' in Paragraph D?",
        options_json: [
          "To argue that nostalgic people are unusually prone to lying about their childhoods",
          "To show that selective enhancement of warm memories can serve a helpful motivational role",
          "To prove that photographic evidence is needed before studying autobiographical memory",
          "To criticize Frederick Bartlett's theory of mental schemas as outdated",
        ],
        correct_answer: "To show that selective enhancement of warm memories can serve a helpful motivational role",
        explanation: "Paragraph D states that the 'rosy filter' magnifies warmth and mutes anxieties—a distortion that, while factually imprecise, serves a vital motivational purpose.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "In Paragraph G, why can nostalgia backfire for individuals with clinical depression or high attachment anxiety?",
        options_json: [
          "Their brains lack a ventral striatum capable of processing dopamine.",
          "They cannot remember any positive events from their childhood.",
          "Idealizing the past intensifies the painful contrast with their difficult present.",
          "They tend to confuse personal memories with political history.",
        ],
        correct_answer: "Idealizing the past intensifies the painful contrast with their difficult present.",
        explanation: "Paragraph G explains that for people with attachment anxiety or depression, dwelling on an idealized past sharpens the painful contrast between a vibrant youth and an impoverished present.",
        difficulty: "hard",
      },
    ],
  },

  // ============================================================================
  // SET 6 — PASSAGE 1 (Part 1, Easy, 13 Questions, Paragraphs A–F)
  // ============================================================================
  {
    passage_group_id: "ielts-r-06-p1",
    passage_title: "The Steel Box: How Standardized Containers Remade Global Trade",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Before the mid-1950s, maritime freight moved much as it had since antiquity: in a chaotic assortment of wooden crates, burlap sacks, barrels, and loose bundles known as "break-bulk" cargo. At every port, armies of dockworkers—stevedores—had to unload each item individually from a truck or railcar, hoist it in cargo nets into a ship's hold, and wedge it into place by hand. Loading a single merchant vessel could take over a week, during which ships sat idle burning money, pilferage was rampant, and roughly half of total shipping costs went simply to moving goods across the dock.

Paragraph B
In 1937, a young North Carolina trucking entrepreneur named Malcom McLean sat waiting for hours at a New Jersey pier while dockworkers painstakingly unloaded bales of cotton from his truck. Watching the bottleneck, McLean wondered why his entire trailer body could not simply be lifted directly onto the ship, eliminating the middle step of unpacking and repacking. Although earlier railroads had experimented with detachable wooden boxes, no uniform system connected road, rail, and sea. Nearly two decades later, McLean sold his trucking company to buy a coastal steamship line and test his idea at scale.

Paragraph C
On April 26, 1956, a converted Second World War oil tanker named the Ideal X sailed from Newark, New Jersey, bound for Houston, Texas, carrying fifty-eight reinforced steel boxes stacked on a specially built spar deck. The loading cost plummeted from $5.83 per ton for loose break-bulk cargo to just $0.16 per ton. Crucial to this triumph was an ingenious corner fitting devised by McLean's chief engineer, Keith Tantlinger: a cast-steel block with oval slots that allowed automated cranes to lock onto a container from above and twist-lock it securely to neighboring boxes without manual lashing.

Paragraph D
Containerization initially stalled because competing shipping firms built boxes of incompatible lengths and heights. A ship outfitted for one company's thirty-five-foot containers could not easily carry another's twenty-four-foot units. Following fierce negotiations, the International Organization for Standardization (ISO) ratified global dimensions in the late 1960s: containers would share a uniform width of eight feet and standard lengths of twenty or forty feet, giving rise to the "twenty-foot equivalent unit" (TEU) still used to measure port capacity worldwide.

Paragraph E
Standardization triggered a sweeping transformation of port geography and labor. Historic downtown wharves—such as those in Manhattan, London, and San Francisco—lacked the vast flat acreage needed to stack thousands of steel boxes and accommodate giant gantry cranes. Maritime trade migrated outward to deepwater automated terminals like Rotterdam, Singapore, and Long Beach. Simultaneously, dockside employment shrank dramatically as mechanized cranes replaced gangs of manual stevedores, sparking bitter strikes before labor unions and port authorities negotiated severance and pension agreements.

Paragraph F
By slashing international freight costs by more than ninety percent, the humble steel box quietly reshaped the world economy. Manufacturers no longer needed to locate factories beside raw materials or consumer markets; instead, components could be fabricated in East Asia, assembled in Mexico, and sold in Europe within weeks. Far from being a minor logistical tweak, the standardized shipping container became the physical backbone of modern globalization.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Before the 1950s, about fifty percent of maritime shipping expenses came from handling cargo at ports.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that roughly half of total shipping costs went simply to moving goods across the dock.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Malcom McLean was the first person ever to think of using detachable cargo boxes.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explicitly notes that earlier railroads had experimented with detachable wooden boxes, though no uniform system connected road, rail, and sea.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The Ideal X was originally built as a military oil tanker during the Second World War.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C describes the Ideal X as a converted Second World War oil tanker.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Shipping companies immediately agreed on a single international container size in 1956.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D explains that containerization initially stalled due to incompatible box sizes and ISO global dimensions were only ratified in the late 1960s.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Rotterdam currently handles more containers each year than Singapore.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E lists Rotterdam, Singapore, and Long Beach as major deepwater automated terminals, but makes no comparison of their annual container volumes.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Traditional cargo packed in individual crates, sacks, and barrels was referred to as ______ cargo.",
        options_json: null,
        correct_answer: "break-bulk",
        explanation: "Paragraph A states that wooden crates, burlap sacks, barrels, and loose bundles were known as 'break-bulk' cargo.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: In 1937, Malcom McLean watched dockworkers unloading bales of ______ from his truck at a New Jersey pier.",
        options_json: null,
        correct_answer: "cotton",
        explanation: "Paragraph B states that McLean waited for hours while dockworkers unloaded bales of cotton from his truck.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Keith Tantlinger's corner fitting used a cast-steel block with oval ______ so cranes could lock onto containers automatically.",
        options_json: null,
        correct_answer: "slots",
        explanation: "Paragraph C describes Tantlinger's corner fitting as a cast-steel block with oval slots allowing automated cranes to lock onto a container.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Historic city-center ______ in places like London and Manhattan were too cramped for giant cranes and container stacks.",
        options_json: null,
        correct_answer: "wharves",
        explanation: "Paragraph E notes that historic downtown wharves in Manhattan, London, and San Francisco lacked the vast flat acreage needed for container stacks and gantry cranes.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how international standards established uniform widths and lengths for containers?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Paragraph D describes the ISO negotiations in the late 1960s that fixed a uniform width of eight feet and lengths of twenty or forty feet.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph summarizes how cheap container shipping enabled factories to spread production across continents?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "F",
        explanation: "Paragraph F explains that slashing freight costs by over ninety percent allowed components to be made in East Asia, assembled in Mexico, and sold in Europe.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How did the Ideal X's 1956 voyage demonstrate the economic advantage of containers?",
        options_json: [
          "The ship crossed the Atlantic Ocean in half the usual time.",
          "Cargo loading expenses dropped from $5.83 to $0.16 per ton.",
          "Dockworkers earned higher hourly wages for stacking steel boxes.",
          "The tanker carried twice as much liquid fuel alongside the cotton.",
        ],
        correct_answer: "Cargo loading expenses dropped from $5.83 to $0.16 per ton.",
        explanation: "Paragraph C states that loading cost plummeted from $5.83 per ton for loose break-bulk cargo to just $0.16 per ton on the Ideal X.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How did mechanized container ports affect dockside workers?",
        options_json: [
          "Employment grew rapidly as more stevedores were hired to lash boxes.",
          "Workers moved inland to operate cotton farms in North Carolina.",
          "Job numbers fell sharply, leading to strikes before pension and severance deals were reached.",
          "Unions successfully banned automated gantry cranes in Rotterdam and Singapore.",
        ],
        correct_answer: "Job numbers fell sharply, leading to strikes before pension and severance deals were reached.",
        explanation: "Paragraph E explains that dockside employment shrank dramatically, sparking bitter strikes before unions and port authorities negotiated severance and pension agreements.",
        difficulty: "easy",
      },
    ],
  },

  // ============================================================================
  // SET 6 — PASSAGE 2 (Part 2, Medium, 13 Questions, Paragraphs A–G)
  // ============================================================================
  {
    passage_group_id: "ielts-r-06-p2",
    passage_title: "Top-Down Restoration: Rewilding Apex Predators in National Parks",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
For much of the twentieth century, wildlife conservation focused on protecting charismatic herbivores while systematically eradicating large carnivores perceived as threats to livestock and game. By the 1930s, gray wolves had been hunted out of Yellowstone National Park, and similar campaigns purged pumas, lynxes, and bears from protected reserves across North America and Europe. In recent decades, however, ecologists have championed "trophic rewilding"—the deliberate reintroduction of apex predators to restore self-regulating food webs from the top down.

Paragraph B
The theoretical foundation for predator reintroduction rests on the concept of a trophic cascade, a chain reaction rippling downward through ecological levels. Without wolves or cougars to keep them in check, herbivore populations such as elk and red deer can expand beyond their habitat's carrying capacity. Overgrazing strips riverbanks of young saplings, collapses songbird nesting habitat, and deprives beavers of the woody stems needed to build dams. Reintroducing an apex predator does more than reduce herbivore numbers through predation; it also alters prey behavior, creating a "landscape of fear" in which grazers avoid exposed valley bottoms where ambushes are likely.

Paragraph C
Yellowstone National Park became the world's most famous natural laboratory for this hypothesis when forty-one gray wolves captured in Canada were released there in 1995 and 1996. Within a decade, elk numbers declined from roughly nineteen thousand to under six thousand, while surviving herds grew more cautious along willow-lined streams. Botanists documented tall willow and aspen groves rebounding in previously barren riparian zones, which in turn supported returning beaver colonies whose dams slowed spring snowmelt and deepened trout pools.

Paragraph D
Yet closer scrutiny has tempered the popular narrative that wolves single-handedly reshaped Yellowstone's rivers. Subsequent field studies by wildlife ecologists, including Arthur Middleton and N. Thompson Hobbs, revealed that elk populations were also constrained by severe multi-year droughts, harsh winters, and expanding populations of grizzly bears and human hunters outside park boundaries. Moreover, in certain valleys where soil water tables had dropped too low after decades of erosion, willows failed to recover even after elk browsing subsided, demonstrating that abiotic hydrological conditions can limit ecological recovery regardless of predator presence.

Paragraph E
In Europe, where national parks are smaller and woven tightly into agricultural landscapes, apex predator rewilding faces sharper social friction. When Eurasian lynx were reintroduced to the Jura Mountains and gray wolves naturally recolonized Germany and France, sheep farmers protested mounting flock losses. Conservationists have responded with non-lethal coexistence toolkits: solar-powered electric fladry fencing, trained livestock guardian dogs such as Maremma and Pyrenean mountain breeds, and state-funded compensation schemes that reimburse herders swiftly for verified predator kills.

Paragraph F
Beyond livestock disputes, biologists must address genetic bottlenecks when founding small, isolated predator populations. Releasing only a handful of individuals risks inbreeding depression, reducing fertility and disease resistance within a few generations. To prevent this, managers in southern Africa's fragmented reserves periodically translocate individual cheetahs and African wild dogs between fenced parks—simulating natural dispersal corridors so genetic diversity remains robust without requiring vast unbroken wilderness.

Paragraph G
Ultimately, trophic rewilding is neither an instant ecological miracle nor a reckless gamble. While apex predators clearly exert powerful stabilizing influences on overabundant herbivores, their restorative reach depends on climate, hydrology, and—above all—human tolerance outside park borders. Modern conservation increasingly pairs ecological science with rural diplomacy to ensure carnivores can reclaim their ancient roles without alienating the communities who share their landscapes.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains how predators influence herbivore behavior as well as population size?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Paragraph B describes trophic cascades and explains that predators create a 'landscape of fear' causing grazers to avoid exposed valley bottoms.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph presents research suggesting that factors other than wolves also drove Yellowstone's ecological changes?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Paragraph D cites studies by Middleton and Hobbs pointing to droughts, harsh winters, grizzly bears, human hunters, and lowered water tables.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph details practical measures used in Europe to protect farm animals from returning carnivores?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Paragraph E lists solar-powered electric fladry fencing, livestock guardian dogs, and state-funded compensation schemes for European farmers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph discusses how wildlife managers maintain healthy DNA diversity in fenced reserves?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Paragraph F explains how managers in southern Africa translocate cheetahs and wild dogs between fenced parks to prevent inbreeding depression.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "In the early twentieth century, conservationists worked to preserve both herbivores and large carnivores inside national parks.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that conservation focused on protecting charismatic herbivores while systematically eradicating large carnivores.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The gray wolves released into Yellowstone in 1995 and 1996 were originally captured in Canada.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that forty-one gray wolves captured in Canada were released in Yellowstone in 1995 and 1996.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Beaver dams in Yellowstone's rebounding streams helped create deeper habitats for trout.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C notes that returning beaver colonies built dams that slowed spring snowmelt and deepened trout pools.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Sheep farmers in Germany receive higher financial compensation per lost animal than farmers in France.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E mentions state-funded compensation schemes in Europe and wolves recolonizing Germany and France, but does not compare payment rates between the two countries.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using ONE WORD from the passage: Unchecked herbivore grazing removes young trees along riverbanks, depriving ______ of the woody stems required to construct dams.",
        options_json: null,
        correct_answer: "beavers",
        explanation: "Paragraph B states that overgrazing deprives beavers of the woody stems needed to build dams.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: In some eroded Yellowstone valleys, low ______ prevented willows from regrowing even when elk grazing declined.",
        options_json: null,
        correct_answer: "water tables",
        explanation: "Paragraph D states that where soil water tables had dropped too low after decades of erosion, willows failed to recover.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Small, isolated predator populations risk ______, which can lower fertility and weaken resistance to disease.",
        options_json: null,
        correct_answer: "inbreeding depression",
        explanation: "Paragraph F explains that releasing only a handful of individuals risks inbreeding depression, reducing fertility and disease resistance.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What does the phrase 'landscape of fear' in Paragraph B refer to?",
        options_json: [
          "The anxiety experienced by rural farmers when wolves enter nearby villages",
          "The tendency of grazing animals to avoid open river valleys where predators may ambush them",
          "The decline in tourist visits to national parks housing dangerous carnivores",
          "The aggressive competition between grizzly bears and newly introduced gray wolves",
        ],
        correct_answer: "The tendency of grazing animals to avoid open river valleys where predators may ambush them",
        explanation: "Paragraph B defines a 'landscape of fear' as altering prey behavior so that grazers avoid exposed valley bottoms where ambushes are likely.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the author's main conclusion about trophic rewilding in Paragraph G?",
        options_json: [
          "Predator reintroduction guarantees full ecosystem recovery regardless of local weather.",
          "Rewilding should be abandoned in Europe because national parks are too small.",
          "Ecological restoration via predators must be combined with hydrological awareness and community cooperation.",
          "Fenced reserves in southern Africa offer the only viable model for modern conservation.",
        ],
        correct_answer: "Ecological restoration via predators must be combined with hydrological awareness and community cooperation.",
        explanation: "Paragraph G states that predators' restorative reach depends on climate, hydrology, and human tolerance, requiring ecological science paired with rural diplomacy.",
        difficulty: "medium",
      },
    ],
  },

  // ============================================================================
  // SET 6 — PASSAGE 3 (Part 3, Hard, 14 Questions, Paragraphs A–H)
  // ============================================================================
  {
    passage_group_id: "ielts-r-06-p3",
    passage_title: "Blind Spots in the Code: Algorithmic Bias in Medical Diagnostics",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
Machine-learning algorithms now rival or surpass specialist physicians in narrow diagnostic tasks, from flagging diabetic retinopathy in retinal scans to detecting subtle pulmonary nodules on chest radiographs. Proponents argue that clinical artificial intelligence (AI) will democratize expertise, eliminating human fatigue and subjective inconsistency. Yet a growing body of audit research reveals a troubling paradox: algorithms trained on historical healthcare records frequently inherit—and sometimes amplify—the racial, gender, and socioeconomic inequities embedded in those very archives.

Paragraph B
Algorithmic bias rarely stems from malicious programming; instead, it arises subtly from how training datasets are assembled and labeled. If a dermatology classifier is trained overwhelmingly on images of fair-skinned patients collected at European and North American academic clinics, its convolutional neural networks learn visual features calibrated to lighter pigmentation. When deployed in diverse urban hospitals, such models exhibit markedly higher false-negative rates on darker skin tones, risking delayed detection of aggressive melanomas. Representational skew in training data translates directly into unequal diagnostic safety.

Paragraph C
Even when demographic groups are proportionally represented in a dataset, structural bias can enter through flawed proxy variables. In a landmark 2019 study published in Science, health economist Ziad Obermeyer and colleagues audited a commercial risk-prediction algorithm used across American hospitals to identify patients needing intensive care-management programs. The software assigned Black patients significantly lower risk scores than white patients who were equally ill—with identical numbers of chronic conditions and comparable blood-panel abnormalities.

Paragraph D
Tracing the discrepancy, Obermeyer's team discovered that the algorithm had been trained to predict future healthcare expenditure rather than biological illness directly. Because historical inequities—including insurance barriers, clinic proximity, and differential physician referral patterns—meant Black patients generated lower medical spending for the same severity of disease, the algorithm mistook lower past bills for better physical health. By optimizing for cost as a proxy for clinical need, the model systematically under-referred sicker Black patients for extra support, cutting their eligibility by more than half.

Paragraph E
A third, less intuitive pitfall involves "shortcut learning," in which deep-learning models exploit spurious correlations hidden inside medical images rather than genuine pathology. During the COVID-19 pandemic, researchers found that several chest X-ray classifiers achieved impressive accuracy during internal testing simply by reading hospital-specific metadata, font styles in corner annotations, or whether a scan was taken with a portable bedside machine—a proxy for patients already too critically ill to walk to radiology. When evaluated on X-rays from unfamiliar clinics using different equipment, diagnostic performance collapsed.

Paragraph F
Linguistic and gendered disparities also surface in automated triage and mental-health screening tools. Natural-language processing models trained on electronic health records absorb clinicians' implicit charting habits: studies show that physicians historically documented women's cardiac complaints using anxiety-related descriptors more frequently than men's, even when presenting with identical myocardial ischemia. Left unexamined, language models reproduce this diagnostic blind spot, downplaying acute cardiovascular risk in female patients.

Paragraph G
Addressing clinical algorithmic bias demands more than simply deleting demographic fields such as race or sex from input spreadsheets. Because variables like postal codes, insurance status, and laboratory baselines correlate closely with protected attributes, "fairness through unawareness" fails to prevent disparate impact. Instead, biostatisticians advocate subgroup-stratified validation—evaluating sensitivity and specificity separately across age, sex, and ancestry—alongside transparent model cards that disclose training cohort demographics and known failure modes.

Paragraph H
Regulatory agencies are gradually catching up. Both the U.S. Food and Drug Administration and European Union AI frameworks now increasingly require post-market surveillance to detect performance drift as clinical populations evolve. Ultimately, machine learning is neither an objective oracle nor an irredeemable hazard; it is a mirror reflecting the clinical data we feed it. Ensuring equitable diagnostics will require pairing statistical rigor with the humility to audit algorithms as rigorously as any new pharmaceutical drug.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Algorithmic bias in healthcare usually occurs because software engineers deliberately program discriminatory rules.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that algorithmic bias rarely stems from malicious programming, arising instead from how training datasets are assembled and labeled.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "A dermatology AI trained mostly on light-skinned patients is more likely to miss skin cancers on darker skin.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B explains that models trained overwhelmingly on fair-skinned patients exhibit markedly higher false-negative rates on darker skin tones, risking delayed detection of melanomas.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "In Ziad Obermeyer's 2019 study, Black and white patients with identical risk scores had the same level of physical illness.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states that the software assigned Black patients significantly lower risk scores than white patients who were equally ill with identical chronic conditions.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Simply removing race and gender columns from medical datasets guarantees that an AI model will make fair predictions.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph G explains that deleting demographic fields fails ('fairness through unawareness' fails) because postal codes, insurance status, and lab baselines correlate with protected attributes.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "European Union regulators currently ban the use of portable bedside X-ray machines in AI training datasets.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E discusses portable bedside X-ray machines in shortcut learning and Paragraph H mentions EU AI frameworks requiring post-market surveillance, but no ban on bedside X-rays is mentioned.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why using past medical spending as a stand-in for health status harmed Black patients?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation: "Paragraph D details how historical inequities meant Black patients generated lower medical spending for equal illness, causing the cost-optimizing model to under-refer them.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes how AI systems mistakenly relied on image labels and equipment type rather than disease symptoms?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation: "Paragraph E explains 'shortcut learning,' where COVID-19 X-ray models read metadata, font styles, or portable machine indicators instead of genuine pathology.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph shows how doctors' historical note-taking habits can bias automated text-analysis tools against female heart patients?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation: "Paragraph F notes that clinicians historically documented women's cardiac complaints with anxiety-related words, causing NLP models to downplay female cardiovascular risk.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: In Obermeyer's audit, the commercial algorithm was designed to forecast future ______ rather than direct biological illness.",
        options_json: null,
        correct_answer: "healthcare expenditure",
        explanation: "Paragraph D states that the algorithm had been trained to predict future healthcare expenditure rather than biological illness directly.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: During the pandemic, chest X-ray classifiers failed on outside clinic data because they had relied on ______.",
        options_json: null,
        correct_answer: "shortcut learning",
        explanation: "Paragraph E introduces 'shortcut learning,' in which models exploit spurious correlations like metadata or portable machines and collapse on unfamiliar clinics.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Biostatisticians recommend publishing ______ that openly report the demographics of training groups and known error patterns.",
        options_json: null,
        correct_answer: "model cards",
        explanation: "Paragraph G mentions transparent model cards that disclose training cohort demographics and known failure modes.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why did COVID-19 X-ray classifiers perform well in internal tests yet fail when tested at other hospitals?",
        options_json: [
          "Other hospitals refused to share patients' postal codes with the software.",
          "The algorithms had memorized hospital-specific clues such as corner fonts and scanner types.",
          "Portable bedside X-ray machines produced higher-resolution images than radiology labs.",
          "Doctors at unfamiliar clinics used anxiety-related descriptors in their X-ray captions.",
        ],
        correct_answer: "The algorithms had memorized hospital-specific clues such as corner fonts and scanner types.",
        explanation: "Paragraph E explains that the classifiers achieved high internal accuracy by reading metadata, font styles in corner annotations, or portable machine cues rather than pathology.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is 'subgroup-stratified validation' in Paragraph G designed to achieve?",
        options_json: [
          "Removing all patient laboratory baselines from electronic health records",
          "Measuring diagnostic accuracy separately across different demographic categories",
          "Training neural networks exclusively on European academic clinic archives",
          "Replacing human physicians with automated triage systems in emergency rooms",
        ],
        correct_answer: "Measuring diagnostic accuracy separately across different demographic categories",
        explanation: "Paragraph G defines subgroup-stratified validation as evaluating sensitivity and specificity separately across age, sex, and ancestry.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What comparison does the author draw in the final sentence of Paragraph H?",
        options_json: [
          "Diagnostic algorithms should be tested with the same strictness applied to new medicines.",
          "Pharmaceutical drugs are more likely to cause racial disparities than AI software.",
          "Regulatory agencies should treat medical AI as an objective oracle once approved.",
          "Post-market surveillance is unnecessary once a model passes initial laboratory trials.",
        ],
        correct_answer: "Diagnostic algorithms should be tested with the same strictness applied to new medicines.",
        explanation: "Paragraph H concludes that ensuring equitable diagnostics requires auditing algorithms as rigorously as any new pharmaceutical drug.",
        difficulty: "hard",
      },
    ],
  },
];
