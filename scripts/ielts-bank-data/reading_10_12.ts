import type { IeltsReadingPassage } from "./types.ts";

export const READING_10_12: IeltsReadingPassage[] = [
  // =========================================================================
  // SET 10
  // =========================================================================
  {
    passage_group_id: "ielts-r-10-p1",
    passage_title: "The Great Library of Alexandria and the Preservation of Papyrus",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Founded during the early Ptolemaic dynasty in the third century BCE, the Great Library of Alexandria was conceived not merely as a royal archive, but as an ambitious attempt to assemble every written work in the known world. Located within the Brucheion, the palace quarter of the Egyptian port city, the institution operated alongside the Mouseion, a research complex where scholars received state stipends, free accommodation, and tax exemptions. Under the patronage of Ptolemy I Soter and his son Ptolemy II Philadelphus, royal agents scoured Mediterranean book markets, purchasing entire private collections from Athens and Rhodes to stock the expanding shelves.

Paragraph B
To accelerate acquisitions, the Ptolemaic court enforced a famously aggressive policy regarding incoming maritime traffic. Whenever a merchant vessel docked in Alexandria's harbour, customs officials searched the cargo for scrolls. Any manuscripts discovered were confiscated and carried to the library's scriptorium, where trained scribes produced rapid copies. In a calculated reversal of standard borrowing etiquette, the library retained the prized originals and returned only the freshly inked duplicates to the shipowners, who were compensated with modest fees. These confiscated texts were catalogued as "from the ships," distinguishing them from volumes purchased openly.

Paragraph C
The physical medium of this vast collection was papyrus, a writing surface manufactured from the pith of Cyperus papyrus, a sedge that flourished along the Nile Delta. Craftsmen sliced the fibrous inner stem into thin strips, laid one layer vertically and another horizontally, and pressed them together under heavy stones. Because the plant's natural sap acted as an adhesive, no external glue was required. Once dried and burnished with smooth shells, individual sheets were joined end to end with starch paste to form scrolls averaging six to ten metres in length.

Paragraph D
Although papyrus was remarkably lightweight and inexpensive to produce in Egypt, it posed formidable conservation challenges for librarians. In the humid coastal climate of Alexandria, organic fibres readily absorbed moisture from sea breezes, encouraging mould growth and attracting bookworms such as the drugstore beetle. To counteract decay, staff stored scrolls inside cedarwood chests or cylindrical clay jars, treating the interiors with cedar oil, whose pungent resin acted as an insect repellent. Rolls were also periodically unrolled, dusted, and exposed to dry air to prevent the sheets from fusing together.

Paragraph E
Managing hundreds of thousands of unindexed scrolls required a pioneering bibliographic system. Callimachus of Cyrene, a poet and scholar working at the library, compiled the Pinakes—a monumental 120-volume catalogue that organized works by genre, author biography, and opening line. Each scroll carried a small parchment tag, known as a sillybos, dangling from its wooden roller so that readers could identify the title and author without unspooling the entire text. This innovation transformed retrieval from guesswork into a systematic scholarly discipline.

Paragraph F
Contrary to popular legend, the Great Library did not vanish in a single catastrophic blaze. Modern historians recognize that its decline unfolded over several centuries through a combination of political upheaval, shrinking royal patronage, and accidental damage—most notably during Julius Caesar's siege of Alexandria in 48 BCE, when fire from burning ships spread to harbourfront warehouses. By the third century CE, economic instability and civil war had further depleted the collection, leaving behind a fractured legacy that nonetheless shaped how later civilizations organized human knowledge.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Scholars working at the Mouseion were required to pay rent for their living quarters.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that scholars at the Mouseion received state stipends, free accommodation, and tax exemptions.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Ptolemy I Soter personally travelled to Athens to negotiate the purchase of private libraries.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph A mentions that royal agents scoured Mediterranean book markets, but does not say Ptolemy I travelled to Athens himself.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Shipowners whose scrolls were seized by Alexandria customs received the original manuscripts back.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that the library retained the prized originals and returned only freshly inked duplicates to the shipowners.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Manufacturing papyrus sheets required adding animal-based glue between the layers.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C notes that the plant's natural sap acted as an adhesive, so no external glue was required.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Cedar oil was applied to storage containers to deter insects from damaging scrolls.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that containers were treated with cedar oil, whose pungent resin acted as an insect repellent.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Confiscated manuscripts were stored in the library's ______, where scribes made rapid copies.",
        options_json: null,
        correct_answer: "scriptorium",
        explanation: "Paragraph B states that confiscated manuscripts were carried to the library's scriptorium, where trained scribes produced rapid copies.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Papyrus craftsmen smoothed the dried sheets using ______ before joining them into rolls.",
        options_json: null,
        correct_answer: "smooth shells",
        explanation: "Paragraph C mentions that once dried, the sheets were burnished with smooth shells.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. In Alexandria's damp coastal air, moisture encouraged ______ to develop on stored scrolls.",
        options_json: null,
        correct_answer: "mould growth",
        explanation: "Paragraph D explains that organic fibres absorbed moisture, encouraging mould growth.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. A hanging parchment label called a ______ allowed librarians to identify a scroll without opening it.",
        options_json: null,
        correct_answer: "sillybos",
        explanation: "Paragraph E describes the small parchment tag known as a sillybos dangling from its wooden roller.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how the physical raw material of ancient Egyptian scrolls was assembled?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C details how Cyperus papyrus stems were sliced, layered, pressed, dried, and joined into scrolls.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the systematic catalogue created to help readers locate texts?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E focuses on Callimachus of Cyrene's Pinakes and the sillybos tagging system.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why were scrolls periodically unrolled and exposed to dry air by library staff?",
        options_json: [
          "To allow scribes to check for fading ink",
          "To stop the papyrus sheets from sticking together",
          "To prepare them for shipment back to Athens",
          "To remove starch paste from the wooden rollers",
        ],
        correct_answer: "To stop the papyrus sheets from sticking together",
        explanation: "Paragraph D states that rolls were unrolled, dusted, and aired to prevent the sheets from fusing together.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What does the writer conclude about the destruction of the Great Library in Paragraph F?",
        options_json: [
          "It occurred entirely during a single fire in 48 BCE.",
          "It was caused solely by Julius Caesar's deliberate orders.",
          "It happened gradually over hundreds of years due to multiple factors.",
          "It resulted from a flood that damaged harbourfront warehouses.",
        ],
        correct_answer: "It happened gradually over hundreds of years due to multiple factors.",
        explanation: "Paragraph F argues that the library's decline unfolded over several centuries through political upheaval, shrinking patronage, and accidental damage.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-10-p2",
    passage_title: "Biomimicry in High-Speed Rail and Wind Turbine Engineering",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
For much of the twentieth century, industrial aerodynamics relied on wind-tunnel trial and error, refining metallic silhouettes through incremental mathematical adjustments. In recent decades, however, engineers confronting stubborn acoustic and fluid-dynamic barriers have increasingly turned to biomimicry—the practice of adapting biological structures honed by millions of years of natural selection. Rather than copying nature's forms superficially, modern aerodynamicists extract underlying physical principles from birds, marine mammals, and insects to solve problems of drag, turbulence, and noise.

Paragraph B
One of the most celebrated breakthroughs emerged in Japan during the 1990s, when the Shinkansen bullet train network faced strict urban noise regulations. As the 500-series trains accelerated above 270 kilometres per hour into narrow mountain tunnels, they compressed the air ahead of them like a piston. Upon exiting the far portal, this pressurized wave erupted as a thunderous sonic boom audible up to 400 metres away, rattling nearby residential windows and threatening further speed increases.

Paragraph C
Eiji Nakatsu, an engineer leading the redesign and an avid birdwatcher, noticed a striking parallel in the hunting technique of the common kingfisher. When diving from air into water—two fluids of vastly different densities—the kingfisher enters with scarcely a splash, thanks to a long, tapering, wedge-shaped beak. Nakatsu's team modelled the Shinkansen's nose cone after this avian profile, elongating it to fifteen metres. The redesigned nose sliced smoothly through tunnel air, cutting aerodynamic drag by 30 percent, reducing electricity consumption by 15 percent, and eliminating the tunnel boom altogether.

Paragraph D
The same train redesign benefited from a second biological insight concerning the train's pantograph—the roof-mounted arm connecting the locomotive to overhead power lines. At high speeds, air rushing past the cylindrical support struts generated intense vortex shedding, producing a shrill whistling noise. Drawing inspiration from the serrated leading-edge feathers of owls, which break large air eddies into tiny, silent micro-turbulences during nocturnal flight, engineers carved subtle serrations onto the pantograph's edges. Wind-tunnel measurements confirmed that these notches dampened acoustic emissions enough to satisfy Japan's stringent environmental standards.

Paragraph E
A comparable shift has transformed wind turbine blade design, where efficiency losses often stem from aerodynamic stall—a condition in which airflow separates from the blade surface at steep angles, reducing lift and increasing vibration. Marine biologist Frank Fish observed that humpback whales, despite weighing over thirty tonnes, execute remarkably tight underwater turns while hunting krill. Looking closely at their pectoral flippers, he identified rows of rounded bumps, known as tubercles, along the leading edge.

Paragraph F
Wind-tunnel experiments conducted by Fish and aerospace engineers revealed that tubercles channel incoming fluid into organized streams between the bumps, creating swirling vortices that keep airflow attached to the wing surface even at extreme angles. When applied to commercial wind turbine blades, scalloped leading edges delayed stall onset by up to 40 percent, boosted annual power output in gusty, variable winds, and lowered structural fatigue. Manufacturers found that retrofitting existing blades with tubercle profiles was especially valuable in inland sites where wind direction shifts unpredictably.

Paragraph G
Despite these successes, practitioners caution that biological analogies cannot be transferred blindly into industrial hardware. Living organisms operate at specific Reynolds numbers—a dimensionless ratio comparing inertial forces to viscous forces—and structures optimized for a 40-gram kingfisher or a swimming whale do not always scale linearly to multi-tonne steel vehicles or sixty-metre composite blades. Consequently, successful biomimetic engineering demands rigorous computational fluid dynamics modelling alongside biological observation, ensuring that nature's designs are translated rather than merely imitated.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains why engineers had to reduce noise generated by a train's roof-mounted electrical connector?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D describes vortex shedding on the Shinkansen's pantograph and how owl-feather serrations reduced its whistling noise.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines the physical cause of the loud booms produced when bullet trains left tunnels?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B explains that trains compressed air ahead of them like a piston inside tunnels, creating a sonic boom upon exit.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph discusses the limitations of directly scaling biological shapes up to industrial machinery?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G warns that Reynolds numbers differ between small organisms and large machines, so shapes do not scale linearly.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes how whale flippers inspired a solution to airflow separation on turbines?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F explains how tubercle profiles from humpback whales keep airflow attached to turbine blades and delay stall.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The Shinkansen's redesigned nose cone lowered both air resistance and energy use.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that the elongated nose cut aerodynamic drag by 30 percent and reduced electricity consumption by 15 percent.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Owl-inspired serrations on the pantograph completely eliminated all wind noise from the train.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D says the notches dampened acoustic emissions enough to satisfy environmental standards, not that they eliminated all wind noise.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Frank Fish first noticed tubercles on humpback whales while studying museum skeletons.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E states that Frank Fish observed humpback whales turning while hunting krill and identified tubercles, but does not mention museum skeletons.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Turbine blades with scalloped leading edges are particularly useful where wind conditions fluctuate.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph F notes that tubercle profiles boosted output in gusty, variable winds and were especially valuable in inland sites with unpredictable wind direction.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. When bullet trains entered narrow tunnels at high speed, they pushed air forward like a ______.",
        options_json: null,
        correct_answer: "piston",
        explanation: "Paragraph B states that the trains compressed the air ahead of them like a piston.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Owl feathers break large air currents into quiet ______.",
        options_json: null,
        correct_answer: "micro-turbulences",
        explanation: "Paragraph D explains that owl feathers break large air eddies into tiny, silent micro-turbulences.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. The rounded bumps along a humpback whale's flipper are called ______.",
        options_json: null,
        correct_answer: "tubercles",
        explanation: "Paragraph E identifies the rows of rounded bumps along the leading edge as tubercles.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why did Eiji Nakatsu study the common kingfisher when redesigning the Shinkansen?",
        options_json: [
          "Its wings fold tightly to resist strong coastal gusts.",
          "Its beak transitions smoothly between media of different densities.",
          "Its feathers absorb acoustic vibrations during rapid dives.",
          "Its tail acts as a brake before entering shallow water.",
        ],
        correct_answer: "Its beak transitions smoothly between media of different densities.",
        explanation: "Paragraph C notes that the kingfisher dives from air into water—two fluids of vastly different densities—with scarcely a splash due to its wedge-shaped beak.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph G, what must engineers combine with biological observation to achieve effective biomimicry?",
        options_json: [
          "Larger wind tunnels capable of testing full-size whales",
          "Stronger composite alloys that mimic bone density",
          "Computational fluid dynamics modelling",
          "Field trials conducted exclusively in coastal environments",
        ],
        correct_answer: "Computational fluid dynamics modelling",
        explanation: "Paragraph G concludes that successful biomimetic engineering demands rigorous computational fluid dynamics modelling alongside biological observation.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-10-p3",
    passage_title: "The Economics of Attention in Digital Platforms",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
In 1971, Nobel laureate Herbert A. Simon observed that an abundance of information creates a corresponding poverty of attention. Writing long before the rise of smartphones, Simon recognized that human cognitive bandwidth is finite: as data proliferates, the scarce economic resource shifts from content production to the capacity of audiences to process it. Half a century later, his insight forms the bedrock of the digital economy, where major platforms offer zero-price services—search engines, social feeds, and video streams—in exchange for continuous access to user attention.

Paragraph B
This exchange operates through two-sided markets. On one side, consumers receive entertainment, social connection, or utility without paying a monetary fee; on the other, advertisers bid in real-time auctions for fractions of a second of those users' visual focus. Because platform revenues scale directly with the duration and frequency of engagement, interface architecture is rarely neutral. Design teams employ variable-ratio reinforcement schedules—such as infinite scroll, autoplay queues, and unpredictable notification badges—to keep users returning. Behavioural economists note that these mechanisms exploit human sensitivity to novelty, blurring the boundary between voluntary leisure and habitual compulsion.

Paragraph C
To maximize the value of ad inventory, platforms invest heavily in algorithmic curation. Machine-learning models ingest vast behavioural datasets—dwell time, cursor hesitations, scroll velocity, and midnight viewing patterns—to infer latent preferences. Crucially, research on recommendation engines indicates that content evoking high-arousal emotions, particularly moral outrage or anxiety, generates higher click-through rates than calm, nuanced analysis. Consequently, engagement-optimizing algorithms may inadvertently amplify polarizing material, not out of ideological bias, but because emotional friction sustains attention more reliably than consensus.

Paragraph D
Yet the economic consequences of this model extend beyond individual distraction. Economists Erik Brynjolfsson and Avinash Collis have argued that conventional national accounting metrics, such as Gross Domestic Product, struggle to capture the consumer surplus generated by free digital goods. Using large-scale choice experiments—asking users how much money they would demand to give up search engines or digital maps for a year—they estimated that unpaid digital services contribute hundreds of billions of dollars in unmeasured welfare. From this perspective, the attention economy delivers genuine material value that traditional price-based statistics overlook.

Paragraph E
Critics counter, however, that choice-experiment valuations conflate genuine utility with lock-in effects and network externalities. When an entire professional or social circle coordinates on a single messaging application, an individual's reluctance to abandon it reflects the high switching cost of social isolation rather than pure satisfaction with the product. Moreover, prolonged exposure to fragmented digital stimuli carries documented cognitive costs: laboratory studies demonstrate that even the passive presence of a smartphone on a desk reduces available working-memory capacity, a phenomenon psychologists term "brain drain."

Paragraph F
In response to rising scrutiny, several technology firms have introduced "digital wellbeing" dashboards, screen-time reminders, and grayscale modes. Critics dismiss these tools as cosmetic gestures, pointing out a fundamental incentive mismatch: a firm whose quarterly valuation depends on daily active minutes cannot aggressively discourage engagement without penalizing its own shareholders. As legal scholar Tim Wu has contended, meaningful reform may require decoupling platform revenue from surveillance-based advertising altogether, perhaps through subscription tiers, public-interest digital utilities, or stricter limits on behavioural profiling.

Paragraph G
Emerging regulatory frameworks are beginning to test this thesis. The European Union's Digital Services Act, for instance, restricts targeted advertising based on sensitive personal data and prohibits "dark patterns"—deceptive interface designs that nudge users into unintended consent. Meanwhile, competition authorities increasingly treat attention as a relevant market dimension in antitrust reviews, arguing that a zero-price platform can still exercise monopoly power if it degrades privacy or floods feeds with ads without losing users.

Paragraph H
Ultimately, the economics of attention forces society to confront a classic collective-action dilemma. Individual users may genuinely prefer deeper reading, uninterrupted work, and calmer public discourse, yet in the moment-to-moment competition for cognitive space, frictionless algorithmic feeds consistently outcompete slower, more demanding alternatives. Whether market competition, subscription models, or statutory guardrails can realign digital incentives with human flourishing remains one of the defining policy questions of the twenty-first century.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Herbert A. Simon predicted that an oversupply of information would make human attention more valuable.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states Simon observed that an abundance of information creates a poverty of attention, shifting the scarce resource to audience processing capacity.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Recommendation algorithms promote divisive content primarily because engineers program them with political preferences.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C explains that algorithms amplify polarizing material not out of ideological bias, but because emotional friction sustains attention more reliably.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Traditional GDP figures fully reflect the economic benefit consumers receive from free online maps and search tools.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D states that conventional metrics like GDP struggle to capture the consumer surplus generated by free digital goods.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Brynjolfsson and Collis conducted their choice experiments exclusively among university students in the United States.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D mentions their large-scale choice experiments, but provides no information about the demographic or geographic makeup of participants.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Simply having a smartphone visible nearby can impair a person's cognitive performance.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph E cites laboratory studies showing that even the passive presence of a smartphone on a desk reduces available working-memory capacity.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why users might hesitate to leave a platform even if they are dissatisfied with it?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E discusses lock-in effects and network externalities, noting that reluctance to abandon an app can reflect the high switching cost of social isolation.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes new legal measures aimed at curbing manipulative interface design and data-driven ads?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G details the EU's Digital Services Act restricting sensitive-data targeting and prohibiting dark patterns.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph argues that self-regulation by ad-funded platforms faces a built-in financial contradiction?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F highlights the incentive mismatch between digital wellbeing tools and a firm's dependence on daily active minutes.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Platforms operate as ______ in which free user services are funded by advertisers bidding for attention.",
        options_json: null,
        correct_answer: "two-sided markets",
        explanation: "Paragraph B states that this exchange operates through two-sided markets.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Algorithms track subtle user behaviours, including ______ and scroll velocity, to predict interests.",
        options_json: null,
        correct_answer: "dwell time",
        explanation: "Paragraph C lists dwell time, cursor hesitations, scroll velocity, and midnight viewing patterns as behavioural datasets.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. The European Union's Digital Services Act bans manipulative layouts known as ______.",
        options_json: null,
        correct_answer: "dark patterns",
        explanation: "Paragraph G notes that the Digital Services Act prohibits 'dark patterns'—deceptive interface designs.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why do interface designers use infinite scroll and unpredictable notification badges according to Paragraph B?",
        options_json: [
          "To help users locate archived messages more efficiently",
          "To reduce the server costs of loading separate web pages",
          "To leverage human sensitivity to novelty and sustain engagement",
          "To comply with international accessibility guidelines",
        ],
        correct_answer: "To leverage human sensitivity to novelty and sustain engagement",
        explanation: "Paragraph B explains that variable-ratio reinforcement schedules exploit human sensitivity to novelty to keep users returning.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What view do competition authorities increasingly take regarding zero-price digital platforms in Paragraph G?",
        options_json: [
          "Free services cannot violate antitrust law because consumers pay nothing.",
          "Monopoly power can still exist if a platform erodes privacy without losing users.",
          "Antitrust reviews should focus exclusively on subscription-based software.",
          "Advertising auctions automatically prevent any single firm from dominating.",
        ],
        correct_answer: "Monopoly power can still exist if a platform erodes privacy without losing users.",
        explanation: "Paragraph G states that competition authorities argue a zero-price platform can still exercise monopoly power if it degrades privacy or floods feeds with ads without losing users.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is the central dilemma described in Paragraph H?",
        options_json: [
          "Users want high-speed internet but refuse to pay for infrastructure.",
          "Governments lack the technical staff needed to audit machine-learning code.",
          "Algorithmic feeds consistently beat slower, deeper activities in real-time competition for attention.",
          "Older generations prefer print media while younger users reject text altogether.",
        ],
        correct_answer: "Algorithmic feeds consistently beat slower, deeper activities in real-time competition for attention.",
        explanation: "Paragraph H states that while users may prefer deeper reading and calmer discourse, frictionless algorithmic feeds consistently outcompete slower alternatives.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 11
  // =========================================================================
  {
    passage_group_id: "ielts-r-11-p1",
    passage_title: "The Evolution of Cold-Chain Refrigeration",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Before the nineteenth century, the global trade in perishable food was sharply constrained by geography and climate. Meat, dairy, and fresh fruit spoiled rapidly in warm weather, forcing urban populations to rely on local harvests or preservation methods such as salting, smoking, and pickling. Wealthy households in northern cities occasionally stored winter ice in subterranean stone icehouses insulated with straw, yet long-distance transport of chilled provisions remained practically impossible. That limitation began to crumble in 1806, when Boston entrepreneur Frederic Tudor shipped 130 tonnes of pond ice packed in sawdust to the Caribbean island of Martinique.

Paragraph B
Although Tudor's first voyage ended in financial loss because Martinique lacked proper storage depots, he soon refined his insulation techniques and established insulated icehouses across tropical ports. By the 1830s, New England's natural-ice industry had expanded as far as Calcutta and Bombay, demonstrating that frozen water could survive equatorial sea crossings. Nevertheless, natural ice carried serious drawbacks: harvests depended on severe winter freezes, and meltwater contaminated by pond sediment posed public health concerns as cities grew denser.

Paragraph C
The shift from harvested ice to mechanical cooling relied on thermodynamics rather than weather. In 1834, American inventor Jacob Perkins patented the first practical vapour-compression refrigerator, using volatile ether circulating through closed copper coils to absorb heat. Two decades later, Scottish-born Australian journalist James Harrison adapted this principle to build commercial ice-making machines for breweries and meatpackers in Geelong. Mechanical refrigeration severed food preservation from seasonal frosts, allowing factories to generate consistent sub-zero temperatures year-round.

Paragraph D
Maritime commerce experienced a decisive breakthrough in 1877, when the French steamship Frigorifique carried chilled beef from Buenos Aires to Rouen, proving that transoceanic meat exports were viable. Only three years later, the British vessel Strathleven delivered forty tonnes of frozen Australian beef and mutton to London, with the cargo arriving in pristine condition after a sixty-day voyage. This achievement transformed agricultural economies in Argentina, Australia, and New Zealand, turning distant pastures into reliable suppliers for Europe's burgeoning industrial cities.

Paragraph E
To maintain unbroken thermal stability from farm to kitchen—a network now called the cold chain—engineers had to standardize every link in transit. In the early twentieth century, refrigerated railway cars cooled by salt-and-ice bunkers gave way to diesel-powered mechanical reefers, and later to intermodal shipping containers equipped with digital thermostats. Today, specialized cold-storage warehouses use automated cranes and air-curtain doors to prevent warm outside air from entering during loading.

Paragraph F
Beyond food security, modern cold chains underpin global healthcare. Vaccines, insulin, and monoclonal antibodies lose potency rapidly if exposed to temperatures outside narrow ranges, typically between two and eight degrees Celsius. During recent global immunization campaigns, ultra-low-temperature freezers capable of maintaining minus seventy degrees Celsius became essential infrastructure, while solar-powered vaccine refrigerators enabled clinics in off-grid rural regions to administer life-saving doses without relying on diesel generators.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Frederic Tudor's 1806 shipment of ice to Martinique immediately generated a substantial profit.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that Tudor's first voyage ended in financial loss because Martinique lacked proper storage depots.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Natural ice harvested from New England ponds was sometimes polluted with sediment.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B notes that meltwater contaminated by pond sediment posed public health concerns.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Jacob Perkins personally partnered with James Harrison to sell refrigerators in Australia.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C mentions that Perkins patented his device in 1834 and Harrison adapted the principle two decades later, without stating they partnered.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The steamship Strathleven successfully transported frozen meat from Australia to London in 1880.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that three years after 1877 (i.e., 1880), the Strathleven delivered forty tonnes of frozen Australian beef and mutton to London.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "All vaccines require storage at minus seventy degrees Celsius to remain effective.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph F explains that vaccines and insulin typically require two to eight degrees Celsius, while ultra-low freezers were needed for specific campaigns.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. In 1806, Frederic Tudor insulated his pond ice cargo with ______ for the voyage to the Caribbean.",
        options_json: null,
        correct_answer: "sawdust",
        explanation: "Paragraph A states that Tudor shipped 130 tonnes of pond ice packed in sawdust.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Jacob Perkins's 1834 refrigerator relied on ______ moving through copper coils to remove heat.",
        options_json: null,
        correct_answer: "volatile ether",
        explanation: "Paragraph C describes Perkins using volatile ether circulating through closed copper coils.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Modern cold-storage facilities use ______ to block warm air when goods are moved inside.",
        options_json: null,
        correct_answer: "air-curtain doors",
        explanation: "Paragraph E notes that cold-storage warehouses use automated cranes and air-curtain doors to prevent warm air from entering.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Remote clinics without electricity grids can store vaccines using ______.",
        options_json: null,
        correct_answer: "solar-powered",
        explanation: "Paragraph F mentions solar-powered vaccine refrigerators enabling clinics in off-grid rural regions to store doses.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the earliest mechanical cooling machines used in industry?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C covers Jacob Perkins's 1834 patent and James Harrison's commercial ice-making machines for breweries and meatpackers.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how refrigerated sea transport reshaped farming economies in the Southern Hemisphere?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D describes the Frigorifique and Strathleven voyages and how they transformed agricultural economies in Argentina, Australia, and New Zealand.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What major weakness of the natural-ice trade is highlighted in Paragraph B?",
        options_json: [
          "Sawdust insulation caused frequent fires aboard wooden ships.",
          "Ice harvests were unreliable because they depended on harsh winters.",
          "Tropical ports refused to allow American vessels to dock.",
          "Brewers preferred salted provisions over chilled beverages.",
        ],
        correct_answer: "Ice harvests were unreliable because they depended on harsh winters.",
        explanation: "Paragraph B states that natural ice harvests depended on severe winter freezes, alongside contamination concerns.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why did refrigerated railway cars eventually replace salt-and-ice bunkers according to Paragraph E?",
        options_json: [
          "Diesel-powered mechanical reefers provided standardized, unbroken cooling.",
          "Salt supplies became too expensive to mine in North America.",
          "Automated cranes could not lift wooden ice bunkers.",
          "Rail companies banned the transport of fresh meat.",
        ],
        correct_answer: "Diesel-powered mechanical reefers provided standardized, unbroken cooling.",
        explanation: "Paragraph E explains that maintaining unbroken thermal stability led engineers to replace salt-and-ice bunkers with diesel-powered mechanical reefers and thermostatted containers.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-11-p2",
    passage_title: "Coral Reef Restoration and Assisted Evolution",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Although coral reefs occupy less than one percent of the ocean floor, they shelter roughly a quarter of all known marine species and buffer tropical coastlines against storm surges. Yet these intricate ecosystems are acutely vulnerable to anthropogenic warming. When sea surface temperatures rise just one to two degrees Celsius above seasonal maxima for several weeks, corals expel the photosynthetic algae—known as Symbiodiniaceae—that live within their tissues and supply up to ninety percent of their energy. Stripped of both colour and nourishment, the bleached coral skeletons face starvation and death if thermal stress persists.

Paragraph B
For decades, marine conservationists relied primarily on passive protection, establishing marine protected areas and restricting destructive fishing practices. While local stewardship reduces chronic stressors such as overfishing and agricultural runoff, it cannot shield reefs from global marine heatwaves. Faced with projections that severe bleaching could become an annual event on most reefs by mid-century, a growing cohort of reef scientists has embraced active restoration—intervening directly to rebuild damaged habitats and accelerate coral adaptation.

Paragraph C
The most widespread restoration method is coral gardening, pioneered in the Caribbean and Indo-Pacific. Divers collect small fragments from healthy donor colonies or "corals of opportunity" snapped off by storms, suspend them on underwater nurseries—often PVC trees or mesh tables—and allow them to grow in predator-free water. Once the nubbins reach sufficient size, teams transplant them onto degraded reef substrates using marine epoxy or specialized clips. While coral gardening has successfully repopulated localized reefs, critics note that transplanted clones often share the parent colony's thermal sensitivity, leaving restored patches vulnerable to the very next heatwave.

Paragraph D
To overcome that bottleneck, researchers led by Madeleine van Oppen and Ruth Gates proposed "assisted evolution"—deliberately enhancing coral resilience through biological interventions rather than waiting for slow natural selection. One strategy, known as assisted gene flow, involves cross-breeding heat-tolerant corals from naturally warm waters, such as the Persian Gulf or northern Red Sea, with populations from cooler reefs. Laboratory trials demonstrate that hybrid larvae produced from these crosses frequently inherit superior thermal tolerance, surviving temperature spikes that kill purebred local offspring.

Paragraph E
A second avenue targets the coral microbiome rather than the animal host itself. Just as gut bacteria influence human health, diverse communities of microbes and Symbiodiniaceae algae residing in coral mucus and tissue regulate stress responses. Scientists have begun isolating heat-adapted algal strains and beneficial probiotic bacteria, then inoculating juvenile corals prior to outplanting. In controlled tank experiments, corals treated with customized probiotic cocktails exhibited markedly lower bleaching rates and faster tissue recovery when subjected to simulated heat stress.

Paragraph F
Even more ambitious is microfragmentation, a technique developed accidentally when biologist David Vaughan shattered a slow-growing boulder coral and observed the tiny pieces healing forty times faster than intact colonies. By slicing massive reef-building species into centimetre-sized fragments, nurseries can grow large calcareous structures in months rather than decades. When genetically identical microfragments are arranged closely on a dead reef, they fuse together into a single mature colony capable of sexual reproduction within two years.

Paragraph G
Nevertheless, active restoration remains expensive, labour-intensive, and spatially limited compared with the vast scale of reef degradation—hundreds of square kilometres versus the few hectares typically replanted each year. Moreover, ecologists warn that introducing non-native algal strains or translocating corals across ocean basins risks spreading pathogens or disrupting local genetic adaptations. Consequently, most reef scientists stress that assisted evolution is merely a bridge to buy time for coral biodiversity; without rapid global reductions in greenhouse gas emissions, no restoration toolkit can secure the long-term survival of tropical reefs.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains how breaking slow-growing corals into tiny pieces unexpectedly speeds up their growth?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F describes David Vaughan's discovery of microfragmentation, where tiny pieces heal forty times faster than intact colonies.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the biological relationship between corals and the algae living inside them?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph A",
        explanation: "Paragraph A explains that Symbiodiniaceae algae live within coral tissues and supply up to ninety percent of their energy, and are expelled during warming.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines the ecological risks and financial limits of active reef interventions?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G discusses high costs, limited spatial scale, and risks of spreading pathogens or disrupting local adaptations.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how beneficial bacteria and heat-adapted algae are used to prepare young corals for warming?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E details inoculating juvenile corals with heat-adapted algal strains and probiotic bacteria.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Marine protected areas can fully protect coral reefs from rising global ocean temperatures.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that while local stewardship reduces chronic stressors, it cannot shield reefs from global marine heatwaves.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Corals grown from fragments in underwater nurseries are often just as sensitive to heat as their parent colonies.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C notes that transplanted clones often share the parent colony's thermal sensitivity, leaving them vulnerable to the next heatwave.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Madeleine van Oppen and Ruth Gates conducted their first cross-breeding trials in the Caribbean Sea.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D mentions van Oppen and Gates proposing assisted evolution and using corals from the Persian Gulf or Red Sea, but does not state where their first trials took place.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Closely spaced microfragments from the same genetic colony can merge into a reproducing coral within two years.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph F explains that genetically identical microfragments arranged closely fuse into a single mature colony capable of sexual reproduction within two years.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Coral gardening nurseries often suspend fragments on PVC trees or ______ in water free from predators.",
        options_json: null,
        correct_answer: "mesh tables",
        explanation: "Paragraph C states that fragments are suspended on underwater nurseries—often PVC trees or mesh tables.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Cross-breeding corals from warm regions with cooler-water populations is a form of assisted ______.",
        options_json: null,
        correct_answer: "gene flow",
        explanation: "Paragraph D refers to this strategy as assisted gene flow, where heat-tolerant corals are cross-bred with cooler-water populations.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Young corals treated with ______ showed lower bleaching rates during simulated heatwaves.",
        options_json: null,
        correct_answer: "probiotic cocktails",
        explanation: "Paragraph E states that corals treated with customized probiotic cocktails exhibited markedly lower bleaching rates.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do bleached corals frequently die if warm ocean conditions continue?",
        options_json: [
          "They are unable to attach to rocky substrates without algal glue.",
          "They lose the symbiotic algae that provide most of their energy.",
          "Predatory fish are attracted to the bright white colour of their skeletons.",
          "PVC nursery frames dissolve in elevated water temperatures.",
        ],
        correct_answer: "They lose the symbiotic algae that provide most of their energy.",
        explanation: "Paragraph A explains that corals expel Symbiodiniaceae algae, which supply up to ninety percent of their energy, leaving them facing starvation.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the main conclusion of Paragraph G regarding assisted evolution?",
        options_json: [
          "It can replace the need to reduce carbon emissions if scaled up globally.",
          "It is currently cheaper than establishing marine protected areas.",
          "It serves as a temporary measure that still depends on cutting greenhouse gases.",
          "It should be abandoned because microfragmentation is already sufficient.",
        ],
        correct_answer: "It serves as a temporary measure that still depends on cutting greenhouse gases.",
        explanation: "Paragraph G states that assisted evolution is merely a bridge to buy time and cannot secure reef survival without rapid global reductions in greenhouse gas emissions.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-11-p3",
    passage_title: "Sleep Architecture and Memory Consolidation",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
For centuries, sleep was viewed as a passive state of neural dormancy, a biological pause button during which the brain simply rested from waking exertion. That assumption collapsed in 1953 when Eugene Aserinsky and Nathaniel Kleitman discovered rapid eye movement (REM) sleep, revealing that the sleeping brain cycles through distinct, highly orchestrated electrophysiological states. Today, neuroscientists divide human sleep into non-rapid eye movement (NREM) stages—N1, N2, and deep slow-wave sleep N3—followed by REM sleep, repeating in roughly ninety-minute cycles throughout the night. Rather than merely conserving energy, this intricate architecture performs essential maintenance on newly formed memories.

Paragraph B
Memory consolidation—the process by which fragile, newly encoded experiences are stabilized into enduring neural representations—relies heavily on dialogue between two brain structures: the hippocampus and the neocortex. During waking hours, the hippocampus rapidly records episodic events, acting as a temporary, high-capacity buffer. However, because hippocampal circuits have limited long-term storage and risk overwriting older traces, information must be gradually transferred and integrated into distributed neocortical networks. Neuroimaging and electroencephalography (EEG) studies demonstrate that this transfer occurs predominantly during sleep, when external sensory interference is minimized.

Paragraph C
According to the active systems consolidation hypothesis, deep slow-wave sleep (N3) is the primary engine of declarative memory stabilization—memories for facts, vocabulary, and personal events. During N3, cortical neurons fire in synchronized, high-amplitude waves known as slow oscillations, alternating between states of widespread excitation and silence at roughly one hertz. Nested precisely within the upward peaks of these slow oscillations are sleep spindles—brief bursts of 11-to-16-hertz activity generated by the thalamus—which in turn coordinate ultra-fast hippocampal "sharp-wave ripples." This triple-coupled rhythm acts like a neural courier, repeatedly replaying daytime firing patterns at compressed speeds to strengthen synaptic connections in the neocortex.

Paragraph D
Experimental manipulation confirms that this oscillatory coupling is causal rather than merely correlational. In a landmark study by Jan Born and colleagues, participants learned word pairs before sleeping while researchers applied gentle acoustic clicks timed precisely to the upward phase of their slow oscillations. Compared with nights of sham stimulation, phase-locked auditory cues amplified slow-wave activity, boosted spindle synchronization, and significantly improved morning recall. Conversely, selectively disrupting N3 sleep—even while leaving total sleep duration intact—impairs factual retention, underscoring the specificity of slow-wave rhythms.

Paragraph E
Whereas slow-wave sleep dominates the first half of the night and fortifies declarative facts, REM sleep lengthens toward dawn and appears specialized for procedural skills, emotional processing, and creative abstraction. During REM, the brain's acetylcholine levels surge above waking concentrations while noradrenaline—a neurotransmitter associated with stress and vigilance—drops to near zero. Neuroscientist Matthew Walker has proposed that this unique neurochemical milieu allows the brain to reactivate emotionally charged memories in a calm, noradrenaline-free environment, stripping away visceral distress while preserving the informational core of the experience.

Paragraph F
Furthermore, REM sleep fosters associative integration across seemingly unrelated concepts. In experiments using the Remote Associates Test—where participants must find a single word linking three disparate cues—subjects awakened from REM sleep solved significantly more puzzles than those awakened from NREM sleep or kept awake. Researchers attribute this insight advantage to reduced prefrontal executive inhibition during REM, which permits weaker, distant semantic associations in the cortex to activate simultaneously and form novel connections.

Paragraph G
Alongside strengthening select synapses, sleep also prevents neural circuits from becoming saturated. The synaptic homeostasis hypothesis, formulated by Giulio Tononi and Chiara Cirelli, posits that waking learning causes a net increase in synaptic strength across the brain, consuming substantial metabolic energy and space. During slow-wave sleep, global synaptic downscaling occurs: weaker, unreinforced connections are pruned away, while the strongest, most behaviourally relevant synapses survive relatively intact. This selective renormalization restores cellular energy balance and prepares the brain to encode fresh information the following day.

Paragraph H
Understanding sleep architecture has profound implications for education, clinical psychiatry, and public health. Chronic sleep restriction—common among shift workers and adolescents facing early school bells—disproportionately truncates the final, REM-rich cycles of the morning, impairing emotional regulation and complex problem-solving. Meanwhile, age-related declines in slow-wave oscillations and sleep spindles correlate closely with reduced memory retention in older adults. Far from being an expendable luxury, preserving uninterrupted, multi-stage sleep is indispensable for lifelong cognitive resilience.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Aserinsky and Kleitman's 1953 discovery showed that the brain remains uniformly inactive during sleep.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that their discovery of REM sleep collapsed the assumption of neural dormancy, revealing distinct, highly orchestrated electrophysiological states.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "The hippocampus stores all episodic memories permanently without needing other brain regions.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that the hippocampus acts as a temporary buffer with limited long-term storage, so information must be transferred to neocortical networks.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Sleep spindles originate in the thalamus and help coordinate hippocampal ripples during N3 sleep.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that sleep spindles are generated by the thalamus and coordinate ultra-fast hippocampal sharp-wave ripples.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Jan Born's acoustic stimulation experiment was replicated across five different European sleep laboratories.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D describes Jan Born's study using acoustic clicks, but does not mention replication across five European laboratories.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Cutting total sleep short in the morning tends to reduce REM sleep more than early-night slow-wave sleep.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph E notes REM lengthens toward dawn, and Paragraph H states that chronic sleep restriction disproportionately truncates the final, REM-rich cycles of the morning.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how sleep reduces overall synaptic weight to save energy and prevent overload?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G outlines the synaptic homeostasis hypothesis, explaining global synaptic downscaling and pruning during slow-wave sleep.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes experimental evidence proving that enhancing slow oscillations directly improves memory recall?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D details Jan Born's acoustic click experiment showing that phase-locked cues boosted slow waves and improved morning recall.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph links reduced prefrontal control during REM sleep to creative problem-solving?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F cites the Remote Associates Test and attributes REM's insight advantage to reduced prefrontal executive inhibition.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. During deep slow-wave sleep, cortical neurons produce synchronized waves called ______.",
        options_json: null,
        correct_answer: "slow oscillations",
        explanation: "Paragraph C states that cortical neurons fire in synchronized, high-amplitude waves known as slow oscillations.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. During REM sleep, levels of the stress-related chemical ______ fall almost to zero.",
        options_json: null,
        correct_answer: "noradrenaline",
        explanation: "Paragraph E states that noradrenaline—a neurotransmitter associated with stress and vigilance—drops to near zero during REM.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. In older adults, weaker slow waves and spindles are linked to lower ______.",
        options_json: null,
        correct_answer: "memory retention",
        explanation: "Paragraph H states that age-related declines in slow-wave oscillations and spindles correlate closely with reduced memory retention.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What role does the hippocampus play during waking hours according to Paragraph B?",
        options_json: [
          "It permanently stores all sensory impressions in the neocortex.",
          "It acts as a short-term buffer that rapidly records episodic experiences.",
          "It blocks external sensory signals so the neocortex can rest.",
          "It generates acetylcholine to suppress emotional distress.",
        ],
        correct_answer: "It acts as a short-term buffer that rapidly records episodic experiences.",
        explanation: "Paragraph B states that during waking hours, the hippocampus rapidly records episodic events, acting as a temporary, high-capacity buffer.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to Matthew Walker in Paragraph E, how does REM sleep help process upsetting memories?",
        options_json: [
          "By erasing the factual details of traumatic events completely",
          "By replaying them in a neurochemical state free of noradrenaline",
          "By transferring them back into the hippocampus for permanent storage",
          "By increasing prefrontal inhibition to block emotional associations",
        ],
        correct_answer: "By replaying them in a neurochemical state free of noradrenaline",
        explanation: "Paragraph E explains that REM allows the brain to reactivate emotionally charged memories in a calm, noradrenaline-free environment, stripping away visceral distress.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What happens during global synaptic downscaling in Paragraph G?",
        options_json: [
          "All daytime memories are deleted to make room for REM dreaming.",
          "Stronger, relevant synapses are preserved while weaker ones are pruned.",
          "The thalamus stops producing sleep spindles altogether.",
          "Cortical neurons increase their energy consumption during N3 sleep.",
        ],
        correct_answer: "Stronger, relevant synapses are preserved while weaker ones are pruned.",
        explanation: "Paragraph G states that weaker, unreinforced connections are pruned away, while the strongest, most behaviourally relevant synapses survive relatively intact.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 12
  // =========================================================================
  {
    passage_group_id: "ielts-r-12-p1",
    passage_title: "The Qanat Irrigation Systems of Central Asia",
    part_number: 1,
    difficulty: "medium",
    passage_text: `Paragraph A
Across the arid piedmont plains of Central Asia and the Iranian plateau, annual rainfall rarely exceeds two hundred millimetres, yet oasis cities such as Samarkand, Bukhara, and Turpan sustained dense populations and lush orchards for millennia. Their survival depended on an ingenious subterranean hydraulic technology known locally as the qanat or kariz. Rather than pumping groundwater upward or diverting volatile surface rivers, a qanat taps a mountain aquifer and guides water gently downhill through a slightly sloped underground tunnel until it emerges at agricultural fields miles away.

Paragraph B
Constructing a qanat required exceptional surveying skill without modern optical instruments. Master builders, called muqannis, first identified a reliable water-bearing layer—the "mother well"—at the foot of an alluvial fan where snowmelt percolated into gravel beds. Using simple plumb lines, water levels, and ropes, they calculated the exact gradient between the aquifer and the target village. If the slope were too steep, rushing water would erode the tunnel walls and cause a collapse; if too shallow, silt would settle and choke the flow. Consequently, tunnels were engineered at a precise incline of roughly one to two metres per kilometre.

Paragraph C
Once the alignment was staked across the desert surface, excavation teams dug a line of vertical access shafts spaced every twenty to thirty metres. These shafts served three purposes: removing excavated rubble in leather buckets, supplying fresh air to miners working deep underground, and providing entry points for future maintenance. From the surface, an ancient qanat resembles a straight row of crater-like mounds—the spoil heaps left around each shaft opening—stretching for kilometres across otherwise barren steppe.

Paragraph D
Because the main conduit runs metres beneath the scorching desert floor, the qanat system achieves remarkable thermal and evaporative efficiency. Open surface canals in Central Asia can lose more than half their volume to evaporation during summer heatwaves, while also concentrating dissolved salts in the soil. By shielding water from wind and solar radiation, underground channels deliver cool, mineral-balanced water year-round. In Turpan, where summer temperatures routinely exceed forty degrees Celsius, kariz networks sustained vineyards and melon farms without mechanical pumps or fossil fuels.

Paragraph E
Beyond engineering, qanats functioned as social institutions governed by strict customary law. Excavating a ten-kilometre tunnel could occupy a crew for several years, requiring pooled capital from landowners or municipal guilds. Once operational, water rights were allocated by time rather than volume, measured with a copper water clock—a perforated bowl floating in a basin that sank at fixed intervals. Specialized water bailiffs, known as mirabs, supervised seasonal cleaning, mediated disputes between upstream and downstream farmers, and ensured that every household received its allotted share of irrigation minutes.

Paragraph F
During the twentieth century, the rapid spread of diesel and electric tube wells led to the abandonment of thousands of traditional qanats. Motorized pumps offered immediate convenience, yet their unregulated extraction lowered regional water tables, drying up shallow mother wells and triggering land subsidence. Today, hydrologists and heritage organizations in Uzbekistan, Kazakhstan, and western China are rehabilitating surviving kariz channels, recognizing that gravity-fed subterranean irrigation remains one of the most climate-resilient water management systems ever devised.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Qanats rely on mechanical pumps to lift water from deep mountain aquifers to the surface.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that rather than pumping groundwater upward, a qanat guides water gently downhill through a slightly sloped underground tunnel.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Building a qanat with an overly steep gradient risked damaging the tunnel through erosion.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B explains that if the slope were too steep, rushing water would erode the tunnel walls and cause a collapse.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Muqannis were trained in specialized royal academies in Samarkand.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph B identifies master builders as muqannis and describes their surveying tools, but gives no information about where they were trained.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Underground qanat tunnels lose significantly less water to summer evaporation than open canals.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D contrasts open surface canals, which can lose over half their volume to evaporation, with underground channels that shield water from wind and solar radiation.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "In traditional qanat communities, water shares were distributed according to the number of litres each farm used.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E states that water rights were allocated by time rather than volume, measured with a copper water clock.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Master builders began by locating a dependable aquifer called the ______ at the base of gravel slopes.",
        options_json: null,
        correct_answer: "mother well",
        explanation: "Paragraph B notes that muqannis first identified a reliable water-bearing layer—the 'mother well'—at the foot of an alluvial fan.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Workers hauled dug-out earth up through vertical shafts using ______.",
        options_json: null,
        correct_answer: "leather buckets",
        explanation: "Paragraph C states that vertical shafts served for removing excavated rubble in leather buckets.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Officials called ______ oversaw tunnel maintenance and settled arguments over water distribution.",
        options_json: null,
        correct_answer: "mirabs",
        explanation: "Paragraph E identifies specialized water bailiffs known as mirabs who supervised cleaning and mediated disputes.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Over-pumping by motorized tube wells caused groundwater levels to fall and led to ______.",
        options_json: null,
        correct_answer: "land subsidence",
        explanation: "Paragraph F warns that unregulated extraction lowered water tables, drying up mother wells and triggering land subsidence.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains the functions of the vertical openings dug along a qanat's route?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C lists the three purposes of vertical access shafts: removing rubble, supplying fresh air, and enabling maintenance.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the community governance and timing device used to share qanat water?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E details pooled financing, time-based allocation via a copper water clock, and oversight by mirabs.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What problem occurred if a qanat tunnel was built with an insufficient downward slope?",
        options_json: [
          "Water froze inside the gravel beds during winter.",
          "Sediment accumulated and blocked the passage of water.",
          "Salt from the desert surface seeped into the aquifer.",
          "The vertical shafts filled with groundwater.",
        ],
        correct_answer: "Sediment accumulated and blocked the passage of water.",
        explanation: "Paragraph B states that if the slope were too shallow, silt would settle and choke the flow.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are modern experts restoring surviving kariz networks according to Paragraph F?",
        options_json: [
          "They generate hydroelectric power for remote desert towns.",
          "They are faster to excavate than drilling modern tube wells.",
          "They offer sustainable, gravity-driven irrigation resilient to climate stress.",
          "They allow farmers to extract unlimited groundwater without regulation.",
        ],
        correct_answer: "They offer sustainable, gravity-driven irrigation resilient to climate stress.",
        explanation: "Paragraph F concludes that experts are rehabilitating kariz channels because gravity-fed subterranean irrigation is one of the most climate-resilient water systems ever devised.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-12-p2",
    passage_title: "Autonomous Cargo Ships and Maritime Logistics",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Roughly eighty percent of global merchandise by volume travels by sea, carried aboard tens of thousands of container ships, bulkers, and tankers. Despite advances in satellite navigation and engine telemetry, maritime transport remains heavily reliant on human crews working months-long rotations in isolated, hazardous conditions. Now, naval architects and logistics firms are developing Maritime Autonomous Surface Ships (MASS)—vessels capable of navigating open oceans, docking in congested ports, and diagnosing mechanical faults with minimal or zero onboard personnel.

Paragraph B
The economic and environmental rationale for autonomy extends beyond reducing crew wages. On a conventional cargo vessel, the superstructure housing cabins, galleys, fresh-water tanks, and lifeboats adds substantial weight and aerodynamic drag. Eliminating living quarters allows designers to streamline the hull, lower fuel consumption, and expand cargo capacity. Furthermore, autonomous routing algorithms can continuously optimize cruising speed—a practice known as "just-in-time arrival"—so ships slow down mid-ocean rather than racing to wait idly at anchor outside crowded ports, cutting both bunker fuel burn and greenhouse gas emissions.

Paragraph C
Early commercial deployments have focused on short-sea coastal routes rather than transoceanic crossings. In Norway, the Yara Birkeland—a 120-container, battery-powered vessel—began operating between a fertilizer plant and export ports, replacing tens of thousands of annual diesel truck journeys. Equipped with lidar, marine radar, thermal cameras, and automatic identification system (AIS) transponders, the ship fuses multiple sensor streams to detect buoys, kayaks, and drifting debris even in dense Nordic fog. During its phased rollout, human operators monitor progress from a shore control centre, ready to assume remote command if unexpected hazards arise.

Paragraph D
Operating without an onboard engine-room crew, however, poses formidable reliability challenges. Ocean-going vessels traditionally require round-the-clock lubrication checks, filter cleaning, and emergency repairs to heavy diesel machinery. Because a mid-Pacific breakdown cannot be fixed remotely by software alone, autonomous shipbuilders are pairing condition-based predictive maintenance sensors with modular electric or dual-fuel propulsion systems that contain far fewer moving parts. Redundant battery banks and twin azimuth thrusters ensure that even if one drive unit fails, the vessel can limp safely to harbour.

Paragraph E
Technical readiness has outpaced international maritime law, which still presumes a human master aboard every ship. Under the United Nations Convention on the Law of the Sea (UNCLOS) and the International Maritime Organization's (IMO) Safety of Life at Sea conventions, vessels must maintain a "proper look-out by sight and hearing" and render assistance to distressed mariners at sea. Legal scholars debate whether a remote operator seated thousands of kilometres away satisfies the statutory definition of a ship's captain, and how liability should be apportioned if an AI collision-avoidance algorithm misinterprets an erratic fishing boat.

Paragraph F
Cybersecurity represents an equally pressing vulnerability. A vessel steered entirely via satellite links and cloud-hosted telemetry becomes a high-value target for state-sponsored hackers or ransomware syndicates. Spoofing Global Positioning System (GPS) signals or injecting corrupted sensor data could divert a multi-million-dollar cargo into shallow reefs or block strategic chokepoints such as the Suez Canal. Consequently, maritime regulators insist on air-gapped backup navigation systems, cryptographic authentication for shore-to-ship commands, and fail-safe protocols that automatically bring a compromised vessel to a controlled halt.

Paragraph G
Even if regulatory and technical hurdles are cleared, full autonomy will likely arrive as a gradual spectrum rather than an abrupt replacement of seafarers. Industry analysts anticipate a hybrid era in which coastal shuttles and standardized feeder vessels operate uncrewed, while massive intercontinental container ships retain lean, highly specialized crews overseeing automated bridges. Far from rendering maritime expertise obsolete, autonomous shipping is shifting human labour from routine watchkeeping on the open sea to high-skilled remote supervision, fleet orchestration, and predictive engineering ashore.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains how removing crew accommodation alters ship design and fuel efficiency?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B explains that eliminating living quarters streamlines the hull, lowers drag and fuel use, and expands cargo capacity.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines the mechanical maintenance obstacles of running ships without onboard engineers?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D discusses engine-room maintenance challenges and how modular electric propulsion and redundant thrusters address them.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph examines existing maritime treaties that create legal uncertainty for uncrewed vessels?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E cites UNCLOS and IMO conventions requiring a proper look-out and human master, raising questions about remote captains and liability.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph predicts that uncrewed coastal vessels will coexist with partially staffed ocean liners?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G anticipates a hybrid era where coastal shuttles operate uncrewed while intercontinental ships retain lean, specialized crews.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Just-in-time arrival software encourages ships to travel faster so they can anchor outside ports earlier.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that just-in-time arrival algorithms slow ships down mid-ocean rather than racing to wait idly at anchor outside crowded ports.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The Yara Birkeland relies solely on optical cameras to navigate through foggy Norwegian waters.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C notes that the Yara Birkeland fuses multiple sensor streams including lidar, marine radar, thermal cameras, and AIS transponders.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The Yara Birkeland was built in a shipyard in South Korea before being delivered to Norway.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C describes the Yara Birkeland operating in Norway, but makes no mention of where it was constructed.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Manipulating satellite navigation signals could allow attackers to ground an autonomous ship.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph F warns that spoofing GPS signals could divert a cargo ship into shallow reefs or block chokepoints.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. During early operations, staff in a ______ centre watch the Yara Birkeland and can take over remotely if needed.",
        options_json: null,
        correct_answer: "shore control",
        explanation: "Paragraph C states that human operators monitor progress from a shore control centre.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. To survive a single-unit breakdown, autonomous vessels use redundant batteries and twin ______.",
        options_json: null,
        correct_answer: "azimuth thrusters",
        explanation: "Paragraph D states that redundant battery banks and twin azimuth thrusters ensure a vessel can limp safely to harbour.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Regulators require ______ navigation backups to protect automated ships against cyberattacks.",
        options_json: null,
        correct_answer: "air-gapped",
        explanation: "Paragraph F explains that maritime regulators insist on air-gapped backup navigation systems.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are modular electric or dual-fuel engines suited to autonomous ships according to Paragraph D?",
        options_json: [
          "They can be repaired remotely by shore-based software updates.",
          "They have significantly fewer moving parts than traditional heavy diesel engines.",
          "They eliminate the need for any predictive maintenance sensors.",
          "They allow ships to refuel automatically from coastal wind farms.",
        ],
        correct_answer: "They have significantly fewer moving parts than traditional heavy diesel engines.",
        explanation: "Paragraph D notes that autonomous shipbuilders pair predictive sensors with modular electric or dual-fuel systems that contain far fewer moving parts.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What effect does the writer say autonomous shipping will have on maritime workers in Paragraph G?",
        options_json: [
          "It will completely eliminate all careers related to ocean logistics.",
          "It will force all captains to retrain as software programmers.",
          "It will shift human work from sea watchkeeping to skilled shore-based roles.",
          "It will increase crew sizes on short-sea coastal ferry routes.",
        ],
        correct_answer: "It will shift human work from sea watchkeeping to skilled shore-based roles.",
        explanation: "Paragraph G states that autonomous shipping is shifting human labour from routine watchkeeping at sea to high-skilled remote supervision, fleet orchestration, and predictive engineering ashore.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-12-p3",
    passage_title: "The Moral Philosophy of Intergenerational Justice",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
Conventional theories of justice—from Aristotle's civic reciprocity to John Rawls's social contract—were formulated primarily to govern relations among contemporaries who share a political community and can enforce mutual obligations. Yet modern technological power has shattered that temporal boundary. Decisions made today regarding carbon emissions, nuclear waste repositories, antibiotic stewardship, and biodiversity loss will shape the living conditions of human beings centuries or millennia hence. Intergenerational justice asks a deceptively simple question: what moral duties, if any, do present generations owe to people who do not yet exist?

Paragraph B
At first glance, extending moral concern to future generations seems straightforward: if dumping toxic waste harms people in 2150 just as it harms people today, temporal distance should be morally irrelevant. However, philosopher Derek Parfit exposed a profound conceptual puzzle known as the non-identity problem. Because any major policy choice—such as adopting aggressive climate mitigation versus continuing fossil-fuel expansion—alters migration, employment, and daily routines, it indirectly changes which individuals meet, marry, and conceive children. Within a few generations, the entire population of future people under Policy A consists of completely different individuals from those who would exist under Policy B.

Paragraph C
This demographic shift creates a paradox for person-affecting ethics, the view that an action is wrong only if it makes some identifiable person worse off than they would otherwise have been. Suppose society chooses a reckless energy policy that leaves the planet degraded in 2200, yet still worth living. A citizen born in 2200 under that policy cannot claim to have been harmed by it compared with an alternative future—because under the cleaner policy, that specific individual would never have been born at all. Parfit's non-identity problem challenges ethicists to explain why depleting the planet is wrongful when no specific future individual is made worse off by the choice.

Paragraph D
To escape this impasse, many philosophers abandon strictly person-affecting principles in favour of impersonal or sufficientarian frameworks. Impersonal consequentialism holds that we ought to bring about states of affairs with greater overall wellbeing, regardless of which particular individuals end up occupying them. Meanwhile, sufficientarianism—championed by thinkers such as Lukas Meyer—argues that every future person has a threshold right to a decent quality of life, clean water, and stable institutions. Under this view, crossing below that threshold constitutes a wrong even if the affected individuals owe their very existence to the policy that degraded their environment.

Paragraph E
A parallel debate unfolds in economics over the social discount rate—the percentage by which economists reduce the present value of future costs and benefits. In standard cost-benefit analysis, a high discount rate implies that a dollar of climate damage occurring a century from now merits minimal investment today, on the assumption that future generations will be wealthier due to compounding economic growth. Critics such as philosopher Simon Caney and economist Nicholas Stern contend that applying a high pure rate of time preference—valuing future wellbeing less merely because it occurs later—is ethically indefensible, amounting to temporal discrimination against the unborn.

Paragraph F
Even when moral duties to the future are acknowledged, democratic institutions struggle to honour them. Electoral cycles typically span four to five years, rewarding politicians who deliver immediate tax cuts or visible infrastructure while penalizing those who impose short-term costs for benefits that materialize decades after they leave office. Because future citizens cannot vote, lobby, or protest, their interests remain systematically underrepresented in legislative bargaining—a structural bias political theorists term "presentism."

Paragraph G
Several jurisdictions have experimented with institutional innovations to counteract presentism. Wales established a Future Generations Commissioner empowered to audit public spending against long-term sustainability goals, while courts in Germany and the Netherlands have ruled that inadequate climate targets violate the constitutional rights of young and future citizens. Elsewhere, proposals range from lowering the voting age to creating dedicated parliamentary ombudsmen tasked exclusively with representing posterity's interests during budget debates.

Paragraph H
Critics of long-termist governance caution against hubris, noting that predicting technological breakthroughs or social values centuries ahead is notoriously unreliable; sacrifices imposed on impoverished communities today could prove misguided if future societies solve resource scarcities through unforeseen innovations. Nevertheless, most contemporary ethicists agree that uncertainty does not absolve the present of responsibility. Balancing immediate poverty alleviation against irreversible planetary thresholds remains the central moral test of an era whose choices echo far beyond living memory.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Classical theories of justice were originally designed to regulate fairness among people living at the same time.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that conventional theories of justice were formulated primarily to govern relations among contemporaries.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "According to Derek Parfit, major national policies have no effect on which specific people are born in future centuries.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that major policy choices alter daily routines and indirectly change which individuals meet and conceive children, producing completely different future populations.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Lukas Meyer argued that person-affecting ethics is the only valid way to justify environmental protection.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D states that Lukas Meyer championed sufficientarianism as an alternative framework to escape the impasse of person-affecting ethics.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Simon Caney and Nicholas Stern collaborated on writing a joint textbook about discount rates.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E mentions both Simon Caney and Nicholas Stern critiquing high pure rates of time preference, but does not state they wrote a textbook together.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Courts in Germany and the Netherlands have linked weak climate policies to the constitutional rights of future people.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph G states that courts in Germany and the Netherlands ruled that inadequate climate targets violate the constitutional rights of young and future citizens.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why a person born into a damaged future might struggle to claim personal harm under standard ethics?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C outlines the paradox for person-affecting ethics: a citizen born in 2200 would not have existed under the cleaner policy, so they cannot claim to be worse off.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the economic practice of assigning lower present value to damages occurring in the distant future?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E discusses the social discount rate in cost-benefit analysis and the debate over pure time preference.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph examines why democratic elections tend to favour short-term interests over long-term outcomes?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F explains how four-to-five-year electoral cycles and the inability of future citizens to vote create a structural bias called 'presentism'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Derek Parfit's conceptual challenge concerning how policies alter future populations is called the ______ problem.",
        options_json: null,
        correct_answer: "non-identity",
        explanation: "Paragraph B introduces Derek Parfit's conceptual puzzle known as the non-identity problem.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Critics argue that discounting future wellbeing solely due to time amounts to ______.",
        options_json: null,
        correct_answer: "temporal discrimination",
        explanation: "Paragraph E states that Caney and Stern argue valuing future wellbeing less merely because it occurs later amounts to temporal discrimination.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete the sentence below. Choose NO MORE THAN TWO WORDS from the passage for each answer. To counter short-term political bias, Wales created a ______ Commissioner to review public expenditure.",
        options_json: null,
        correct_answer: "Future Generations",
        explanation: "Paragraph G states that Wales established a Future Generations Commissioner empowered to audit public spending.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How does sufficientarianism resolve the non-identity problem according to Paragraph D?",
        options_json: [
          "By proving that identical people will be born regardless of environmental policy",
          "By asserting that future people have a right to a baseline standard of living",
          "By calculating the exact monetary value of every unborn citizen's life",
          "By restricting moral obligations exclusively to living family members",
        ],
        correct_answer: "By asserting that future people have a right to a baseline standard of living",
        explanation: "Paragraph D explains that sufficientarianism holds every future person has a threshold right to a decent quality of life, so falling below that threshold is wrong regardless of existence.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why do some economists justify using a positive social discount rate in Paragraph E?",
        options_json: [
          "They believe future citizens will have no interest in environmental quality.",
          "They assume compounding economic growth will make future people richer.",
          "They calculate that inflation will eliminate all environmental repair costs.",
          "They argue that democratic parliaments forbid spending on future projects.",
        ],
        correct_answer: "They assume compounding economic growth will make future people richer.",
        explanation: "Paragraph E notes that a high discount rate rests on the assumption that future generations will be wealthier due to compounding economic growth.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What warning do critics of long-termist governance raise in Paragraph H?",
        options_json: [
          "Present-day sacrifices for the distant future could be misdirected due to unpredictable technological change.",
          "Future Generations Commissioners have too much power over military budgets.",
          "Poverty alleviation today will inevitably cause irreversible planetary collapse.",
          "Constitutional courts lack the authority to interpret environmental treaties.",
        ],
        correct_answer: "Present-day sacrifices for the distant future could be misdirected due to unpredictable technological change.",
        explanation: "Paragraph H cautions that predicting technological breakthroughs or social values centuries ahead is unreliable, so sacrifices imposed on poor communities today could prove misguided.",
        difficulty: "hard",
      },
    ],
  },
];
