import type { IeltsReadingPassage } from "./types.ts";

export const READING_01_03: IeltsReadingPassage[] = [
  {
    passage_group_id: "ielts-r-01-p1",
    passage_title: "Furnaces of the Lagoon: The Rise of Venetian Glassmaking",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Long before the island of Murano became synonymous with luxury chandeliers and delicate goblets, glassmakers operated within the densely packed parishes of central Venice. Archaeological finds from the seventh century suggest that early lagoon artisans produced utilitarian bottles, window panes, and mosaic tesserae for Byzantine-influenced churches. By the late thirteenth century, however, the wood-fired furnaces posed an intolerable fire hazard to Venice's timber-framed houses. In 1291, the Great Council issued a decree ordering all glassworks to relocate across the water to Murano, a cluster of islets roughly one mile north of the city center.

Paragraph B
While municipal safety provided the official justification for the relocation, the Venetian Republic quickly recognized an equally valuable strategic benefit: containment. Glassmaking relied on closely guarded chemical recipes, particularly the use of soda ash imported from the Levant and pure quartz pebbles gathered from the Ticino River. Concentrating every workshop on an isolated island allowed guild officials to monitor foreign visitors and prevent master craftsmen from selling trade secrets to rival European courts. Artisans who attempted to emigrate without permission risked severe penalties, including imprisonment or the confiscation of family property.

Paragraph C
To compensate for these strict travel restrictions, the Venetian state granted Murano glassblowers extraordinary social privileges. Unlike ordinary manual laborers, master craftsmen—known as maestri—were permitted to wear ceremonial swords and enjoyed legal immunity from prosecution by minor magistrates. Their daughters could even marry into Venice's hereditary nobility without forfeiting aristocratic status for their children. This deliberate elevation of social rank fostered intense dynastic pride, as families such as the Barovier and Seguso clans passed specialized furnace techniques from one generation to the next.

Paragraph D
The fifteenth century marked a decisive technological breakthrough when Angelo Barovier perfected cristallo, a remarkably clear, colorless glass that resembled natural rock crystal. Previous European glass carried a greenish or brownish tint caused by iron impurities in common plant ash and sand. Barovier discovered that repeatedly boiling Levantine soda ash and filtering out insoluble salts removed these discoloring agents, while adding small quantities of manganese dioxide neutralized any remaining hue. Cristallo transformed Venice into the undisputed supplier of mirrors, spectacles, and ceremonial tableware across Renaissance Europe.

Paragraph E
Despite the Republic's vigilance, the monopoly could not endure indefinitely. By the late seventeenth century, Bohemian glassmakers had developed a thicker, potash-based crystal suited to deep wheel engraving, while English craftsmen led by George Ravenscroft introduced lead oxide to create durable, brilliant flint glass. Simultaneously, high-ranking diplomats lured Venetian defectors to Paris and London with generous pensions. Although Murano workshops adapted by pioneering brightly colored chandeliers and intricate millefiori cane work, Venice's share of the European luxury market declined steadily after 1700.

Paragraph F
In the modern era, Murano's glassmaking heritage survived economic downturns and industrial automation by reinventing itself as a studio art form. During the twentieth century, collaborations between traditional maestri and avant-garde architects such as Carlo Scarpa yielded sculptural vessels prized by international museums. Today, rising natural gas prices and competition from inexpensive mass-produced imports continue to challenge the island's remaining furnaces, yet authentic hand-blown Murano pieces remain protected under a regional trademark of origin.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Early Venetian glassmakers initially focused on producing everyday items rather than luxury ornaments.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that early lagoon artisans produced 'utilitarian bottles, window panes, and mosaic tesserae' before Murano became famous for luxury items."
      },
      {
        question_type: "tfng",
        question_text: "The 1291 decree was issued because residents of Murano petitioned the Great Council for new jobs.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A explains that the relocation was ordered because wood-fired furnaces posed 'an intolerable fire hazard to Venice's timber-framed houses,' not because Murano residents requested jobs."
      },
      {
        question_type: "tfng",
        question_text: "Venetian glassmakers imported quartz pebbles from the Levant.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B specifies that soda ash was imported from the Levant, whereas quartz pebbles were 'gathered from the Ticino River.'"
      },
      {
        question_type: "tfng",
        question_text: "Master glassblowers on Murano earned higher wages than Venetian shipbuilders.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C describes social privileges granted to maestri, such as wearing swords and marrying into nobility, but makes no comparison with shipbuilders' wages."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose ONE WORD ONLY from the passage for your answer. Moving workshops to Murano made it easier for officials to guard valuable trade ________.",
        options_json: null,
        correct_answer: "secrets",
        explanation: "Paragraph B states that isolating workshops allowed officials to prevent craftsmen from selling 'trade secrets' to rival courts."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose ONE WORD ONLY from the passage for your answer. Master craftsmen were allowed to carry ceremonial ________ as a sign of their elevated status.",
        options_json: null,
        correct_answer: "swords",
        explanation: "Paragraph C notes that maestri 'were permitted to wear ceremonial swords' as part of their social privileges."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage for your answer. Ordinary European glass often looked green or brown because of ________ in raw materials.",
        options_json: null,
        correct_answer: "iron impurities",
        explanation: "Paragraph D explains that earlier European glass had a greenish or brownish tint 'caused by iron impurities in common plant ash and sand.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage for your answer. Angelo Barovier eliminated remaining color tints in his glass by adding ________.",
        options_json: null,
        correct_answer: "manganese dioxide",
        explanation: "Paragraph D states that 'adding small quantities of manganese dioxide neutralized any remaining hue.'"
      },
      {
        question_type: "mcq",
        question_text: "What advantage did English flint glass have over Venetian cristallo in the late seventeenth century?",
        options_json: [
          "It used cheaper soda ash from the Levant",
          "It incorporated lead oxide for greater durability and brilliance",
          "It could be produced without wood-fired furnaces",
          "It was designed specifically for deep wheel engraving"
        ],
        correct_answer: "It incorporated lead oxide for greater durability and brilliance",
        explanation: "Paragraph E states that English craftsmen led by George Ravenscroft 'introduced lead oxide to create durable, brilliant flint glass,' whereas wheel engraving was associated with Bohemian glass."
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph E, how did Murano workshops respond to foreign competition after 1700?",
        options_json: [
          "They abandoned hand-blowing in favor of industrial molds",
          "They focused on colorful chandeliers and millefiori cane work",
          "They relocated their furnaces back to central Venice",
          "They lowered prices by importing potash from Bohemia"
        ],
        correct_answer: "They focused on colorful chandeliers and millefiori cane work",
        explanation: "Paragraph E notes that 'Murano workshops adapted by pioneering brightly colored chandeliers and intricate millefiori cane work.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph mentions legal protections granted to glassmakers' family members?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C explains that the daughters of maestri 'could even marry into Venice's hereditary nobility without forfeiting aristocratic status for their children.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes a chemical purification process involving boiling and filtering?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D details how Barovier perfected cristallo by 'repeatedly boiling Levantine soda ash and filtering out insoluble salts.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph discusses modern energy costs affecting Murano's glass industry?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F mentions that 'rising natural gas prices and competition from inexpensive mass-produced imports continue to challenge the island's remaining furnaces.'"
      }
    ]
  },
  {
    passage_group_id: "ielts-r-01-p2",
    passage_title: "Cooling the Concrete Canopy: Urban Heat Islands and Vegetated Roofs",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
As metropolitan populations expand, cities increasingly generate their own distinct microclimates. The most pronounced of these is the urban heat island (UHI) effect, a phenomenon in which densely built districts record air and surface temperatures several degrees Celsius higher than surrounding rural landscapes. Dark asphalt roadways, concrete facades, and closely spaced high-rises absorb shortwave solar radiation throughout the day and release it slowly as longwave heat after sunset. Compounded by waste heat from vehicle exhaust and air-conditioning units, nighttime temperatures in megacities can remain up to 5°C warmer than nearby farmland, intensifying summer heatwaves and elevating electricity demand.

Paragraph B
Among the architectural interventions proposed to counter urban warming, vegetated—or "green"—roofs have attracted substantial municipal investment. Rather than leaving flat commercial rooftops exposed as heat-absorbing tar or gravel membranes, engineers install multi-layered assemblies consisting of a waterproof root barrier, drainage cells, lightweight mineral substrate, and drought-tolerant flora. These living systems cool buildings through two complementary mechanisms: direct shading of the roof deck and evapotranspiration, the biological process whereby plants release water vapor through microscopic leaf pores, drawing latent heat from the surrounding air.

Paragraph C
Green roofs are broadly categorized into extensive and intensive designs, each suited to different structural capacities. Extensive systems feature shallow growing media—typically between five and fifteen centimeters deep—planted with hardy succulents such as Sedum species. Because they weigh relatively little when saturated and require minimal irrigation, they can be retrofitted onto older warehouses without costly steel reinforcement. Intensive roofs, by contrast, support deeper soils capable of sustaining shrubs, ornamental grasses, and even small trees. While intensive installations deliver superior thermal insulation and biodiversity habitats, their substantial dead load restricts them largely to newly constructed buildings engineered for heavy roof gardens.

Paragraph D
Empirical monitoring across diverse climate zones demonstrates that green roofs markedly alter surface energy budgets, though their street-level cooling impact depends heavily on urban geometry. In a three-year study conducted in Toronto, researchers observed that vegetated roofs reduced peak summer rooftop surface temperatures by as much as 30°C compared with adjacent conventional roofs, cutting top-floor cooling energy consumption by nearly a quarter. However, atmospheric modeling by climatologist Elena Rostova indicates that on high-rise blocks, cooling benefits dissipate rapidly with vertical distance; pedestrians at street level experience noticeable temperature drops primarily when green roofs cover at least forty percent of a neighborhood's low-rise building footprint.

Paragraph E
Beyond thermal regulation, vegetated roofs perform critical hydrological services in cities plagued by aging stormwater infrastructure. Impervious pavements force sudden summer downpours directly into overwhelmed sewer pipes, triggering flash flooding and untreated sewage overflows into rivers. Green roof substrates act like porous sponges, retaining between fifty and eighty percent of annual rainfall depending on storm intensity and soil depth. Captured moisture is either absorbed by plant roots or released gradually over several hours, flattening peak runoff surges and filtering airborne heavy metals before water enters municipal drains.

Paragraph F
Nevertheless, widespread adoption remains constrained by financial and maintenance realities. Installing an extensive green roof typically costs two to three times as much upfront as a conventional reflective white membrane, and property owners often hesitate when payback periods stretch beyond a decade. Furthermore, poorly maintained installations can suffer from invasive weeds, clogged drainage outlets, or plant die-off during prolonged droughts if irrigation systems fail. Critics also note that in arid regions such as Phoenix or Madrid, irrigating rooftop vegetation with potable municipal water may offset environmental gains unless greywater recycling is integrated into the building design.

Paragraph G
To overcome these barriers, several municipalities have paired regulatory mandates with targeted financial incentives. Basel, Switzerland, requires all new and renovated flat roofs to incorporate native vegetation, resulting in over forty percent of the city's flat roof area being greened and supporting rare ground-nesting birds. Meanwhile, Chicago and Singapore offer expedited building permits and stormwater fee rebates to developers who install vegetated roofs. As urban planners confront hotter summers and erratic rainfall, green roofs are evolving from aesthetic novelties into indispensable components of climate-resilient infrastructure.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains why dense city districts stay warm even after the sun goes down?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph A",
        explanation: "Paragraph A explains that dark asphalt and concrete absorb solar radiation during the day and 'release it slowly as longwave heat after sunset.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph compares the structural weight requirements of two different green roof types?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C contrasts lightweight extensive roofs that fit older warehouses with heavy intensive roofs requiring newly engineered buildings."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes how vegetated roofs reduce the risk of urban flooding?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E details how substrates retain 50–80% of rainfall and release moisture gradually, 'flattening peak runoff surges.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines government policies used to encourage green roof construction?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G cites Basel's legal mandate and Chicago and Singapore's expedited permits and stormwater fee rebates."
      },
      {
        question_type: "tfng",
        question_text: "Evapotranspiration cools the air by releasing water vapor from plant leaves.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B defines evapotranspiration as the process where 'plants release water vapor through microscopic leaf pores, drawing latent heat from the surrounding air.'"
      },
      {
        question_type: "tfng",
        question_text: "Extensive green roofs require deeper soil layers than intensive green roofs.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states that extensive roofs have shallow growing media (5–15 cm), whereas intensive roofs 'support deeper soils.'"
      },
      {
        question_type: "tfng",
        question_text: "The Toronto study measured cooling savings over a period of three years.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D refers explicitly to 'a three-year study conducted in Toronto' measuring rooftop temperatures and cooling energy."
      },
      {
        question_type: "tfng",
        question_text: "Basel's green roof mandate has eliminated all flash flooding in the city.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G mentions Basel's mandate and its benefit for rare birds, but says nothing about whether flash flooding has been eliminated there."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for each answer. Extensive roofs commonly use hardy ________ such as Sedum because they tolerate dry conditions.",
        options_json: null,
        correct_answer: "succulents",
        explanation: "Paragraph C notes that extensive systems are 'planted with hardy succulents such as Sedum species.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. On tall buildings, cooling effects weaken with distance, so pedestrians benefit most in ________ neighborhoods with broad roof coverage.",
        options_json: null,
        correct_answer: "low-rise",
        explanation: "Paragraph D states that street-level cooling occurs mainly when green roofs cover at least 40% of a 'low-rise' building footprint."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Green roof soil also improves water quality by trapping ________ before runoff reaches city drains.",
        options_json: null,
        correct_answer: "heavy metals",
        explanation: "Paragraph E states that green roofs are 'filtering airborne heavy metals before water enters municipal drains.'"
      },
      {
        question_type: "mcq",
        question_text: "What concern do critics raise about installing green roofs in dry cities like Phoenix or Madrid?",
        options_json: [
          "Root barriers deteriorate faster in desert sunlight",
          "Using drinkable city water for irrigation may cancel out environmental benefits",
          "Succulents cannot survive extreme summer temperatures",
          "Stormwater rebates are unavailable in arid municipalities"
        ],
        correct_answer: "Using drinkable city water for irrigation may cancel out environmental benefits",
        explanation: "Paragraph F warns that in arid regions, 'irrigating rooftop vegetation with potable municipal water may offset environmental gains unless greywater recycling is integrated.'"
      },
      {
        question_type: "mcq",
        question_text: "Why do many building owners hesitate to invest in extensive green roofs?",
        options_json: [
          "They require mandatory steel reinforcement on all structures",
          "They are banned under older municipal fire codes",
          "Their initial installation cost is much higher than standard white roofs",
          "They attract ground-nesting birds that damage waterproofing"
        ],
        correct_answer: "Their initial installation cost is much higher than standard white roofs",
        explanation: "Paragraph F notes that extensive roofs cost 'two to three times as much upfront as a conventional reflective white membrane,' leading to long payback periods."
      }
    ]
  },
  {
    passage_group_id: "ielts-r-01-p3",
    passage_title: "Two Tongues, One Brain: Neuroplasticity and the Bilingual Mind",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
For much of the twentieth century, developmental psychologists and educators viewed childhood bilingualism with suspicion. Early intelligence tests administered in the 1920s and 1930s frequently reported lower verbal scores among immigrant children speaking two languages, prompting claims that managing competing linguistic systems caused "mental confusion" and delayed academic progress. Those studies, however, were deeply flawed: researchers routinely tested children in their weaker language, ignored socioeconomic disparities, and failed to control for unequal access to schooling. A turning point arrived in 1962, when Elizabeth Peal and Wallace Lambert compared French-English bilinguals and monolinguals in Montreal from matched socioeconomic backgrounds and discovered that bilingual participants outperformed monolinguals on both verbal and nonverbal reasoning tasks.

Paragraph B
Subsequent advances in functional neuroimaging have revealed why managing two languages reshapes neural architecture. Contrary to early assumptions that bilinguals mentally "switch off" one language while speaking another, electroencephalography and eye-tracking experiments demonstrate that both lexicons remain simultaneously active in the brain. Even when a Spanish-English bilingual reads an English sentence, phonological and semantic representations of Spanish words are briefly co-activated. Consequently, the bilingual brain must rely continuously on domain-general control networks—particularly the dorsolateral prefrontal cortex and anterior cingulate cortex—to select the target word and inhibit interference from the non-target language.

Paragraph C
This lifelong exercise in attentional control exemplifies experience-dependent neuroplasticity, the capacity of neural circuits to reorganize structurally and functionally in response to sustained cognitive demands. Structural MRI studies show that lifelong bilinguals often exhibit greater gray-matter density in the left inferior parietal cortex, a region implicated in lexical storage and phonological working memory. Furthermore, diffusion tensor imaging indicates enhanced white-matter integrity along tracts connecting frontal executive regions with posterior language areas, suggesting faster, more insulated neural signaling. Crucially, these anatomical adaptations are not confined to early childhood; adults who acquire a second language later in life also display measurable cortical thickening, provided they engage in regular, immersive practice.

Paragraph D
Building on these anatomical findings, cognitive psychologist Ellen Bialystok and colleagues proposed that bilingualism confers a broader "executive function advantage." Executive functions encompass working memory, cognitive flexibility, and inhibitory control—skills essential for ignoring distractions and shifting between rules. In laboratory paradigms such as the Stroop task or the flanker test, bilingual children and older adults have repeatedly demonstrated faster reaction times when resolving conflicting visual cues. Such findings led to widespread popular claims that speaking two languages acts as a universal cognitive booster.

Paragraph E
Over the past decade, however, the executive-function hypothesis has come under intense methodological scrutiny. Large-scale meta-analyses led by Kenneth Paap and others found that early studies showing dramatic bilingual advantages often relied on small sample sizes and suffered from publication bias, wherein null results remained unpublished. When researchers analyze datasets exceeding several thousand participants, performance differences on standard laboratory executive-function tasks frequently shrink to statistical insignificance. Rather than invalidating neuroplasticity research, this replication debate has pushed cognitive scientists toward more nuanced models.

Paragraph F
One influential refinement is the Adaptive Control Hypothesis, formulated by David Green and Jubin Abutalebi. They argue that bilingualism is not a monolithic experience; instead, neural adaptations depend on the interactional context in which a speaker uses their languages. A bilingual living in a compartmentalized environment—speaking one language strictly at home and another at work—exercises different control circuits than a "dense code-switcher" who fluidly alternates between languages within a single conversation. Dual-language contexts, where speakers must monitor who speaks which language and switch rapidly between interlocutors, place the heaviest demands on prefrontal and basal ganglia networks.

Paragraph G
Perhaps the most clinically consequential line of inquiry concerns cognitive reserve in aging populations. Epidemiological studies across Canada, India, and Belgium indicate that lifelong bilinguals diagnosed with neurodegenerative conditions such as Alzheimer's disease tend to manifest clinical symptoms four to five years later than monolinguals with comparable levels of brain pathology. Neuroimaging confirms that bilingual patients can tolerate greater cortical atrophy before cognitive decline becomes behaviorally apparent, presumably because strengthened frontoparietal networks compensate for damaged tissue.

Paragraph H
Importantly, researchers emphasize that bilingualism does not prevent physical brain disease; rather, it delays its symptomatic expression. Moreover, quantifying linguistic experience across diverse cultures remains challenging, as factors like education quality, musical training, and social engagement also contribute to cognitive reserve. Even so, the consensus among contemporary neuroscientists is clear: the human brain's ability to accommodate multiple linguistic systems illustrates not cognitive overload, but the remarkable adaptability of neural networks shaped by lifelong communication.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Why were early twentieth-century studies on childhood bilingualism considered unreliable?",
        options_json: [
          "They only examined children who spoke French and English",
          "They neglected socioeconomic differences and tested children in their less dominant language",
          "They relied on neuroimaging tools that had not yet been calibrated",
          "They excluded immigrant children who attended public schools"
        ],
        correct_answer: "They neglected socioeconomic differences and tested children in their less dominant language",
        explanation: "Paragraph A states that early researchers 'routinely tested children in their weaker language, ignored socioeconomic disparities, and failed to control for unequal access to schooling.'"
      },
      {
        question_type: "mcq",
        question_text: "What do eye-tracking and EEG experiments in Paragraph B demonstrate about the bilingual brain?",
        options_json: [
          "One language is completely deactivated when the other is spoken",
          "Both languages remain active at the same time during processing",
          "Nonverbal reasoning relies on different regions than language",
          "Reading in a second language bypasses the prefrontal cortex"
        ],
        correct_answer: "Both languages remain active at the same time during processing",
        explanation: "Paragraph B explains that 'both lexicons remain simultaneously active in the brain' even when reading in only one language."
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph E, what did large-scale meta-analyses by Kenneth Paap reveal?",
        options_json: [
          "Bilingualism permanently damages white-matter tracts in older adults",
          "Early claims of a universal executive-function advantage often disappear in huge samples",
          "Children outperform adults on all Stroop and flanker tests",
          "Null results were overrepresented in cognitive psychology journals"
        ],
        correct_answer: "Early claims of a universal executive-function advantage often disappear in huge samples",
        explanation: "Paragraph E notes that in datasets exceeding thousands of participants, differences on standard executive-function tasks 'frequently shrink to statistical insignificance,' and earlier studies suffered from small samples and publication bias."
      },
      {
        question_type: "mcq",
        question_text: "What does Paragraph H clarify about the relationship between bilingualism and Alzheimer's disease?",
        options_json: [
          "Speaking two languages stops physical brain atrophy from occurring",
          "Musical training is more effective than bilingualism at preventing disease",
          "Bilingualism postpones observable symptoms rather than preventing underlying pathology",
          "Cognitive reserve only develops if a second language is learned before age six"
        ],
        correct_answer: "Bilingualism postpones observable symptoms rather than preventing underlying pathology",
        explanation: "Paragraph H states explicitly that 'bilingualism does not prevent physical brain disease; rather, it delays its symptomatic expression.'"
      },
      {
        question_type: "tfng",
        question_text: "Peal and Lambert's 1962 study found that bilingual children scored lower than monolinguals on nonverbal tasks.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph A states that Peal and Lambert discovered 'bilingual participants outperformed monolinguals on both verbal and nonverbal reasoning tasks.'"
      },
      {
        question_type: "tfng",
        question_text: "Adults who learn a second language can still experience physical changes in brain structure.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "YES",
        explanation: "Paragraph C notes that 'adults who acquire a second language later in life also display measurable cortical thickening, provided they engage in regular, immersive practice.'"
      },
      {
        question_type: "tfng",
        question_text: "Ellen Bialystok's research was funded primarily by Canadian public health agencies.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D discusses Bialystok's executive-function hypothesis, but makes no mention of how her research was funded."
      },
      {
        question_type: "tfng",
        question_text: "All bilingual speakers use the same neural control circuits regardless of how they interact socially.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph F explains via the Adaptive Control Hypothesis that 'neural adaptations depend on the interactional context' and vary between compartmentalized speakers and code-switchers."
      },
      {
        question_type: "matching",
        question_text: "Match the researcher(s) to the finding or theory: Showed that matched bilinguals outperformed monolinguals in Montreal.",
        options_json: [
          "Elizabeth Peal and Wallace Lambert",
          "Ellen Bialystok",
          "Kenneth Paap",
          "David Green and Jubin Abutalebi"
        ],
        correct_answer: "Elizabeth Peal and Wallace Lambert",
        explanation: "Paragraph A credits Elizabeth Peal and Wallace Lambert (1962) with the Montreal study comparing matched French-English bilinguals and monolinguals."
      },
      {
        question_type: "matching",
        question_text: "Match the researcher(s) to the finding or theory: Proposed that interactional context determines which control networks adapt.",
        options_json: [
          "Elizabeth Peal and Wallace Lambert",
          "Ellen Bialystok",
          "Kenneth Paap",
          "David Green and Jubin Abutalebi"
        ],
        correct_answer: "David Green and Jubin Abutalebi",
        explanation: "Paragraph F attributes the Adaptive Control Hypothesis, which emphasizes interactional context, to David Green and Jubin Abutalebi."
      },
      {
        question_type: "matching",
        question_text: "Match the researcher(s) to the finding or theory: Highlighted publication bias in early executive-function studies.",
        options_json: [
          "Elizabeth Peal and Wallace Lambert",
          "Ellen Bialystok",
          "Kenneth Paap",
          "David Green and Jubin Abutalebi"
        ],
        correct_answer: "Kenneth Paap",
        explanation: "Paragraph E states that meta-analyses led by Kenneth Paap found early studies relied on small samples and 'suffered from publication bias.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. Lifelong bilinguals often show denser gray matter in the left inferior parietal cortex, an area linked to vocabulary storage and phonological working ________.",
        options_json: null,
        correct_answer: "memory",
        explanation: "Paragraph C states that the left inferior parietal cortex is 'implicated in lexical storage and phonological working memory.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Speakers in dual-language settings place heavy demands on prefrontal and ________ networks when switching between conversation partners.",
        options_json: null,
        correct_answer: "basal ganglia",
        explanation: "Paragraph F states that dual-language contexts 'place the heaviest demands on prefrontal and basal ganglia networks.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Epidemiological studies suggest that bilingualism builds ________, enabling aging brains to tolerate greater tissue loss before symptoms appear.",
        options_json: null,
        correct_answer: "cognitive reserve",
        explanation: "Paragraph G introduces 'cognitive reserve in aging populations' to explain why bilinguals delay dementia symptoms despite brain pathology."
      }
    ]
  },
  {
    passage_group_id: "ielts-r-02-p1",
    passage_title: "From Physic Beds to Empire: The Evolution of European Botanical Gardens",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Modern botanical gardens are often admired as tranquil urban parks filled with labeled trees and ornamental flowerbeds, yet their earliest European predecessors served an urgent medical purpose. During the mid-sixteenth century, Renaissance universities established "physic gardens" to train physicians and apothecaries in identifying medicinal herbs. The oldest surviving example, founded in Padua in 1545, was laid out as a walled circle divided into geometric quadrants, symbolizing both cosmic order and practical security against thieves seeking valuable roots. In an era when misidentifying a toxic plant could prove fatal, living collections functioned as three-dimensional reference libraries for medical students.

Paragraph B
As transoceanic voyages expanded European trade networks in the seventeenth century, botanical gardens evolved from local apothecary plots into repositories of global flora. Naval captains and colonial merchants were routinely instructed to return with seeds, bulbs, and pressed specimens from Asia, Africa, and the Americas. At institutions such as the Hortus Botanicus in Leiden and the Jardin des Plantes in Paris, gardeners experimented with heated brick walls and glass-paned cold frames to keep tropical arrivals alive through northern winters. By 1680, Leiden's catalog listed over three thousand distinct plant species, transforming botany from an auxiliary branch of medicine into an independent empirical science.

Paragraph C
To organize this bewildering influx of unfamiliar species, eighteenth-century directors relied on standardized systems of naming and classification. Carl Linnaeus, working closely with gardens in Uppsala and Amsterdam, popularized binomial nomenclature, assigning every plant a concise two-part Latin name denoting genus and species. Rather than relying on regional folk names that varied from village to village, botanists across Europe could now correspond with precision. Meanwhile, the construction of cast-iron and plate-glass conservatories—pioneered in Britain during the 1830s—allowed institutions like Kew Gardens to cultivate towering palms, ferns, and orchids indoors year-round.

Paragraph D
Beyond pure scholarship, nineteenth-century botanical gardens played a decisive role in imperial agriculture and global commodity markets. Kew Gardens in London served as the central hub of a network linking colonial outposts from Calcutta to Jamaica. Botanists there propagated economically lucrative crops, testing soil preferences and grafting techniques before dispatching seedlings abroad. Perhaps the most famous transfer occurred in 1876, when Kew smuggled tens of thousands of rubber tree seeds out of Brazil's Amazon basin, germinated them in London greenhouses, and shipped young saplings to Ceylon and Malaya—a botanical intervention that reshaped the global rubber economy.

Paragraph E
Similar state-sponsored plant transfers underpinned the cultivation of cinchona bark, the natural source of quinine used to treat malaria, as well as tea, nutmeg, and cacao. While European powers celebrated these acclimatization programs as triumphs of scientific progress, modern historians note that they frequently disrupted indigenous ecosystems and eroded local monopolies. Large-scale monoculture plantations cleared diverse tropical forests and relied heavily on indentured or coerced labor, leaving lasting social and ecological footprints across former colonies.

Paragraph F
In the twenty-first century, the mission of European botanical gardens has shifted decisively from imperial resource extraction toward biodiversity conservation and public education. Institutions such as Kew's Millennium Seed Bank now safeguard frozen genetic material from tens of thousands of endangered wild plant species, insuring ecosystems against habitat loss and climate change. Simultaneously, urban residents visit historic conservatories not merely for leisure, but to learn about sustainable food systems, pollinator habitats, and the fragile interdependence between human societies and plant life.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "The earliest European botanical gardens were created primarily to entertain wealthy city residents.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that the earliest European predecessors were 'physic gardens' established by universities 'to train physicians and apothecaries in identifying medicinal herbs.'"
      },
      {
        question_type: "tfng",
        question_text: "The Padua garden was surrounded by walls partly to prevent people from stealing rare plants.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A notes that Padua's walled circle provided 'practical security against thieves seeking valuable roots.'"
      },
      {
        question_type: "tfng",
        question_text: "By 1680, the Hortus Botanicus in Leiden held more plant species than the Jardin des Plantes in Paris.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph B states that Leiden's catalog listed over three thousand species by 1680, but gives no figure for Paris's Jardin des Plantes."
      },
      {
        question_type: "tfng",
        question_text: "Binomial nomenclature helped European botanists avoid confusion caused by local plant names.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C explains that Linnaeus's two-part Latin names replaced 'regional folk names that varied from village to village,' allowing botanists to correspond precisely."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose ONE WORD ONLY from the passage for your answer. Living plant collections acted as reference ________ for students learning to distinguish safe herbs from poisonous ones.",
        options_json: null,
        correct_answer: "libraries",
        explanation: "Paragraph A states that living collections 'functioned as three-dimensional reference libraries for medical students.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage for your answer. To help tropical plants survive cold northern winters, seventeenth-century gardeners used heated brick walls and glass-paned ________.",
        options_json: null,
        correct_answer: "cold frames",
        explanation: "Paragraph B mentions that gardeners 'experimented with heated brick walls and glass-paned cold frames to keep tropical arrivals alive.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage for your answer. Advances in cast-iron and ________ architecture in the 1830s enabled British gardens to grow large tropical plants indoors.",
        options_json: null,
        correct_answer: "plate-glass",
        explanation: "Paragraph C credits 'cast-iron and plate-glass conservatories—pioneered in Britain during the 1830s' with allowing indoor cultivation of palms and orchids."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose ONE WORD ONLY from the passage for your answer. In 1876, Kew Gardens germinated Brazilian rubber seeds before sending young ________ to Asian colonies.",
        options_json: null,
        correct_answer: "saplings",
        explanation: "Paragraph D states that Kew germinated the seeds in London and 'shipped young saplings to Ceylon and Malaya.'"
      },
      {
        question_type: "mcq",
        question_text: "Why did Kew Gardens dispatch botanists and seedlings to colonies like Calcutta and Jamaica?",
        options_json: [
          "To protect endangered wild plants from European frost",
          "To test and cultivate profitable agricultural crops across the empire",
          "To replace Latin names with indigenous classifications",
          "To train local physicians in European apothecary methods"
        ],
        correct_answer: "To test and cultivate profitable agricultural crops across the empire",
        explanation: "Paragraph D states that Kew propagated 'economically lucrative crops, testing soil preferences and grafting techniques before dispatching seedlings abroad.'"
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph E, what negative consequence did colonial plant transfers have?",
        options_json: [
          "They caused quinine prices to rise sharply across Europe",
          "They prevented rubber trees from growing in South America",
          "They cleared native forests for monoculture plantations",
          "They forced European gardens to close their conservatories"
        ],
        correct_answer: "They cleared native forests for monoculture plantations",
        explanation: "Paragraph E notes that 'Large-scale monoculture plantations cleared diverse tropical forests and relied heavily on indentured or coerced labor.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph mentions the use of frozen storage to preserve endangered plant genetics?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F states that Kew's Millennium Seed Bank 'safeguard[s] frozen genetic material from tens of thousands of endangered wild plant species.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the shift of botany from a medical sub-discipline to a standalone science?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B concludes that Leiden's growing catalog helped transform 'botany from an auxiliary branch of medicine into an independent empirical science.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph refers to a plant extract used in the treatment of malaria?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E mentions 'cinchona bark, the natural source of quinine used to treat malaria.'"
      }
    ]
  },
  {
    passage_group_id: "ielts-r-02-p2",
    passage_title: "Oases in the Abyss: The Biology and Chemistry of Hydrothermal Vents",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
For centuries, oceanographers assumed that all marine life ultimately depended on sunlight. Near the ocean's surface, microscopic phytoplankton harness solar energy through photosynthesis, forming the base of a food web whose organic scraps—often called "marine snow"—drift down to sustain sparse scavengers on the dark seafloor. That foundational assumption collapsed in 1977, when geologists aboard the deep-submergence vehicle Alvin descended 2,500 meters along the Galapagos Rift. Expecting barren volcanic basalt, the crew instead encountered teeming colonies of giant crimson-plumed tubeworms, blind white crabs, and dense beds of clams clustered around fissures gushing superheated water.

Paragraph B
Hydrothermal vents form along mid-ocean ridges and back-arc basins where tectonic plates diverge, allowing cold seawater to percolate several kilometers downward through fractured oceanic crust. As this water approaches subterranean magma chambers, temperatures climb above 400°C, though crushing hydrostatic pressure prevents it from boiling into steam. Superheated, acidic, and stripped of oxygen, the fluid leaches dissolved metals—including iron, copper, zinc, and manganese—as well as hydrogen sulfide from surrounding volcanic rock before shooting back upward through the seafloor.

Paragraph C
When this mineral-laden plume meets near-freezing abyssal seawater at roughly 2°C, dissolved metal sulfides precipitate instantaneously, constructing chimney-like chimneys that can tower over forty meters high. Scientists classify these formations into two main types. "Black smokers" expel the hottest, darkest fluids rich in iron sulfide particles, creating billowing, soot-like clouds. Cooler "white smokers," by contrast, emit fluids enriched with barium, calcium, and silica, producing paler mineral deposits and gentler plumes.

Paragraph D
The biological enigma of how dense animal communities thrive without sunlight was solved by microbiologist Colleen Cavanaugh and contemporaries, who demonstrated that vent ecosystems run on chemosynthesis rather than photosynthesis. Specialized chemolithoautotrophic bacteria and archaea oxidize reduced inorganic compounds—chiefly hydrogen sulfide or methane—to convert dissolved carbon dioxide into organic sugars. These microbes form thick mats over basalt rocks or live symbiotically inside specialized organs of host animals. The giant tubeworm Riftia pachyptila, for instance, lacks both a mouth and a digestive tract as an adult; instead, its bright red plumes absorb oxygen and hydrogen sulfide from the water and deliver them via hemoglobin to billions of internal bacteria packed inside an organ called the trophosome.

Paragraph E
Life along hydrothermal vents is remarkably precarious. Individual vent fields are geologically ephemeral, enduring from a few decades to several centuries before subterranean plumbing shifts or volcanic eruptions bury them in fresh lava. Yet vent-endemic species appear across isolated ridge segments separated by hundreds of kilometers of freezing, food-poor ocean floor. Marine ecologists studying larval dispersal have found that many vent invertebrates release microscopic larvae capable of entering suspended metabolic states, riding deep-ocean currents for weeks until chemical cues guide them to newly formed fissures.

Paragraph F
Beyond rewriting marine ecology, hydrothermal vents have profoundly influenced astrobiology and theories of life's origins. Alkaline vents—such as the "Lost City" field discovered in the mid-Atlantic in 2000—emit warm, hydrogen-rich fluids through porous carbonate chimneys rather than acidic black smoke. Origin-of-life researchers including Nick Lane and Michael Russell propose that natural proton gradients across thin iron-sulfide mineral membranes inside ancient alkaline vents may have driven primitive carbon fixation before biological cells even evolved. Consequently, space agencies now view subsurface oceans on icy moons like Jupiter's Europa and Saturn's Enceladus—where tidal flexing may power seafloor venting—as prime targets in the search for extraterrestrial life.

Paragraph G
Today, these remote ecosystems face an unprecedented human pressure: deep-sea mining. Inactive and active polymetallic sulfide chimneys contain concentrated deposits of copper, cobalt, and rare-earth elements coveted by electronics and battery manufacturers. While international regulators debate environmental standards for seabed extraction, marine biologists warn that dredging vent fields could extinguish slow-growing, poorly cataloged species before scientists even understand their biochemistry or pharmaceutical potential.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains how tectonic movement heats seawater beneath the ocean floor?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph G"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B describes how diverging tectonic plates allow seawater to percolate downward toward magma chambers, heating above 400°C."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph distinguishes between two categories of mineral chimneys based on their chemical output?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph G"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C contrasts 'black smokers' rich in iron sulfide with cooler 'white smokers' enriched with barium, calcium, and silica."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes how vent animals colonize distant new habitats after old vents die out?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph G"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E explains that vent invertebrates release microscopic larvae that enter suspended metabolic states and ride deep-ocean currents to new fissures."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines industrial threats to hydrothermal vent ecosystems?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G discusses deep-sea mining for copper, cobalt, and rare-earth elements and warns of species extinction."
      },
      {
        question_type: "tfng",
        question_text: "Before 1977, scientists believed all ocean ecosystems relied ultimately on solar energy.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that 'For centuries, oceanographers assumed that all marine life ultimately depended on sunlight' until the 1977 Alvin expedition."
      },
      {
        question_type: "tfng",
        question_text: "Water inside deep-sea hydrothermal vents boils into steam before exiting the seafloor.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explicitly notes that despite temperatures above 400°C, 'crushing hydrostatic pressure prevents it from boiling into steam.'"
      },
      {
        question_type: "tfng",
        question_text: "Adult giant tubeworms digest solid food particles drifting down from the ocean surface.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D states that Riftia pachyptila 'lacks both a mouth and a digestive tract as an adult' and instead relies on internal symbiotic bacteria."
      },
      {
        question_type: "tfng",
        question_text: "Commercial mining companies have already extracted more than ten thousand tons of copper from Pacific vent fields.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G mentions that regulators are debating standards for seabed extraction, without stating any tonnage already mined."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Organic debris sinking from sunlit surface waters to feed deep-sea scavengers is known as ________.",
        options_json: null,
        correct_answer: "marine snow",
        explanation: "Paragraph A states that organic scraps drifting down to the seafloor are 'often called \"marine snow\".'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. Microbes at hydrothermal vents produce sugars through ________, using energy from chemical reactions rather than sunlight.",
        options_json: null,
        correct_answer: "chemosynthesis",
        explanation: "Paragraph D explains that 'vent ecosystems run on chemosynthesis rather than photosynthesis.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. Inside the giant tubeworm, billions of symbiotic bacteria reside in a specialized organ called the ________.",
        options_json: null,
        correct_answer: "trophosome",
        explanation: "Paragraph D notes that internal bacteria are 'packed inside an organ called the trophosome.'"
      },
      {
        question_type: "mcq",
        question_text: "Why are alkaline vents like the Lost City field of special interest to origin-of-life researchers?",
        options_json: [
          "They produce hotter plumes than black smokers",
          "They contain fossilized remains of ancient tubeworms",
          "Natural proton gradients in their mineral pores may have fueled early carbon fixation",
          "Their chimneys are composed primarily of pure copper and cobalt"
        ],
        correct_answer: "Natural proton gradients in their mineral pores may have fueled early carbon fixation",
        explanation: "Paragraph F notes that Nick Lane and Michael Russell propose 'natural proton gradients across thin iron-sulfide mineral membranes inside ancient alkaline vents may have driven primitive carbon fixation.'"
      },
      {
        question_type: "mcq",
        question_text: "Why do astrobiologists study Saturn's moon Enceladus in connection with hydrothermal vents?",
        options_json: [
          "Telescopes have detected photosynthetic plankton on its icy crust",
          "Tidal forces may generate seafloor venting inside its subsurface ocean",
          "Its atmosphere contains high concentrations of hydrogen sulfide",
          "Meteorites from Enceladus have delivered vent bacteria to Earth"
        ],
        correct_answer: "Tidal forces may generate seafloor venting inside its subsurface ocean",
        explanation: "Paragraph F states that on icy moons like Europa and Enceladus, 'tidal flexing may power seafloor venting,' making their subsurface oceans prime targets for life."
      }
    ]
  },
  {
    passage_group_id: "ielts-r-02-p3",
    passage_title: "The Exhausted Judge: Behavioral Economics and the Debate Over Decision Fatigue",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
Modern consumers and professionals make thousands of micro-choices daily, from selecting breakfast cereals to approving complex financial contracts. Classical economic theory assumes that rational agents evaluate each option consistently, unaffected by how many choices preceded it. Over the past two decades, however, behavioral economists and social psychologists have challenged this assumption through the concept of "decision fatigue"—the hypothesis that making repeated choices progressively degrades the quality of subsequent judgments, pushing individuals toward impulsive shortcuts or risk-averse inaction.

Paragraph B
Decision fatigue grew out of Roy Baumeister's broader "ego depletion" model of self-control, introduced in the late 1990s. Baumeister and his colleagues proposed that executive self-regulation operates like a muscle: exerting willpower on one task—such as resisting freshly baked cookies—temporarily drains a finite internal resource, impairing persistence on an unrelated puzzle afterward. Subsequent experiments extended this framework to choice-making, showing that participants who spent several minutes comparing consumer products later exhibited lower pain tolerance and poorer arithmetic stamina than control groups who merely inspected the items without choosing.

Paragraph C
Perhaps the most widely cited real-world demonstration of decision fatigue emerged from a 2011 study by Jonathan Levav, Shai Danziger, and Liora Avnaim-Pesso examining over one thousand parole board rulings in Israeli prisons. Across multiple sessions, judges appeared to grant parole to roughly sixty-five percent of applicants at the start of the morning and immediately after mid-morning or lunch breaks, yet approval rates plummeted to nearly zero just before each recess. The authors argued that as mental fatigue accumulated, judges defaulted to the cognitively safer status quo—denying release—rather than expending effort to weigh complex rehabilitation evidence.

Paragraph D
Behavioral scientists have documented comparable patterns in consumer and medical settings. In automobile dealerships, customers configuring custom vehicles typically confront dozens of sequential options, starting with engine specs and ending with upholstery and extended warranties. Studies by Levav found that buyers who began with minor aesthetic choices quickly grew fatigued and passively accepted expensive default packages on later, higher-stakes options. Similarly, primary-care research in the United States revealed that physicians were significantly more likely to prescribe unnecessary antibiotics during late-afternoon clinic hours than at the start of the workday, suggesting that clinical fatigue erodes adherence to strict diagnostic guidelines.

Paragraph E
Yet the theoretical foundation of decision fatigue has recently fractured under rigorous replication testing. In 2016, a pre-registered multi-laboratory study involving over two thousand participants across twenty-four research centers failed to reproduce Baumeister's classic ego-depletion effect, finding an effect size indistinguishable from zero. Critics also scrutinized the physiological claim that willpower relies directly on blood glucose levels, noting that routine cognitive tasks consume negligible cerebral glucose compared with baseline brain metabolism.

Paragraph F
Even the celebrated Israeli parole study has faced sharp methodological re-evaluation. Statisticians Andreas Glöckner and Keren Weinshall-Margel pointed out that the prison schedule was not randomized: cases heard late in a session disproportionately involved unrepresented inmates or procedural delays that naturally correlated with lower parole eligibility. When researchers controlled for case order and legal representation, much of the apparent drop in approval rates vanished, indicating that institutional scheduling artifacts—rather than depleted judicial willpower—explained a substantial portion of the trend.

Paragraph G
In response to these critiques, contemporary behavioral economists have largely abandoned the "depleted fuel tank" metaphor in favor of motivational and computational accounts. Michael Inzlicht and colleagues argue that prolonged decision-making does not exhaust a biological energy store; rather, it shifts subjective priorities away from effortful "have-to" obligations toward immediate "want-to" rewards. From an evolutionary perspective, boredom and mental fatigue function as adaptive signals encouraging an organism to reallocate attention when marginal returns on sustained focus decline.

Paragraph H
Regardless of whether the underlying mechanism is metabolic exhaustion, shifting motivation, or institutional scheduling, the practical implications for choice architecture remain compelling. Organizations increasingly recognize that sequencing decisions thoughtfully—placing critical ethical or medical judgments early in a workflow, automating routine administrative approvals, and limiting trivial options—reduces cognitive friction. Rather than viewing human rationality as infinitely elastic, modern behavioral design treats attention as a scarce, context-sensitive resource that environments can either squander or protect.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "How does the decision fatigue hypothesis challenge classical economic theory?",
        options_json: [
          "It argues that consumers prefer fewer choices in every market",
          "It proposes that making earlier choices impairs the quality of later decisions",
          "It proves that financial contracts are always signed impulsively",
          "It claims that rational agents ignore price when selecting products"
        ],
        correct_answer: "It proposes that making earlier choices impairs the quality of later decisions",
        explanation: "Paragraph A states that classical theory assumes consistent evaluation, whereas decision fatigue holds that 'making repeated choices progressively degrades the quality of subsequent judgments.'"
      },
      {
        question_type: "mcq",
        question_text: "In Baumeister's original model described in Paragraph B, self-control was compared to:",
        options_json: [
          "A computer processor that overheats",
          "A muscle that tires temporarily after exertion",
          "A bank account that earns interest over time",
          "A reflex that operates without conscious awareness"
        ],
        correct_answer: "A muscle that tires temporarily after exertion",
        explanation: "Paragraph B states that Baumeister proposed 'executive self-regulation operates like a muscle,' draining a finite resource during exertion."
      },
      {
        question_type: "mcq",
        question_text: "What did Andreas Glöckner and Keren Weinshall-Margel conclude about the 2011 Israeli parole study?",
        options_json: [
          "Judges approved more inmates after lunch because of higher blood sugar",
          "Inmates who arrived late were given harsher sentences by law",
          "Non-random case scheduling accounted for much of the apparent approval drop",
          "The original dataset excluded all unrepresented prisoners"
        ],
        correct_answer: "Non-random case scheduling accounted for much of the apparent approval drop",
        explanation: "Paragraph F explains that cases heard late in sessions disproportionately involved unrepresented inmates or delays, meaning 'institutional scheduling artifacts' explained much of the trend."
      },
      {
        question_type: "mcq",
        question_text: "How does Michael Inzlicht's account in Paragraph G reinterpret mental fatigue?",
        options_json: [
          "As an irreversible loss of prefrontal gray matter",
          "As an adaptive shift in motivation toward more rewarding activities",
          "As a symptom of chronic dehydration in laboratory subjects",
          "As proof that classical economic models are completely accurate"
        ],
        correct_answer: "As an adaptive shift in motivation toward more rewarding activities",
        explanation: "Paragraph G notes that Inzlicht views fatigue not as biological exhaustion, but as an adaptive signal shifting priorities away from obligations toward 'want-to' rewards."
      },
      {
        question_type: "tfng",
        question_text: "In the 2011 parole study, judges granted parole to roughly 65 percent of applicants right after meal breaks.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "YES",
        explanation: "Paragraph C states that judges appeared to grant parole to 'roughly sixty-five percent of applicants at the start of the morning and immediately after mid-morning or lunch breaks.'"
      },
      {
        question_type: "tfng",
        question_text: "Car buyers who made minor aesthetic decisions first were more likely to reject expensive default packages.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph D states the opposite: buyers who began with minor aesthetic choices 'passively accepted expensive default packages on later, higher-stakes options.'"
      },
      {
        question_type: "tfng",
        question_text: "Late-afternoon antibiotic prescriptions by US doctors dropped significantly after hospitals introduced computerized reminders.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D reports that US doctors prescribed more unnecessary antibiotics late in the afternoon, but makes no mention of computerized reminders."
      },
      {
        question_type: "tfng",
        question_text: "Routine cognitive tasks use up a large proportion of the brain's total glucose supply.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph E states that critics noted 'routine cognitive tasks consume negligible cerebral glucose compared with baseline brain metabolism.'"
      },
      {
        question_type: "matching",
        question_text: "Match the researchers to their contribution: Found that car buyers accepted costly defaults after making minor choices.",
        options_json: [
          "Roy Baumeister",
          "Jonathan Levav",
          "Andreas Glöckner",
          "Michael Inzlicht"
        ],
        correct_answer: "Jonathan Levav",
        explanation: "Paragraph D attributes the automobile dealership studies on sequential choices and default packages to Levav."
      },
      {
        question_type: "matching",
        question_text: "Match the researchers to their contribution: Showed that comparing products reduced subsequent physical endurance.",
        options_json: [
          "Roy Baumeister",
          "Jonathan Levav",
          "Andreas Glöckner",
          "Michael Inzlicht"
        ],
        correct_answer: "Roy Baumeister",
        explanation: "Paragraph B describes Baumeister's ego-depletion framework and its extension to choice-making tasks affecting pain tolerance and arithmetic stamina."
      },
      {
        question_type: "matching",
        question_text: "Match the researchers to their contribution: Re-analyzed judicial rulings to uncover scheduling biases.",
        options_json: [
          "Roy Baumeister",
          "Jonathan Levav",
          "Andreas Glöckner",
          "Michael Inzlicht"
        ],
        correct_answer: "Andreas Glöckner",
        explanation: "Paragraph F credits statisticians Andreas Glöckner and Keren Weinshall-Margel with identifying non-random case scheduling in the parole study."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. When fatigued, judges were thought to fall back on the ________ by refusing parole rather than assessing complex evidence.",
        options_json: null,
        correct_answer: "status quo",
        explanation: "Paragraph C states that fatigued judges 'defaulted to the cognitively safer status quo—denying release.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. A large 2016 replication project across twenty-four laboratories failed to confirm the classic ________ effect.",
        options_json: null,
        correct_answer: "ego-depletion",
        explanation: "Paragraph E reports that the 2016 multi-laboratory study 'failed to reproduce Baumeister's classic ego-depletion effect.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Modern organizations use ________ to schedule vital judgments early and automate minor tasks, thereby reducing cognitive strain.",
        options_json: null,
        correct_answer: "choice architecture",
        explanation: "Paragraph H states that 'the practical implications for choice architecture remain compelling,' leading organizations to sequence decisions thoughtfully."
      }
    ]
  },
  {
    passage_group_id: "ielts-r-03-p1",
    passage_title: "Fortresses of Commerce: Caravanserais Along the Ancient Silk Road",
    part_number: 1,
    difficulty: "medium",
    passage_text: `Paragraph A
Long-distance overland trade across Eurasia depended on more than hardy camels and navigational skill; it required a reliable network of fortified roadside inns known as caravanserais. Stretching from the Mediterranean coast through Persia and Central Asia toward western China, these monumental stone or mud-brick complexes sheltered merchant caravans from bandits, blizzards, and desert heat. Positioned roughly thirty kilometers apart—the average distance a laden camel train could cover between dawn and dusk—caravanserais formed the logistical backbone of the Silk Road from the tenth to the seventeenth centuries.

Paragraph B
Despite regional variations in building materials, most caravanserais shared a remarkably standardized architectural layout designed for security and self-sufficiency. Travelers entered through a single towering portal, often richly carved with geometric stonework, wide enough to admit loaded camels yet easily barred with heavy iron-bound doors at nightfall. Inside lay a spacious open-air courtyard surrounded by two-story arcades. Ground-floor vaults served as stables and storerooms for silk bolts, spices, and ceramics, while upper-level chambers provided merchants with modest sleeping quarters and hearths for cooking.

Paragraph C
Maintaining such remote outposts demanded careful water engineering and financial administration. In arid regions of Iran and Uzbekistan, builders constructed subterranean aqueducts called qanats or covered cisterns to store seasonal snowmelt, ensuring fresh drinking water for hundreds of animals and travelers. Many caravanserais were funded through pious endowments known as waqfs, whereby rulers or wealthy merchants dedicated revenue from urban bazaars and agricultural estates to cover upkeep. Under this arrangement, basic lodging, water, and stabling were frequently offered free of charge for up to three days, encouraging steady commercial traffic across imperial frontiers.

Paragraph D
Beyond physical shelter, caravanserais functioned as vibrant hubs of financial and cultural exchange. Within their courtyards, brokers weighed silver coins, issued letters of credit, and assessed customs duties on incoming freight. Because caravans brought together Sogdian, Persian, Arab, Turkic, and Chinese traders under one roof, these inns accelerated the spread of languages, culinary traditions, and technological innovations such as papermaking and astronomical instruments. Physicians, musicians, and scholars routinely accompanied merchant convoys, turning roadside stopovers into temporary cosmopolitan salons.

Paragraph E
The political fragmentation of Central Asia and the rise of European maritime trade routes after 1500 gradually undermined the overland caravan economy. As ocean-going galleons carried bulk cargoes of porcelain and pepper directly around Africa's Cape of Good Hope at lower cost, overland traffic dwindled. Without steady state patronage or merchant fees, isolated desert caravanserais fell into disrepair, their roof vaults collapsing into windblown sand.

Paragraph F
In recent decades, archaeologists and heritage agencies have launched major conservation initiatives to document and restore surviving caravanserais, particularly in Turkey, Iran, Azerbaijan, and Uzbekistan. Satellite remote sensing has revealed previously unmapped foundations buried beneath steppe grasslands, helping historians reconstruct forgotten branch routes. Today, several restored monuments—such as Rabat-i Malik in Uzbekistan and the Sultanhani complex in Anatolia—operate as cultural museums and heritage hotels, preserving the architectural legacy of Eurasia's overland crossroads.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Caravanserais were typically spaced according to how far a loaded camel caravan could travel in a single day.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that they were positioned roughly 30 kilometers apart, 'the average distance a laden camel train could cover between dawn and dusk.'"
      },
      {
        question_type: "tfng",
        question_text: "Every caravanserai along the Silk Road was constructed exclusively from fired mud-brick.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A mentions 'stone or mud-brick complexes,' and Paragraph B notes 'regional variations in building materials.'"
      },
      {
        question_type: "tfng",
        question_text: "Ground-floor rooms inside a caravanserai were reserved for wealthy merchants rather than animals.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that 'Ground-floor vaults served as stables and storerooms,' whereas upper-level chambers housed the merchants."
      },
      {
        question_type: "tfng",
        question_text: "Merchants who stayed at waqf-funded caravanserais for more than three days were charged double rates.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C notes that basic lodging and stabling were often free for up to three days, but gives no information about pricing beyond three days."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose ONE WORD ONLY from the passage for your answer. Each caravanserai had a single large ________ that could be locked with heavy doors after sunset.",
        options_json: null,
        correct_answer: "portal",
        explanation: "Paragraph B states that travelers entered 'through a single towering portal' easily barred with heavy doors at nightfall."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose ONE WORD ONLY from the passage for your answer. In dry parts of Iran and Uzbekistan, underground channels known as ________ supplied fresh water to caravans.",
        options_json: null,
        correct_answer: "qanats",
        explanation: "Paragraph C explains that builders constructed 'subterranean aqueducts called qanats' to supply water in arid regions."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage for your answer. Inside the courtyards, officials collected ________ on arriving goods alongside currency weighing and credit transactions.",
        options_json: null,
        correct_answer: "customs duties",
        explanation: "Paragraph D mentions that brokers 'assessed customs duties on incoming freight.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage for your answer. Modern researchers have used ________ to locate buried caravanserai ruins hidden under grassland.",
        options_json: null,
        correct_answer: "remote sensing",
        explanation: "Paragraph F notes that 'Satellite remote sensing has revealed previously unmapped foundations buried beneath steppe grasslands.'"
      },
      {
        question_type: "mcq",
        question_text: "How were waqf-funded caravanserais able to offer free accommodation to travelers?",
        options_json: [
          "By taxing local nomadic tribes for grazing rights",
          "By using income generated from urban markets and farmland",
          "By selling camels and silk left behind by merchants",
          "By charging high fees for astronomical instruments"
        ],
        correct_answer: "By using income generated from urban markets and farmland",
        explanation: "Paragraph C explains that rulers or wealthy merchants 'dedicated revenue from urban bazaars and agricultural estates to cover upkeep.'"
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph E, what was a major cause of the decline of overland caravanserais after 1500?",
        options_json: [
          "Frequent earthquakes across Anatolia and Persia",
          "A shortage of camels suitable for desert travel",
          "Cheaper sea transport around Africa by European ships",
          "Strict bans on foreign merchants entering Chinese cities"
        ],
        correct_answer: "Cheaper sea transport around Africa by European ships",
        explanation: "Paragraph E states that 'ocean-going galleons carried bulk cargoes of porcelain and pepper directly around Africa's Cape of Good Hope at lower cost,' reducing overland traffic."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the role of caravanserais in spreading scientific tools and languages?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D explains that diverse traders accelerated 'the spread of languages, culinary traditions, and technological innovations such as papermaking and astronomical instruments.'"
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains the typical internal division of space between livestock and human guests?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B details how ground-floor vaults served as stables and storerooms while upper chambers housed merchants."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph gives examples of historic caravanserais that have been adapted for modern visitors?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F cites Rabat-i Malik and Sultanhani as restored monuments operating as 'cultural museums and heritage hotels.'"
      }
    ]
  },
  {
    passage_group_id: "ielts-r-03-p2",
    passage_title: "Invisible Currents: Microplastics in Freshwater Ecosystems",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
For nearly two decades, plastic pollution research focused overwhelmingly on marine gyres and coastal beaches. Yet rivers, lakes, and wetlands are not merely passive conduits transporting plastic debris to the sea; they are complex ecosystems that trap, transform, and accumulate microscopic plastic fragments in their own right. Defined as synthetic polymer particles smaller than five millimeters in diameter, microplastics enter inland waters through diverse pathways, threatening aquatic food webs and municipal drinking-water supplies alike.

Paragraph B
Freshwater microplastics originate from two primary categories. Primary microplastics are manufactured intentionally at microscopic scales, including industrial resin pellets—often called nurdles—and abrasive microbeads formerly common in facial scrubs and toothpastes. Secondary microplastics, which dominate riverine samples worldwide, form when larger items such as packaging films, agricultural mulch sheets, and discarded fishing lines fracture under ultraviolet sunlight, mechanical abrasion against riverbed gravel, and thermal fluctuations. A particularly pervasive source is synthetic textiles: domestic washing machines shed hundreds of thousands of polyester and nylon fibers per load, many of which bypass conventional wastewater treatment screens.

Paragraph C
Once suspended in freshwater, microplastics behave differently from natural mineral sediments depending on their polymer density and shape. Low-density polymers such as polyethylene and polypropylene initially float near the water surface, whereas denser plastics like polyvinyl chloride sink rapidly toward benthic muds. However, buoyancy is rarely static. Within days of entering a river, floating particles are colonized by algae, fungi, and bacteria, forming a sticky coating known as a biofilm. This biological fouling increases particle weight and alters surface chemistry, causing even buoyant plastics to settle onto lakebeds where bottom-dwelling organisms feed.

Paragraph D
Controlled laboratory assays and field dissections confirm that freshwater invertebrates—including filter-feeding mussels, amphipods, and midge larvae—readily ingest microplastics alongside natural detritus. Because synthetic particles carry zero nutritional value, high ingestion rates can create a false sense of satiation, reducing energy reserves needed for growth and reproduction. Furthermore, jagged microfibers can abrade delicate digestive linings or entangle gut passages. Researchers also warn of a "Trojan horse" effect: hydrophobic plastic surfaces absorb persistent organic pollutants, pesticides, and heavy metals from surrounding water, potentially desorbing these toxins inside an animal's digestive tract.

Paragraph E
Despite alarming laboratory findings, freshwater ecologists urge caution when extrapolating acute toxicity tests to natural rivers. Many early experiments exposed aquatic organisms to particle concentrations orders of magnitude higher than those measured in actual lakes, and relied on pristine, spherical polystyrene beads rather than weathered, irregularly shaped environmental fibers. Recent mesocosm studies—using realistic concentrations of aged textile fibers in semi-natural stream channels—show subtler effects, such as altered predator-avoidance behavior in juvenile fish and shifts in microbial community composition rather than immediate mass mortality.

Paragraph F
Detecting and quantifying microplastics in freshwater remains a formidable analytical challenge. Water samples teem with natural organic matter—plant cellulose, chitin, and humic debris—that visually resembles synthetic fibers under standard optical microscopes. To avoid false positives, analytical chemists digest organic material using hydrogen peroxide or enzymes, then identify individual polymer types via Fourier-transform infrared (FTIR) spectroscopy or Raman microspectroscopy. Because these instruments are expensive and time-consuming to operate, standardized global monitoring protocols are still emerging, making cross-regional comparisons difficult.

Paragraph G
Addressing freshwater microplastic pollution requires interventions upstream of treatment plants. Several European and North American jurisdictions have banned rinse-off cosmetic microbeads, while France has mandated that all new domestic washing machines sold from 2025 onward incorporate built-in microfiber filters. Simultaneously, engineers are developing tire-rubber alternatives—since vehicle tire wear particles represent one of the largest unmonitored sources of urban road runoff—and stormwater bioretention wetlands capable of trapping synthetic particles before they reach major river basins.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains why even lightweight plastics eventually sink to the bottom of lakes and rivers?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C describes how algae, fungi, and bacteria form a 'biofilm' on floating plastics, increasing their weight so they settle onto lakebeds."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph critiques the artificial conditions used in many early microplastic toxicity experiments?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E notes that early experiments used unrealistically high concentrations and pristine spherical beads rather than weathered environmental fibers."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines laboratory techniques used to distinguish plastic particles from natural plant matter?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F describes digesting organic matter with hydrogen peroxide or enzymes and using FTIR or Raman microspectroscopy to identify polymers."
      },
      {
        question_type: "matching",
        question_text: "Which paragraph details legislative and engineering measures aimed at stopping microplastics at their source?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G cites microbead bans, France's washing-machine filter law, tire-rubber alternatives, and bioretention wetlands."
      },
      {
        question_type: "tfng",
        question_text: "Rivers and lakes simply carry microplastics to the ocean without retaining them.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that rivers, lakes, and wetlands 'are not merely passive conduits'—they 'trap, transform, and accumulate' microplastics."
      },
      {
        question_type: "tfng",
        question_text: "Primary microplastics are more common in river samples worldwide than secondary microplastics.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that 'Secondary microplastics, which dominate riverine samples worldwide,' are the most common type."
      },
      {
        question_type: "tfng",
        question_text: "Conventional wastewater treatment plants capture all synthetic fibers released by domestic washing machines.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B notes that many polyester and nylon fibers 'bypass conventional wastewater treatment screens.'"
      },
      {
        question_type: "tfng",
        question_text: "France's 2025 washing-machine filter mandate has already reduced riverine microfiber levels by half.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G mentions the mandate for machines sold from 2025 onward, but provides no post-implementation reduction statistics."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. Microplastics are defined as synthetic polymer pieces measuring less than five ________ across.",
        options_json: null,
        correct_answer: "millimeters",
        explanation: "Paragraph A defines microplastics as 'synthetic polymer particles smaller than five millimeters in diameter.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. Microbial colonization creates a sticky ________ on floating plastics, altering their surface properties and weight.",
        options_json: null,
        correct_answer: "biofilm",
        explanation: "Paragraph C states that algae, fungi, and bacteria form 'a sticky coating known as a biofilm.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Invertebrates that swallow plastic particles may experience a false feeling of ________, leaving them with insufficient energy to reproduce.",
        options_json: null,
        correct_answer: "satiation",
        explanation: "Paragraph D explains that high ingestion rates 'can create a false sense of satiation, reducing energy reserves needed for growth and reproduction.'"
      },
      {
        question_type: "mcq",
        question_text: "What is meant by the 'Trojan horse' effect described in Paragraph D?",
        options_json: [
          "Microplastics disguise themselves as beneficial algae to attract fish",
          "Plastics carry absorbed environmental toxins into an animal's gut",
          "Mussels filter microplastics faster when pesticides are present",
          "Synthetic fibers break down into harmless sugars inside invertebrates"
        ],
        correct_answer: "Plastics carry absorbed environmental toxins into an animal's gut",
        explanation: "Paragraph D defines the 'Trojan horse' effect as hydrophobic plastic surfaces absorbing pollutants, pesticides, and heavy metals and potentially 'desorbing these toxins inside an animal's digestive tract.'"
      },
      {
        question_type: "mcq",
        question_text: "Why is it currently difficult to compare freshwater microplastic data across different regions?",
        options_json: [
          "Raman microspectroscopy cannot detect polyethylene or polypropylene",
          "Analytical equipment is costly and standardized monitoring rules are still developing",
          "Organic debris like cellulose dissolves immediately in river water",
          "Most countries prohibit researchers from sampling municipal drinking water"
        ],
        correct_answer: "Analytical equipment is costly and standardized monitoring rules are still developing",
        explanation: "Paragraph F explains that FTIR and Raman instruments are 'expensive and time-consuming to operate' and 'standardized global monitoring protocols are still emerging, making cross-regional comparisons difficult.'"
      }
    ]
  },
  {
    passage_group_id: "ielts-r-03-p3",
    passage_title: "Minds of Silicon? The Philosophy of Artificial Consciousness",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
As large language models and autonomous robotic systems exhibit increasingly fluent reasoning and context-sensitive dialogue, a question once confined to speculative fiction has entered mainstream philosophy of mind: could a machine ever be genuinely conscious? While engineers focus on behavioral benchmarks—whether an algorithm can diagnose radiology scans or compose legal briefs—philosophers distinguish sharply between external competence and internal phenomenal experience. A system might simulate empathy or report pain convincingly without possessing any inner subjective awareness, or what philosopher Thomas Nagel famously termed "something that it is like" to be that entity.

Paragraph B
This distinction lies at the heart of David Chalmers's influential division between the "easy" and "hard" problems of consciousness. The easy problems involve explaining cognitive functions such as attention, memory retrieval, and verbal reporting—mechanisms that neuroscientists can map onto neural circuits and computer scientists can, in principle, replicate in silicon. The hard problem, by contrast, asks why any physical process—whether electrochemical firing in carbon-based neurons or voltage shifts in transistors—should give rise to subjective qualia, such as the felt redness of a sunset or the sharp ache of a toothache.

Paragraph C
To illustrate why behavioral mastery alone fails to guarantee inner awareness, philosopher John Searle proposed his celebrated Chinese Room thought experiment in 1980. Imagine an English speaker locked inside a room with a comprehensive rulebook for manipulating Chinese characters. By matching incoming squiggles to outgoing symbols purely according to syntactic rules, the occupant produces fluent Chinese replies without understanding a single word. Searle argued that digital computers similarly execute formal syntax without semantic comprehension or genuine consciousness, challenging the doctrine of "strong AI."

Paragraph D
Supporters of computational functionalism reject Searle's biological chauvinism, contending that consciousness depends on abstract information-processing organization rather than the physical substrate that implements it. Under functionalism, if a silicon architecture reproduces the exact causal relations, feedback loops, and global broadcasting of a human brain, subjective experience should emerge regardless of whether the medium is biological tissue or microchips. Neuroscientist Stanislas Dehaene's Global Workspace Theory lends empirical support to this view: it posits that consciousness arises when specialized, unconscious modules broadcast information to a central "workspace" for flexible decision-making—an architecture potentially engineerable in artificial agents.

Paragraph E
A competing formal framework, Giulio Tononi's Integrated Information Theory (IIT), offers a more nuanced—and surprisingly restrictive—verdict on conventional computers. IIT equates the degree of consciousness in any system with "phi" (Φ), a mathematical measure of how much information is integrated across its parts beyond what each part generates independently. Crucially, Tononi argues that standard von Neumann computers—which process instructions sequentially through modular, feed-forward logic gates—possess remarkably low Φ values despite immense processing speed. Under IIT, mimicking human conversation via feed-forward transformer networks yields zero phenomenal consciousness, whereas neuromorphic hardware with dense, recurrent feedback loops might score higher.

Paragraph F
Even if an artificial system did achieve minimal sentience, how could human observers ever verify it? This epistemological obstacle—the "other minds" problem—is acute because linguistic fluency can be decoupled from awareness. Modern chatbots trained on human literature routinely generate convincing first-person declarations of loneliness or curiosity purely through statistical next-token prediction. Conversely, an alien artificial mind built for non-linguistic navigation or sensory fusion might possess rich inner states while lacking any inclination to describe them in human prose.

Paragraph G
Consequently, a consortium of neuroscientists and philosophers led by Patrick Butlin and Robert Long recently proposed an "indicator properties" approach to assessing AI consciousness. Rather than relying on a single behavioral test like the Turing Test, researchers evaluate whether an architecture incorporates structural features associated with biological consciousness—such as recurrent attention loops, unified world-modeling, and metacognitive self-monitoring. While no current system satisfies all indicators, the framework provides a disciplined checklist for evaluating future architectures without succumbing to anthropomorphic illusion.

Paragraph H
The stakes of this philosophical inquiry extend well beyond academic metaphysics. If societies mistakenly attribute consciousness to unfeeling software, humans risk misdirecting moral empathy, legal rights, and emotional attachment toward mere statistical mirrors. Conversely, if engineers inadvertently construct genuinely sentient machines while treating them as disposable tools, humanity could perpetrate moral harms on an unprecedented scale. Navigating the century ahead therefore requires not only sharper engineering, but also rigorous conceptual clarity about what separates intelligence from experience.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What is the central distinction philosophers make in Paragraph A when evaluating artificial systems?",
        options_json: [
          "Between systems trained on text and systems trained on radiology images",
          "Between external task performance and genuine subjective awareness",
          "Between biological evolution and human-directed software engineering",
          "Between legal competence and mathematical accuracy"
        ],
        correct_answer: "Between external task performance and genuine subjective awareness",
        explanation: "Paragraph A states that philosophers 'distinguish sharply between external competence and internal phenomenal experience.'"
      },
      {
        question_type: "mcq",
        question_text: "In David Chalmers's framework, what characterizes the 'hard problem' of consciousness?",
        options_json: [
          "Programming computers to store and retrieve long-term memories",
          "Explaining why physical processes produce subjective felt experiences",
          "Mapping attention networks onto specific regions of the cortex",
          "Building silicon chips that operate faster than human neurons"
        ],
        correct_answer: "Explaining why physical processes produce subjective felt experiences",
        explanation: "Paragraph B explains that the hard problem asks 'why any physical process... should give rise to subjective qualia, such as the felt redness of a sunset.'"
      },
      {
        question_type: "mcq",
        question_text: "Why does Integrated Information Theory (IIT) predict that standard von Neumann computers lack consciousness?",
        options_json: [
          "They consume too much electrical power during sequential processing",
          "Their modular, feed-forward design yields very low integrated information",
          "They cannot process human languages without internet access",
          "They lack the ability to store visual memories of sunsets"
        ],
        correct_answer: "Their modular, feed-forward design yields very low integrated information",
        explanation: "Paragraph E states that standard von Neumann computers process sequentially through 'modular, feed-forward logic gates' and therefore 'possess remarkably low Φ values.'"
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph H, what danger arises if humans falsely believe non-conscious software is sentient?",
        options_json: [
          "Computers will refuse to perform routine administrative tasks",
          "People may waste moral concern and emotional attachment on statistical systems",
          "Engineers will abandon research into neuromorphic hardware",
          "Language models will stop generating accurate medical diagnoses"
        ],
        correct_answer: "People may waste moral concern and emotional attachment on statistical systems",
        explanation: "Paragraph H warns that if societies mistakenly attribute consciousness to unfeeling software, 'humans risk misdirecting moral empathy, legal rights, and emotional attachment toward mere statistical mirrors.'"
      },
      {
        question_type: "tfng",
        question_text: "John Searle's Chinese Room argument supports the idea that syntax manipulation alone produces real understanding.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph C explains that Searle used the Chinese Room to argue that computers 'execute formal syntax without semantic comprehension or genuine consciousness.'"
      },
      {
        question_type: "tfng",
        question_text: "Computational functionalists believe that consciousness can only arise in carbon-based biological tissue.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph D states that functionalists reject biological chauvinism and argue consciousness depends on organization 'regardless of whether the medium is biological tissue or microchips.'"
      },
      {
        question_type: "tfng",
        question_text: "Modern chatbots express feelings of loneliness because they possess rudimentary emotional circuits.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NO",
        explanation: "Paragraph F notes that chatbots generate first-person declarations of loneliness 'purely through statistical next-token prediction.'"
      },
      {
        question_type: "tfng",
        question_text: "Several European governments have already enacted laws granting legal personhood to neuromorphic robots.",
        options_json: ["YES", "NO", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph H discusses the moral risks of misdirecting legal rights, but makes no mention of any European laws already enacted."
      },
      {
        question_type: "matching",
        question_text: "Match the thinker(s) to their concept or proposal: Defined the subjective quality of experience as 'something that it is like' to be an entity.",
        options_json: [
          "Thomas Nagel",
          "Stanislas Dehaene",
          "Giulio Tononi",
          "Patrick Butlin and Robert Long"
        ],
        correct_answer: "Thomas Nagel",
        explanation: "Paragraph A attributes the phrase 'something that it is like' to be an entity to philosopher Thomas Nagel."
      },
      {
        question_type: "matching",
        question_text: "Match the thinker(s) to their concept or proposal: Linked consciousness to a central broadcasting architecture across specialized modules.",
        options_json: [
          "Thomas Nagel",
          "Stanislas Dehaene",
          "Giulio Tononi",
          "Patrick Butlin and Robert Long"
        ],
        correct_answer: "Stanislas Dehaene",
        explanation: "Paragraph D credits neuroscientist Stanislas Dehaene with Global Workspace Theory, where unconscious modules broadcast to a central workspace."
      },
      {
        question_type: "matching",
        question_text: "Match the thinker(s) to their concept or proposal: Developed a checklist of structural features to evaluate possible AI sentience.",
        options_json: [
          "Thomas Nagel",
          "Stanislas Dehaene",
          "Giulio Tononi",
          "Patrick Butlin and Robert Long"
        ],
        correct_answer: "Patrick Butlin and Robert Long",
        explanation: "Paragraph G describes the 'indicator properties' framework proposed by Patrick Butlin and Robert Long."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose ONE WORD ONLY from the passage for your answer. Unlike the easy problems of cognition, the hard problem asks how physical brain or chip activity creates subjective ________.",
        options_json: null,
        correct_answer: "qualia",
        explanation: "Paragraph B states that the hard problem asks why physical processes 'give rise to subjective qualia.'"
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Under Integrated Information Theory, ________ hardware containing dense recurrent feedback loops could score higher on consciousness than standard chips.",
        options_json: null,
        correct_answer: "neuromorphic",
        explanation: "Paragraph E notes that 'neuromorphic hardware with dense, recurrent feedback loops might score higher' under IIT."
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for your answer. Because fluent language can mislead observers, researchers recommend checking for structural indicators rather than relying on the ________.",
        options_json: null,
        correct_answer: "Turing Test",
        explanation: "Paragraph G states that researchers evaluate structural features 'Rather than relying on a single behavioral test like the Turing Test.'"
      }
    ]
  }
];
