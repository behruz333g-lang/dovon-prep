import type { IeltsLesson } from "./types.ts";

export const IELTS_LESSONS: IeltsLesson[] = [
  {
    id: "e1040000-0000-4000-8000-000000000005",
    section: "reading",
    domain: "Reading: Logical Verification",
    title: "Mastering True/False/Not Given vs Yes/No/Not Given Traps",
    order_index: 5,
    content_markdown: `## Core Distinction: Fact vs. Authorial Stance

Although **True / False / Not Given (TFNG)** and **Yes / No / Not Given (YNNG)** share identical logical mechanics, they test different dimensions of reading comprehension:

- **TFNG** tests **factual accuracy** against objective statements in the passage (typically Part 1 or Part 2).
- **YNNG** tests **writer's claims, opinions, and attitude** (typically Part 3 argumentative texts).

Your single most important rule: **never use outside knowledge**. A statement can be scientifically true in the real world and still be **NOT GIVEN** if the passage never addresses that specific relationship.

---

## The 3-Step Verification Protocol

1. **Isolate the Controlling Claim (Not Just Keywords):**
   Do not match nouns blindly. Identify the *predicate*—the verb, qualifier, comparator, or causal link being tested.
   - *Statement:* "Solar panels installed in coastal regions degrade faster than those placed inland."
   - *Trap:* The passage mentions solar panels, coastal regions, and degradation—but never compares coastal vs. inland rates. Result: **NOT GIVEN**.

2. **Convert the Statement into a Yes/No Question:**
   Ask: *"Does the text explicitly confirm this, explicitly contradict this, or stay silent on the specific point?"*

3. **Check Extreme Quantifiers and Modals:**
   Examiners routinely turn a **TRUE/YES** idea into **FALSE/NO** by swapping a hedged word for an absolute one:
   - Text: *"may contribute to"*, *"several researchers suggest"*, *"often"*
   - Question: *"is the primary cause of"*, *"all scientists agree"*, *"exclusively"* -> **FALSE / NO**.

---

## Common Examiner Traps

- **The "Partial Match" Trap:** 80% of the sentence matches the text verbatim, while one subtle modifier (e.g., *only*, *more than*, *before*) reverses or omits the claim.
- **The "Inference Leap" Trap:** If a passage says *"Dr. Patel declined to endorse the trial's methodology,"* you **cannot** conclude *"Dr. Patel believes the trial's findings are false"* (**NOT GIVEN**). Declining to endorse methodology is not the same as rejecting the findings.
- **The "Negation Disguise" Trap:** Words like *rarely*, *fail to*, *lack of*, and *scarcely* invert the polarity of a sentence. Always track double negatives carefully.

---

## Concrete Walkthrough

> **Passage Excerpt:** *"While early acoustic surveys suggested that shipping noise had a negligible impact on baleen whale migration, longitudinal hydrophone data collected between 2015 and 2022 indicate that chronic low-frequency vessel traffic causes measurable detours near major port approaches."*

- **Q1:** *Researchers in 2015–2022 found that shipping noise alters the routes taken by baleen whales near busy ports.* -> **TRUE** (*"causes measurable detours near major port approaches"*).
- **Q2:** *Early acoustic studies proved that shipping noise had no effect on baleen whales.* -> **FALSE** (*"suggested... negligible impact"* is neither *"proved"* nor *"no effect"*).
- **Q3:** *Baleen whales experience greater stress from shipping noise than toothed whales do.* -> **NOT GIVEN** (toothed whales are never mentioned).

---

## Band 7 vs. Band 9 Approach

| Dimension | Band 7 Candidate | Band 9 Candidate |
| :--- | :--- | :--- |
| **Matching strategy** | Hunts for identical nouns and assumes a match means TRUE. | Maps the exact logical relationship (cause, comparison, scope) before deciding. |
| **False vs. Not Given** | Confuses *"not mentioned"* with *"opposite"* when stressed. | Explicitly locates the **contradicting clause** for every FALSE/NO answer; if no clause contradicts it, selects NOT GIVEN. |
| **Time management** | Re-reads the entire paragraph 3 times per question. | Anchors on the sequential order of TFNG/YNNG items and verifies one clause at a time. |`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000006",
    section: "reading",
    domain: "Reading: Structural Mapping",
    title: "The Paragraph-First Method for Matching Headings & Information",
    order_index: 6,
    content_markdown: `## Why Reading the Headings First Fails

Most candidates read all 8–10 headings first, try to hold them in working memory, and then read Paragraph A looking for a match. This creates **confirmation bias**: you spot one familiar word in Paragraph A (e.g., *funding*) and pick a heading containing *financial*, even though *funding* was merely a 5-word aside in a paragraph about **regulatory delays**.

The **Paragraph-First Method** reverses the workflow so you control the text instead of letting distractor headings control you.

---

## The 4-Step Paragraph-First Workflow

1. **Read One Paragraph Completely for Purpose, Not Detail:**
   Read Paragraph A from first sentence to last. Do not stop to translate rare vocabulary. Ask one question: *"Why did the author put this paragraph here? What is its core job?"*
2. **Write a 4-Word Margin Label:**
   Summarize the paragraph's *function* in your own words before looking at the headings list.
   - Example: *"How cold water preserves wood"* or *"Criticism of early dating methods"*.
3. **Scan the Headings List Against Your Label:**
   Eliminate headings that only match a minor example inside the paragraph. Pick the heading that captures the **whole paragraph's scope**.
4. **Cross Off Used Headings (Carefully):**
   In Matching Headings, each heading is used at most once. Solving easier paragraphs first shrinks the pool for ambiguous ones.

---

## Matching Headings vs. Matching Information

Candidates often confuse these two tasks, yet they require opposite reading lenses:

- **Matching Headings (Macro-Level):** Tests the **central idea** of the entire paragraph. Look at topic sentences, contrast pivots (*However*, *Yet*, *In reality*), and concluding syntheses.
- **Matching Information ("Which paragraph contains the following information?") (Micro-Level):** Tests a **specific detail** buried anywhere in a paragraph—often in the middle or in a parenthetical example. Here, headings-style skimming fails; you must scan for **functional paraphrases** (e.g., *"a description of an unexpected failure"* -> look for a narrative where an experiment or policy backfired).

---

## Common Examiner Traps

- **The "First-Sentence Decoy":** In IELTS Part 2 and Part 3, Paragraph B often opens with a concession referring back to Paragraph A (*"Although early models were praised for their simplicity..."*) before pivoting (*"...subsequent field trials exposed fatal flaws."*). The heading belongs to the **pivot**, not the opening concession.
- **The "Specific vs. General" Trap:** A heading like *"The economic benefits of urban trees"* is too narrow if the paragraph spends two sentences on economics and six sentences on mental health and flood mitigation. Look for *"Multifaceted advantages of..."*.

---

## Band 7 vs. Band 9 Approach

| Dimension | Band 7 Candidate | Band 9 Candidate |
| :--- | :--- | :--- |
| **Workflow** | Reads all headings first; gets tricked by word-spotting. | Reads the paragraph first, forms a 4-word mental summary, then matches. |
| **Pivot awareness** | Anchors on the first sentence of the paragraph. | Tracks discourse markers (*Nevertheless, Paradoxically, Consequently*) to find the true thesis. |
| **Matching Information** | Tries to solve Matching Information before doing detail questions. | Leaves Matching Information for **last** in that passage, after TFNG/Gap-Fill has already familiarized them with where every detail lives. |`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000007",
    section: "listening",
    domain: "Listening: Precision & Spatial Tracking",
    title: "Surviving Part 1 Spelling/Number Traps & Part 2 Map Labeling",
    order_index: 7,
    content_markdown: `## Part 1: Where "Easy" Marks Are Lost

IELTS Listening Part 1 is designed to feel conversational, yet Band 7+ candidates routinely drop 2–3 marks here through **micro-errors** in spelling, numbers, and self-corrections.

### The 5 High-Frequency Part 1 Traps

1. **Immediate Self-Correction:**
   - *Audio:* *"We'll book you into Room 24—oh, sorry, that's under renovation, let's make it Room 42."*
   - **Rule:** Never stop listening the instant you hear a plausible answer. Wait for the speaker to confirm or move on.

2. **Confusable Letters & Double Letters:**
   Watch for **A / E / I**, **G / J**, **B / P**, **M / N**, and **double-letter dictations** (*"double L"*, *"double S"*).
   - *Audio:* *"That's spelled M-A-C-K-E-N-Z-I-E, no wait, M-C-K-E-N-Z-I-E."*

3. **Number Pairings & Phonetic Stress:**
   - **13 vs. 30, 14 vs. 40, 15 vs. 50:** Listen for syllable stress (*thir-**TEEN*** vs. ***THIR**-ty*) and context clues.
   - **0 as "oh" vs. "zero":** Postcodes and phone numbers often mix letters and digits (*"SW14 8PL"*).
   - **Dates & Currencies:** Follow the **word limit strictly** (**ONE WORD AND/OR A NUMBER**). Writing *"£45 pounds"* when the prompt already has *£* or allows only a number costs the mark.

---

## Part 2: Map & Plan Labeling Without Losing Your Place

In Part 2, a single speaker guides you through a building, park, or campus. If you lose your spatial orientation for 5 seconds, you risk missing three consecutive answers.

### Pre-Listening 20-Second Orientation Ritual

Before the audio begins:
1. **Find the Compass & Entrance:** Locate *North/South/East/West* (if shown) and the **starting point** (*Main Entrance*, *Reception*, *You are here*).
2. **Trace the Existing Landmarks:** Read every already-labeled feature aloud in your head (*Car Park*, *River*, *Café*). The speaker **must** use those fixed landmarks as anchors to guide you to the blank letters (A–H).
3. **Predict Prepositions:** Note which blanks are *opposite*, *adjacent to*, *at the far end of*, or *accessible via*.

### Essential Spatial Language to Track Live

- **Relative position:** *directly opposite, adjacent to, tucked behind, just beyond, overlooking*
- **Movement & turns:** *bear left, follow the path as it curves round, cross the footbridge, head straight past*
- **Trap phrases:** *"Originally we planned to put the gift shop here, but we've moved it to..."* or *"Before you reach the lake, you'll notice..."*

---

## Band 7 vs. Band 9 Approach

| Dimension | Band 7 Candidate | Band 9 Candidate |
| :--- | :--- | :--- |
| **Part 1 focus** | Writes the first number heard and glances at the next question. | Holds the pen ready for 2 extra seconds to catch self-corrections and plural *-s*. |
| **Part 2 map tracking** | Looks back and forth between the question list and the map randomly. | Keeps their finger/cursor **physically moving along the path** on the map in real time as the speaker talks. |
| **Missed item recovery** | Freezes for 10 seconds trying to remember what was just said. | Immediately abandons the missed blank and snaps to the next fixed landmark on the map. |`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000008",
    section: "listening",
    domain: "Listening: Pragmatics & Distractors",
    title: "Decoding Agreement, Attitude & Distractors in Part 3 & Part 4",
    order_index: 8,
    content_markdown: `## Part 3: Academic Dialogue & Pragmatic Distractors

Part 3 features 2–4 speakers (students and a tutor) discussing research, assignments, or fieldwork. Unlike Part 1, the challenge is rarely spelling—it is **identifying who actually agrees with whom** and **what final decision is reached**.

### How Examiners Construct Part 3 Distractors

1. **The "Polite Disagreement" Trap:**
   Academic English rarely uses blunt *"No, you're wrong."* Instead, speakers sound agreeable before rejecting an idea:
   - *"I see where you're coming from, and that's certainly one angle, **though** I'm not convinced our sample size can support it."* -> **Disagreement**.
   - *"Well, on paper it looks promising, **yet**..."* -> **Rejection**.

2. **The "Echo Without Endorsement" Trap:**
   Option A is mentioned clearly by Speaker 1. Speaker 2 repeats the exact words from Option A—but only to **dismiss** it or say they **already tried it last semester**.

3. **True Agreement Signals:**
   Listen for decisive, shared commitment:
   - *"That's settled then."* / *"Fair point, let's go with that."* / *"I was thinking along the exact same lines."* / *"You're right, that's the main drawback."*

### Concrete Example (Part 3 MCQ)

> **Maya:** *"Should we include the 2019 survey data in our literature review? It's pretty comprehensive."*
> **Liam:** *"It is, and Dr. Evans cited it in lecture. The only snag is that their methodology was later revised, so using the raw figures might skew our baseline."*
> **Maya:** *"Good catch—let's leave it out and just reference the 2023 update."*

*Question:* What do the students decide about the 2019 survey?
- **Trap:** *Include it because Dr. Evans recommended it.* (Mentioned, then rejected!)
- **Correct:** *Omit it due to methodological concerns.*

---

## Part 4: Surviving the Uninterrupted Academic Lecture

Part 4 has **no break in the middle**—you must track 10 questions across a 4-minute monologue. The secret is **signposting** and **grammatical prediction**.

### 1. Predict the Part of Speech & Semantic Category
Before the audio starts, underline the words immediately before and after each gap:
- *"The coating prevents ______ from entering the timber."* -> **Plural noun or uncountable noun** (e.g., *moisture, insects, bacteria*).
- *"Early prototypes were considered ______ by most engineers."* -> **Adjective** (e.g., *unreliable, impractical*).

### 2. Ride the Lecturer's Signposts
Lecturers announce transitions between subheadings on your question sheet:
- **Moving to the next section:** *"Turning now to...", "So much for the origins; what about the applications?", "A second factor worth noting is..."*
- **Contrast / Correction:** *"Contrary to popular belief...", "In practice, however..."*
- **Definition of a gap-fill word:** Often the speaker gives a synonym right before or after the target word.

---

## Band 7 vs. Band 9 Approach

| Dimension | Band 7 Candidate | Band 9 Candidate |
| :--- | :--- | :--- |
| **Part 3 MCQs** | Picks an option as soon as a speaker says a matching keyword. | Tracks **speaker stance + final consensus** across all turns before selecting. |
| **Part 4 gap-fills** | Waits passively for the exact words on the page. | Reads **2 questions ahead** using bold subheadings as structural anchors, and checks grammar/plurality (*-s*) of every written word. |`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000009",
    section: "writing",
    domain: "Writing Task 1: Data Synthesis",
    title: "Task 1 Overview Mastery: Grouping Data & Avoiding Mechanical Listing",
    order_index: 9,
    content_markdown: `## Why the Overview Decides Your Task Achievement Score

Under official IELTS Writing Task 1 descriptors, a candidate **cannot** reach Band 7+ in Task Achievement without a **clear overview** summarizing the main trends, differences, or stages. A conclusion that merely repeats a specific percentage is **not** an overview.

### What an Overview Must Do (and Must NOT Do)

- **DO:** Capture the **big picture**—overall direction, largest vs. smallest categories, notable exceptions, or structural shifts between start and end points.
- **DO NOT:** Include specific numbers, years, or percentages in the overview paragraph (save exact figures for the two body paragraphs).

---

## Escaping "Mechanical Listing"

Band 6–6.5 essays read like a spreadsheet read aloud from left to right:
> *"In 2000, coal was 40%. In 2005, coal was 35%. In 2010, coal was 28%. In 2015, coal was 20%."*

Band 8–9 essays **group data logically** by behavior, magnitude, or trajectory, and then **synthesize** across categories.

### Three Grouping Strategies That Work on Any Chart

1. **Group by Trajectory (Line Graphs / Dynamic Bar Charts):**
   - Body Paragraph 1: Categories that **rose** (or started high and stayed dominant).
   - Body Paragraph 2: Categories that **declined**, fluctuated, or remained marginal.

2. **Group by Magnitude / Tier (Static Tables / Pie Charts):**
   - Body Paragraph 1: The **top two** dominant contributors and their combined share.
   - Body Paragraph 2: The **mid-tier and minor** categories, highlighting proportional gaps (*"roughly three times higher than..."*).

3. **Group by Stage or Spatial Shift (Processes / Maps):**
   - Process: Split into **raw preparation / mechanical phase** (BP1) vs. **refinement / packaging phase** (BP2).
   - Maps: Split into **northern/exterior changes** (BP1) vs. **central/interior redevelopment** (BP2).

---

## Concrete Comparison: Band 7 vs. Band 9

Imagine a bar chart showing household energy sources in 2010 and 2020 (Gas: 55% -> 42%; Electricity: 30% -> 38%; Solar: 5% -> 15%; Oil: 10% -> 5%).

- **Band 7 Overview & Body Sentence:**
  *"Overall, gas and oil decreased while electricity and solar increased from 2010 to 2020. In 2010, gas was 55% and in 2020 it fell to 42%. Oil was 10% in 2010 and fell to 5% in 2020."*
  *(Accurate, but repetitive sentence frames and zero comparative synthesis.)*

- **Band 9 Overview & Body Sentence:**
  *"Overall, although fossil fuels—particularly gas—remained the primary source of household energy throughout the period, their combined share contracted noticeably as electricity and solar power gained ground. Specifically, gas consumption fell by 13 percentage points from 55% in 2010 to 42% a decade later, mirroring the halving of oil usage from 10% to just 5%."*
  *(Zero numbers in the overview; crisp comparative linking in the body; precise distinction between percent and percentage points.)*

---

## Quick Checklist Before You Submit

- [ ] Is the overview immediately identifiable (ideally Paragraph 2, right after the paraphrased introduction)?
- [ ] Did you compare at least **two** categories within the same sentence rather than listing each in isolation?
- [ ] Did you verify units (*%*, *percentage points*, *millions*, *per capita*)?`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000010",
    section: "writing",
    domain: "Writing Task 2: Coherence & Hedging",
    title: "Task 2 Band 8+ Cohesion, Topic Sentences & Academic Hedging",
    order_index: 10,
    content_markdown: `## The Myth of "Fancy Linking Words"

Many candidates believe Band 8 Coherence & Cohesion comes from starting every sentence with *Furthermore*, *Moreover*, *In addition*, and *Consequently*. Examiners call this **mechanical cohesion**—it actually caps Coherence & Cohesion at Band 6–7 because the links feel bolted on rather than organic.

Band 8+ essays achieve seamless flow through **three invisible mechanisms**:

1. **Clear, Argument-Driven Topic Sentences**
2. **Given-to-New Information Flow (Thematic Progression)**
3. **Referencing & Lexical Chains** (*this shift*, *such measures*, *the latter*)

---

## 1. Writing Topic Sentences That Carry an Argument

A Band 6 topic sentence announces a **topic** (*"There are many advantages of remote work."*).
A Band 8+ topic sentence states the **exact claim** the paragraph will prove:
> *"Allowing employees to work remotely can significantly lower corporate overheads while expanding access to geographically dispersed talent."*

Every subsequent sentence in that paragraph must **explain** (*how?*), **illustrate** (*for instance?*), or **evaluate** (*what is the consequence?*) that specific claim—never introduce a second unrelated idea.

---

## 2. Given-to-New Flow (Replacing Heavy Linkers)

Instead of:
> *"Cities are investing in cycle lanes. **Furthermore**, cycle lanes reduce traffic congestion. **Therefore**, air quality improves."*

Use **lexical referencing** to pull the end of one sentence into the start of the next:
> *"Municipalities are increasingly investing in dedicated cycle lanes. **This expansion of safe cycling infrastructure** encourages commuters to abandon private cars, **a behavioral shift that** directly eases peak-hour congestion and curbs urban emissions."*

Notice there is not a single *Furthermore* or *Therefore*, yet the logic is airtight.

---

## 3. Academic Hedging: Sounding Like a Scholar, Not a Politician

Absolute claims (*"always"*, *"never"*, *"proves beyond doubt"*, *"everyone agrees"*) are easy to falsify and signal immature argumentation. Academic hedging calibrates your certainty precisely:

| Overstated (Band 6.5) | Hedged & Precise (Band 8.5–9) |
| :--- | :--- |
| *"Banning cars in city centers will solve pollution."* | *"Restricting private vehicles in urban cores **is likely to** curb localized emissions, **provided that** reliable public transit is available."* |
| *"Young people only care about money."* | *"Recent graduates **often prioritize** financial stability, **largely due to** rising housing costs."* |
| *"Social media destroys face-to-face communication."* | *"Excessive reliance on social media **can erode** in-person conversational skills, **particularly among** adolescents."* |

---

## Band 7 vs. Band 9 Body Paragraph Comparison

- **Band 7:** *"Firstly, public transport should be free because it helps poor people. Moreover, fewer people will drive cars. For example, in some cities, free buses made traffic better. Therefore, governments must make all transport free."*
- **Band 9:** *"Eliminating fares on public transit can serve as both an economic equalizer and an environmental lever. For low-income households, daily commuting costs consume a disproportionate share of disposable income; waiving these fees frees up resources for essentials while incentivizing car owners to switch modes. Where municipalities have trialed fare-free bus networks, ridership has typically risen, though overcrowding can emerge unless service frequency is expanded in tandem."*`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000011",
    section: "speaking",
    domain: "Speaking Part 2: Narrative Architecture",
    title: "Structuring a Natural 2-Minute Part 2 Talk Without Memorized Scripts",
    order_index: 11,
    content_markdown: `## Why Memorized Scripts Backfire

Examiners are trained to detect pre-memorized speeches within 15 seconds. Tell-tale signs include unnatural rhythm, sudden drops in fluency when transitioning to an unscripted follow-up, and vocabulary that feels lifted from a written essay (*"In today's fast-paced modern society..."*). Worse, if you force a memorized story onto a slightly different cue card, your **Fluency & Coherence** and **relevance** suffer immediately.

The solution is a **flexible 4-part narrative frame** that works on *any* cue card—whether it asks about a person, a place, an object, or an experience.

---

## The 60-Second Prep Strategy (4-Box Note Grid)

Do **not** write full sentences during your 1-minute preparation. Draw a quick 2x2 grid or 4 bullet lines and write **3–4 trigger words per box** (12–16 words total):

1. **Box 1 — Context & Hook (20–25 sec):** When, where, who, and *why it mattered* (do not waste 45 seconds on background).
2. **Box 2 — The Core Detail / Turning Point (40–45 sec):** What actually happened, what it looked/felt like, or the specific problem/achievement.
3. **Box 3 — Personal Reaction & Reflection (30–35 sec):** How it made you feel *at the time* vs. *looking back now*.
4. **Box 4 — Broader Takeaway (15–20 sec):** A natural closing thought that bridges smoothly toward Part 3.

---

## Using the Cue Card Bullets Correctly

You do **not** have to follow the bullet points in strict robotic order, nor must you spend equal time on each. Use the first 2–3 bullets to launch smoothly, then spend the bulk of your 2 minutes on the **"explain why"** bullet—that is where Band 8–9 grammar (conditionals, past modals, complex clauses) naturally appears.

### Pacing & Self-Repair Under Pressure

- **If you run out of ideas at 1:15:** Zoom into a **sensory detail** (*"What I still remember vividly is..."*) or add a **counterfactual** (*"Had I not gone there, I probably wouldn't have..."*).
- **If you make a grammar slip:** Correct it **once, calmly**, and keep moving (*"He tell—sorry, he told me..."*). Repeatedly apologizing (*"Oh my English is bad, I mean..."*) damages fluency far more than a minor slip.

---

## Band 7 vs. Band 9 Opening & Transition

- **Band 7 Opening:** *"Today I would like to talk about a time when I helped someone. It was two years ago. My neighbor is an old man. One day his car broke down..."*
  *(Choppy, bullet-by-bullet, heavy reliance on simple past.)*

- **Band 9 Opening:** *"A moment that immediately springs to mind happened about two winters ago, when my elderly neighbor's car refused to start right before a hospital appointment. Normally I'm terrible with anything mechanical, so I was a bit hesitant to step in, but..."*
  *(Natural discourse marker, immediate stakes, effortless tense shifting between past narrative and general present self-description.)*`,
  },
  {
    id: "e1040000-0000-4000-8000-000000000012",
    section: "speaking",
    domain: "Speaking Part 2–3: Lexical Precision",
    title: "Band 8–9 Lexical Resource: Natural Idioms, Collocations & Part 3 Abstraction",
    order_index: 12,
    content_markdown: `## What Examiners Actually Mean by "Idiomatic Language"

At Band 7+, the Speaking rubric requires *"some less common and idiomatic vocabulary."* Most candidates misinterpret **idiomatic** as meaning *"forced proverbs and colorful clichés"* like *"every cloud has a silver lining"* or *"it was raining cats and dogs."*

In real Band 8–9 speech, **idiomaticity** means **natural native-like phrasing, phrasal verbs, and high-precision collocations**—the subtle word combinations that fit the exact register of spoken English.

### Forced Clichés vs. Natural Idiomatic Phrasing

| Forced / Overused (Band 6.5–7) | Natural & Idiomatic (Band 8.5–9) |
| :--- | :--- |
| *"It was a blessing in disguise."* | *"Looking back, it actually **turned out for the best**."* |
| *"Knowledge is power."* | *"Being informed **gives you a real edge**."* |
| *"I was over the moon."* | *"I was **genuinely thrilled**—it **took a huge weight off my shoulders**."* |
| *"This is a double-edged sword."* | *"It cuts both ways: on one hand..., yet **the flip side is**..."* |

---

## High-Yield Collocations That Signal Band 8+

Instead of upgrading individual adjectives (*good -> magnificent*), upgrade **verb + noun** and **adverb + adjective** partnerships:

- **Decisions & Change:** *weigh up the pros and cons, spark a shift, bridge the gap, strike a balance*
- **Problems & Society:** *tackle the root cause, widen the divide, place a strain on, fall through the cracks*
- **Personal Experience:** *leave a lasting impression, get the hang of something, out of my comfort zone*

---

## Mastering Part 3 Abstraction

Part 3 moves away from *"you and your family"* to **society, policy, and long-term trends**. The most common reason Band 7 speakers stall in Part 3 is answering abstract questions with personal anecdotes (*"Well, for me personally, I like..."*).

### The 3-Step Part 3 Answer Engine (A.R.E.)

1. **Abstract Stance (Not "I think"):**
   Frame the issue broadly: *"By and large, I'd say it comes down to...", "From a broader societal perspective..."*
2. **Reason & Mechanism (The "Why"):**
   Explain the underlying cause using cause-and-effect language: *"This is largely driven by...", "What tends to happen is..."*
3. **Nuance / Exception (The Band 9 Pivot):**
   Show critical thinking by adding a condition or demographic contrast: *"That said, it varies considerably between older and younger generations..."* or *"Of course, that only holds true if..."*

---

## Concrete Part 3 Comparison: Band 7 vs. Band 9

*Examiner:* *"Do you think governments should spend more money on public art?"*

- **Band 7:** *"Yes, I think public art is very important because it makes cities beautiful and tourists like it. On the other hand, some people think hospitals and schools are more important, so governments should spend money carefully."*
  *(Correct, balanced, but relies on basic adjectives: important, beautiful, carefully.)*

- **Band 9:** *"In principle, yes—public art **plays a surprisingly vital role** in shaping a city's identity and making shared spaces feel welcoming rather than purely functional. That said, funding has to be **kept in perspective**. When municipal budgets are **stretched thin**, essentials like healthcare and transit obviously **take precedence**; ideally, cities can **strike a balance** through private-sector sponsorships rather than drawing solely on taxpayers."*`,
  },
];
