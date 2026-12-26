export interface SatFormulaCard {
  id: string;
  category: string;
  title: string;
  formula: string;
  tip: string;
}

export interface DesmosHackItem {
  id: number;
  title: string;
  expression: string;
  whenToUse: string;
  example: string;
}

export interface GrammarRuleItem {
  id: number;
  category: string;
  title: string;
  rule: string;
  trap: string;
}

export interface TemplateItem {
  id: string;
  section: string;
  title: string;
  structure: string[];
  phrases: string[];
}

export const SAT_MATH_FORMULAS: SatFormulaCard[] = [
  {
    id: "quad-vertex",
    category: "Quadratics",
    title: "Vertex & Axis of Symmetry",
    formula: "$$f(x) = a(x - h)^2 + k \\quad | \\quad h = -\\frac{b}{2a}, \\; k = f(h)$$",
    tip: "Max/min value is always $k$, occurring at $x = h$.",
  },
  {
    id: "quad-disc",
    category: "Quadratics",
    title: "Discriminant & Sum/Product of Roots",
    formula: "$$\\Delta = b^2 - 4ac \\quad | \\quad x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}$$",
    tip: "$\\Delta > 0$ (2 real solutions), $\\Delta = 0$ (1 real), $\\Delta < 0$ (0 real).",
  },
  {
    id: "linear-slope",
    category: "Algebra",
    title: "Slope, Parallel & Perpendicular Lines",
    formula: "$$m = \\frac{y_2 - y_1}{x_2 - x_1} \\quad | \\quad m_{\\perp} = -\\frac{1}{m}$$",
    tip: "Infinite solutions: same slope & same intercept. No solution: same slope, different intercept.",
  },
  {
    id: "circle-eq",
    category: "Geometry & Trig",
    title: "Standard Equation of a Circle",
    formula: "$$(x - h)^2 + (y - k)^2 = r^2$$",
    tip: "If given $x^2 + bx + y^2 + cy = d$, complete the square by adding $(b/2)^2 + (c/2)^2$ to $d$.",
  },
  {
    id: "arc-sector",
    category: "Geometry & Trig",
    title: "Arc Length, Sector Area & Complementary Trig",
    formula: "$$\\frac{s}{2\\pi r} = \\frac{A_{\\text{sec}}}{\\pi r^2} = \\frac{\\theta}{360^\\circ} \\quad | \\quad \\sin(x) = \\cos(90^\\circ - x)$$",
    tip: "In radians: $s = r\\theta$ and $A = \\frac{1}{2}r^2\\theta$.",
  },
  {
    id: "special-tri",
    category: "Geometry & Trig",
    title: "Special Right Triangles & Angle Sum",
    formula: "$$45\\text{-}45\\text{-}90: \\; 1:1:\\sqrt{2} \\quad | \\quad 30\\text{-}60\\text{-}90: \\; 1:\\sqrt{3}:2$$",
    tip: "Interior angle sum of an $n$-gon: $180(n - 2)$. Exterior angles always sum to $360^\\circ$.",
  },
  {
    id: "exp-pct",
    category: "Exponentials & Percent",
    title: "Compound Growth / Decay & Percent Change",
    formula: "$$A(t) = P\\left(1 \\pm r\\right)^{t/n} \\quad | \\quad \\%\,\\text{change} = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100$$",
    tip: "\"$p\\%$ greater than $x$\" means $(1 + p/100)x$. Watch time unit $t/n$ (e.g., every 4 months = $t/4$ or $3t$ per year).",
  },
  {
    id: "stats-center",
    category: "Data Analysis",
    title: "Mean, Median & Standard Deviation",
    formula: "$$\\text{Mean} = \\frac{\\text{Sum}}{N} \\quad | \\quad \\text{SD measures spread around mean}$$",
    tip: "Adding $+c$ to every value shifts Mean & Median by $+c$, but SD and Range stay UNCHANGED.",
  },
];

