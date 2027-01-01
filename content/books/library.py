"""The Orbis 1500+ library: books, chapters and the bank filter that picks each chapter's drill questions.

A chapter's text is content/books/<book slug>/<NN>-<chapter slug>.md. Its last section, "## Quick Reference",
becomes the chapter's cheat box. A Lexicon chapter also has <NN>-<chapter slug>.vocab.py with its word cards.
`drill` and `fallback` are SQL conditions on public.questions q; the fallback tops a chapter up to 12 questions.
"""

RW = "q.section = 'reading_writing'"
MATH = "q.section = 'math'"
FSS = f"{RW} AND q.skill = 'Form, Structure, and Sense'"
WIC = f"{RW} AND q.skill = 'Words in Context'"

BOOKS = [
    dict(
        slug="math-volume-1", title="Orbis SAT Math", subtitle="Core Foundations, Algebra & Data",
        volume_label="Math · Volume I", track="math", target_band="400 → 700+", cover_accent="#0B1B34",
        description="The algebra, data analysis and Desmos habits behind a 700+ Math score, taught topic by topic with worked examples and the traps the test sets.",
        chapters=[
            ("the-digital-sat-math-system", "The Digital SAT® Math System & Desmos Mastery Blueprint", "Adaptive modules, pacing, and the Desmos moves that save minutes", "Core", ["Algebra", "Advanced Math"],
             f"{MATH} AND q.skill ~* '(system|intersection)'", f"{MATH} AND q.domain = 'Algebra'"),
            ("linear-equations-and-word-problems", "Linear Equations, Inequalities & Word-Problem Translation", "Slope and intercept in context, rates, and multi-step models", "Core", ["Algebra"],
             f"{MATH} AND q.skill ~* '(linear equations in one|^linear equations$|interpreting linear|isolating|linear modeling|linear inequalit)'", f"{MATH} AND q.domain = 'Algebra'"),
            ("systems-and-parameter-traps", "Systems of Linear Equations & Parameter Traps", "No solution, infinitely many solutions, and one solution with unknown constants", "Advanced", ["Algebra"],
             f"{MATH} AND q.skill ~* '(system|infinitely many|intersection of lines)'", f"{MATH} AND q.domain = 'Algebra'"),
            ("linear-functions-and-transformations", "Linear Functions, Notation & Graph Transformations", "Function notation, tables, and shifts of a graph", "Core", ["Algebra", "Advanced Math"],
             f"{MATH} AND q.skill ~* '(linear function|function transformation|function composition|^functions$|inverse function)'", f"{MATH} AND q.domain = 'Algebra'"),
            ("ratios-rates-and-percentages", "Ratios, Rates, Unit Conversions & Percentages", "Percent change against percent of, stacked percentages, and dimensional analysis", "Core", ["Problem-Solving and Data Analysis"],
             f"{MATH} AND q.skill ~* '(ratio|rate|percent|unit|proportion|density)'", f"{MATH} AND q.domain = 'Problem-Solving and Data Analysis'"),
            ("scatterplots-models-and-data-tables", "Scatterplots, Lines of Best Fit & Data Tables", "Linear against exponential models, residuals, and conditional probability", "Advanced", ["Problem-Solving and Data Analysis"],
             f"{MATH} AND q.skill ~* '(two-variable|scatter|probability|conditional|table|model)'", f"{MATH} AND q.domain = 'Problem-Solving and Data Analysis'"),
            ("statistics-and-sampling", "Statistics & Sampling: Mean, Median, Standard Deviation & Margin of Error", "Outliers, spread, margins of error, and what a study can conclude", "Advanced", ["Problem-Solving and Data Analysis"],
             f"{MATH} AND q.skill ~* '(inference from sample|evaluating statistical|statistic|mean|median|deviation|margin|distribution|one-variable)'", f"{MATH} AND q.domain = 'Problem-Solving and Data Analysis'"),
            ("volume-one-mastery-checkpoint", "Volume I Mastery Checkpoint", "Mixed strategy and a high-yield cumulative drill", "750–800 Mastery", ["Algebra", "Problem-Solving and Data Analysis"],
             f"{MATH} AND q.domain IN ('Algebra', 'Problem-Solving and Data Analysis') AND q.difficulty = 'hard'", f"{MATH} AND q.domain IN ('Algebra', 'Problem-Solving and Data Analysis')"),
        ],
    ),
    dict(
        slug="math-volume-2", title="Orbis SAT Math", subtitle="Advanced Math, Geometry & 800 Mastery",
        volume_label="Math · Volume II", track="math", target_band="700 → 800", cover_accent="#1E293B",
        description="Quadratics, exponentials, polynomials, geometry and trigonometry at the level of the hardest Module 2 questions, with a Grid-In playbook for 800.",
        chapters=[
            ("quadratics-deep-dive", "Quadratics Deep Dive: Standard, Vertex & Factored Forms", "What each form shows at a glance, sums and products of roots, completing the square", "Core", ["Advanced Math"],
             f"{MATH} AND (q.skill ~* '(quadratic|factoring|vertex)' OR q.question_text ~* '(parabola|quadratic)')", f"{MATH} AND q.domain = 'Advanced Math'"),
            ("discriminant-and-nonlinear-systems", "The Discriminant & Nonlinear Systems Traps", "Zero, one, or two real solutions, tangent lines, and hidden constants", "Advanced", ["Advanced Math"],
             f"{MATH} AND (q.skill ~* '(discriminant|nonlinear equations|nonlinear system)' OR q.question_text ~* 'exactly one (real )?solution')", f"{MATH} AND q.domain = 'Advanced Math'"),
            ("polynomials-rational-and-radical-equations", "Polynomials, Factoring, Rational & Radical Equations", "Remainders, extraneous solutions, and equivalent expressions", "Advanced", ["Advanced Math"],
             f"{MATH} AND q.skill ~* '(polynomial|rational|radical|equivalent expressions|extraneous|remainder|higher-degree)'", f"{MATH} AND q.domain = 'Advanced Math'"),
            ("exponentials-growth-and-decay", "Exponentials, Growth/Decay & Time-Scaling Mastery", "t/5 against 5t, half-lives and doubling periods, exponential against linear", "Advanced", ["Advanced Math", "Problem-Solving and Data Analysis"],
             f"{MATH} AND (q.skill ~* 'exponent' OR q.question_text ~* '(half-life|doubles|decay|growth factor)')", f"{MATH} AND q.domain = 'Advanced Math'"),
            ("triangles-similarity-and-scaling", "Triangles, Congruence, Similarity & 2D/3D Scaling", "Special right triangles, parallel lines, and area and volume scaling", "Advanced", ["Geometry and Trigonometry"],
             f"{MATH} AND q.skill ~* '(triangle|lines, angles|angle|similar|congruen|area and volume|volume|area|perimeter)' AND q.skill !~* '(trig|right tri)'", f"{MATH} AND q.domain = 'Geometry and Trigonometry'"),
            ("circles-and-coordinate-geometry", "Circles & Coordinate Geometry", "Circle equations, tangents, arcs, sectors, and radians", "Advanced", ["Geometry and Trigonometry"],
             f"{MATH} AND q.skill ~* '(circle|arc|sector|radian|coordinate)'", f"{MATH} AND q.domain = 'Geometry and Trigonometry'"),
            ("trigonometry-and-complementary-angles", "Trigonometry & Complementary Identities", "Sine, cosine and tangent in similar right triangles, and the unit circle", "Advanced", ["Geometry and Trigonometry"],
             f"{MATH} AND (q.skill ~* '(trig|right tri|radian)' OR q.question_text ~* '\\y(sin|cos|tan)\\y')", f"{MATH} AND q.domain = 'Geometry and Trigonometry'"),
            ("hard-module-two-and-grid-in-playbook", "Hard Module 2 & the SPR Grid-In 800 Playbook", "Grid-In rules, hybrid problems, and choosing Desmos or algebra under time pressure", "750–800 Mastery", ["Advanced Math", "Geometry and Trigonometry"],
             f"{MATH} AND q.difficulty = 'hard' AND q.question_format = 'spr'", f"{MATH} AND q.difficulty = 'hard'"),
        ],
    ),
    dict(
        slug="english-volume-1", title="Orbis SAT English", subtitle="Grammar, Punctuation & Expression of Ideas",
        volume_label="English · Volume I", track="english", target_band="400 → 700+", cover_accent="#8F7448",
        description="Every Standard English Conventions rule the Digital SAT® tests, the transition words it contrasts, and a fast method for Rhetorical Synthesis.",
        chapters=[
            ("sentence-boundaries", "Sentence Boundaries: Periods, Semicolons, Colons, Dashes & Comma + FANBOYS", "Independent clauses, comma splices, and single against paired dashes", "Core", ["Standard English Conventions"],
             f"{RW} AND q.skill = 'Boundaries' AND q.options_json::text ~ '[;:.]'", f"{RW} AND q.skill = 'Boundaries'"),
            ("commas-modifiers-and-appositives", "Commas, Essential vs. Nonessential Modifiers & Appositives", "That against which, names and titles, and commas that do not belong", "Core", ["Standard English Conventions"],
             f"{RW} AND q.skill = 'Boundaries'", f"{RW} AND q.domain = 'Standard English Conventions'"),
            ("subject-verb-agreement", "Subject-Verb Agreement Traps", "Long interruptions, inverted subjects, compound subjects, and collective nouns", "Core", ["Standard English Conventions"],
             f"{FSS} AND q.explanation ~* '(agree|singular|plural)'", FSS),
            ("verb-tense-mood-and-parallelism", "Verb Tense, Aspect, Mood & Parallel Structure", "Past, present perfect and past perfect, finite verbs, conditionals, and parallel lists", "Advanced", ["Standard English Conventions"],
             f"{FSS} AND q.explanation ~* '(tense|parallel|perfect|would|finite|infinitive|participle)'", FSS),
            ("pronouns-possessives-and-modifiers", "Pronouns, Possessives & Dangling Modifiers", "Its and it's, plural possessives, clear antecedents, and opening modifiers", "Advanced", ["Standard English Conventions"],
             f"{FSS} AND q.explanation ~* '(pronoun|possessive|modif|apostrophe|antecedent)'", f"{RW} AND q.domain = 'Standard English Conventions'"),
            ("transitions-contrast-and-concession", "Transitions, Part 1: Contrast & Concession", "However, nevertheless, still, by contrast, instead, and granted", "Core", ["Expression of Ideas"],
             f"{RW} AND q.skill = 'Transitions' AND q.options_json::text ~* '(however|nevertheless|nonetheless|still|by contrast|conversely|instead|rather|admittedly|granted)'", f"{RW} AND q.skill = 'Transitions'"),
            ("transitions-cause-continuation-and-restatement", "Transitions, Part 2: Cause, Continuation, Restatement & Sequence", "Therefore, indeed, moreover, for instance, that is, similarly, and subsequently", "Advanced", ["Expression of Ideas"],
             f"{RW} AND q.skill = 'Transitions'", f"{RW} AND q.domain = 'Expression of Ideas'"),
            ("rhetorical-synthesis", "Rhetorical Synthesis: The 15-Second Precision Method", "Matching the goal, and rejecting true answers that miss it", "Advanced", ["Expression of Ideas"],
             f"{RW} AND q.skill = 'Rhetorical Synthesis'", f"{RW} AND q.domain = 'Expression of Ideas'"),
        ],
    ),
    dict(
        slug="english-volume-2", title="Orbis SAT English", subtitle="Reading Comprehension & 800 Mastery",
        volume_label="English · Volume II", track="english", target_band="700 → 800", cover_accent="#334155",
        description="Words in context, structure, paired texts, evidence and inference, taught as exact methods for the hardest Module 2 passages.",
        chapters=[
            ("words-in-context", "Words in Context: Connotation, Polarity & the Precision Method", "Predict before you look, and separate near-synonyms", "Core", ["Craft and Structure"],
             WIC, f"{RW} AND q.domain = 'Craft and Structure'"),
            ("text-structure-and-purpose", "Text Structure, Function & Purpose", "What a sentence does in an argument: qualify, illustrate, concede, challenge", "Advanced", ["Craft and Structure"],
             f"{RW} AND q.skill = 'Text Structure and Purpose'", f"{RW} AND q.domain = 'Craft and Structure'"),
            ("cross-text-connections", "Cross-Text Connections: Text 1 vs. Text 2", "Extend, qualify, refute, and the trap of total disagreement", "Advanced", ["Craft and Structure"],
             f"{RW} AND q.skill = 'Cross-Text Connections'", f"{RW} AND q.domain = 'Craft and Structure'"),
            ("central-ideas-and-details", "Central Ideas & Specific Details", "Thesis against detail, and choices that are too narrow, too broad, or distorted", "Core", ["Information and Ideas"],
             f"{RW} AND q.skill = 'Central Ideas and Details'", f"{RW} AND q.domain = 'Information and Ideas'"),
            ("command-of-textual-evidence", "Command of Textual Evidence: Literary & Scientific Claims", "Support, weaken, or illustrate, and distractors that only share a topic", "Advanced", ["Information and Ideas"],
             f"{RW} AND q.skill = 'Command of Evidence' AND coalesce(q.passage, '') !~ '\\|'", f"{RW} AND q.domain = 'Information and Ideas'"),
            ("command-of-quantitative-evidence", "Command of Quantitative Evidence: Graphs, Charts & Tables", "Rate against count, correlation against cause, and true statements that miss the claim", "Advanced", ["Information and Ideas"],
             f"{RW} AND (q.skill = 'Quantitative Evidence' OR (q.skill = 'Command of Evidence' AND coalesce(q.passage, '') ~ '\\|'))", f"{RW} AND q.skill = 'Command of Evidence'"),
            ("inferences-and-hard-module-two", "Logical Inferences & the Hard Module 2 Reading Playbook", "What must follow, extreme words, older prose, and dense science", "750–800 Mastery", ["Information and Ideas"],
             f"{RW} AND q.skill = 'Inferences'", f"{RW} AND q.domain = 'Information and Ideas'"),
        ],
    ),
    dict(
        slug="essential-lexicon", title="The Orbis Digital SAT® Essential Lexicon", subtitle="Vocabulary & Academic Verbs Mastery",
        volume_label="Lexicon · Essential Edition", track="vocabulary", target_band="1500+ Mastery", cover_accent="#5B4A2E",
        description="More than 500 words that decide Words in Context questions, with 150 academic verbs, near-synonym contrasts, and the roots that decode unfamiliar words.",
        chapters=[
            ("academic-verbs-evidence-and-argument", "Essential Academic Verbs, Part 1: Evidence, Argument & Logic", "Corroborate, undermine, qualify, posit, reconcile, and their neighbors", "Core", ["Craft and Structure"], WIC, WIC),
            ("academic-verbs-change-and-causation", "Essential Academic Verbs, Part 2: Change, Reaction, Causation & Tone", "Catalyze, curtail, perpetuate, herald, diverge, and their neighbors", "Core", ["Craft and Structure"], WIC, WIC),
            ("certainty-evidence-and-ambiguity", "Words in Context: Certainty, Evidence & Ambiguity", "Equivocal, tenuous, tentative, spurious, ostensible, and more", "Advanced", ["Craft and Structure"], WIC, WIC),
            ("change-time-scope-and-ubiquity", "Words in Context: Change, Time, Scope & Ubiquity", "Ephemeral, immutable, sporadic, pervasive, negligible, and more", "Advanced", ["Craft and Structure"], WIC, WIC),
            ("agreement-conflict-attitude-and-tone", "Words in Context: Agreement, Conflict, Attitude & Tone", "Contentious, reciprocal, disparate, ambivalent, pragmatic, and more", "Advanced", ["Craft and Structure"], WIC, WIC),
            ("near-synonym-nuance-matrix", "The Near-Synonym Nuance Matrix: Why Word A Beats Word B", "The forty word pairs most likely to cost points", "750–800 Mastery", ["Craft and Structure"], WIC, WIC),
            ("latin-and-greek-roots", "High-Yield Latin & Greek Roots, Prefixes & Suffixes", "Decoding unfamiliar words on test day", "Advanced", ["Craft and Structure"], WIC, WIC),
            ("master-lexicon-gauntlet", "The Master Lexicon Context Gauntlet", "Hard Module 2 Words in Context, start to finish", "750–800 Mastery", ["Craft and Structure"], WIC, f"{RW} AND q.domain = 'Craft and Structure'"),
        ],
    ),
]
