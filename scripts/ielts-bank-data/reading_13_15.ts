import type { IeltsReadingPassage } from "./types.ts";

export const READING_13_15: IeltsReadingPassage[] = [
  // =========================================================================
  // SET 13 - PASSAGE 1 (Part 1, Easy, 13 Questions, Paragraphs A-F)
  // =========================================================================
  {
    passage_group_id: "ielts-r-13-p1",
    passage_title: "Penny Universities: The Rise of Coffee Houses as Civic Hubs",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Long before digital forums or daily newspapers became commonplace, seventeenth-century Londoners gathered in dimly lit, aromatic rooms to debate politics, trade, and natural philosophy over bowls of dark, bitter coffee. Introduced to England from the Ottoman Empire in the 1650s, coffee was initially marketed by apothecaries as a medicinal tonic capable of curing headaches, melancholy, and gout. Within two decades, however, the beverage had escaped the confines of medical dispensaries and spawned a vibrant network of public establishments. By 1675, an estimated three thousand coffee houses operated across Britain, with London alone boasting several hundred clustered around the Royal Exchange and Fleet Street.

Paragraph B
Unlike traditional taverns and alehouses, which often segregated patrons by social rank and encouraged heavy drinking that dulled conversation, coffee houses cultivated an atmosphere of sober egalitarianism. For the price of a single penny—the standard cost of admission and a first dish of coffee—a merchant, a shipwright, a poet, and an aristocrat could sit at the same long oak table. This modest entry fee earned the venues the affectionate nickname "penny universities," reflecting the belief that an attentive listener could acquire a practical education in commerce, literature, or current affairs for less than the price of a pamphlet.

Paragraph C
Each establishment gradually developed a distinct clientele and intellectual specialization. Edward Lloyd's coffee house on Lombard Street, for instance, became an indispensable clearinghouse for maritime intelligence; ship captains and underwriters traded news of storms, pirate raids, and cargo arrivals, laying the institutional groundwork for the modern insurance market Lloyd's of London. Nearby, Jonathan's Coffee-House in Exchange Alley served as an informal trading floor where brokers chalked share prices onto slate boards, effectively birthing the London Stock Exchange. Meanwhile, Will's Coffee-House in Covent Garden attracted playwrights and critics, presided over for years by the poet John Dryden.

Paragraph D
The rapid proliferation of these spaces alarmed the Stuart monarchy. Because coffee houses functioned as unregulated conduits for political gossip and printed broadsides, King Charles II viewed them as hotbeds of sedition. In December 1675, the Crown issued a royal proclamation ordering the closure of all coffee houses on the grounds that they fostered "false, malicious and scandalous reports." Yet the decree provoked such immediate, widespread outrage among merchants, lawyers, and ordinary citizens—who relied on the venues for daily business—that the government was forced to rescind the ban just eleven days later, before it could even take full effect.

Paragraph E
Coffee houses also reshaped the mechanics of journalism and scientific inquiry. Proprietors routinely subscribed to domestic and foreign gazettes, placing them on communal tables for patrons to read aloud and annotate. Richard Steele and Joseph Addison famously drew material for their influential periodicals, The Tatler and The Spectator, directly from the witty exchanges overheard in London's coffee rooms. Similarly, members of the newly founded Royal Society—including Robert Hooke and Edmond Halley—frequently adjourned from formal lectures to Garraway's or Child's coffee house, where they conducted informal demonstrations, dissected specimens, and debated astronomical calculations.

Paragraph F
By the late eighteenth century, the golden age of the English coffee house had begun to wane. As the British East India Company flooded the domestic market with affordable tea, middle-class households increasingly brewed beverages at home rather than congregating in public rooms. Simultaneously, many of the most prominent coffee houses transformed into exclusive, fee-paying gentlemen's clubs that barred outsiders behind heavy mahogany doors, while others evolved into specialized financial exchanges. Although their physical heyday ended, these bustling rooms had permanently altered urban civic life by demonstrating that open debate among strangers could drive both commercial innovation and democratic accountability.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Coffee was first sold in England primarily as a recreational drink for wealthy aristocrats.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that coffee was 'initially marketed by apothecaries as a medicinal tonic' for ailments such as headaches and gout, not as a recreational drink for aristocrats.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "By 1675, London contained more coffee houses than any other European capital.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph A mentions three thousand coffee houses across Britain and several hundred in London by 1675, but makes no comparison with other European capitals.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Coffee houses were less strict about social class divisions than traditional taverns.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B contrasts taverns, which 'often segregated patrons by social rank,' with coffee houses that 'cultivated an atmosphere of sober egalitarianism' where different classes shared tables.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "King Charles II's 1675 ban on coffee houses remained enforced for several months.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D notes that public outrage forced the government to 'rescind the ban just eleven days later, before it could even take full effect.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Robert Hooke preferred conducting experiments in coffee houses rather than at the Royal Society.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E states that Royal Society members including Hooke adjourned from formal lectures to coffee houses for demonstrations, without saying he preferred them.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Patrons paid a single penny for admission and their first dish of ______.",
        options_json: null,
        correct_answer: "coffee",
        explanation: "Paragraph B specifies that a single penny was 'the standard cost of admission and a first dish of coffee.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "At Jonathan's Coffee-House, brokers wrote share prices on ______.",
        options_json: null,
        correct_answer: "slate boards",
        explanation: "Paragraph C explains that at Jonathan's Coffee-House, 'brokers chalked share prices onto slate boards.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Coffee house owners provided domestic and foreign ______ on shared tables for customers to read.",
        options_json: null,
        correct_answer: "gazettes",
        explanation: "Paragraph E states that proprietors 'routinely subscribed to domestic and foreign gazettes, placing them on communal tables.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Widespread imports of inexpensive ______ by the British East India Company encouraged people to drink at home.",
        options_json: null,
        correct_answer: "tea",
        explanation: "Paragraph F notes that the British East India Company 'flooded the domestic market with affordable tea,' leading households to brew at home.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which coffee house became the foundation for a major modern insurance institution?",
        options_json: ["Edward Lloyd's", "Jonathan's", "Will's", "Garraway's"],
        correct_answer: "Edward Lloyd's",
        explanation: "Paragraph C explains that Edward Lloyd's coffee house laid 'the institutional groundwork for the modern insurance market Lloyd's of London.'",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which coffee house was a well-known meeting place for writers and literary critics?",
        options_json: ["Edward Lloyd's", "Jonathan's", "Will's", "Child's"],
        correct_answer: "Will's",
        explanation: "Paragraph C states that 'Will's Coffee-House in Covent Garden attracted playwrights and critics, presided over for years by the poet John Dryden.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why were coffee houses nicknamed 'penny universities'?",
        options_json: [
          "University professors taught evening classes there for a penny.",
          "Visitors could gain broad practical knowledge for the cost of a penny.",
          "Students received a discount on coffee if they brought textbooks.",
          "Pamphlets sold inside the rooms cost exactly one penny each."
        ],
        correct_answer: "Visitors could gain broad practical knowledge for the cost of a penny.",
        explanation: "Paragraph B explains the nickname reflected 'the belief that an attentive listener could acquire a practical education in commerce, literature, or current affairs' for a penny.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What happened to many prominent coffee houses by the late eighteenth century?",
        options_json: [
          "They were converted into apothecaries selling medicinal tonics.",
          "They were permanently closed by a second royal proclamation.",
          "They evolved into private gentlemen's clubs or financial exchanges.",
          "They merged with traditional taverns to serve alcoholic beverages."
        ],
        correct_answer: "They evolved into private gentlemen's clubs or financial exchanges.",
        explanation: "Paragraph F states that many prominent coffee houses 'transformed into exclusive, fee-paying gentlemen's clubs' while others 'evolved into specialized financial exchanges.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 13 - PASSAGE 2 (Part 2, Medium, 13 Questions, Paragraphs A-G)
  // =========================================================================
  {
    passage_group_id: "ielts-r-13-p2",
    passage_title: "Shifting Foundations: Permafrost Thaw and Arctic Infrastructure",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Across roughly a quarter of the Northern Hemisphere's landmass, the ground remains frozen for at least two consecutive years—a thermal condition known as permafrost. Far from being a uniform slab of solid ice, permafrost consists of soil, gravel, sand, and organic matter bound together by ice lenses and frozen pore water. For centuries, indigenous communities and later industrial engineers treated this frozen substrate as a permanent, load-bearing foundation. Across Siberia, Alaska, northern Canada, and Greenland, entire cities, pipelines, airfields, and railways were anchored into the cryosphere on the assumption that subzero temperatures would hold indefinitely.

Paragraph B
That foundational assumption is now failing at an alarming pace. Because the Arctic is warming nearly four times faster than the global average—a phenomenon driven by sea-ice loss and reduced surface albedo—the upper "active layer" of soil that thaws each summer is deepening, while the underlying permafrost warms toward its melting point. When ice-rich permafrost thaws, the frozen water turns to liquid and drains away, causing the ground surface to slump unevenly in a process called thermokarst subsidence. Even before full thawing occurs, warming permafrost loses mechanical shear strength, meaning that pilings driven deep into the earth can no longer support the weight of multi-story buildings.

Paragraph C
The financial and structural toll on northern settlements is already severe. In Norilsk, a major industrial city in northern Siberia, researchers documented visible structural deformation in more than half of the residential apartment blocks constructed on permafrost pilings, forcing municipal authorities to demolish condemned buildings and relocate residents. In coastal Alaskan villages such as Shishmaref and Newtok, the dual assault of thawing ground and intensified autumn storm surges—no longer buffered by shorefast sea ice—has eroded shorelines by several meters per year, compelling entire communities to plan costly relocations to higher, rockier terrain.

Paragraph D
Linear infrastructure faces equally intricate engineering challenges. Highways, airport runways, and rail corridors stretch across hundreds of kilometers of discontinuous permafrost, where patches of frozen ground alternate unpredictably with thawed soil. As differential settlement warps roadbeds into undulating waves, maintenance crews must repeatedly regrade asphalt or risk severe vehicle accidents. Similarly, the 1,287-kilometer Trans-Alaska Pipeline System was engineered in the 1970s with elevated sections resting on vertical support members equipped with passive heat pipes, known as thermosyphons, to keep surrounding soil frozen; yet rising ambient temperatures have reduced the thermal gradient these devices rely on to function effectively.

Paragraph E
Beyond physical damage to roads and buildings, thawing permafrost poses a major industrial hazard through the destabilization of containment facilities. Mining operations, fuel depots, and chemical plants across the circumpolar north rely on frozen ground to act as an impermeable barrier beneath tailings ponds and storage tanks. In May 2020, the collapse of a diesel storage tank foundation near Norilsk—widely attributed to subsiding permafrost—released more than 21,000 tonnes of fuel into local rivers, triggering an environmental emergency. Such incidents underscore that legacy engineering standards, calibrated to mid-twentieth-century climate baselines, no longer provide adequate margins of safety.

Paragraph F
In response, civil engineers are deploying a new generation of adaptive stabilization technologies. Modern buildings in Yakutsk and Iqaluit increasingly incorporate air-ventilated crawl spaces beneath raised foundations, allowing winter winds to extract heat from the soil below, while thermosyphons are now paired with solar-powered active cooling loops during warmer months. Along critical roadways, engineers install high-albedo white pavements to reflect solar radiation, lay down insulating layers of extruded polystyrene foam, or construct crushed-rock embankments that promote convective cooling in winter. However, these interventions substantially inflate construction budgets, often doubling or tripling capital costs compared with temperate-zone projects.

Paragraph G
Ultimately, technical fixes can only buy time rather than halt the underlying transformation. Economic modeling published in recent climate assessments estimates that nearly 70 percent of existing Arctic infrastructure sits in regions projected to experience near-surface permafrost thaw by 2050, representing tens of billions of dollars in potential replacement and maintenance liabilities. For policymakers and northern residents alike, the central dilemma is no longer merely how to reinforce concrete and steel, but how to decide which settlements can be feasibly defended and which must be strategically relocated as the frozen ground beneath them gives way.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph describes a major environmental disaster caused by the failure of an industrial storage foundation?",
        options_json: ["Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E details the May 2020 collapse of a diesel storage tank foundation near Norilsk that released over 21,000 tonnes of fuel into local rivers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains the physical mechanism by which warming soil loses its ability to support heavy structures?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph E", "Paragraph G"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B explains thermokarst subsidence and notes that warming permafrost 'loses mechanical shear strength' so pilings can no longer support buildings.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines innovative construction techniques used to keep ground temperatures low under buildings and roads?",
        options_json: ["Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F describes air-ventilated crawl spaces, active cooling loops, high-albedo pavements, polystyrene foam, and crushed-rock embankments.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph highlights the projected long-term financial liability of permafrost thaw across existing northern infrastructure?",
        options_json: ["Paragraph A", "Paragraph C", "Paragraph D", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G cites economic modeling showing nearly 70 percent of existing Arctic infrastructure faces thaw by 2050, with tens of billions in liabilities.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Permafrost is composed exclusively of solid, pure ice sheets.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A explicitly states that permafrost is 'far from being a uniform slab of solid ice' and instead consists of soil, gravel, sand, and organic matter bound by ice.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The loss of coastal sea ice has worsened shoreline erosion in some Alaskan villages.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C notes that autumn storm surges in Shishmaref and Newtok are 'no longer buffered by shorefast sea ice,' accelerating shoreline erosion.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The Trans-Alaska Pipeline System was shut down in the 1970s due to thermokarst subsidence.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D states the pipeline was engineered in the 1970s with thermosyphons to keep soil frozen; it does not say it was shut down then.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Extruded polystyrene foam is more effective than crushed-rock embankments at cooling roadbeds.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph F lists both extruded polystyrene foam and crushed-rock embankments as engineering measures, without comparing their relative effectiveness.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The upper layer of Arctic soil that melts every summer is known as the ______.",
        options_json: null,
        correct_answer: "active layer",
        explanation: "Paragraph B refers to 'the upper \"active layer\" of soil that thaws each summer.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In Norilsk, more than half of residential apartment blocks built on ______ showed structural deformation.",
        options_json: null,
        correct_answer: "permafrost pilings",
        explanation: "Paragraph C states that researchers documented deformation in over half of apartment blocks 'constructed on permafrost pilings.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Rising air temperatures have weakened the ______ needed for passive thermosyphons to work properly.",
        options_json: null,
        correct_answer: "thermal gradient",
        explanation: "Paragraph D explains that rising ambient temperatures have 'reduced the thermal gradient these devices rely on to function effectively.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are legacy engineering standards in the Arctic now considered inadequate?",
        options_json: [
          "They were designed for warmer temperate climates rather than subzero regions.",
          "They were based on twentieth-century climate conditions that no longer hold.",
          "They prohibited the use of vertical support members beneath pipelines.",
          "They underestimated the weight of modern residential apartment buildings."
        ],
        correct_answer: "They were based on twentieth-century climate conditions that no longer hold.",
        explanation: "Paragraph E notes that 'legacy engineering standards, calibrated to mid-twentieth-century climate baselines, no longer provide adequate margins of safety.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What drawback of adaptive stabilization technologies is mentioned in Paragraph F?",
        options_json: [
          "They require constant manual adjustment by local residents.",
          "They are ineffective in cities such as Yakutsk and Iqaluit.",
          "They dramatically increase overall construction expenses.",
          "They accelerate the thawing of adjacent discontinuous permafrost."
        ],
        correct_answer: "They dramatically increase overall construction expenses.",
        explanation: "Paragraph F states that these interventions 'substantially inflate construction budgets, often doubling or tripling capital costs.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 13 - PASSAGE 3 (Part 3, Hard, 14 Questions, Paragraphs A-H)
  // =========================================================================
  {
    passage_group_id: "ielts-r-13-p3",
    passage_title: "Mind Over Matter? Placebos, Expectations, and the Architecture of Clinical Trials",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
For much of modern medical history, the placebo—an inert substance or sham procedure administered without active pharmacological ingredients—was regarded as a mere methodological nuisance. When Henry Beecher published his landmark 1955 paper "The Powerful Placebo," arguing that roughly a third of patients across diverse clinical trials improved after receiving sugar pills or saline injections, his findings were initially invoked to justify stricter experimental controls rather than to celebrate the mind's healing capacity. To clinical pharmacologists, the placebo response represented statistical noise that had to be subtracted from a drug's apparent efficacy to isolate its true biochemical effect.

Paragraph B
Over the past three decades, however, neurobiologists have dismantled the notion that placebo responses are purely imaginary or attributable to statistical artifacts such as regression to the mean. Brain-imaging studies using positron emission tomography (PET) and functional magnetic resonance imaging (fMRI) have demonstrated that inert treatments trigger measurable, localized neurochemical cascades. In analgesia trials, for instance, patients who believe they are receiving a potent painkiller exhibit heightened activity in the dorsolateral prefrontal cortex, which in turn stimulates the release of endogenous opioids—endorphins and enkephalins—within the brainstem's descending pain-modulating pathway. Crucially, administering naloxone, a drug that blocks opioid receptors, abolishes this placebo-induced pain relief, proving that the phenomenon relies on genuine physiological pathways.

Paragraph C
Nor is the placebo effect confined to a single neurotransmitter system. Research on Parkinson's disease has revealed that patients given an inert capsule they believe to be levodopa display substantial dopamine release in the striatum, temporarily improving motor rigidity. Similarly, studies of immune and endocrine conditioning demonstrate that when a sweet-tasting drink is repeatedly paired with an immunosuppressive drug, the drink alone can later suppress cytokine production—a classically conditioned physiological response operating largely outside conscious awareness. These discoveries indicate that "the placebo effect" is not a monolithic entity, but an umbrella term encompassing distinct neurobiological mechanisms driven by expectation, social context, and associative learning.

Paragraph D
The clinical environment itself acts as a potent modulator of these mechanisms. Ted Kaptchuk and colleagues at Harvard Medical School conducted a widely cited trial on irritable bowel syndrome in which participants were randomized to a waiting list, a sham acupuncture group with minimal clinician interaction, or a sham acupuncture group whose practitioner engaged in warm, attentive communication. Patients in the supportive-interaction arm reported nearly double the symptom relief of those receiving the identical sham procedure in a brisk, impersonal manner. Thus, ritualized medical gestures—white coats, diagnostic instruments, empathetic listening—encode predictive cues that prime the brain to anticipate recovery.

Paragraph E
Paradoxically, rising placebo responses have complicated contemporary pharmaceutical development, particularly in psychiatry and pain medicine. Meta-analyses of antidepressant trials conducted since the 1980s show that while drug-group outcomes have remained relatively stable, placebo-group improvement has climbed steadily, shrinking the measured margin of superiority for novel compounds. Several factors may explain this trend: modern trials recruit broader, less severely ill populations, employ longer observation periods, and feature intensive clinical monitoring that inadvertently amplifies therapeutic expectation. Consequently, promising molecules occasionally fail regulatory approval not because they lack biological activity, but because they cannot outperform increasingly robust control arms.

Paragraph F
In response, trial designers have experimented with alternative methodologies, such as "sequential parallel comparison designs," which filter out early placebo responders before re-randomizing non-responders to active drug or placebo. Yet such statistical workarounds raise thorny interpretive questions. If a medication's biochemical effect interacts non-additively with a patient's expectations—enhancing or dampening the drug's action rather than simply adding a fixed baseline—then the standard assumption of "additivity" underlying randomized controlled trials (RCTs) breaks down. In open-hidden drug administration studies, for example, morphine and diazepam are dramatically less effective when infused covertly by a computer-controlled pump than when delivered openly by a clinician at the bedside.

Paragraph G
Equally provocative are "open-label placebo" experiments, in which patients are explicitly informed that they are swallowing inert pills containing no active medicine, yet are briefed on how expectation and conditioning can still engage natural healing circuits. In several randomized trials involving chronic lower-back pain, migraine, and cancer-related fatigue, open-label placebo recipients experienced clinically meaningful symptom reductions compared with treatment-as-usual controls. While critics caution that unblinded participants may exhibit reporting bias, proponents contend that transparent placebos resolve the ethical dilemma of deception that has long barred physicians from harnessing placebo mechanisms in routine care.

Paragraph H
Ultimately, placebo research challenges medicine's lingering Cartesian dualism—the sharp conceptual divide between biochemical intervention and psychological context. Recognizing that meaning, ritual, and prediction are physically instantiated in neural circuitry does not diminish the value of targeted pharmacology; rather, it reframes every clinical encounter as a dual intervention. The challenge for future clinical science lies in designing trials that accurately disentangle molecular efficacy from contextual healing, while training practitioners to deploy ethical, evidence-based communication that maximizes both.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What was the primary initial reaction of clinical pharmacologists to Henry Beecher's 1955 paper?",
        options_json: [
          "They viewed the placebo response as background interference requiring tighter trial controls.",
          "They abandoned saline injections in favor of open-label sugar pills.",
          "They concluded that psychological expectation was superior to active drugs.",
          "They rejected his claim that a third of patients improved in clinical trials."
        ],
        correct_answer: "They viewed the placebo response as background interference requiring tighter trial controls.",
        explanation: "Paragraph A states Beecher's findings were 'initially invoked to justify stricter experimental controls' and viewed as 'statistical noise that had to be subtracted.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why is the naloxone experiment described in Paragraph B scientifically significant?",
        options_json: [
          "It showed that naloxone enhances pain relief when paired with sugar pills.",
          "It proved that placebo analgesia depends on real biochemical opioid pathways.",
          "It demonstrated that fMRI scans cannot detect brainstem activity accurately.",
          "It revealed that patients with chronic pain do not respond to endogenous opioids."
        ],
        correct_answer: "It proved that placebo analgesia depends on real biochemical opioid pathways.",
        explanation: "Paragraph B explains that administering naloxone 'blocks opioid receptors' and 'abolishes this placebo-induced pain relief, proving that the phenomenon relies on genuine physiological pathways.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What does the sweet-tasting drink study in Paragraph C illustrate about placebo mechanisms?",
        options_json: [
          "Placebo responses occur only when patients consciously expect improvement.",
          "Associative conditioning can alter immune function without conscious awareness.",
          "Dopamine release in the striatum is responsible for cytokine suppression.",
          "Immunosuppressive drugs lose effectiveness when mixed with sugar."
        ],
        correct_answer: "Associative conditioning can alter immune function without conscious awareness.",
        explanation: "Paragraph C describes pairing a sweet drink with an immunosuppressive drug so the drink alone suppresses cytokines, calling it 'a classically conditioned physiological response operating largely outside conscious awareness.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph E, why have some novel psychiatric drugs failed to gain regulatory approval?",
        options_json: [
          "Their biochemical activity has declined since the 1980s.",
          "Meta-analyses have banned the use of placebo control groups in psychiatry.",
          "Increased improvement in placebo groups has narrowed the gap in trial outcomes.",
          "Severely ill patients refuse to participate in long observation studies."
        ],
        correct_answer: "Increased improvement in placebo groups has narrowed the gap in trial outcomes.",
        explanation: "Paragraph E notes that 'placebo-group improvement has climbed steadily, shrinking the measured margin of superiority for novel compounds' so they cannot outperform control arms.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What do open-hidden drug administration studies in Paragraph F demonstrate?",
        options_json: [
          "Computer-controlled pumps deliver more accurate doses than human clinicians.",
          "A drug's clinical effectiveness is reduced when the patient is unaware of receiving it.",
          "Sequential parallel comparison designs eliminate all expectation effects.",
          "Morphine and diazepam work only through placebo conditioning."
        ],
        correct_answer: "A drug's clinical effectiveness is reduced when the patient is unaware of receiving it.",
        explanation: "Paragraph F states that morphine and diazepam 'are dramatically less effective when infused covertly by a computer-controlled pump than when delivered openly by a clinician.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "In Ted Kaptchuk's irritable bowel syndrome study, both sham acupuncture groups received the exact same physical procedure.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that patients in the supportive-interaction arm reported nearly double the relief of 'those receiving the identical sham procedure in a brisk, impersonal manner.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Sequential parallel comparison designs have completely replaced traditional randomized controlled trials in pain medicine.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph F describes trial designers merely 'experiment[ing] with alternative methodologies' like sequential parallel comparison designs and notes they raise thorny interpretive questions.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Open-label placebo trials have been shown to cure malignant tumors in cancer patients.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph G mentions open-label placebo trials for 'cancer-related fatigue' (a symptom), not curing malignant tumors.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Critics of open-label placebos argue that patients who know they are taking an inert pill may exaggerate their improvement.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph G notes that 'critics caution that unblinded participants may exhibit reporting bias.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Medical schools in North America now require courses on ritualized clinical communication.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph H recommends training practitioners in evidence-based communication as a future goal, without mentioning any current North American medical school requirements.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In pain trials, believing one is receiving a strong analgesic activates the dorsolateral ______ in the brain.",
        options_json: null,
        correct_answer: "prefrontal cortex",
        explanation: "Paragraph B states that patients who believe they are receiving a potent painkiller 'exhibit heightened activity in the dorsolateral prefrontal cortex.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Parkinson's patients given an inert pill they think is levodopa release significant ______ in the striatum.",
        options_json: null,
        correct_answer: "dopamine",
        explanation: "Paragraph C notes that such patients 'display substantial dopamine release in the striatum, temporarily improving motor rigidity.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The standard RCT model assumes ______ between a medication's biochemical action and a patient's expectations.",
        options_json: null,
        correct_answer: "additivity",
        explanation: "Paragraph F explains that if drug effects interact non-additively with expectations, 'the standard assumption of \"additivity\" underlying randomized controlled trials (RCTs) breaks down.'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph argues that open-label placebos offer a way to use expectation effects without deceiving patients?",
        options_json: ["Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G states that proponents contend transparent, open-label placebos 'resolve the ethical dilemma of deception that has long barred physicians from harnessing placebo mechanisms.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // SET 14 - PASSAGE 1 (Part 1, Easy, 13 Questions, Paragraphs A-F)
  // =========================================================================
  {
    passage_group_id: "ielts-r-14-p1",
    passage_title: "Timber Towers: The Architectural Revival of Mass Timber Skyscrapers",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
For more than a century, the urban skyline has been defined by steel frames and reinforced concrete. Yet in cities from Oslo to Milwaukee, a quiet structural revolution is underway as architects return to humanity's oldest building material: wood. Rather than relying on traditional sawn lumber, modern high-rise builders use "mass timber"—engineered wood products fabricated by laminating smaller boards together under high pressure with structural adhesives. The most prominent of these materials, cross-laminated timber (CLT), bonds perpendicular layers of kiln-dried softwood into dense panels capable of rivaling reinforced concrete in strength while weighing roughly one-fifth as much.

Paragraph B
The engineering advantages of mass timber extend well beyond its favorable strength-to-weight ratio. Because timber components are lighter than concrete slabs, high-rise buildings constructed from wood require significantly smaller and shallower foundations, reducing excavation costs on soft urban soils. Furthermore, CLT panels and glue-laminated ("glulam") beams are prefabricated off-site using computer-numerically controlled (CNC) milling machines. Once delivered to a construction site, numbered panels can be craned into place and fastened with self-tapping screws in a fraction of the time needed to pour and cure concrete, cutting on-site assembly schedules by up to thirty percent and drastically reducing neighborhood noise.

Paragraph C
Environmental imperatives have provided an even stronger catalyst for timber's resurgence. Concrete and steel manufacturing together account for roughly fifteen percent of global carbon dioxide emissions, largely due to the intense fossil-fuel heat required to smelt iron ore and calcine limestone. By contrast, growing trees absorb atmospheric carbon dioxide through photosynthesis and lock it away inside their cellular structure for the lifespan of the building. Life-cycle assessments indicate that substituting mass timber for concrete in a mid-rise apartment block can cut embodied carbon emissions by forty to sixty percent, provided the timber is harvested from responsibly managed, replanted forests.

Paragraph D
Historically, the chief obstacle to tall wooden buildings was fire safety—a legacy of devastating urban conflagrations such as the Great Fire of London in 1666 and the Chicago Fire of 1871. However, fire engineers emphasize that massive engineered timber behaves very differently from thin, exposed framing lumber. When exposed to intense heat, the outer surface of a thick CLT beam chars at a predictable rate of roughly 0.6 millimeters per minute, forming a dense, insulating charcoal crust. This char layer shields the unburned structural core beneath from oxygen and heat, allowing a heavy timber column to maintain its load-bearing capacity for two hours or more during a standardized furnace test.

Paragraph E
Recent revisions to international building codes have begun to reflect this empirical evidence. In 2021, the International Building Code updated its provisions to permit mass timber structures up to eighteen stories—roughly eighty-two meters—provided the wood is encapsulated in fire-resistant gypsum board or equipped with automatic sprinkler systems. Milestones have followed rapidly: in 2019, the eighteen-story Mjøstårnet tower in Brumunddal, Norway, claimed the title of the world's tallest timber building at 85.4 meters, only to be surpassed in 2022 by the twenty-five-story Ascent tower in Milwaukee, which combines a concrete podium with a nineteen-story mass timber superstructure.

Paragraph F
Despite its momentum, mass timber still faces practical hurdles before it can displace concrete at scale. Insurance underwriters remain cautious, sometimes charging higher builder's-risk premiums for wooden high-rises due to concerns over water damage from burst pipes during construction. Supply chains also pose constraints: specialized CLT manufacturing plants remain concentrated in Europe and North America, requiring costly long-distance shipping to other regions. Nevertheless, as urban populations expand and municipal governments tighten carbon-disclosure mandates, engineers increasingly view hybrid towers—blending concrete cores with mass timber floors—as a pragmatic blueprint for low-carbon cities.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Cross-laminated timber (CLT) is heavier than reinforced concrete of comparable strength.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that CLT panels rival reinforced concrete in strength 'while weighing roughly one-fifth as much.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Mass timber components are manufactured at the construction site to save on transport.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that CLT panels and glulam beams 'are prefabricated off-site' and then 'delivered to a construction site.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Using mass timber instead of concrete can reduce embodied carbon only when forests are sustainably managed.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C notes that substituting mass timber cuts embodied carbon by 40 to 60 percent, 'provided the timber is harvested from responsibly managed, replanted forests.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The 2021 International Building Code banned the use of gypsum board in wooden buildings.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E states that the 2021 code permits eighteen-story timber buildings 'provided the wood is encapsulated in fire-resistant gypsum board or equipped with automatic sprinkler systems.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The Ascent tower in Milwaukee has more timber-only stories than the Mjøstårnet tower in Norway.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph E notes Mjøstårnet is eighteen stories, whereas Ascent has 'a nineteen-story mass timber superstructure' atop a concrete podium.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Most European CLT factories plan to relocate to Asia within the next decade.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph F mentions that CLT plants are concentrated in Europe and North America, but says nothing about plans to relocate to Asia.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Because wooden structures weigh less, they can be built on smaller and shallower ______.",
        options_json: null,
        correct_answer: "foundations",
        explanation: "Paragraph B states that lighter timber buildings 'require significantly smaller and shallower foundations.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Prefabricated timber panels are joined together on-site using ______.",
        options_json: null,
        correct_answer: "self-tapping screws",
        explanation: "Paragraph B explains that numbered panels are craned into place and 'fastened with self-tapping screws.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "When a thick CLT beam burns, its outer surface forms a protective ______ that slows further burning.",
        options_json: null,
        correct_answer: "charcoal crust",
        explanation: "Paragraph D states that the outer surface chars to form 'a dense, insulating charcoal crust' that shields the core.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Insurance companies sometimes charge higher premiums for timber high-rises because of potential ______ during construction.",
        options_json: null,
        correct_answer: "water damage",
        explanation: "Paragraph F notes that underwriters charge higher premiums 'due to concerns over water damage from burst pipes during construction.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How does CLT achieve its structural strength?",
        options_json: [
          "By injecting liquid concrete into hollow wooden beams",
          "By bonding perpendicular layers of dried softwood under high pressure",
          "By wrapping traditional sawn lumber in steel mesh",
          "By soaking timber boards in fire-retardant oil for several weeks"
        ],
        correct_answer: "By bonding perpendicular layers of dried softwood under high pressure",
        explanation: "Paragraph A explains that CLT 'bonds perpendicular layers of kiln-dried softwood into dense panels' under high pressure with structural adhesives.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why do concrete and steel production generate so much carbon dioxide?",
        options_json: [
          "They require clearing large tracts of temperate forest.",
          "They rely on extreme fossil-fuel heat to process raw minerals.",
          "They release methane gas as they cure on construction sites.",
          "They cannot be transported without specialized refrigerated ships."
        ],
        correct_answer: "They rely on extreme fossil-fuel heat to process raw minerals.",
        explanation: "Paragraph C attributes their emissions 'largely due to the intense fossil-fuel heat required to smelt iron ore and calcine limestone.'",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why heavy timber columns do not collapse immediately in a fire?",
        options_json: ["Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D explains that a charring outer crust insulates the unburned core, allowing a column to hold its load for two hours or more.",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 14 - PASSAGE 2 (Part 2, Medium, 13 Questions, Paragraphs A-G)
  // =========================================================================
  {
    passage_group_id: "ielts-r-14-p2",
    passage_title: "Bridging the Meadow: Pollinator Decline and Wildflower Corridors",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Roughly eighty-seven percent of the world's flowering plant species—and more than a third of global agricultural crop volume—depend to some degree on animal pollination. While managed European honeybees often dominate public headlines, entomologists emphasize that wild pollinators, including solitary mason bees, bumblebees, hoverflies, beetles, and nocturnal moths, perform the majority of pollination in natural ecosystems and many orchards. Over the past four decades, however, long-term monitoring surveys across Europe and North America have documented steep, synchronized contractions in the abundance and geographic range of these wild insects.

Paragraph B
Pinpointing a single culprit for pollinator decline has proven impossible because multiple stressors interact synergistically. Foremost among them is habitat fragmentation: as sprawling suburbs, highways, and monoculture fields replace diverse meadows and hedgerows, remaining patches of wildflowers become isolated islands. When distances between floral patches exceed a bee's typical foraging range—often just a few hundred meters for small solitary species—populations become genetically bottlenecked and vulnerable to local extinction. Compounding this spatial isolation are systemic neonicotinoid pesticides, which impair insect navigation, and warming spring temperatures that occasionally cause flowers to bloom before hibernating pollinators emerge.

Paragraph C
In response, conservation biologists have championed the creation of "wildflower corridors"—continuous or closely spaced linear strips of native flowering plants designed to reconnect fragmented habitats. Rather than attempting to convert prime farmland back into wilderness, corridor initiatives target underutilized linear spaces already woven through human landscapes: roadside verges, railway embankments, electrical transmission rights-of-way, and urban parkways. When seeded with regionally native perennials that stagger their blooming periods from early spring through late autumn, these strips provide uninterrupted nectar and pollen resources alongside undisturbed soil or hollow stems for nesting.

Paragraph D
Empirical studies confirm that well-designed corridors yield measurable ecological dividends. A landmark multi-year experiment at the Savannah River Site in South Carolina demonstrated that clearing narrow strips of pine forest to link isolated open-meadow patches increased pollen movement by insects between connected patches by more than thirty percent compared with unconnected control plots. Similarly, in the United Kingdom, the "B-Lines" initiative—a mapped network of three-kilometer-wide pollinator pathways spanning the countryside—has recorded rapid colonization by rare bumblebee species, such as the shrill carder bee, within three years of wildflower restoration.

Paragraph E
Agricultural landscapes stand to benefit directly from this ecological infrastructure. Field trials in commercial apple, blueberry, and oilseed rape farms show that planting two- to five-percent of field margins with native wildflower strips attracts diverse hoverfly and solitary bee communities. Not only do these wild visitors boost fruit set and seed weight—often outperforming honeybees per individual visit—but predatory insects such as lacewings and parasitic wasps sheltered in the same strips also suppress aphid and caterpillar pests, reducing farmers' reliance on synthetic insecticides.

Paragraph F
Yet establishing functional corridors is more nuanced than scattering generic "bee-friendly" seed packets along highways. Ecologists warn that poorly planned roadside plantings can inadvertently function as "ecological traps," luring insects into high-traffic zones where vehicle collisions and heavy-metal runoff from tires elevate mortality rates. Furthermore, commercial seed mixes frequently contain non-native ornamental varieties that outcompete local flora or fail to match the tongue lengths and nutritional needs of indigenous bees. Effective restoration therefore demands local seed sourcing, reduced mowing regimes—cutting only once or twice annually after seeds have set—and careful site selection away from major arterial expressways.

Paragraph G
Scaling wildflower corridors from isolated pilot projects to continental networks requires shifting entrenched municipal and cultural norms. Roadside maintenance crews accustomed to neat, closely cropped turfgrass often face complaints from residents who mistake unmown wildflower verges for municipal neglect. To overcome this "orderliness bias," cities such as Sheffield and Utrecht have paired wildflower plantings with low wooden border frames and interpretive signage explaining the ecological purpose of taller vegetation. As urban planners increasingly recognize that biodiversity conservation cannot be confined to distant national parks, these modest ribbon habitats offer a practical, visually vibrant mechanism for weaving ecological resilience into everyday infrastructure.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains how wildflower strips along farm edges can reduce the need for chemical pest control?",
        options_json: ["Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E notes that predatory insects such as lacewings and parasitic wasps in wildflower strips 'suppress aphid and caterpillar pests, reducing farmers' reliance on synthetic insecticides.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the unintended risks of planting wildflowers directly beside busy roads?",
        options_json: ["Paragraph B", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F warns that poorly planned roadside plantings can act as 'ecological traps' with vehicle collisions and heavy-metal runoff.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph discusses public misconceptions about untrimmed roadside vegetation and how cities address them?",
        options_json: ["Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G describes residents mistaking unmown verges for neglect ('orderliness bias') and notes that Sheffield and Utrecht use border frames and signage.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph identifies multiple interacting causes behind the drop in wild insect populations?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph F"],
        correct_answer: "Paragraph B",
        explanation: "Paragraph B discusses habitat fragmentation, neonicotinoid pesticides, and warming spring temperatures interacting synergistically.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Managed honeybees are responsible for most pollination in natural, non-agricultural ecosystems.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that wild pollinators—not managed European honeybees—'perform the majority of pollination in natural ecosystems and many orchards.'",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Small solitary bees can typically fly several kilometers between isolated wildflower patches.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that a bee's typical foraging range is 'often just a few hundred meters for small solitary species.'",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The B-Lines network in the United Kingdom has already led to the return of a rare bumblebee species.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that B-Lines 'has recorded rapid colonization by rare bumblebee species, such as the shrill carder bee, within three years.'",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Utrecht has spent more money on wildflower signage than Sheffield.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G mentions both Sheffield and Utrecht using border frames and signage, without comparing their spending.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Warmer springs can create a timing mismatch when plants bloom before ______ emerge.",
        options_json: null,
        correct_answer: "hibernating pollinators",
        explanation: "Paragraph B notes that warming spring temperatures 'occasionally cause flowers to bloom before hibernating pollinators emerge.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In South Carolina, clearing narrow forest strips increased ______ between connected meadows by over thirty percent.",
        options_json: null,
        correct_answer: "pollen movement",
        explanation: "Paragraph D reports that clearing pine forest strips 'increased pollen movement by insects between connected patches by more than thirty percent.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Non-native plants in commercial seed mixes may not suit the ______ or dietary requirements of local bees.",
        options_json: null,
        correct_answer: "tongue lengths",
        explanation: "Paragraph F explains that non-native ornamental varieties may 'fail to match the tongue lengths and nutritional needs of indigenous bees.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do corridor projects focus on railway embankments and transmission rights-of-way?",
        options_json: [
          "These spaces are already linear and underused within human landscapes.",
          "Pesticides are legally prohibited on all railway and power-line properties.",
          "Soil in these areas naturally contains more nutrients than farmland.",
          "They are completely isolated from urban parks and suburban gardens."
        ],
        correct_answer: "These spaces are already linear and underused within human landscapes.",
        explanation: "Paragraph C states that rather than converting prime farmland, initiatives target 'underutilized linear spaces already woven through human landscapes.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What mowing schedule do ecologists recommend for effective wildflower corridors?",
        options_json: [
          "Monthly mowing throughout summer to prevent weeds from spreading",
          "Cutting only once or twice a year after plants have produced seeds",
          "Continuous grazing by livestock during early spring",
          "Never cutting the vegetation under any circumstances"
        ],
        correct_answer: "Cutting only once or twice a year after plants have produced seeds",
        explanation: "Paragraph F specifies 'reduced mowing regimes—cutting only once or twice annually after seeds have set.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 14 - PASSAGE 3 (Part 3, Hard, 14 Questions, Paragraphs A-H)
  // =========================================================================
  {
    passage_group_id: "ielts-r-14-p3",
    passage_title: "Ruptures in Reason: The Philosophy of Scientific Paradigm Shifts",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
Until the mid-twentieth century, the prevailing orthodoxy in the philosophy of science portrayed scientific progress as a steady, cumulative march toward objective truth. According to logical positivists and falsificationists alike, researchers formulated hypotheses, tested them against neutral empirical observations, and either retained corroborated theories or discarded refuted ones. In 1962, however, physicist-turned-historian Thomas Kuhn upended this linear narrative with The Structure of Scientific Revolutions, arguing that science does not advance merely by accumulating facts, but through periodic, wrenching upheavals in its foundational worldview.

Paragraph B
At the core of Kuhn's framework lies the distinction between "normal science" and "revolutionary science." During periods of normal science, a community of researchers operates within a shared "paradigm"—a constellation of accepted theories, exemplar experiments, instrument standards, and tacit metaphysical assumptions. Rather than seeking to overturn the dominant framework, scientists engage in "puzzle-solving," refining measurements, extending the paradigm's scope, and resolving minor discrepancies. Kuhn emphasized that this conservatism is not a flaw; by shielding core assumptions from constant skepticism, normal science enables researchers to investigate esoteric phenomena with extraordinary precision.

Paragraph C
Crises emerge only when persistent "anomalies"—experimental results that stubbornly resist explanation within the reigning paradigm—accumulate to an intolerable degree. Initially, practitioners treat anomalies as technical errors, flawed instrumentation, or unsolved puzzles that future refinements will tame. Yet when anomalies strike at the conceptual heart of the discipline, as did the failure to detect the luminiferous ether or the anomalous precession of Mercury's perihelion in late nineteenth-century physics, confidence in the existing paradigm erodes. The field enters a state of crisis characterized by competing speculative models, philosophical self-examination, and generational tension.

Paragraph D
When a new candidate paradigm—such as Einsteinian relativity or Lavoisier's oxygen theory of combustion—successfully resolves the crisis and attracts a critical mass of adherents, a "scientific revolution" occurs. Kuhn famously likened this transition to a perceptual Gestalt switch, such as seeing a drawing flip from a duck to a rabbit. Crucially, he contended that rival paradigms are often "incommensurable": they do not merely offer different answers to the same questions, but redefine what counts as a legitimate question, an acceptable explanation, or even a basic entity. In Newtonian mechanics, mass is an invariant property; in special relativity, mass and energy are interconvertible, meaning the very term "mass" shifts its conceptual meaning across the divide.

Paragraph E
Kuhn's thesis of incommensurability provoked fierce backlash from rationalist philosophers who feared it reduced science to irrational mob psychology. Imre Lakatos, for instance, accused Kuhn of portraying paradigm choice as a matter of conversion rather than reasoned argument, while Karl Popper argued that scientists can always step outside a framework to compare competing theories against shared empirical tests. In response to these charges of relativism, Kuhn clarified in later essays that paradigm debates are not arbitrary: scientists evaluate rivals using shared epistemic values such as predictive accuracy, internal consistency, breadth of scope, and simplicity. Nevertheless, because individuals weigh these criteria differently, logic alone cannot compel unanimous agreement at the moment of transition.

Paragraph F
Sociologists of science seized upon Kuhn's insights to examine how institutional power, laboratory culture, and rhetorical persuasion shape scientific consensus. Researchers in the "Strong Programme" at Edinburgh argued that social factors explain both true and false scientific beliefs, prompting sharp pushback from realist philosophers who insisted that nature itself constrains which theories survive. Meanwhile, feminist philosophers of science, such as Helen Longino, argued that Kuhn's focus on monolithic consensus overlooked the epistemic value of dissent; maintaining diverse theoretical perspectives within a community can expose hidden biases that a single dominant paradigm renders invisible.

Paragraph G
Modern historians also question whether scientific change is always as abrupt and totalizing as Kuhn's revolutionary model suggests. Detailed archival studies of the Darwinian and quantum revolutions reveal prolonged periods of coexistence, hybrid theorizing, and piecemeal adaptation rather than clean overnight ruptures. Moreover, in contemporary "big science"—such as particle physics or genomics—massive multi-billion-dollar infrastructures like the Large Hadron Collider anchor research communities so firmly to shared instruments and data pipelines that wholesale paradigm replacement may look very different from the small-scale transitions of early modern astronomy.

Paragraph H
Despite these refinements and critiques, Kuhn's legacy remains indispensable. By demonstrating that observation is "theory-laden"—that what scientists notice and measure is shaped by the conceptual lenses they inherit—he dismantled the naive view of science as a passive mirror of nature. Today, most philosophers of science occupy a middle ground: acknowledging that empirical evidence exerts genuine constraints on theory choice, while recognizing that scientific knowledge is forged by human communities navigating historical, conceptual, and institutional boundaries.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "How did Thomas Kuhn's 1962 book challenge the traditional view of scientific progress?",
        options_json: [
          "It claimed that scientific progress happens through periodic, disruptive shifts in core worldviews rather than steady accumulation.",
          "It argued that empirical observation is completely irrelevant to the testing of scientific hypotheses.",
          "It proposed that logical positivists had deliberately falsified historical records of physics experiments.",
          "It suggested that scientific theories should never be replaced once they are corroborated."
        ],
        correct_answer: "It claimed that scientific progress happens through periodic, disruptive shifts in core worldviews rather than steady accumulation.",
        explanation: "Paragraph A explains that Kuhn upended the linear cumulative narrative by arguing science advances 'through periodic, wrenching upheavals in its foundational worldview.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why did Kuhn consider the conservative nature of 'normal science' beneficial?",
        options_json: [
          "It prevents younger researchers from challenging senior professors prematurely.",
          "It allows scientists to conduct highly detailed work without constantly questioning basic assumptions.",
          "It guarantees that all experimental anomalies are immediately recognized as revolutions.",
          "It eliminates the need for expensive laboratory instruments and exemplar experiments."
        ],
        correct_answer: "It allows scientists to conduct highly detailed work without constantly questioning basic assumptions.",
        explanation: "Paragraph B states that 'by shielding core assumptions from constant skepticism, normal science enables researchers to investigate esoteric phenomena with extraordinary precision.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What does the comparison of 'mass' in Newtonian mechanics and special relativity in Paragraph D illustrate?",
        options_json: [
          "Newtonian mechanics was completely useless for calculating planetary motion.",
          "Key scientific terms can change their fundamental meaning across rival paradigms.",
          "Einstein borrowed his definition of mass directly from Lavoisier's chemistry.",
          "Special relativity is simpler to teach than Newtonian mechanics."
        ],
        correct_answer: "Key scientific terms can change their fundamental meaning across rival paradigms.",
        explanation: "Paragraph D uses mass to illustrate incommensurability, noting that 'the very term \"mass\" shifts its conceptual meaning across the divide' between Newton and relativity.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How did Kuhn defend himself against accusations of relativism from critics like Lakatos?",
        options_json: [
          "He admitted that paradigm choice is purely a matter of political persuasion.",
          "He retracted his concept of scientific revolutions in his later essays.",
          "He explained that scientists judge rival paradigms using shared criteria such as accuracy and simplicity.",
          "He agreed with Popper that all theories can be decisively compared through a single neutral test."
        ],
        correct_answer: "He explained that scientists judge rival paradigms using shared criteria such as accuracy and simplicity.",
        explanation: "Paragraph E notes Kuhn clarified that scientists 'evaluate rivals using shared epistemic values such as predictive accuracy, internal consistency, breadth of scope, and simplicity.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What did Helen Longino argue regarding Kuhn's emphasis on a single dominant paradigm?",
        options_json: [
          "It undervalued the role of theoretical disagreement in uncovering hidden biases.",
          "It overestimated the influence of feminist theory on nineteenth-century physics.",
          "It proved that the Strong Programme at Edinburgh was entirely correct.",
          "It showed that particle physics requires no social collaboration."
        ],
        correct_answer: "It undervalued the role of theoretical disagreement in uncovering hidden biases.",
        explanation: "Paragraph F states Longino argued that Kuhn's focus on monolithic consensus 'overlooked the epistemic value of dissent,' which can expose hidden biases.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "When anomalies first appear during normal science, researchers usually abandon their paradigm immediately.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states that practitioners initially 'treat anomalies as technical errors, flawed instrumentation, or unsolved puzzles' rather than abandoning the paradigm.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Karl Popper agreed with Kuhn that scientists cannot step outside a paradigm to compare competing theories.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E states that Popper 'argued that scientists can always step outside a framework to compare competing theories against shared empirical tests.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Archival research suggests the Darwinian revolution involved gradual adaptation alongside sudden change.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph G notes that archival studies of the Darwinian and quantum revolutions 'reveal prolonged periods of coexistence, hybrid theorizing, and piecemeal adaptation rather than clean overnight ruptures.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "The Large Hadron Collider was specifically designed to test Thomas Kuhn's sociological theories.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G mentions the Large Hadron Collider only as an example of massive 'big science' infrastructure anchoring research communities.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Today's philosophers of science generally reject the idea that empirical evidence limits which theories are accepted.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph H states that most modern philosophers occupy a middle ground, 'acknowledging that empirical evidence exerts genuine constraints on theory choice.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "During normal science, researchers focus on ______ within the accepted framework.",
        options_json: null,
        correct_answer: "puzzle-solving",
        explanation: "Paragraph B states that during normal science, scientists 'engage in \"puzzle-solving,\" refining measurements, extending the paradigm's scope.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Kuhn compared the shift from one paradigm to another to a perceptual ______.",
        options_json: null,
        correct_answer: "Gestalt switch",
        explanation: "Paragraph D states that Kuhn 'famously likened this transition to a perceptual Gestalt switch, such as seeing a drawing flip from a duck to a rabbit.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Kuhn showed that scientific observation is ______ because researchers' expectations shape what they perceive.",
        options_json: null,
        correct_answer: "theory-laden",
        explanation: "Paragraph H notes Kuhn demonstrated that observation is '\"theory-laden\"—that what scientists notice and measure is shaped by the conceptual lenses they inherit.'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why massive modern research facilities might change how scientific transitions happen today?",
        options_json: ["Paragraph C", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G discusses 'big science' infrastructures like the Large Hadron Collider and notes they anchor communities so firmly that wholesale replacement may look different today.",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // SET 15 - PASSAGE 1 (Part 1, Easy, 13 Questions, Paragraphs A-F)
  // =========================================================================
  {
    passage_group_id: "ielts-r-15-p1",
    passage_title: "Listening to the Earth: Early Seismographs and the Quest for Earthquake Prediction",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
For most of human history, earthquakes struck without warning, leaving survivors to attribute the violent shaking to subterranean winds, restless deities, or shifting sea monsters. The earliest recorded attempt to detect seismic tremors mechanically occurred in 132 CE, when the Han dynasty polymath Zhang Heng unveiled his Houfeng Didong Yi in the Chinese imperial capital of Luoyang. Resembling an ornate bronze wine jar nearly two meters wide, the vessel featured eight dragon heads spaced evenly around its rim, each holding a small bronze ball in its jaws above an open-mouthed toad. When a distant tremor passed beneath the capital, an internal pendulum tilted toward the shockwave's direction, triggering a lever that released the corresponding ball into the toad's mouth with a loud clang.

Paragraph B
Despite Zhang Heng's ingenuity, his seismoscope could only indicate the directional bearing of a tremor after it had already arrived—it did not record the continuous waveform of ground motion. True seismographs, capable of inscribing vibrations over time, did not emerge until the late nineteenth century. Working in Japan during the 1880s, a trio of British scientists—John Milne, James Alfred Ewing, and Thomas Gray—pioneered the horizontal-pendulum seismograph. By suspending a heavy mass so that inertia kept it relatively stationary while the surrounding frame moved with the earth, their instrument traced jagged lines onto a rotating drum of smoked paper, allowing geologists to measure wave arrival times and amplitudes with unprecedented precision.

Paragraph C
These mechanical recordings soon transformed humanity's understanding of the planet's interior. Because primary (P) compression waves travel faster through rock than secondary (S) shear waves, the time gap between their arrivals on a seismogram revealed the exact distance to an earthquake's epicenter. Even more remarkably, in 1909 the Croatian meteorologist Andrija Mohorovičić noticed that seismic waves from shallow quakes arrived at distant stations in two distinct pulses, leading him to discover the boundary between Earth's crust and denser mantle. Within three decades, seismologists had used global networks of smoked-paper seismographs to map the liquid outer core and solid inner core without ever drilling more than a few kilometers underground.

Paragraph D
Once seismologists could locate and measure earthquakes accurately, public expectations shifted toward a far more ambitious goal: predicting when and where the next major quake would strike. During the 1960s and 1970s, optimism ran high. Researchers searched eagerly for reliable "precursors"—subtle warning signs preceding a rupture—such as rising radon gas concentrations in well water, unusual fluctuations in local magnetic fields, micro-tremor swarms, or erratic animal behavior. In February 1975, Chinese authorities evacuated nearly a million residents of Haicheng hours before a magnitude 7.3 earthquake devastated the city, a triumph widely hailed as proof that short-term prediction was within reach.

Paragraph E
That optimism proved short-lived. Just seventeen months later, in July 1976, a catastrophic magnitude 7.6 earthquake struck Tangshan without any recognizable foreshocks or precursory signals, claiming hundreds of thousands of lives. Subsequent decades of intensive monitoring along California's Parkfield segment—one of the most densely instrumented fault zones on Earth—further humbled the field. Although seismologists had forecast a major Parkfield quake for the late 1980s based on regular historical intervals, the rupture did not arrive until 2004, and it occurred without detectable pre-slip warnings on strainmeters or borehole sensors.

Paragraph F
Today, most geophysicists draw a sharp distinction between long-term "forecasting" and short-term "prediction." While fault-trenching and GPS geodesy allow scientists to estimate the probability of a major rupture over decades, pinpointing the exact day and magnitude of an impending quake remains elusive due to the chaotic, nonlinear friction of buried fault networks. Instead, modern seismic safety relies heavily on "earthquake early warning" systems. By detecting fast-moving, relatively harmless P-waves within seconds of a fault rupture and transmitting electronic alerts ahead of slower, destructive S-waves, automated networks in Japan, Mexico, and the western United States can halt high-speed trains and alert citizens seconds before intense shaking begins.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Zhang Heng's bronze vessel could predict an earthquake several hours before the tremor began.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that Zhang Heng's seismoscope 'could only indicate the directional bearing of a tremor after it had already arrived.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "John Milne and his colleagues developed their horizontal-pendulum seismograph while working in Japan.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B states that 'Working in Japan during the 1880s, a trio of British scientists—John Milne, James Alfred Ewing, and Thomas Gray—pioneered the horizontal-pendulum seismograph.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Andrija Mohorovičić's discovery was made by analyzing seismic waves from deep volcanic eruptions.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states that Mohorovičić noticed two distinct pulses from 'shallow quakes,' not deep volcanic eruptions.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The 1975 evacuation of Haicheng saved lives before a major earthquake struck the city.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that Chinese authorities 'evacuated nearly a million residents of Haicheng hours before a magnitude 7.3 earthquake devastated the city.'",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "The 2004 Parkfield earthquake caused more financial damage than the 1976 Tangshan earthquake.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E discusses both Tangshan (1976) and Parkfield (2004), but makes no comparison of their financial damage.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "In Zhang Heng's device, an internal ______ leaned toward the direction of the seismic wave to drop a bronze ball.",
        options_json: null,
        correct_answer: "pendulum",
        explanation: "Paragraph A explains that 'an internal pendulum tilted toward the shockwave's direction, triggering a lever.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Milne's instrument recorded earth tremors as jagged lines on a turning cylinder of ______.",
        options_json: null,
        correct_answer: "smoked paper",
        explanation: "Paragraph B states that their instrument 'traced jagged lines onto a rotating drum of smoked paper.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "During the 1960s and 1970s, scientists looked for warning signs such as elevated levels of ______ in well water.",
        options_json: null,
        correct_answer: "radon gas",
        explanation: "Paragraph D lists 'rising radon gas concentrations in well water' among the precursors researchers searched for.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Modern early warning systems detect rapid P-waves first and send alerts before slower ______ arrive.",
        options_json: null,
        correct_answer: "S-waves",
        explanation: "Paragraph F explains that automated networks transmit electronic alerts 'ahead of slower, destructive S-waves.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How did nineteenth-century seismographs help geologists locate an earthquake's epicenter?",
        options_json: [
          "By measuring the depth of holes drilled into the mantle",
          "By comparing the arrival times of faster P-waves and slower S-waves",
          "By tracking changes in radon gas inside underground mines",
          "By observing the direction in which dragon statues tilted"
        ],
        correct_answer: "By comparing the arrival times of faster P-waves and slower S-waves",
        explanation: "Paragraph C explains that because P-waves travel faster than S-waves, 'the time gap between their arrivals on a seismogram revealed the exact distance to an earthquake's epicenter.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why did the 2004 Parkfield earthquake challenge seismologists' expectations?",
        options_json: [
          "It occurred later than predicted and showed no detectable pre-slip warning signs.",
          "It was too weak to be recorded by borehole sensors or strainmeters.",
          "It happened immediately after a magnitude 7.6 foreshock.",
          "It proved that California faults never experience repeat ruptures."
        ],
        correct_answer: "It occurred later than predicted and showed no detectable pre-slip warning signs.",
        explanation: "Paragraph E notes that although forecast for the late 1980s, 'the rupture did not arrive until 2004, and it occurred without detectable pre-slip warnings.'",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how seismic recordings allowed scientists to map Earth's internal layers?",
        options_json: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E"],
        correct_answer: "Paragraph C",
        explanation: "Paragraph C describes how Mohorovičić discovered the crust-mantle boundary and how seismologists mapped the liquid outer core and solid inner core.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph contrasts long-term probability estimates with modern automated alert networks?",
        options_json: ["Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F contrasts long-term 'forecasting' via GPS geodesy with short-term 'prediction' and describes modern earthquake early warning systems.",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 15 - PASSAGE 2 (Part 2, Medium, 13 Questions, Paragraphs A-G)
  // =========================================================================
  {
    passage_group_id: "ielts-r-15-p2",
    passage_title: "Unraveling the Thread: Circular Fashion and the Limits of Textile Recycling",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Over the past two decades, the global apparel industry has undergone a dramatic acceleration in production and consumption. Driven by the "fast fashion" business model—which compresses design-to-retail cycles into a matter of weeks—global clothing output roughly doubled between 2000 and 2020, while the average number of times a garment is worn before disposal plummeted by more than a third. The environmental footprint of this linear "take-make-waste" system is immense: textile manufacturing accounts for an estimated eight to ten percent of global greenhouse gas emissions, consumes vast quantities of freshwater for cotton irrigation, and releases persistent synthetic microfibers into marine ecosystems during laundering.

Paragraph B
In response to mounting regulatory scrutiny and consumer concern, major fashion brands have increasingly championed "circular fashion"—a closed-loop paradigm in which discarded garments are collected, processed, and regenerated into new clothing of equivalent quality. In principle, circularity promises to decouple apparel production from virgin resource extraction. Yet in practice, the industry remains overwhelmingly linear: industry-wide assessments indicate that less than one percent of discarded textiles worldwide are currently recycled into new garments. The remaining ninety-nine percent are either incinerated, landfilled, or "downcycled" into low-grade industrial wiping cloths, carpet padding, and acoustic insulation.

Paragraph C
The primary bottleneck lies in the physical and chemical complexity of modern garments. Unlike aluminum cans or clear glass bottles, which are composed of uniform, easily remelted materials, a single pair of trousers or winter jacket typically blends multiple fibers—such as cotton woven with polyester and elastane—alongside metallic zippers, plastic buttons, synthetic sewing threads, and chemical dyes. Traditional mechanical recycling, which shreds discarded fabric into loose fibers for respinning, inevitably shortens fiber length and weakens tensile strength. Consequently, mechanically recycled cotton must be blended with substantial proportions of virgin fiber to remain durable enough for wearable clothing.

Paragraph D
To overcome the quality degradation of mechanical shredding, chemical engineers are developing advanced "fiber-to-fiber" recycling technologies. In cellulosic chemical recycling, shredded cotton or viscose waste is dissolved in specialized solvents—such as ionic liquids or N-methylmorpholine N-oxide (NMMO)—to extract pure cellulose pulp, which is then extruded through spinnerets into regenerated fibers with strength comparable to virgin lyocell. Meanwhile, hydrothermal and enzymatic depolymerization processes target polyester waste, breaking long polyethylene terephthalate (PET) chains back down into their constituent chemical monomers so they can be repolymerized into virgin-grade synthetic yarn without loss of clarity or elasticity.

Paragraph E
Despite promising laboratory breakthroughs, scaling chemical textile recycling to commercial viability faces formidable logistical hurdles. Automated sorting represents a critical missing link: human sorters cannot reliably distinguish a 65/35 cotton-polyester blend from an 80/20 blend by touch alone, yet chemical reactors require tightly controlled feedstock purity to avoid costly contamination. Emerging near-infrared (NIR) optical scanners can identify fiber compositions on high-speed conveyor belts, but dark dyes, surface coatings, and multi-layered linings frequently confuse sensor readings. Furthermore, removing trims—buttons, rivets, and elastic waistbands—remains labor-intensive and difficult to automate economically.

Paragraph F
A second, rarely publicized barrier involves the economics of virgin versus recycled feedstocks. Petroleum-derived virgin polyester remains remarkably inexpensive, leaving chemical recyclers struggling to compete on price without sustained policy intervention. At the same time, many garments marketed today as "recycled polyester" are actually manufactured from clear plastic beverage bottles rather than old clothes. While this practice diverts bottles from landfills in the short term, beverage-industry groups warn that the fashion sector is cannibalizing a closed-loop bottle-to-bottle recycling stream—turning infinitely recyclable food-grade PET into blended garments that can never be recycled again.

Paragraph G
Consequently, circularity researchers argue that recycling technology alone cannot rescue the fashion industry from overproduction. True circularity must begin at the design stage through "design for disassembly": using mono-material fabrics, water-soluble stitching threads that dissolve under controlled heat, and standardized digital product passports that encode a garment's exact chemical composition. Paired with Extended Producer Responsibility (EPR) laws—which require brands to finance end-of-life collection and sorting—such structural reforms could finally shift apparel from disposable novelty toward durable, genuinely regenerative stewardship.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Which paragraph explains why garments made from recycled plastic bottles may actually harm existing recycling systems?",
        options_json: ["Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F"],
        correct_answer: "Paragraph F",
        explanation: "Paragraph F explains that turning clear beverage bottles into blended garments cannibalizes the closed-loop bottle-to-bottle recycling stream.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes emerging chemical methods that break synthetic and natural fibers down to their molecular building blocks?",
        options_json: ["Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph G"],
        correct_answer: "Paragraph D",
        explanation: "Paragraph D details cellulosic chemical recycling with solvents and hydrothermal/enzymatic depolymerization of polyester into monomers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines sensor-based sorting challenges caused by fabric colors and garment hardware?",
        options_json: ["Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph E",
        explanation: "Paragraph E discusses near-infrared (NIR) scanners confused by dark dyes and coatings, as well as the difficulty of removing buttons and rivets.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph proposes upstream changes in how clothes are originally constructed and tracked?",
        options_json: ["Paragraph B", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        correct_answer: "Paragraph G",
        explanation: "Paragraph G advocates 'design for disassembly' using mono-material fabrics, water-soluble threads, and digital product passports.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Between 2000 and 2020, people wore each item of clothing more times on average before throwing it away.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that between 2000 and 2020, 'the average number of times a garment is worn before disposal plummeted by more than a third.'",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Currently, over ten percent of discarded clothing worldwide is turned back into new garments of equal quality.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B reports that 'less than one percent of discarded textiles worldwide are currently recycled into new garments.'",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Mechanically shredded cotton fibers usually need to be mixed with new cotton to make durable clothing.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that shredding shortens fiber length and weakens strength, so 'mechanically recycled cotton must be blended with substantial proportions of virgin fiber.'",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Extended Producer Responsibility laws have already been adopted by every country in the European Union.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G mentions Extended Producer Responsibility (EPR) laws as a needed reform, without stating which countries or regions have already adopted them.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Most discarded textiles that are not burned or buried are ______ into lower-value products like carpet padding.",
        options_json: null,
        correct_answer: "downcycled",
        explanation: "Paragraph B notes that the remaining ninety-nine percent are incinerated, landfilled, or '\"downcycled\" into low-grade industrial wiping cloths, carpet padding, and acoustic insulation.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In cellulosic recycling, cotton waste is dissolved in solvents to produce pure ______.",
        options_json: null,
        correct_answer: "cellulose pulp",
        explanation: "Paragraph D states that cotton or viscose waste is dissolved in specialized solvents 'to extract pure cellulose pulp.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Designing clothes with ______ threads that melt under controlled heat makes disassembly easier.",
        options_json: null,
        correct_answer: "water-soluble",
        explanation: "Paragraph G recommends 'water-soluble stitching threads that dissolve under controlled heat' as part of design for disassembly.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why is mechanical recycling less suitable for producing high-quality new garments?",
        options_json: [
          "It requires expensive ionic liquids that cannot be reused.",
          "Shredding fabric shortens the fibers and reduces their strength.",
          "It can only process synthetic polyester and not natural cotton.",
          "It releases more marine microfibers than washing clothes."
        ],
        correct_answer: "Shredding fabric shortens the fibers and reduces their strength.",
        explanation: "Paragraph C explains that traditional mechanical recycling 'shreds discarded fabric into loose fibers' which 'inevitably shortens fiber length and weakens tensile strength.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What economic challenge do chemical textile recyclers currently face?",
        options_json: [
          "Consumers refuse to buy clothing made from regenerated lyocell.",
          "Virgin polyester made from petroleum is still very cheap.",
          "Beverage companies charge high fees for used plastic bottles.",
          "NIR optical scanners are banned in most European sorting centers."
        ],
        correct_answer: "Virgin polyester made from petroleum is still very cheap.",
        explanation: "Paragraph F states that 'Petroleum-derived virgin polyester remains remarkably inexpensive, leaving chemical recyclers struggling to compete on price.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 15 - PASSAGE 3 (Part 3, Hard, 14 Questions, Paragraphs A-H)
  // =========================================================================
  {
    passage_group_id: "ielts-r-15-p3",
    passage_title: "Architecture of Attention: Cognitive Load Theory in Multimedia Learning",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
As digital classrooms, interactive simulations, and instructional videos proliferate, educators frequently assume that richer, more visually stimulating media automatically produce deeper comprehension. Yet decades of experimental psychology suggest that poorly designed multimedia can actually hinder learning by overwhelming the brain's information-processing bottleneck. Developed by Australian educational psychologist John Sweller in the late 1980s, Cognitive Load Theory (CLT) provides a rigorous framework for understanding how instructional design interacts with human cognitive architecture—specifically, the interplay between an extraordinarily limited working memory and a virtually limitless long-term memory.

Paragraph B
In Sweller's model, working memory—the mental workspace where novel information is temporarily held and manipulated—can process only roughly four to seven discrete elements simultaneously, and only for a few seconds without active rehearsal. Long-term memory, by contrast, stores vast networks of organized knowledge structures known as "schemas." Once a complex procedure or concept is consolidated into a schema, it can be retrieved into working memory as a single automated chunk, drastically reducing mental effort. Consequently, the central aim of instruction is not merely to transmit isolated facts, but to facilitate schema acquisition without exceeding working memory's narrow capacity.

Paragraph C
Cognitive Load Theory partitions mental effort during learning into three distinct categories. "Intrinsic load" reflects the inherent conceptual complexity of the material itself and the degree of element interactivity—for instance, balancing a chemical equation requires holding multiple atomic ratios in mind simultaneously, whereas memorizing isolated vocabulary words imposes low element interactivity. "Extraneous load" stems from suboptimal instructional presentation, such as cluttered slides, confusing navigation, or irrelevant decorative animations that force learners to waste mental resources decoding the medium rather than the message. Finally, "germane load" denotes the productive cognitive effort devoted directly to constructing and automating schemas.

Paragraph D
Building on CLT, psychologist Richard Mayer formulated the Cognitive Theory of Multimedia Learning, emphasizing that the human brain processes visual and auditory information through two semi-independent channels. When an instructional designer presents a complex diagram alongside a written paragraph on the same screen, both the diagram and the printed text compete for the visual channel, forcing the learner's eyes to dart back and forth in what Sweller termed the "split-attention effect." Conversely, pairing the diagram with spoken narration offloads the verbal explanation onto the auditory channel, expanding effective working-memory capacity—a phenomenon documented as the "modality effect."

Paragraph E
Equally counterintuitive is the "redundancy effect." Many instructors assume that displaying identical text verbatim on screen while reading it aloud reinforces comprehension for all learners. Empirical trials repeatedly demonstrate the opposite for proficient readers: synchronizing spoken narration with dense on-screen text forces working memory to coordinate two parallel verbal streams, generating extraneous load that depresses test performance compared with narration paired with concise visual cues or diagrams alone. Similarly, adding seductive details—entertaining anecdotes, background music, or flashy transitions—consistently diverts attention away from core causal mechanisms.

Paragraph F
Crucially, instructional techniques that benefit novices can paradoxically impede advanced learners—a dynamic known as the "expertise reversal effect." For a beginner studying geometry or computer programming, step-by-step worked examples dramatically lower extraneous load by eliminating blind trial-and-error search. However, once a learner has already internalized foundational schemas, forcing them to study detailed, scaffolded explanations creates redundant processing that interferes with their fluent problem-solving routines. Effective multimedia environments must therefore adapt dynamically, fading instructional scaffolding as learner competence grows.

Paragraph G
Despite its widespread influence on curriculum design, Cognitive Load Theory faces persistent methodological critiques. Because cognitive load cannot be observed directly, researchers have historically relied on subjective self-rating scales—asking students after a lesson how mentally effortful they found a task—or secondary-task reaction-time probes. Critics contend that retrospective self-reports conflate intrinsic difficulty with extraneous confusion, while physiological proxies such as pupillometry, eye-tracking fixation durations, and electroencephalography (EEG) remain noisy and difficult to interpret in authentic, noisy classroom settings.

Paragraph H
Furthermore, some educational theorists argue that CLT's emphasis on minimizing extraneous friction risks undervaluing "productive struggle"—desirable difficulties that prompt learners to generate explanations, confront misconceptions, and regulate their own motivation. Recent syntheses attempt to bridge this divide by distinguishing between unnecessary navigational clutter, which should always be eliminated, and generative cognitive effort, which deepens long-term retention when learners possess sufficient prior knowledge. Ultimately, multimedia design succeeds not by maximizing sensory spectacle, but by aligning every graphic, word, and pause with the biological constraints of the human mind.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "According to Paragraph B, why are 'schemas' vital for efficient thinking?",
        options_json: [
          "They expand the duration of working memory from a few seconds to several hours.",
          "They allow complex knowledge to be handled as a single unit, saving working memory capacity.",
          "They prevent learners from needing to rehearse novel information in long-term memory.",
          "They ensure that every isolated fact is stored separately in the visual channel."
        ],
        correct_answer: "They allow complex knowledge to be handled as a single unit, saving working memory capacity.",
        explanation: "Paragraph B explains that once consolidated into a schema, complex knowledge 'can be retrieved into working memory as a single automated chunk, drastically reducing mental effort.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What distinguishes 'intrinsic load' from 'extraneous load' in Paragraph C?",
        options_json: [
          "Intrinsic load arises from the material's inherent complexity, whereas extraneous load comes from poor instructional design.",
          "Intrinsic load affects only novice learners, whereas extraneous load affects only experts.",
          "Intrinsic load can be eliminated by removing animations, whereas extraneous load cannot be changed.",
          "Intrinsic load is processed in the auditory channel, whereas extraneous load uses the visual channel."
        ],
        correct_answer: "Intrinsic load arises from the material's inherent complexity, whereas extraneous load comes from poor instructional design.",
        explanation: "Paragraph C defines intrinsic load as 'the inherent conceptual complexity of the material itself' and extraneous load as stemming 'from suboptimal instructional presentation.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How does the 'modality effect' described in Paragraph D improve learning?",
        options_json: [
          "By repeating identical written paragraphs at the bottom of every diagram",
          "By delivering verbal explanations through sound while showing diagrams visually",
          "By removing all visual diagrams so students focus exclusively on spoken lectures",
          "By slowing down narration speed to match the learner's reading pace"
        ],
        correct_answer: "By delivering verbal explanations through sound while showing diagrams visually",
        explanation: "Paragraph D states that 'pairing the diagram with spoken narration offloads the verbal explanation onto the auditory channel, expanding effective working-memory capacity.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What does the 'expertise reversal effect' in Paragraph F imply for educators?",
        options_json: [
          "Expert learners should always be taught using the exact same worked examples as beginners.",
          "Detailed step-by-step guidance should be gradually reduced as students gain mastery.",
          "Beginners learn faster through unguided trial-and-error than through worked examples.",
          "Advanced students do not possess schemas in long-term memory."
        ],
        correct_answer: "Detailed step-by-step guidance should be gradually reduced as students gain mastery.",
        explanation: "Paragraph F explains that worked examples hinder advanced learners by creating redundant processing, so environments must 'fad[e] instructional scaffolding as learner competence grows.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What criticism of Cognitive Load Theory is raised in Paragraph G?",
        options_json: [
          "It ignores the existence of long-term memory in adult learners.",
          "Its measurement tools struggle to separate different types of load accurately.",
          "It has never been tested in controlled psychological experiments.",
          "It relies exclusively on EEG data from elementary school classrooms."
        ],
        correct_answer: "Its measurement tools struggle to separate different types of load accurately.",
        explanation: "Paragraph G notes that retrospective self-reports 'conflate intrinsic difficulty with extraneous confusion' and physiological proxies like pupillometry and EEG 'remain noisy and difficult to interpret.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "More visually stimulating multimedia presentations consistently lead to better test scores.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that 'poorly designed multimedia can actually hinder learning,' and Paragraph E notes that flashy transitions and seductive details divert attention from core mechanisms.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Memorizing isolated vocabulary words involves lower element interactivity than balancing a chemical equation.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that balancing a chemical equation requires holding multiple atomic ratios simultaneously, 'whereas memorizing isolated vocabulary words imposes low element interactivity.'",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "For fluent readers, displaying exact transcripts on screen during a narrated diagram improves comprehension.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E explains that synchronizing spoken narration with dense on-screen text generates extraneous load 'that depresses test performance' for proficient readers.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "John Sweller originally developed Cognitive Load Theory while studying high school history textbooks.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph A states Sweller developed CLT in the late 1980s, but does not mention high school history textbooks.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Some theorists worry that eliminating all mental friction may deprive students of beneficial learning challenges.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph H notes that some theorists argue CLT's emphasis on minimizing friction 'risks undervaluing \"productive struggle\"—desirable difficulties that prompt learners to generate explanations.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Human working memory can typically handle only four to seven ______ at the same time.",
        options_json: null,
        correct_answer: "discrete elements",
        explanation: "Paragraph B states that working memory 'can process only roughly four to seven discrete elements simultaneously.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Productive mental effort used directly to build and automate schemas is called ______.",
        options_json: null,
        correct_answer: "germane load",
        explanation: "Paragraph C defines '\"germane load\"' as 'the productive cognitive effort devoted directly to constructing and automating schemas.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "When learners must look back and forth between a diagram and printed text, they experience the ______.",
        options_json: null,
        correct_answer: "split-attention effect",
        explanation: "Paragraph D states that forcing the learner's eyes to dart back and forth between a diagram and printed text is what Sweller termed 'the \"split-attention effect.\"'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph reconciles Cognitive Load Theory with the idea of 'desirable difficulties'?",
        options_json: ["Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        correct_answer: "Paragraph H",
        explanation: "Paragraph H discusses recent syntheses that bridge CLT and 'productive struggle' by distinguishing navigational clutter from generative cognitive effort.",
        difficulty: "hard",
      },
    ],
  },
];