export const DESMOS_TOP_20_HACKS: DesmosHackItem[] = [
  {
    id: 1,
    title: "Linear Regression Through 2+ Points",
    expression: "y1 ~ m*x1 + b",
    whenToUse: "Given a table or two points $(x_1, y_1)$, instantly find slope $m$ and y-intercept $b$.",
    example: "Insert a Table (+ → Table), enter points, then type y1 ~ m*x1 + b.",
  },
  {
    id: 2,
    title: "Quadratic Regression Through 3 Points",
    expression: "y1 ~ a*x1^2 + b*x1 + c",
    whenToUse: "Given 3 points on a parabola, get standard form coefficients $a, b, c$ immediately.",
    example: "Enter 3 points in a table and type y1 ~ a*x1^2 + b*x1 + c.",
  },
  {
    id: 3,
    title: "Exponential Model Regression",
    expression: "y1 ~ a*b^x1",
    whenToUse: "Find initial value $a$ and growth factor $b$ from a table of exponential values.",
    example: "Useful when table shows $x = 0, 2, 4$ and non-integer growth ratios.",
  },
  {
    id: 4,
    title: "Solve Systems via Intersection",
    expression: "2x + 3y = 12  and  y = x^2 - 1",
    whenToUse: "Type both equations verbatim (even implicit ones!) and click the gray intersection dot.",
    example: "No need to isolate $y$ first — Desmos plots implicit equations directly.",
  },
  {
    id: 5,
    title: "Find Unknown Constant $k$ Using Sliders",
    expression: "y = k*x + 5  and  3y - 9x = 15",
    whenToUse: "Find $k$ for \"no solution\" (parallel) or \"infinitely many solutions\" (coincident lines).",
    example: "Click \"add slider: k\" and slide until the two lines become parallel or overlap.",
  },
  {
    id: 6,
    title: "Exact Parameter Regression (No Guessing Slider)",
    expression: "2x1 + 3 ~ a*(x1 + 1) + b",
    whenToUse: "Equivalent polynomial / identity questions asking for constants $a, b, c$ valid for ALL $x$.",
    example: "Define x1 = [1, 2, 3, 4] then regress LHS ~ RHS to get exact $a$ and $b$ instantaneously.",
  },
  {
    id: 7,
    title: "Check Equivalent Expressions Visually",
    expression: "f(x) = (x+2)^2 - 9  and  g(x) = x^2 + 4x - 5",
    whenToUse: "Verify which answer choice A–D matches the prompt expression.",
    example: "Plot the prompt and each choice — the equivalent choice overlaps 100% across all $x$.",
  },
  {
    id: 8,
    title: "Instant Quadratic Vertex & Roots",
    expression: "f(x) = -2x^2 + 12x - 10",
    whenToUse: "Find maximum/minimum height, time at peak, or x-intercepts.",
    example: "Click the curve: Desmos automatically highlights vertex $(3, 8)$ and roots $(1, 0), (5, 0)$.",
  },
  {
    id: 9,
    title: "Solve Single-Variable Equation Fast",
    expression: "sqrt(x + 7) = x - 5",
    whenToUse: "Solve ugly radical, rational, or absolute value equations without extraneous-root traps.",
    example: "Plot LHS on line 1, RHS on line 2 (or LHS - RHS = 0); click valid vertical/intersection lines.",
  },
  {
    id: 10,
    title: "Absolute Value Equations",
    expression: "abs(2x - 5) = 9",
    whenToUse: "See both solutions immediately or sum/count integer solutions.",
    example: "Desmos draws vertical solution lines when you enter `abs(2x - 5) = 9` directly.",
  },
  {
    id: 11,
    title: "System of Inequalities Shading",
    expression: "y >= 2x - 1  and  y < -x + 4",
    whenToUse: "Determine which quadrant or point $(a, b)$ lies inside the solution region.",
    example: "Plot the point $(a, b)$ too so you visually confirm it sits inside the double-shaded region.",
  },
  {
    id: 12,
    title: "Dataset Mean, Median & Standard Deviation",
    expression: "mean([12, 15, 18, 22, 23])",
    whenToUse: "Compare center or spread of two datasets in seconds.",
    example: "Also works with `median([ ... ])`, `stdev([ ... ])`, `stdevp([ ... ])`, `total([ ... ])`.",
  },
  {
    id: 13,
    title: "Weighted / Frequency Table Mean via Lists",
    expression: "sum(V * F) / sum(F)",
    whenToUse: "When a frequency table lists values $V$ with counts $F$.",
    example: "Define V = [10, 20, 30] and F = [3, 5, 2], then type `total(V*F)/total(F)`.",
  },
  {
    id: 14,
    title: "Circle Center, Radius & Tangent Intersections",
    expression: "x^2 + 6x + y^2 - 4y = 12",
    whenToUse: "Plot expanded circle equations without completing the square by hand.",
    example: "Plot the center or check how many times line $y = k$ intersects the circle.",
  },
  {
    id: 15,
    title: "Function Transformations $f(x - h) + k$",
    expression: "g(x) = f(x - 3) + 4",
    whenToUse: "Find new y-intercept or vertex after horizontal/vertical shifts or reflections.",
    example: "Define $f(x)$ first, then type $g(x) = f(x - 3) + 4$ and click $g(0)$ or evaluate `g(0)` directly.",
  },
  {
    id: 16,
    title: "Percentage Calculations & Multi-Step Ratios",
    expression: "1.35 * 0.80 * 250",
    whenToUse: "Chain sequential percent increases/decreases cleanly without rounding errors.",
    example: "Use `p% of X` syntax directly in Desmos (e.g., `24% of 450` evaluates to 108).",
  },
  {
    id: 17,
    title: "Convert Repeating/Ugly Decimals to Fractions",
    expression: "0.375 -> click fraction icon",
    whenToUse: "Grid-in / rational equation answers requiring simplified fraction form $p/q$.",
    example: "Click the blue circle-fraction icon on the left side of the expression bar.",
  },
  {
    id: 18,
    title: "Count Integer Solutions via Domain Restriction",
    expression: "y = 1 {x^2 - 5x - 14 < 0}",
    whenToUse: "Visualize exact inequality interval on the x-axis.",
    example: "Plot LHS < RHS or find boundary x-intercepts to count integers cleanly.",
  },
  {
    id: 19,
    title: "Evaluate Function at Multiple Inputs Using Lists",
    expression: "f([1, 2, 3, 4, 5])",
    whenToUse: "Quickly test values or generate difference tables for linear/quadratic/exponential checks.",
    example: "Returns a 5-element output list in one line.",
  },
  {
    id: 20,
    title: "Find Discriminant $k$ Tangency Condition",
    expression: "y = x^2 - 4x + k  and  y = 2x - 5",
    whenToUse: "\"For what value of $k$ does the system have exactly one real solution?\"",
    example: "Add slider for $k$ and adjust until the line is tangent to the parabola (or test $k$ choices directly).",
  },
];

