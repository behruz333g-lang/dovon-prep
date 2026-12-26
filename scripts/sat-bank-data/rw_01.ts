import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // EASY (15 Questions: 8 Sentence Completion, 7 Meaning in Context)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "During her early expeditions across the Atacama Desert, botanist Camila Fuentes noticed that several desert shrubs sprouted only after rare coastal fogs rolled inland. Because rainfall in the region can remain absent for years, these mist-harvesting plants must ______ every brief drop of atmospheric moisture to survive until the next season.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "discard",
      B: "evaporate",
      C: "conserve",
      D: "overlook",
    },
    correct_option: "C",
    explanation:
      '"Conserve" fits because the passage emphasizes extreme scarcity of rainfall, requiring plants to preserve every drop of fog moisture. "Discard" contradicts the survival need described.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "When marine archaeologist Henrik Lindholm examined the timber hull of a seventeenth-century merchant vessel recovered from the Baltic Sea, he was struck by how intact the wood remained. Cold, low-oxygen water had slowed fungal decay so effectively that even delicate carvings along the stern were still clearly visible.",
    question_text:
      "As used in the text, what does the word \"intact\" most nearly mean?",
    options: {
      A: "fragile",
      B: "undamaged",
      C: "submerged",
      D: "ordinary",
    },
    correct_option: "B",
    explanation:
      '"Undamaged" matches the context, which notes that slowed decay left even delicate carvings clearly visible. "Submerged" describes the ship\'s past location rather than the wood\'s preserved condition.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Although nineteenth-century composer Clara Schumann was widely celebrated as a concert pianist, her own orchestral and chamber works were performed far less frequently during her lifetime. Recent recordings by violinist Mei-Ling Zhou have helped ______ Schumann's compositions to modern audiences who previously knew her only as a performer.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "conceal",
      B: "restrict",
      C: "postpone",
      D: "introduce",
    },
    correct_option: "D",
    explanation:
      '"Introduce" logically describes bringing Schumann\'s lesser-known compositions to modern listeners who previously knew only her piano performances. "Restrict" implies limiting access, opposite to the passage\'s point.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "In his 1922 essay collection, critic Lionel Davenport argued that short-story writers should avoid unnecessary ornament in their prose. Rather than stretching a simple scene across pages of elaborate description, Davenport urged authors to favor crisp sentences that convey emotion directly without distracting the reader.",
    question_text:
      "As used in the text, what does the word \"convey\" most nearly mean?",
    options: {
      A: "communicate",
      B: "imitate",
      C: "suppress",
      D: "exaggerate",
    },
    correct_option: "A",
    explanation:
      '"Communicate" accurately reflects how crisp sentences express emotion directly to readers. "Exaggerate" conflicts with Davenport\'s call to avoid unnecessary ornament.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "To determine whether urban songbirds adjust their calls around heavy traffic, acoustic ecologist Priya Nair placed microphones in twenty neighborhood parks. She found that sparrows nesting near major highways sang at noticeably higher pitches than rural sparrows, a shift that prevents their songs from being ______ by low-frequency engine noise.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "amplified",
      B: "copied",
      C: "drowned out",
      D: "recorded",
    },
    correct_option: "C",
    explanation:
      '"Drowned out" explains why birds shift to higher pitches: so low-frequency traffic noise does not mask their songs. "Amplified" means made louder, which engine noise would not do to bird calls.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Before synthetic dyes became inexpensive in the late 1800s, textile historian Esteban Ruiz notes, workshops in Oaxaca relied on cochineal insects to produce vibrant crimson cloth. Harvesting thousands of tiny insects from prickly pear cacti required steady patience, making cochineal-dyed garments prized possessions reserved for ceremonial occasions.",
    question_text:
      "As used in the text, what does the word \"prized\" most nearly mean?",
    options: {
      A: "fragile",
      B: "ancient",
      C: "affordable",
      D: "valued",
    },
    correct_option: "D",
    explanation:
      '"Valued" fits because labor-intensive harvesting made the crimson garments special items saved for ceremonies. "Affordable" is the opposite of the implied rarity and cost.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "While many visitors assume that bamboo forests grow slowly like oak trees, agricultural researcher Kenji Watanabe notes that certain giant bamboo species can add nearly a meter of height in a single day. This ______ growth rate makes bamboo an appealing renewable material for flooring and scaffolding.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "sluggish",
      B: "rapid",
      C: "unpredictable",
      D: "gradual",
    },
    correct_option: "B",
    explanation:
      '"Rapid" directly summarizes adding nearly a meter of height in a single day, contrasting with slow-growing oak trees. "Gradual" and "sluggish" contradict the measurement given.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Geologist Tessa Albright spent three summers mapping glacial valleys in Montana before publishing her survey. Although her colleagues praised the clarity of her maps, Albright insisted that her conclusions were preliminary, noting that deeper ice cores would be needed to confirm the exact age of the oldest moraines.",
    question_text:
      "As used in the text, what does the word \"preliminary\" most nearly mean?",
    options: {
      A: "tentative",
      B: "outdated",
      C: "exhaustive",
      D: "faulty",
    },
    correct_option: "A",
    explanation:
      '"Tentative" captures the idea that her conclusions are initial and await confirmation from deeper ice cores. "Faulty" wrongly implies errors rather than incomplete evidence.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "At the turn of the twentieth century, astronomer Annie Jump Cannon cataloged hundreds of thousands of stars by studying glass photographic plates. Her streamlined classification system sorted stellar spectra according to surface temperature, replacing several clumsy earlier schemes and helping ______ the way astronomers organize stars today.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "complicate",
      B: "abandon",
      C: "obscure",
      D: "establish",
    },
    correct_option: "D",
    explanation:
      '"Establish" conveys that her streamlined system set the foundation still used by astronomers today. "Complicate" contradicts the description of her system as streamlined.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "In her memoir of growing up beside Lake Superior, novelist Miriam Okafor recalls how winter storms could transform the shoreline overnight. Huge plates of drifting ice would pile against the breakwater, creating jagged ridges that blocked the harbor mouth until mild April winds finally broke them apart.",
    question_text:
      "As used in the text, what does the word \"transform\" most nearly mean?",
    options: {
      A: "protect",
      B: "measure",
      C: "alter",
      D: "photograph",
    },
    correct_option: "C",
    explanation:
      '"Alter" matches the description of storms piling huge ice plates and jagged ridges along the shore, changing its appearance and access. "Protect" is unsupported by the blocking of the harbor.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Museum conservator David Alverez cautioned against cleaning the medieval tapestry with harsh chemical solvents. Even though a mild wash might leave faint stains behind, Alverez argued that preserving the natural strength of the wool fibers was far more ______ than achieving a spotless surface.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "trivial",
      B: "important",
      C: "hazardous",
      D: "improbable",
    },
    correct_option: "B",
    explanation:
      '"Important" reflects Alverez\'s priority: keeping the wool fibers strong outweighs removing every stain. "Hazardous" reverses his warning, which applied to harsh solvents rather than preservation.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Psychologist Samuel Mensah observed that students who explain a geometry proof aloud to a classmate often notice gaps in their own reasoning immediately. Verbalizing each step forces learners to test whether their assumptions actually connect, turning casual review into an active check on understanding.",
    question_text:
      "As used in the text, what does the word \"gaps\" most nearly mean?",
    options: {
      A: "flaws",
      B: "delays",
      C: "distances",
      D: "agreements",
    },
    correct_option: "A",
    explanation:
      '"Flaws" (or missing logical links) fits the context of checking whether assumptions in a geometry proof connect properly. "Distances" uses a literal spatial meaning that does not fit reasoning.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Because traditional concrete production releases substantial carbon dioxide, materials engineer Nadia Kowalski tested volcanic ash as a partial substitute for cement. Her bridge-deck trials revealed that the ash mixture matched standard concrete in strength while ______ overall emissions by nearly a third.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "doubling",
      B: "measuring",
      C: "reducing",
      D: "ignoring",
    },
    correct_option: "C",
    explanation:
      '"Reducing" fits the goal of addressing carbon dioxide released by traditional concrete through a volcanic-ash substitute. "Doubling" would worsen the environmental problem described.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Although honeybees are famous for their waggle dance, entomologist Ruthie Callahan notes that bumblebees rely on a simpler alert system when they return with rich nectar. Rather than encoding exact flight directions, a successful bumblebee releases an energizing scent inside the nest that prompts nestmates to forage.",
    question_text:
      "As used in the text, what does the word \"prompts\" most nearly mean?",
    options: {
      A: "prevents",
      B: "confuses",
      C: "delays",
      D: "encourages",
    },
    correct_option: "D",
    explanation:
      '"Encourages" matches how an energizing scent motivates nestmates to go out and forage. "Prevents" and "delays" state the opposite effect.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "easy",
    passage:
      "Historian Mateo Villalobos notes that early public libraries in industrial towns did more than lend novels to factory workers. By hosting evening lectures and providing warm reading rooms, these institutions helped ______ civic participation among residents who had few other spaces for community discussion.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "discourage",
      B: "foster",
      C: "replace",
      D: "conceal",
    },
    correct_option: "B",
    explanation:
      '"Foster" means to promote or encourage, fitting the idea that lectures and reading rooms supported civic participation. "Discourage" contradicts the supportive role described.',
  },

  // =========================================================================
  // MEDIUM (20 Questions: 10 Sentence Completion, 10 Meaning in Context)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "In studying nineteenth-century abolitionist newspapers, scholar Amara Osei found that editors frequently reprinted speeches from rival journals even when they disagreed with the speaker's strategy. Rather than presenting a uniform viewpoint, these papers cultivated a ______ debate in which readers weighed competing proposals for reform.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "monotonous",
      B: "secretive",
      C: "vigorous",
      D: "ceremonial",
    },
    correct_option: "C",
    explanation:
      '"Vigorous" fits the contrast with "uniform viewpoint," highlighting lively engagement among competing proposals. "Monotonous" suggests dull sameness, contradicting the presence of rival views.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Neurobiologist Tomas Herrera cautions against reading too much into single-neuron recordings when studying memory. Because complex recollections emerge from networks spanning multiple brain regions, focusing exclusively on one cell risks mistaking a minor relay signal for the governing force behind an entire thought.",
    question_text:
      "As used in the text, what does the word \"governing\" most nearly mean?",
    options: {
      A: "controlling",
      B: "political",
      C: "temporary",
      D: "predictable",
    },
    correct_option: "A",
    explanation:
      '"Controlling" reflects the warning against treating a minor relay signal as the primary directing force of a thought. "Political" is a literal sense of "govern" that does not apply to neural networks.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "When architect Leila Haddad designed a community clinic in a densely populated district of Tunis, she avoided enclosing the waiting area behind solid concrete walls. Instead, she installed perforated terracotta screens that admit afternoon breezes while ______ patients from direct street glare.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "exposing",
      B: "distracting",
      C: "isolating",
      D: "shielding",
    },
    correct_option: "D",
    explanation:
      '"Shielding" aligns with perforated screens letting air pass through while blocking harsh street glare. "Isolating" overstates the barrier, since the design specifically avoids solid enclosing walls.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Literary historian Hannah Lindqvist observes that eighteenth-century travel diaries often blended factual navigation logs with imaginative sketches of distant harbors. Modern readers expecting strict journalism may find this mixture jarring, yet contemporary audiences prized such accounts precisely because observation and invention sat comfortably side by side.",
    question_text:
      "As used in the text, what does the word \"jarring\" most nearly mean?",
    options: {
      A: "repetitive",
      B: "unsettling",
      C: "persuasive",
      D: "humorous",
    },
    correct_option: "B",
    explanation:
      '"Unsettling" matches how readers expecting strict journalism might react negatively to an unexpected blend of fact and invention, contrasting with contemporary readers who enjoyed it. "Repetitive" refers to sameness rather than clashing expectations.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "During her ten-year survey of alpine wildflowers, ecologist Beatrice Moreau discovered that plants on wind-swept ridges flowered earlier each spring as snowpack thinned. However, early blooming carried a steep cost: late-May frosts repeatedly damaged exposed blossoms, ______ seed production across the highest elevations.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "stabilizing",
      B: "accelerating",
      C: "curtailing",
      D: "diversifying",
    },
    correct_option: "C",
    explanation:
      '"Curtailing" means reducing or cutting short, matching the "steep cost" of frost damage to blossoms. "Accelerating" contradicts the negative impact described.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Software historian Julian Park argues that early spreadsheet programs succeeded not because they invented new mathematics, but because they translated familiar ledger grids onto glowing screens. Accountants immediately recognized rows and columns they had used for decades, lowering the barrier to adopting personal computers.",
    question_text:
      "As used in the text, what does the word \"translated\" most nearly mean?",
    options: {
      A: "interpreted into another language",
      B: "copied without permission",
      C: "simplified for beginners",
      D: "adapted into a new medium",
    },
    correct_option: "D",
    explanation:
      '"Adapted into a new medium" fits transferring paper ledger grids onto computer screens. "Interpreted into another language" reflects a narrower, literal sense of "translate" that misses the technological shift.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Although playwright August Wilson is celebrated for sweeping ten-play chronicles of Black life in Pittsburgh, director Fatima Al-Mansoor notes that his individual scenes rely on ______ moments—a shared meal, a barber's joke, a quiet porch conversation—to reveal larger historical pressures.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "intimate",
      B: "abstract",
      C: "spectacular",
      D: "impersonal",
    },
    correct_option: "A",
    explanation:
      '"Intimate" captures small, personal everyday scenes like a shared meal or porch conversation, contrasting with "sweeping ten-play chronicles." "Spectacular" suggests grand scale rather than quiet personal moments.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "When planetary scientist Owen Gallagher examined radar images of Saturn's moon Titan, he expected the hydrocarbon lakes near the north pole to show ripples stirred by seasonal winds. Instead, the surfaces appeared strikingly flat, suggesting either that breezes were unusually calm or that a thin film damped surface motion.",
    question_text:
      "As used in the text, what does the word \"damped\" most nearly mean?",
    options: {
      A: "moistened",
      B: "suppressed",
      C: "measured",
      D: "generated",
    },
    correct_option: "B",
    explanation:
      '"Suppressed" matches the context of preventing ripples and keeping lake surfaces flat. "Moistened" reflects the unrelated everyday meaning of "damp" as slightly wet.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Economic historian Wen-Ling Hsu challenges the popular view that medieval guild regulations merely stifled innovation. Examining Flemish weaving records, she found that strict quality inspections actually built buyer trust across distant ports, ______ merchants from Bruges to expand into unfamiliar Mediterranean markets.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "deterring",
      B: "forbidding",
      C: "enabling",
      D: "relieving",
    },
    correct_option: "C",
    explanation:
      '"Enabling" supports Hsu\'s argument against the view that guilds only stifled trade: buyer trust made market expansion possible. "Deterring" reverses her thesis.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "In a 2021 study of urban heat islands, geographer Claire Beaumont noticed that two adjacent neighborhoods with identical tree cover still differed by three degrees Celsius at dusk. Tracing the discrepancy to pavement color, she concluded that dark asphalt retained daytime heat far longer than pale limestone sidewalks.",
    question_text:
      "As used in the text, what does the word \"retained\" most nearly mean?",
    options: {
      A: "held onto",
      B: "hired",
      C: "reflected",
      D: "released",
    },
    correct_option: "A",
    explanation:
      '"Held onto" fits why dark asphalt stayed warmer at dusk compared with pale sidewalks. "Reflected" and "released" would prevent the pavement from staying hot into the evening.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Because ancient Roman glassmakers rarely signed their vessels, curator Marco Bellini initially struggled to trace the origin of twelve cobalt-blue bowls in his collection. Chemical analysis of trace minerals in the sand, however, yielded a ______ signature pointing directly to workshops along the Levantine coast.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "ambiguous",
      B: "fleeting",
      C: "redundant",
      D: "distinctive",
    },
    correct_option: "D",
    explanation:
      '"Distinctive" explains how trace minerals could point directly to a specific coastal region despite the lack of maker signatures. "Ambiguous" would mean unclear, failing to resolve the origin.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Folklorist Ingrid Solberg warns collectors not to polish regional ballads into uniform literary verse before publishing them. Removing abrupt shifts in rhythm or local dialect may make a song seem smoother on the page, she argues, but it strips away the very irregularities that anchor the piece in its community.",
    question_text:
      "As used in the text, what does the word \"anchor\" most nearly mean?",
    options: {
      A: "moor a vessel to",
      B: "root firmly in",
      C: "weigh down with",
      D: "conceal within",
    },
    correct_option: "B",
    explanation:
      '"Root firmly in" captures the figurative sense of tying a ballad to its local community through dialect and rhythm. "Weigh down with" implies an unwanted burden, contrary to Solberg\'s praise of those features.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "While early robotics engineers focused on rigid steel arms designed to repeat identical factory welds, researcher Ananya Deshmukh draws inspiration from octopus tentacles. By building flexible silicone limbs driven by pressurized air, her team hopes to create surgical tools capable of navigating ______ pathways inside the human body.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "straightforward",
      B: "predictable",
      C: "winding",
      D: "spacious",
    },
    correct_option: "C",
    explanation:
      '"Winding" explains why flexible octopus-like limbs are needed instead of rigid steel arms. "Straightforward" and "spacious" would not require soft, adaptable tentacles.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Art restorer Sofia Conti spent months inspecting a Renaissance fresco whose blue sky had darkened to a muddy slate gray. Archival receipts revealed that a nineteenth-century caretaker had coated the wall with animal glue to brighten the colors, a well-meaning intervention that trapped soot and accelerated chemical tarnishing.",
    question_text:
      "As used in the text, what does the word \"intervention\" most nearly mean?",
    options: {
      A: "treatment",
      B: "dispute",
      C: "inspection",
      D: "commission",
    },
    correct_option: "A",
    explanation:
      '"Treatment" accurately describes applying animal glue to the fresco in hopes of brightening it. "Inspection" refers merely to looking at the artwork rather than altering its surface.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "To understand why certain migratory songbirds depart weeks earlier than others of the same species, ornithologist Daniel Vance tracked forty tagged thrushes from Costa Rica to Ontario. He discovered that birds wintering in coastal mangroves accumulated fat reserves faster, ______ them to begin the northern flight ahead of inland rivals.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "compelling",
      B: "forbidding",
      C: "impeding",
      D: "permitting",
    },
    correct_option: "D",
    explanation:
      '"Permitting" fits the physiological advantage: faster fat accumulation gives birds the energy needed to depart earlier. "Compelling" implies forcing them against their will, whereas "impeding" means blocking.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "In his biography of civil engineer Emily Warren Roebling, historian Arthur Pendelton emphasizes how quietly she took command of the Brooklyn Bridge project after her husband fell ill. Without seeking public titles, she mastered complex cable-tension calculations and relayed daily instructions to skeptical contractors until construction concluded.",
    question_text:
      "As used in the text, what does the word \"relayed\" most nearly mean?",
    options: {
      A: "questioned",
      B: "transmitted",
      C: "delayed",
      D: "invented",
    },
    correct_option: "B",
    explanation:
      '"Transmitted" matches passing daily technical instructions from the chief engineer\'s household to the contractors on site. "Questioned" contradicts her role in directing the work.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Although critics initially dismissed silent film director Lois Weber's 1916 drama as overly didactic, film scholar Evelyn Cho contends that its visual storytelling remains remarkably subtle. Rather than relying on heavy-handed title cards, Weber uses framing and mirrored doorways to ______ the characters' unspoken moral doubts.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "erase",
      B: "mock",
      C: "underscore",
      D: "simplify",
    },
    correct_option: "C",
    explanation:
      '"Underscore" means to emphasize subtly through visual techniques like framing and doorways, fitting Cho\'s defense against the charge of heavy-handedness. "Erase" would remove the doubts altogether.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Agronomist Felix Navarro cautions small-scale farmers against planting a single high-yield rice variety across every terraced field. While uniform crops simplify harvest schedules, they leave an entire valley vulnerable if a single strain of blight sweeps through; mixing heritage varieties provides a biological buffer against catastrophic loss.",
    question_text:
      "As used in the text, what does the word \"buffer\" most nearly mean?",
    options: {
      A: "protective cushion",
      B: "polishing tool",
      C: "sudden shortage",
      D: "financial subsidy",
    },
    correct_option: "A",
    explanation:
      '"Protective cushion" fits the contrast with vulnerability to blight: mixing varieties absorbs risk and prevents total crop loss. "Polishing tool" uses a physical meaning irrelevant to agriculture.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "When translating classical Persian poetry into English, scholar Zahra Rahimi avoids forcing strict Victorian rhyme schemes onto couplets that originally relied on fluid vowel length. Such artificial symmetry, she argues, ______ the musical cadence that gives the original verses their meditative power.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "enhances",
      B: "preserves",
      C: "mirrors",
      D: "distorts",
    },
    correct_option: "D",
    explanation:
      '"Distorts" explains why Rahimi avoids rigid English rhymes: forcing them warps the fluid cadence of the original Persian verses. "Preserves" contradicts her criticism of artificial symmetry.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "medium",
    passage:
      "Chemists long assumed that deep-sea hydrothermal vents produced organic molecules too chaotically to support organized prebiotic chemistry. Yet laboratory simulations led by Yuki Takahashi revealed that microscopic mineral pores inside vent walls act as steady reaction chambers, concentrating simple compounds until larger chains assemble.",
    question_text:
      "As used in the text, what does the word \"steady\" most nearly mean?",
    options: {
      A: "rapid",
      B: "stable",
      C: "frequent",
      D: "unbroken",
    },
    correct_option: "B",
    explanation:
      '"Stable" contrasts directly with "chaotically," showing that mineral pores provide reliable, controlled conditions where molecules can assemble. "Rapid" refers to speed rather than orderliness.',
  },

  // =========================================================================
  // HARD (15 Questions: 7 Sentence Completion, 8 Meaning in Context)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "In evaluating early twentieth-century ethnographic recordings, musicologist Gabriel Morales warns against treating field transcriptions as transparent windows onto indigenous performance. Because wax-cylinder recorders captured only brief segments and required musicians to alter seating around a horn, the resulting artifacts are inevitably ______ by the very technology meant to preserve them.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "corroborated",
      B: "vindicated",
      C: "mediated",
      D: "disseminated",
    },
    correct_option: "C",
    explanation:
      '"Mediated" means shaped or filtered through an intervening medium, matching the contrast with "transparent windows" and the physical constraints of wax-cylinder recording. "Corroborated" means confirmed, missing the distortion effect.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Political theorist Samira Benali notes that Renaissance city-states frequently issued sumptuary laws regulating who could wear silk or silver thread. Although officials framed these decrees as moral appeals for civic modesty, surviving tax ledgers betray a more calculated motive: preserving visible rank when wealthy merchants began outspending hereditary nobles.",
    question_text:
      "As used in the text, what does the word \"betray\" most nearly mean?",
    options: {
      A: "reveal",
      B: "deceive",
      C: "abandon",
      D: "undermine",
    },
    correct_option: "A",
    explanation:
      '"Reveal" captures the idiomatic sense in which tax ledgers unintentionally expose the hidden motive behind moral decrees. "Deceive" reverses the meaning—the decrees masked the motive, while the ledgers exposed it.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Paleoclimatologist Kasper Nystrom observes that abrupt warming episodes at the end of the last Ice Age appear sharper in Greenland ice cores than in Antarctic sediment records. Rather than indicating an error in one archive, this asymmetry reflects oceanic heat transport that made northern climate shifts uniquely ______ while leaving southern latitudes comparatively buffered.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "negligible",
      B: "homogeneous",
      C: "perpetual",
      D: "precipitous",
    },
    correct_option: "D",
    explanation:
      '"Precipitous" means steep or sudden, directly echoing "abrupt" and "sharper" in contrast with the buffered southern latitudes. "Homogeneous" means uniform, which contradicts the documented asymmetry.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "In her critique of nineteenth-century landscape painting, art historian Paulina Vega argues that panoramic views of the American West often traded topographic fidelity for theatrical awe. Cliffs were steepened and valleys widened until viewers mistook stagecraft for survey science, an effect that quietly naturalized territorial expansion as inevitable.",
    question_text:
      "As used in the text, what does the word \"naturalized\" most nearly mean?",
    options: {
      A: "granted citizenship to",
      B: "restored to wild habitat",
      C: "made to appear self-evident",
      D: "documented with scientific rigor",
    },
    correct_option: "C",
    explanation:
      '"Made to appear self-evident" captures how theatrical landscapes presented political expansion as an inevitable, natural process. "Documented with scientific rigor" contradicts the passage\'s claim that painters sacrificed accuracy for stagecraft.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Though evolutionary biologists once assumed that bright plumage in male tanagers evolved solely through female preference for showy mates, behavioral ecologist Soren Halvorsen proposes a more ______ explanation. His fieldwork indicates that vivid coloration also signals territorial stamina to rival males, reducing costly physical fights over nesting branches.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "dogmatic",
      B: "multifaceted",
      C: "derivative",
      D: "reductive",
    },
    correct_option: "B",
    explanation:
      '"Multifaceted" contrasts with "solely through female preference" by adding a second ecological role—signaling to rival males. "Reductive" implies oversimplifying, the opposite of expanding a single-cause theory.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Biographer Lydia Kwan observes that chemist Rosalind Franklin's laboratory notebooks are striking for their austerity. Page after page contains terse X-ray diffraction measurements with scarcely an exclamation or speculative aside, a discipline that led later commentators to misread her caution as detachment rather than rigor.",
    question_text:
      "As used in the text, what does the word \"austerity\" most nearly mean?",
    options: {
      A: "unadorned restraint",
      B: "economic hardship",
      C: "hostile impatience",
      D: "eccentric secrecy",
    },
    correct_option: "A",
    explanation:
      '"Unadorned restraint" matches the description of terse measurements with almost no exclamations or speculation. "Economic hardship" applies to budgets or policy, not notebook style.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Legal scholar Tariq Mansour contends that statutes drafted in sweeping, aspirational prose often shift real policymaking power away from legislatures and toward courts. When statutory terms remain deliberately ______, judges must supply concrete definitions case by case, effectively writing the operational rules that lawmakers avoided specifying.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "stringent",
      B: "redundant",
      C: "exhaustive",
      D: "elastic",
    },
    correct_option: "D",
    explanation:
      '"Elastic" means flexible or open to broad interpretation, explaining why judges must supply concrete definitions that lawmakers left unspecified. "Exhaustive" means thorough and complete, leaving little room for judicial rulemaking.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "In analyzing medieval Arabic astronomical tables, historian Salma Farooq noticed marginal notes written in three distinct hands across two centuries. Far from being static reference manuals, these manuscripts served as living workspaces where later scholars tested planetary models against fresh eclipses and amended outdated parameters.",
    question_text:
      "As used in the text, what does the word \"hands\" most nearly mean?",
    options: {
      A: "assistants",
      B: "gestures",
      C: "handwritings",
      D: "measurements",
    },
    correct_option: "C",
    explanation:
      '"Handwritings" fits the paleographic context of identifying three different scribes\' marginal annotations across two centuries. "Assistants" distorts the phrase "written in three distinct hands," which refers to script styles.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Philosopher of science Carmen Delgado argues that failed experiments rarely receive the analytical attention they deserve in published journals. Because negative findings are routinely shelved in laboratory drawers, the scientific record develops a distorted sheen of ______ progress, obscuring the dead ends that actually guided researchers toward viable hypotheses.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "erratic",
      B: "belated",
      C: "uninterrupted",
      D: "dubious",
    },
    correct_option: "C",
    explanation:
      '"Uninterrupted" pairs with "distorted sheen" and contrasts with "dead ends," showing how hiding failures makes progress look falsely smooth. "Erratic" would highlight rather than conceal dead ends.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Literary critic Jonathan Mercer notes that Jane Austen's narrators rarely pronounce explicit moral verdicts on minor characters. Instead, Austen lets foolish speakers convict themselves through bloated clichés and circular boasts, trusting attentive readers to register the irony without editorial prompting.",
    question_text:
      "As used in the text, what does the word \"register\" most nearly mean?",
    options: {
      A: "perceive",
      B: "record officially",
      C: "enlist",
      D: "vocalize",
    },
    correct_option: "A",
    explanation:
      '"Perceive" fits the reader\'s role of noticing subtle irony without needing explicit commentary from the narrator. "Record officially" uses a bureaucratic sense of "register" out of place in literary interpretation.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Architectural critic Kavita Subramanian observes that glass-curtain skyscrapers were marketed worldwide as emblems of climate-neutral modernity, freed from local stone or brick constraints. Yet in desert capitals, those transparent facades often prove remarkably ______, demanding relentless mechanical cooling to offset solar heat gain that thick adobe walls once deflected naturally.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "austere",
      B: "adaptable",
      C: "economical",
      D: "self-defeating",
    },
    correct_option: "D",
    explanation:
      '"Self-defeating" highlights the irony that buildings marketed as climate-neutral require massive mechanical cooling in desert climates. "Economical" contradicts the heavy energy demand described.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Microbiologist Viktor Novak points out that antibiotic resistance genes existed in soil bacteria millions of years before modern medicine. Clinical overuse did not conjure these defenses out of thin air; rather, it imposed intense selective pressure that amplified obscure microbial traits into urgent hospital threats.",
    question_text:
      "As used in the text, what does the word \"obscure\" most nearly mean?",
    options: {
      A: "illegible",
      B: "unnoticed",
      C: "harmful",
      D: "artificial",
    },
    correct_option: "B",
    explanation:
      '"Unnoticed" (or minor and hidden in background soil populations) contrasts with "urgent hospital threats" after selective pressure amplified them. "Artificial" directly contradicts the statement that these genes existed millions of years before medicine.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Sociologist Renata Silva cautions policymakers against assuming that high voter turnout automatically signals deep civic trust. In several municipal elections she studied, surges at the ballot box reflected acute anxiety over sudden tax hikes—a ______ mobilization that vanished once the disputed ordinance was repealed.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "perennial",
      B: "disinterested",
      C: "calculated",
      D: "transitory",
    },
    correct_option: "D",
    explanation:
      '"Transitory" means short-lived, matching the clause "vanished once the disputed ordinance was repealed" and contrasting with deep civic trust. "Perennial" means enduring year after year, the opposite of vanishing.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "In his study of silent-era film scores, musicologist Hector Salas emphasizes that theater pianists did not merely supply background mood. By accelerating tempos during chases or pausing abruptly before a revelation, skilled accompanists structured an audience's emotional pacing, lending dramatic cohesion to reels stitched together from disparate locations.",
    question_text:
      "As used in the text, what does the word \"lending\" most nearly mean?",
    options: {
      A: "temporarily loaning",
      B: "imparting",
      C: "borrowing",
      D: "compromising",
    },
    correct_option: "B",
    explanation:
      '"Imparting" (giving or contributing a quality) fits how music supplied dramatic cohesion to fragmented film reels. "Temporarily loaning" misreads the idiomatic expression "lending cohesion" as a financial transaction.',
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    difficulty: "hard",
    passage:
      "Whereas early twentieth-century sociologists portrayed sprawling suburbs as uniform enclaves of conformity, urban historian Eleanor Whitfield uncovers sharp economic and cultural divides beneath their manicured lawns. Deed restrictions, uneven transit links, and quiet zoning battles produced a landscape far more ______ than postwar advertisements ever acknowledged.",
    question_text:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: {
      A: "egalitarian",
      B: "pastoral",
      C: "stratified",
      D: "serene",
    },
    correct_option: "C",
    explanation:
      '"Stratified" means divided into distinct social or economic layers, directly contrasting with "uniform enclaves" and supported by "sharp economic and cultural divides." "Egalitarian" implies equality, opposite to deed restrictions and divides.',
  },
];