export const SAT_GOLDEN_GRAMMAR_RULES: GrammarRuleItem[] = [
  {
    id: 1,
    category: "Boundaries",
    title: "Period = Semicolon (;) = Comma + FANBOYS",
    rule: "Two independent clauses (IC + IC) must be joined by a period, semicolon (;), or comma + FANBOYS (for, and, nor, but, or, yet, so). Never use a comma alone (comma splice).",
    trap: "Words like HOWEVER, THEREFORE, MOREOVER, CONSEQUENTLY are conjunctive adverbs, NOT FANBOYS — use `; however,` not `, however,` between two ICs.",
  },
  {
    id: 2,
    category: "Boundaries",
    title: "The Colon (:) Rule",
    rule: "Everything BEFORE a colon must be a complete independent clause. What follows can be a list, noun phrase, explanation, or second clause.",
    trap: "Never put a colon right after \"such as\", \"including\", \"is\", or a preposition like \"for:\".",
  },
  {
    id: 3,
    category: "Boundaries",
    title: "Em-Dash Pairs (— ... —) & Paired Commas",
    rule: "Nonessential clauses in the middle of a sentence need matching bookends on BOTH sides (two commas OR two dashes OR two parentheses).",
    trap: "Never mix one comma and one dash around the same interrupting phrase.",
  },
  {
    id: 4,
    category: "Boundaries",
    title: "Essential vs. Nonessential Names/Titles",
    rule: "If a name/title narrows down WHICH one (e.g., \"physicist Maria Perez\"), use NO commas. If it adds extra info after already identifying the person, surround with commas.",
    trap: "Removing commas around a job title immediately before a name is almost always tested and correct.",
  },
  {
    id: 5,
    category: "Agreement",
    title: "Cross Out Prepositional Phrases First",
    rule: "\"The collection [of rare manuscripts from medieval monasteries] IS/ARE...\" → Subject is singular \"collection\", so use IS.",
    trap: "Don't match the verb to the closest noun right before it.",
  },
  {
    id: 6,
    category: "Agreement",
    title: "Each, Every, Either, Neither, One → Singular",
    rule: "Indefinite pronouns like each, every, everyone, anyone, no one, either, neither take singular verbs and singular pronouns.",
    trap: "\"Each of the researchers has\" (NOT have).",
  },
  {
    id: 7,
    category: "Verbs",
    title: "Finite Verb vs. Participle/Infinitive",
    rule: "Every independent clause needs at least one true conjugated main verb (e.g., \"developed\"), not just an -ing participle (\"developing\") or \"to\" infinitive.",
    trap: "Read the whole sentence without skipping clauses to confirm a main verb exists.",
  },
  {
    id: 8,
    category: "Modifiers",
    title: "Dangling / Misplaced Modifiers",
    rule: "An opening descriptive phrase (\"Designed to capture solar heat, _____\") MUST be followed immediately by the noun it describes.",
    trap: "Avoid answers starting with a possessive (`the engineer's blueprint`) when the modifier describes `the engineer` or `the blueprint` itself.",
  },
  {
    id: 9,
    category: "Possessives",
    title: "Its vs. It's / Their vs. They're / Whose vs. Who's",
    rule: "No apostrophe on possessive pronouns (`its`, `their`, `whose`). Apostrophes on pronouns always expand to `it is`, `they are`, `who is`.",
    trap: "Check plural vs. singular noun possession: `scientists' findings` vs `scientist's finding`.",
  },
  {
    id: 10,
    category: "Parallelism",
    title: "Match Grammatical Forms in Lists & Comparisons",
    rule: "Items joined by `and`, `or`, `both...and`, `not only...but also`, `rather than` must match in form (noun with noun, gerund with gerund).",
    trap: "Compare apples to apples: \"The population of Tashkent is larger than THAT of Samarkand\" (not \"larger than Samarkand\").",
  },
  {
    id: 11,
    category: "Transitions",
    title: "Read Both Sentences Before Looking at Choices",
    rule: "Predict the relationship first: Addition (`Moreover`), Contrast (`However`, `By contrast`, `Nevertheless`), Cause-Effect (`Consequently`, `Thus`), Example (`Specifically`, `For instance`).",
    trap: "If two choices mean the exact same thing (e.g., `Therefore` vs `Consequently`), BOTH are wrong.",
  },
  {
    id: 12,
    category: "Rhetorical Synthesis",
    title: "Goal First, Notes Second",
    rule: "Ignore all details in the bullet points that don't satisfy EVERY constraint in \"The student wants to...\"",
    trap: "Wrong choices are factually true from the notes but answer the wrong goal (e.g., emphasize a similarity instead of a contrast).",
  },
  {
    id: 13,
    category: "Words in Context",
    title: "Positive / Negative Charge + Exact Collocation",
    rule: "Cover the choices, fill the blank with your own word from the context clue (`although`, `:`, `;`), then eliminate wrong tones.",
    trap: "Avoid flashy rare words that don't collocate with the surrounding preposition or object.",
  },
  {
    id: 14,
    category: "Command of Evidence",
    title: "Match Claim + Data Exactly",
    rule: "For support/weaken items, find the exact cause-effect link in the hypothesis and verify numbers/axes in tables before choosing.",
    trap: "Beware answers that only prove correlation or discuss a variable the researchers didn't measure.",
  },
  {
    id: 15,
    category: "Cross-Text Connections",
    title: "Check Text 2's Attitude Toward Text 1",
    rule: "Summarize Text 1's claim in 6 words and Text 2's verdict (agrees, partially qualifies, or refutes) before reading options.",
    trap: "Never pick an option bringing in an outside claim not stated in Text 2.",
  },
];

export const IELTS_TEMPLATES: TemplateItem[] = [
  {
    id: "ielts-t1-overview",
    section: "Writing Task 1 (Academic)",
    title: "4-Paragraph Chart / Graph Structure",
    structure: [
      "1. Introduction: Paraphrase prompt + time period + units (no numbers).",
      "2. Overview (CRITICAL for Band 7+): 2–3 sentences describing the biggest overall trends, highest/lowest groups, or biggest change — WITHOUT specific figures.",
      "3. Body 1: Group similar/increasing categories with accurate data & comparisons.",
      "4. Body 2: Contrast remaining/decreasing categories and notable intersections.",
    ],
    phrases: [
      "Overall, it is immediately apparent that...",
      "witnessed a sharp upward trajectory / surged substantially from X to Y",
      "plateaued at roughly / remained comparatively stable",
      "By contrast, the figure for X experienced a gradual decline",
      "overtook / surpassed X to become the dominant category",
    ],
  },
  {
    id: "ielts-t2-opinion",
    section: "Writing Task 2 (Essay)",
    title: "Agree / Disagree & Discussion Essay Skeleton",
    structure: [
      "1. Intro (40–50w): Hook/paraphrase issue + crystal-clear thesis stating your position.",
      "2. Body 1 (95–110w): Topic sentence → Explanation (why?) → Concrete example → Mini-conclusion.",
      "3. Body 2 (95–110w): Second main reason (or counter-argument + rebuttal) → Explanation → Example.",
      "4. Conclusion (35–45w): Restate thesis in fresh words + final broader implication (ZERO new ideas).",
    ],
    phrases: [
      "Proponents of this view contend that...",
      "Nevertheless, a closer examination reveals that...",
      "A compelling illustration of this phenomenon is...",
      "This stems largely from the fact that...",
      "In light of these considerations, I firmly maintain that...",
    ],
  },
  {
    id: "ielts-speaking",
    section: "Speaking Parts 1, 2 & 3",
    title: "Natural Fluency & Extension Formula (P-E-E)",
    structure: [
      "Part 1 (Direct + 2 sentences): Answer directly + Reason + Micro-example.",
      "Part 2 (2-min Cue Card): Spend 20s setting context, 60s on main story/details, 40s on feelings & future reflection.",
      "Part 3 (Abstract Discussion): Direct stance → Societal reason → Contrast/Example.",
    ],
    phrases: [
      "To be completely honest, I'd say...",
      "What really stands out to me about X is...",
      "On the whole, it's a double-edged sword because...",
      "From a broader perspective, societies are increasingly...",
      "Looking back, that experience shaped how I view...",
    ],
  },
];

export const MULTILEVEL_TEMPLATES: TemplateItem[] = [
  {
    id: "ml-t1-1",
    section: "Task 1.1 — Informal Letter (50–70 words)",
    title: "Friend / Family Email Template",
    structure: [
      "Greeting: Hi [Name], / Dear [Name],",
      "Opening: Friendly reaction to the situation in the prompt (1 sentence).",
      "Core Message: Answer ALL prompt bullet points concisely & naturally (2–3 sentences).",
      "Closing: Warm sign-off (Write back soon! / Best wishes, [Your Name]).",
    ],
    phrases: [
      "Thanks so much for your note—it was great hearing from you!",
      "Guess what? I recently decided to...",
      "Why don't we meet up this weekend to talk it over?",
      "Let me know what works best for you!",
    ],
  },
  {
    id: "ml-t1-2",
    section: "Task 1.2 — Formal Letter (120–150 words)",
    title: "Application / Complaint / Request Structure",
    structure: [
      "Salutation: Dear Sir or Madam, (unknown) or Dear Mr./Ms. [Surname],",
      "Para 1 (Purpose): State exact reason for writing immediately in line 1.",
      "Para 2 (Details): Explain the issue, qualifications, or background clearly.",
      "Para 3 (Action Requested): State exact next step or solution you expect.",
      "Sign-off: Yours faithfully, (if Sir/Madam) or Yours sincerely, (if named).",
    ],
    phrases: [
      "I am writing to express my concern regarding...",
      "I am writing to apply for the position of...",
      "I would be grateful if you could look into this matter promptly.",
      "I look forward to your earliest response.",
    ],
  },
  {
    id: "ml-t2",
    section: "Task 2 — Opinion / Forum Essay (180–200 words)",
    title: "High-Scoring CEFR B2–C1 Essay Blueprint",
    structure: [
      "1. Intro (35w): Paraphrase topic + clear personal viewpoint.",
      "2. Body 1 (60w): First strong reason + concrete real-life explanation.",
      "3. Body 2 (60w): Second reason or balanced counterpoint + support.",
      "4. Conclusion (30w): Summarize main takeaway cleanly.",
    ],
    phrases: [
      "In today's rapidly changing society, opinion is divided on whether...",
      "First and foremost, it is undeniable that...",
      "Equally important is the role of...",
      "Taking everything into account, I strongly believe that...",
    ],
  },
  {
    id: "ml-speaking",
    section: "Speaking Parts 1.2, 2 & 3",
    title: "Picture Comparison & Pros/Cons Strategy",
    structure: [
      "Part 1.2 (2 Pictures): Start with 1 overarching similarity + 2 clear contrasts + answer the follow-up preference question.",
      "Part 2 (Cue Card): Speak smoothly for full time using Past → Present → Personal reflection.",
      "Part 3 (Debate/Pros & Cons): Give 2 balanced arguments FOR and 2 AGAINST, then state your conclusion.",
    ],
    phrases: [
      "Both photographs depict..., whereas the first shows... and the second captures...",
      "Another striking difference between the two scenes is...",
      "On the positive side, ... However, one potential drawback is...",
      "All things considered, I tend to agree that...",
    ],
  },
];
