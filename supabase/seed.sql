-- Dovon Prep seed data. Joined from supabase/seed-parts/; edit the parts, then rebuild with:
--   cat supabase/seed-parts/*.sql > supabase/seed.sql
-- Safe to run more than once.

BEGIN;

-- Original SAT-style practice content, not official College Board material.
-- The mini mock is a short practice diagnostic, not a calibrated official SAT.
-- Exactly 30 questions: 15 Reading and Writing; 15 Math.
-- Every module contains five distinct questions; no modules share a question.
-- A student takes M1 and one M2 per section: 20 administered questions total.
-- Tagged dollar quoting preserves $...$ math and apostrophes literally.
-- Currency is written as 'dollars' to avoid accidental math delimiters.

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math
) VALUES
(
  $seed$10000000-0000-4000-8000-000000000001$seed$,
  $seed$reading_writing$seed$,
  $seed$Craft and Structure$seed$,
  $seed$Words in Context$seed$,
  $seed$medium$seed$,
  $seed$Botanist Lina Moreno initially described a coastal grass as resistant to salt. After observing that the grass survived only when rainfall periodically flushed the soil, she qualified that description: the grass tolerated salt under a limited set of conditions, not in every coastal habitat.$seed$,
  $seed$As used in the text, "qualified" most nearly means$seed$,
  $seed${"A": "placed limits on", "B": "earned recognition for", "C": "provided training for", "D": "made more forceful"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because Moreno narrows the conditions under which her original description applies. B uses the sense of becoming eligible for recognition, which does not describe revising a claim. C refers to preparing someone for a task; no training occurs. D reverses the meaning: Moreno makes the claim less sweeping, not more forceful.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000002$seed$,
  $seed$reading_writing$seed$,
  $seed$Craft and Structure$seed$,
  $seed$Text Structure and Purpose$seed$,
  $seed$medium$seed$,
  $seed$In a series of drawings, artist Sora Han recorded the same abandoned lot each month for a year. Early drawings emphasize broken pavement; later ones give increasing space to plants emerging through it. Because Han kept the viewpoint and paper size constant, viewers can compare changes in the lot without adjusting for changes in perspective.$seed$,
  $seed$Which choice best describes the function of the final sentence in the text as a whole?$seed$,
  $seed${"A": "It identifies a technical limitation that prevented Han from completing the series.", "B": "It explains how a consistent artistic choice makes the changes depicted easier to assess.", "C": "It argues that drawings provide more reliable scientific evidence than photographs do.", "D": "It introduces a second artist whose work influenced Han's approach."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the fixed viewpoint and paper size let viewers attribute visible differences to the lot rather than to presentation. A is wrong because the series was completed and the choice is useful, not a limitation. C introduces an unsupported comparison with photographs. D is wrong because the sentence names no second artist or influence.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000003$seed$,
  $seed$reading_writing$seed$,
  $seed$Information and Ideas$seed$,
  $seed$Command of Evidence$seed$,
  $seed$medium$seed$,
  $seed$A research team hypothesizes that adding trees beside a walking path can reduce how loud nearby traffic seems, even when the measured sound level stays the same. The team plans to compare adults who walk along a newly planted path with adults who walk along an otherwise similar path without trees.$seed$,
  $seed$Which finding, if true, would most directly support the team's hypothesis?$seed$,
  $seed${"A": "People walking on the planted path were more likely to identify the tree species correctly.", "B": "The planted path had a lower measured sound level, but walkers on both paths gave traffic noise the same loudness rating.", "C": "The paths had equal measured sound levels, but walkers on the planted path gave traffic noise lower loudness ratings.", "D": "Walkers on both paths reported that they generally preferred walking to driving."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because it isolates the predicted difference in perceived loudness while holding measured sound level constant. A concerns plant identification, not noise perception. B gives a difference in measured sound and no difference in perceived loudness, the opposite of the specified pattern. D concerns a general travel preference and does not compare perceived traffic noise.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000004$seed$,
  $seed$reading_writing$seed$,
  $seed$Standard English Conventions$seed$,
  $seed$Form, Structure, and Sense$seed$,
  $seed$medium$seed$,
  NULL,
  $seed$The collection of field recordings, together with the notebooks that document each recording, ____ researchers a detailed account of the wetland's changing soundscape. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "give", "B": "have given", "C": "are giving", "D": "gives"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct because the singular subject "collection" takes the singular verb "gives." The intervening phrase beginning "together with" does not make the subject plural. A, B, and C all contain plural verb forms and therefore fail to agree with "collection." The plural nouns "recordings" and "notebooks" are not the subject of the main clause.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000005$seed$,
  $seed$reading_writing$seed$,
  $seed$Expression of Ideas$seed$,
  $seed$Transitions$seed$,
  $seed$medium$seed$,
  $seed$The town's first public bicycle-repair station was used far less often than planners had predicted. ____ a survey found that residents strongly supported keeping it: many valued knowing that tools would be available if they needed them.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Nevertheless,", "B": "Consequently,", "C": "For instance,", "D": "Likewise,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because residents' strong support contrasts with the low usage that might have suggested weak support. B incorrectly presents support as a consequence established by low usage. C treats the survey as an example of low usage, but it reports a different finding. D implies a similar result, whereas the two findings pull in different directions.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000006$seed$,
  $seed$reading_writing$seed$,
  $seed$Craft and Structure$seed$,
  $seed$Words in Context$seed$,
  $seed$easy$seed$,
  $seed$The library's seed exchange began with a modest collection: just twelve envelopes of seeds on a single shelf. By its third spring, it occupied an entire cabinet and included seeds donated by more than a hundred gardeners.$seed$,
  $seed$As used in the text, "modest" most nearly means$seed$,
  $seed${"A": "difficult to locate", "B": "small in size", "C": "unusually expensive", "D": "carefully hidden"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because twelve envelopes on one shelf form a small starting collection, especially compared with the later cabinet. A and D concern visibility or concealment, neither of which is discussed. C concerns cost, but the text gives no prices and uses the collection's size to explain the word.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000007$seed$,
  $seed$reading_writing$seed$,
  $seed$Craft and Structure$seed$,
  $seed$Text Structure and Purpose$seed$,
  $seed$easy$seed$,
  $seed$Some desert plants avoid losing water by opening their leaf pores at night instead of during the day. For example, an agave can take in carbon dioxide during the cooler night hours and store it for use in photosynthesis after sunrise.$seed$,
  $seed$What is the main function of the second sentence?$seed$,
  $seed${"A": "To reject the explanation offered in the first sentence", "B": "To describe a problem that has no known solution", "C": "To illustrate the first sentence's general statement with a particular plant", "D": "To compare the water needs of two desert plants"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because the agave is a specific example of the nighttime pore-opening strategy. A is wrong because the example supports, rather than rejects, the opening statement. B is wrong because the sentence describes a working adaptation, not an unsolved problem. D is wrong because only one particular plant is discussed; there is no two-plant comparison.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000008$seed$,
  $seed$reading_writing$seed$,
  $seed$Information and Ideas$seed$,
  $seed$Command of Evidence$seed$,
  $seed$easy$seed$,
  $seed$A student claims that a neighborhood book swap attracted more participants each month during its first three months. The organizers recorded 18 participants in March, 27 in April, and 41 in May.$seed$,
  $seed$Which statement best uses the recorded data to support the student's claim?$seed$,
  $seed${"A": "The book swap had 41 participants in every month of its first season.", "B": "Participation declined by 9 between March and April.", "C": "Most participants attended all three monthly events.", "D": "Participation rose from 18 to 27 and then from 27 to 41."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct because both successive monthly changes are increases. A incorrectly applies May's count to every month. B reverses the direction of the March-to-April change: 27 is 9 more than 18. C cannot be inferred from monthly totals, which do not identify returning participants.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000009$seed$,
  $seed$reading_writing$seed$,
  $seed$Standard English Conventions$seed$,
  $seed$Boundaries$seed$,
  $seed$easy$seed$,
  NULL,
  $seed$The museum acquired two maps drawn by different explorers. Although the routes differed, both ____ margins contained detailed notes about weather. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "maps'", "B": "map's", "C": "maps", "D": "maps's"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because "both" refers to two maps and the margins belong to those maps, requiring the plural possessive "maps'." B is singular possessive and conflicts with "both." C is a plain plural and does not mark the possession required before "margins." D incorrectly adds apostrophe-s to the regular plural ending in s.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000010$seed$,
  $seed$reading_writing$seed$,
  $seed$Expression of Ideas$seed$,
  $seed$Transitions$seed$,
  $seed$easy$seed$,
  $seed$Several animals use objects as tools. ____ sea otters sometimes use stones to break open the shells of prey.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "In contrast,", "B": "For example,", "C": "As a result,", "D": "Instead,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because the otter's use of a stone is a specific instance of using an object as a tool. A signals a contrast, but the second sentence supports the first. C signals a consequence, but the second sentence illustrates the claim rather than resulting from it. D signals a replacement or alternative, neither of which is being presented.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000011$seed$,
  $seed$reading_writing$seed$,
  $seed$Craft and Structure$seed$,
  $seed$Words in Context$seed$,
  $seed$hard$seed$,
  $seed$Two models of an ancient river's course predict nearly identical sediment patterns near its mouth but sharply different patterns upstream. A recently excavated core came from the mouth and matched both predictions. The core's relevance was therefore not in doubt; its evidentiary value for choosing between the models, however, remained ____.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "decisive", "B": "irrelevant", "C": "equivocal", "D": "fraudulent"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because evidence compatible with both models is inconclusive, or equivocal, when the task is to choose between them. A means conclusive and contradicts the shared prediction. B confuses a lack of discriminatory power with a lack of relevance, which the passage explicitly rules out. D alleges deliberate falsification, but nothing in the text questions the core's authenticity.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000012$seed$,
  $seed$reading_writing$seed$,
  $seed$Craft and Structure$seed$,
  $seed$Text Structure and Purpose$seed$,
  $seed$hard$seed$,
  $seed$The surviving letters of merchants in a nineteenth-century port rarely mention small street vendors. Some historians have taken this silence as evidence that vendors contributed little to the port's economy. Yet the letters were preserved largely by a shipping association interested in overseas contracts, while municipal fee registers list hundreds of vendors operating each year. An archive can thus make an activity appear marginal not because the activity was uncommon, but because those who selected the archive had little reason to document it.$seed$,
  $seed$Which choice best describes the overall structure of the text?$seed$,
  $seed${"A": "It establishes the accuracy of merchants' letters and then uses them to discredit municipal registers.", "B": "It compares two cities' economies and then attributes their differences to archival practices.", "C": "It outlines a dispute about vendors' legal status and then proposes a new method of collecting fees.", "D": "It presents an interpretation of an archival silence and then challenges it with evidence about both the archive's selection and another record source."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the interpretation is that vendors mattered little; the challenge combines the shipping association's selective interests with fee-register evidence of many vendors. A reverses the evidentiary roles: the registers help challenge an inference from the letters. B invents a comparison between two cities; the text discusses one port. C invents a legal dispute and a fee-collection proposal; the fee registers are historical evidence, not a proposed policy.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000013$seed$,
  $seed$reading_writing$seed$,
  $seed$Information and Ideas$seed$,
  $seed$Command of Evidence$seed$,
  $seed$hard$seed$,
  $seed$Researchers randomly assigned equal numbers of seeds of one species to four groups: coated or uncoated seeds in either a warm chamber or a cool chamber. All other growing conditions were held constant. In the warm chamber, 84% of coated seeds and 82% of uncoated seeds germinated. In the cool chamber, 67% of coated seeds and 38% of uncoated seeds germinated. The researchers argue that the coating's benefit depends on temperature, with a greater benefit in cooler conditions.$seed$,
  $seed$Which choice most directly uses the results to support the researchers' argument?$seed$,
  $seed${"A": "Coating increased germination by 29 percentage points in the cool chamber but by only 2 percentage points in the warm chamber.", "B": "Every coated group had a higher germination rate than every uncoated group, regardless of chamber temperature.", "C": "The cool coated group had a lower germination rate than the warm uncoated group.", "D": "In both chambers, fewer than 100% of coated seeds germinated."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because the within-temperature treatment differences are 67 minus 38, or 29 percentage points, and 84 minus 82, or 2 percentage points: the coating's measured benefit is larger in cool conditions. B is false because the cool coated group's 67% is below the warm uncoated group's 82%. C is true but mixes temperature and coating status, so it does not isolate the coating's benefit at each temperature. D is true but only shows imperfect germination; it does not establish that the treatment effect differs by temperature.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000014$seed$,
  $seed$reading_writing$seed$,
  $seed$Standard English Conventions$seed$,
  $seed$Boundaries$seed$,
  $seed$hard$seed$,
  NULL,
  $seed$The archive's earliest maps, many of which omit street names, were once dismissed as unreliable____recent comparisons with tax records have revealed their precision. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": ", however, ", "B": "; however, ", "C": " however; ", "D": "; however; "}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the words before the blank form one independent clause and those after it form another, so a semicolon joins them; the conjunctive adverb "however" is followed by a comma. A creates a comma splice between the independent clauses. C leaves "however" improperly attached to the first clause without the comma that would set off a final conjunctive adverb, and it does not give the intended standard placement. D puts a semicolon after "however," where a comma is needed; "however" is not an independent clause.$seed$,
  false
),
(
  $seed$10000000-0000-4000-8000-000000000015$seed$,
  $seed$reading_writing$seed$,
  $seed$Expression of Ideas$seed$,
  $seed$Transitions$seed$,
  $seed$hard$seed$,
  $seed$A laboratory's surviving notebooks may appear to show that its researchers agreed on a single interpretation. But if the director retained notebooks supporting that interpretation and discarded notebooks proposing alternatives, the apparent consensus would be an effect of selection rather than agreement. ____ historians should examine how the notebooks were preserved before treating them as a representative record of the laboratory's views.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Similarly,", "B": "For example,", "C": "Accordingly,", "D": "Nevertheless,"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because checking the preservation process is a methodological consequence of the risk of selective survival. A implies a parallel case, but the last sentence draws a recommendation from the preceding reasoning. B implies an example, but the last sentence is advice rather than an instance of discarded notebooks. D implies a concession or reversal, while the advice follows from, rather than opposes, the warning about selection.$seed$,
  false
),
(
  $seed$20000000-0000-4000-8000-000000000001$seed$,
  $seed$math$seed$,
  $seed$Algebra$seed$,
  $seed$Linear Equations$seed$,
  $seed$medium$seed$,
  NULL,
  $seed$If $3(2x-5)=4x+17$, what is the value of $x$?$seed$,
  $seed${"A": "$1$", "B": "$8$", "C": "$-16$", "D": "$16$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct. Expanding gives $6x-15=4x+17$, so $2x=32$ and $x=16$. A is incorrect because $x=1$ gives $-9\ne21$. B is incorrect because $x=8$ gives $33\ne49$. C is incorrect because $x=-16$ gives $-111\ne-47$. Only D makes the two original expressions equal.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000002$seed$,
  $seed$math$seed$,
  $seed$Advanced Math$seed$,
  $seed$Quadratics$seed$,
  $seed$medium$seed$,
  NULL,
  $seed$The function $f$ is defined by $f(x)=x^2-10x+21$. What is the minimum value of $f(x)$?$seed$,
  $seed${"A": "$-4$", "B": "$-25$", "C": "$5$", "D": "$21$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because completing the square gives $f(x)=(x-5)^2-4$. A square is nonnegative, and it is zero at $x=5$, so the minimum output is $-4$. B drops the constant $21$ when completing the square. C gives the input at the vertex rather than its output. D is $f(0)$, not the minimum; $f(5)=-4<21$.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000003$seed$,
  $seed$math$seed$,
  $seed$Advanced Math$seed$,
  $seed$Exponential Functions$seed$,
  $seed$medium$seed$,
  NULL,
  $seed$A model gives the mass, in grams, of a sample after $t$ years as $M(t)=240(0.85)^t$. According to the model, by what percentage does the mass decrease from $t=0$ to $t=2$?$seed$,
  $seed${"A": "$15\\%$", "B": "$27.75\\%$", "C": "$30\\%$", "D": "$72.25\\%$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct. The remaining fraction after two years is $(0.85)^2=0.7225$, so the decrease is $1-0.7225=0.2775$, or $27.75\%$. A gives the one-year decrease. C adds two annual percentages without accounting for the smaller second-year base. D is the percentage remaining, not the percentage lost.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000004$seed$,
  $seed$math$seed$,
  $seed$Algebra$seed$,
  $seed$Systems of Linear Equations$seed$,
  $seed$medium$seed$,
  NULL,
  $seed$At a supply shop, 2 notebooks and 3 pens cost 19 dollars, while 3 notebooks and 2 pens cost 21 dollars. Each notebook has the same price, and each pen has the same price. What is the total price, in dollars, of 1 notebook and 1 pen?$seed$,
  $seed${"A": "$3$", "B": "$5$", "C": "$8$", "D": "$40$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct. If the prices are $n$ and $p$, then $2n+3p=19$ and $3n+2p=21$. Adding gives $5n+5p=40$, so $n+p=8$. A is the price of a pen alone: solving gives $p=3$. B is the price of a notebook alone: $n=5$. D is the price of five notebooks and five pens, before dividing by 5.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000005$seed$,
  $seed$math$seed$,
  $seed$Geometry and Trigonometry$seed$,
  $seed$Circles$seed$,
  $seed$medium$seed$,
  NULL,
  $seed$In the $xy$-plane, a circle has center $(2,-3)$ and passes through $(8,5)$. What is the area of the circle?$seed$,
  $seed${"A": "$10\\pi$", "B": "$20\\pi$", "C": "$64\\pi$", "D": "$100\\pi$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct. The radius satisfies $r^2=(8-2)^2+(5-(-3))^2=6^2+8^2=100$, so the area is $\pi r^2=100\pi$. A uses the radius $10$ as though it were $r^2$. B gives the circumference $2\pi r$. C uses only the vertical distance $8$ as the radius and ignores the horizontal distance.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000006$seed$,
  $seed$math$seed$,
  $seed$Algebra$seed$,
  $seed$Linear Equations$seed$,
  $seed$easy$seed$,
  NULL,
  $seed$If $x+7=19$, what is the value of $x$?$seed$,
  $seed${"A": "$12$", "B": "$26$", "C": "$7$", "D": "$19$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because subtracting 7 from both sides gives $x=12$, and $12+7=19$. B adds 7 to 19 instead of subtracting. C gives the known addend rather than the unknown; $7+7=14$. D leaves 19 unchanged; $19+7=26$.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000007$seed$,
  $seed$math$seed$,
  $seed$Problem-Solving and Data Analysis$seed$,
  $seed$Ratios and Proportions$seed$,
  $seed$easy$seed$,
  NULL,
  $seed$A recipe uses flour and cocoa in a ratio of $5:2$ by mass. If a batch uses $6$ ounces of cocoa, how many ounces of flour does it use?$seed$,
  $seed${"A": "$2.4$", "B": "$15$", "C": "$12$", "D": "$30$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct. The cocoa amount is $6/2=3$ times the ratio amount, so the flour amount is $5(3)=15$ ounces. A reverses the ratio, calculating $6(2/5)$. C multiplies the cocoa amount by 2 rather than using $5/2$. D multiplies by 5 without first dividing by the cocoa ratio part, 2.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000008$seed$,
  $seed$math$seed$,
  $seed$Geometry and Trigonometry$seed$,
  $seed$Circles$seed$,
  $seed$easy$seed$,
  NULL,
  $seed$A circle has radius $6$ centimeters. What is its circumference, in centimeters?$seed$,
  $seed${"A": "$6\\pi$", "B": "$36\\pi$", "C": "$12\\pi$", "D": "$12$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because circumference is $2\pi r=2\pi(6)=12\pi$. A omits the factor of 2. B uses the area formula $\pi r^2$ instead of the circumference formula. D gives the diameter and omits the factor of $\pi$ needed for circumference.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000009$seed$,
  $seed$math$seed$,
  $seed$Geometry and Trigonometry$seed$,
  $seed$Right Triangles$seed$,
  $seed$easy$seed$,
  NULL,
  $seed$A right triangle has legs of lengths $9$ and $12$. What is the length of its hypotenuse?$seed$,
  $seed${"A": "$3$", "B": "$21$", "C": "$225$", "D": "$15$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct. The Pythagorean theorem gives $c^2=9^2+12^2=81+144=225$, so the positive length is $c=15$. A subtracts the leg lengths. B adds the leg lengths. C gives $c^2$ rather than $c$.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000010$seed$,
  $seed$math$seed$,
  $seed$Algebra$seed$,
  $seed$Linear Functions$seed$,
  $seed$easy$seed$,
  NULL,
  $seed$The function $f$ is defined by $f(x)=3x-4$. What is $f(5)$?$seed$,
  $seed${"A": "$11$", "B": "$3$", "C": "$15$", "D": "$19$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because $f(5)=3(5)-4=15-4=11$. B incorrectly subtracts 4 from 5 before multiplying, calculating $3(5-4)=3$ instead of $3(5)-4$. C omits the subtraction of 4. D adds 4 instead of subtracting it. Direct substitution produces only A.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000011$seed$,
  $seed$math$seed$,
  $seed$Advanced Math$seed$,
  $seed$Quadratics and Parameters$seed$,
  $seed$hard$seed$,
  NULL,
  $seed$For exactly two distinct real values of $k$, the equation $x^2-(k+2)x+4k=0$ has exactly one real solution for $x$. What is the sum of those two values of $k$?$seed$,
  $seed${"A": "$4$", "B": "$12$", "C": "$16$", "D": "$36$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct. A quadratic with leading coefficient 1 has exactly one real solution when its discriminant is zero: $(k+2)^2-16k=0$. This simplifies to $k^2-12k+4=0$. Its two real roots, $6-4\sqrt{2}$ and $6+4\sqrt{2}$, sum to 12. A gives the product of these values, not their sum. C comes from the term $16k$ before combining coefficients, not the root sum. D is $6^2$ and is neither the sum nor the product. Thus only B satisfies the requested quantity.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000012$seed$,
  $seed$math$seed$,
  $seed$Advanced Math$seed$,
  $seed$Rational Equations$seed$,
  $seed$hard$seed$,
  NULL,
  $seed$What is the product of all real solutions to $\dfrac{x+2}{x-1}=\dfrac{2x-1}{x+1}$?$seed$,
  $seed${"A": "$-6$", "B": "$1$", "C": "$6$", "D": "$-1$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct. The domain excludes $x=1$ and $x=-1$. Cross-multiplication gives $(x+2)(x+1)=(2x-1)(x-1)$, which simplifies to $x^2-6x-1=0$. Its roots are $3-\sqrt{10}$ and $3+\sqrt{10}$; neither is excluded. Their product is $(3-\sqrt{10})(3+\sqrt{10})=9-10=-1$. A is the coefficient of $x$, not the root product. B loses the negative sign on the constant term. C is the sum of the roots, not their product.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000013$seed$,
  $seed$math$seed$,
  $seed$Advanced Math$seed$,
  $seed$Nonlinear Systems$seed$,
  $seed$hard$seed$,
  NULL,
  $seed$In the $xy$-plane, the graphs of $y=x^2-6x+13$ and $y=2x+b$ intersect at exactly one point. What is the value of the constant $b$?$seed$,
  $seed${"A": "$-3$", "B": "$3$", "C": "$4$", "D": "$13$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct. Equating the expressions for $y$ gives $x^2-8x+13-b=0$. Exactly one intersection requires discriminant zero, so $(-8)^2-4(13-b)=0$, or $12+4b=0$, giving $b=-3$. At this value the equation is $(x-4)^2=0$. For B, C, and D the discriminants are 24, 28, and 64, respectively; each is positive and produces two intersections rather than one.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000014$seed$,
  $seed$math$seed$,
  $seed$Geometry and Trigonometry$seed$,
  $seed$Similar Triangles and Area$seed$,
  $seed$hard$seed$,
  NULL,
  $seed$In triangle $ABC$, point $D$ lies on side $AB$, point $E$ lies on side $AC$, and segment $DE$ is parallel to side $BC$. The ratio $AD:DB$ is $2:3$. If quadrilateral $DBCE$ has area $84$ square units, what is the area of triangle $ADE$, in square units?$seed$,
  $seed${"A": "$13.44$", "B": "$16$", "C": "$33.6$", "D": "$56$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct. Similar triangles $ADE$ and $ABC$ have side-length ratio $AD/AB=2/(2+3)=2/5$, so their area ratio is $4/25$. The quadrilateral occupies $21/25$ of the larger triangle, making the larger area $84(25/21)=100$ and the smaller area $100(4/25)=16$. A takes $4/25$ of 84, incorrectly treating the quadrilateral as the whole triangle. C takes $2/5$ of 84, using a side ratio for area and the wrong whole. D uses the unsquared ratio $2/3$ of the two side portions to scale 84; that is not the ratio of these areas.$seed$,
  true
),
(
  $seed$20000000-0000-4000-8000-000000000015$seed$,
  $seed$math$seed$,
  $seed$Problem-Solving and Data Analysis$seed$,
  $seed$Successive Percent Changes$seed$,
  $seed$hard$seed$,
  NULL,
  $seed$A population increased by $p\%$ in its first year and by $(p+10)\%$ in its second year, where $p>0$. Over the two years combined, the population increased by $56\%$. What is the value of $p$?$seed$,
  $seed${"A": "$18$", "B": "$23$", "C": "$20$", "D": "$28$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct. Let $u=p/100$. The growth factors satisfy $(1+u)(1.1+u)=1.56$, so $u^2+2.1u-0.46=0$, or $(u-0.2)(u+2.3)=0$. Because $p>0$, $u=0.2$ and $p=20$. The factors $1.20$ and $1.30$ give $1.56$. A instead gives $1.18(1.28)=1.5104$; B gives $1.23(1.33)=1.6359$; D gives $1.28(1.38)=1.7664$. None of those is the required $1.56$.$seed$,
  true
)
ON CONFLICT (id) DO UPDATE SET
  section = EXCLUDED.section,
  domain = EXCLUDED.domain,
  skill = EXCLUDED.skill,
  difficulty = EXCLUDED.difficulty,
  passage = EXCLUDED.passage,
  question_text = EXCLUDED.question_text,
  options_json = EXCLUDED.options_json,
  correct_option = EXCLUDED.correct_option,
  explanation = EXCLUDED.explanation,
  is_math = EXCLUDED.is_math;

INSERT INTO public.mock_exams (
  id, title, description,
  rw_m1_ids, rw_m2_easy_ids, rw_m2_hard_ids,
  math_m1_ids, math_m2_easy_ids, math_m2_hard_ids
) VALUES (
  '30000000-0000-4000-8000-000000000001',
  $seed$Adaptive Mini Mock 1$seed$,
  $seed$An original 20-question adaptive practice diagnostic for the SAT® exam: five questions in Module 1 and five in the selected Module 2 for each section. Module 1 draws on medium questions; Module 2 routes to easy or hard questions at the platform's 65% accuracy threshold. With five questions, four or five correct routes to hard. The six module pools are disjoint. Timers scale to each five-question module from the full exam module lengths (32 minutes per 27 Reading and Writing questions; 35 minutes per 22 Math questions). Practice scores are estimates from the platform's formula, not official or psychometrically calibrated scores.$seed$,
  ARRAY[
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000005'
  ]::uuid[],
  ARRAY[
    '10000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000009',
    '10000000-0000-4000-8000-000000000010'
  ]::uuid[],
  ARRAY[
    '10000000-0000-4000-8000-000000000011',
    '10000000-0000-4000-8000-000000000012',
    '10000000-0000-4000-8000-000000000013',
    '10000000-0000-4000-8000-000000000014',
    '10000000-0000-4000-8000-000000000015'
  ]::uuid[],
  ARRAY[
    '20000000-0000-4000-8000-000000000001',
    '20000000-0000-4000-8000-000000000002',
    '20000000-0000-4000-8000-000000000003',
    '20000000-0000-4000-8000-000000000004',
    '20000000-0000-4000-8000-000000000005'
  ]::uuid[],
  ARRAY[
    '20000000-0000-4000-8000-000000000006',
    '20000000-0000-4000-8000-000000000007',
    '20000000-0000-4000-8000-000000000008',
    '20000000-0000-4000-8000-000000000009',
    '20000000-0000-4000-8000-000000000010'
  ]::uuid[],
  ARRAY[
    '20000000-0000-4000-8000-000000000011',
    '20000000-0000-4000-8000-000000000012',
    '20000000-0000-4000-8000-000000000013',
    '20000000-0000-4000-8000-000000000014',
    '20000000-0000-4000-8000-000000000015'
  ]::uuid[]
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  rw_m1_ids = EXCLUDED.rw_m1_ids,
  rw_m2_easy_ids = EXCLUDED.rw_m2_easy_ids,
  rw_m2_hard_ids = EXCLUDED.rw_m2_hard_ids,
  math_m1_ids = EXCLUDED.math_m1_ids,
  math_m2_easy_ids = EXCLUDED.math_m2_easy_ids,
  math_m2_hard_ids = EXCLUDED.math_m2_hard_ids;


-- =============================================================================
-- Dovon Prep — Seed Part 02: Reading Articles (5) & Strategy Lessons (4)
-- =============================================================================

INSERT INTO public.articles (id, title, category, content_markdown, reading_time_min, difficulty)
VALUES
  (
    '40000000-0000-4000-8000-000000000001',
    'Reading Alien Skies: Transmission Spectroscopy and the James Webb Space Telescope',
    'Astronomy',
    $md$### Reading Alien Skies: Transmission Spectroscopy and the James Webb Space Telescope

For decades after astronomers confirmed the first planets orbiting distant stars, those worlds remained little more than statistical shadows—points of inference deduced from subtle wobbles or periodic dips in starlight. Determining what actually floated in their skies seemed almost intractable. Today, however, a technique known as **transmission spectroscopy** allows researchers to dissect an exoplanet's atmosphere from hundreds of light-years away, transforming faint photometric blips into detailed chemical inventories.

The principle behind transmission spectroscopy is deceptively straightforward. When an exoplanet passes directly in front of its host star—an alignment called a transit—a minute fraction of the star's light filters through the thin ring of atmosphere encircling the planet's silhouette. Because different molecules absorb light at characteristic wavelengths, the filtered starlight arrives at Earth bearing a distinct pattern of missing frequencies. By comparing the spectrum of the unobscured star with the spectrum recorded during transit, astronomers can isolate the absorption signatures of specific gases such as water vapor, methane, or carbon dioxide.

In July 2022, the James Webb Space Telescope (JWST) delivered a watershed demonstration of this method. Using its Near-Infrared Spectrograph, an international team observed WASP-39 b, a bloated, Saturn-mass gas giant originally discovered in 2011 that orbits a Sun-like star roughly 700 light-years from Earth. Situated at only about one-eighth the distance between the Sun and Mercury, WASP-39 b completes a full orbit in just over four Earth-days, leaving its upper atmosphere scorched and puffed outward. That expansive gaseous envelope proved ideal for JWST: the resulting spectrum revealed an unmistakable absorption feature of carbon dioxide—the first unequivocal detection of the molecule in an exoplanet's atmosphere. Because carbon dioxide abundance correlates closely with a planet's overall inventory of heavy elements, the finding corroborated models linking a gas giant's composition to the protoplanetary disk from which it coalesced.

Yet the triumph at WASP-39 b also underscores a far more daunting frontier: characterizing small, rocky worlds. Astronomers have trained JWST on the TRAPPIST-1 system, a compact family of seven Earth-sized planets orbiting a cool red dwarf star approximately 40 light-years away in the constellation Aquarius. Unlike WASP-39 b, these temperate terrestrial planets possess comparatively thin, dense atmospheres—if they retain atmospheres at all—which produce transmission signals an order of magnitude fainter. Worse still, red dwarfs are notoriously volatile. Frequent stellar flares and uneven patches of cool starspots alter the host star's own spectrum from one transit to the next, introducing spurious features that can masquerade as planetary gases or obscure genuine atmospheric clues.

To disentangle planetary chemistry from stellar contamination, astrophysicists now combine multi-transit observations with sophisticated radiative models of stellar activity. The effort requires patience and methodological rigor, yet the payoff is profound. By refining how they read starlight filtered through distant air, astronomers are moving from merely cataloging alien worlds to evaluating which of them might harbor stable, habitable environments.$md$,
    3,
    'medium'
  ),
  (
    '40000000-0000-4000-8000-000000000002',
    'Why Losses Loom Larger: Prospect Theory and the Architecture of Everyday Choice',
    'Behavioral Economics',
    $md$### Why Losses Loom Larger: Prospect Theory and the Architecture of Everyday Choice

For much of the twentieth century, mainstream economics rested on expected utility theory, a mathematically elegant framework assuming that rational actors evaluate risky decisions according to their final wealth. Under that orthodox model, a person's preference between two financial gambles should depend solely on objective probabilities and net outcomes, not on how a choice is phrased or where the decision-maker begins. Yet everyday observation repeatedly contradicted this austere ideal: people routinely purchased extended warranties on inexpensive appliances while simultaneously taking reckless risks to avoid locking in a modest financial setback.

In 1979, psychologists Daniel Kahneman and Amos Tversky formalized these anomalies in a landmark *Econometrica* paper introducing **prospect theory**. Their central insight was disarmingly simple: human beings do not judge outcomes in absolute terms; rather, they evaluate changes relative to a mutable **reference point**, typically the status quo or an expected baseline. Moreover, the psychological value function is asymmetric. A loss inflicts significantly greater distress than an equivalent gain provides pleasure—a phenomenon termed **loss aversion**. Because losses loom larger than gains, individuals tend to be risk-averse when choosing among potential windfalls yet surprisingly risk-seeking when trying to avert a sure loss. Equally salient is the certainty effect: people disproportionately weight outcomes perceived as guaranteed compared with those that are merely probable.

What began as a critique of abstract utility curves soon precipitated a revolution in public policy. If human judgment is shaped by reference points, cognitive inertia, and subtle framing, then the environment in which options are presented—what economist Richard Thaler and legal scholar Cass Sunstein later popularized in their 2008 book *Nudge* as **choice architecture**—cannot be neutral. Even ostensibly minor procedural details, such as which option is preselected when a person takes no action, can dramatically alter collective behavior without restricting individual freedom.

Nowhere has this insight been more vividly corroborated than in retirement savings. In a widely cited 2001 study published in the *Quarterly Journal of Economics*, Brigitte Madrian and Dennis Shea examined a large United States corporation that switched its 401(k) retirement plan from standard opt-in enrollment to automatic opt-out enrollment. Under the new default, newly hired employees were enrolled automatically at a three-percent contribution rate unless they actively declined. Participation surged sharply, and roughly six out of ten employees hired under automatic enrollment remained passively with the company's default contribution rate and investment fund rather than making an active adjustment.

Critics caution that behavioral interventions are no panacea: poorly calibrated defaults can inadvertently anchor savers to overly conservative contribution rates, and nudges rarely ameliorate structural barriers such as stagnant wages. Nevertheless, prospect theory dismantled the fiction of the frictionless economic calculator, demonstrating that designing effective institutions requires reckoning honestly with how people actually decide.$md$,
    3,
    'hard'
  ),
  (
    '40000000-0000-4000-8000-000000000003',
    'Fiction on the Installment Plan: How Serialization Reshaped the Victorian Novel',
    '19th-Century Literature',
    $md$### Fiction on the Installment Plan: How Serialization Reshaped the Victorian Novel

Modern readers accustomed to encountering a nineteenth-century novel as a single, hefty paperback often overlook a crucial historical fact: many of the era's most enduring masterpieces were originally consumed in slender, periodic fragments. During the Victorian period in Britain, publishing fiction in monthly parts or weekly magazine installments was not a peripheral marketing gimmick; it was an economic and artistic engine that democratized readership and fundamentally transformed how stories were constructed.

Before serialization became ubiquitous, newly published British novels were routinely issued in three bound volumes known as "triple-deckers," priced at a formidable thirty-one shillings and six pence—one and a half guineas, a sum exceeding a skilled laborer's weekly wage. Few middle-class households could justify buying such expensive editions outright. Instead, most readers borrowed them from commercial circulating libraries, most famously Mudie's Select Library, which purchased bulk copies at steep discounts and lent them to annual subscribers. While this system sustained publishers, it kept book ownership out of reach for a burgeoning literate public.

That commercial paradigm fractured in 1836 when the London firm Chapman and Hall began releasing Charles Dickens's *The Pickwick Papers* in twenty monthly installments priced at just one shilling apiece. Illustrated with steel etchings and wrapped in distinctive paper covers, the serial proved an astonishing success, turning an obscure young journalist into a national celebrity. By spreading the cost over more than a year, part-publication invited clerks, artisans, and shopkeepers to participate in a shared cultural event. Two decades later, weekly periodicals accelerated the rhythm further: Wilkie Collins's sensation novel *The Woman in White* appeared in forty weekly installments in Dickens's magazine *All the Year Round* between November 1859 and August 1860, holding readers in sustained suspense before its three-volume release.

Serialization did far more than lower the financial barrier to entry; it dictated the very architecture of Victorian prose. Because an author had to entice subscribers to purchase the next issue, installments frequently culminated in dramatic revelations, unresolved perils, or pointed ironies—narrative hooks that fostered the modern cliffhanger. Equally consequential was the temporal intimacy between writer and audience. Unlike a novelist who submits a finished manuscript in solitude, a serial author often drafted later chapters while early parts were already circulating in parlors and coffeehouses. Sales figures, critical notices, and impassioned letters from readers provided immediate feedback, occasionally prompting authors to expand popular minor characters or recalibrate flagging subplots.

Literary purists sometimes disparaged serial fiction as mercenary, arguing that rigid word quotas bred digressive padding and melodramatic contrivance. Yet the format's constraints also cultivated remarkable vitality—vivid characterization, memorable dialogue, and panoramic social ambition. Far from being a transient commercial compromise, Victorian serialization forged a dynamic dialogue between author and public whose structural legacy persists in contemporary episodic storytelling.$md$,
    3,
    'hard'
  ),
  (
    '40000000-0000-4000-8000-000000000004',
    'Life Without Sunlight: Hydrothermal Vents and the Discovery of Chemosynthesis',
    'Marine Biology',
    $md$### Life Without Sunlight: Hydrothermal Vents and the Discovery of Chemosynthesis

Until the late twentieth century, a foundational axiom of biology held that virtually all complex ecosystems on Earth depended, directly or indirectly, on solar energy. Near the ocean's surface, photosynthetic algae and phytoplankton harness sunlight to convert carbon dioxide into organic matter, sustaining marine food webs that gradually thin as depth increases. Consequently, oceanographers long assumed that the abyssal seafloor—shrouded in perpetual darkness, crushed by immense hydrostatic pressure, and chilled to near-freezing temperatures—could support only sparse communities of scavengers subsisting on the tenuous drizzle of organic debris sinking from above.

That consensus was overturned on February 17, 1977, during an expedition to the Galápagos Rift in the eastern Pacific Ocean. Descending approximately 2,500 meters beneath the surface in the research submersible *Alvin*, pilot Jack Donnelly and geologists Jack Corliss and Tjeerd van Andel expected to locate warm submarine springs predicted by plate-tectonic theory. Instead, the crew encountered an astonishing biological oasis: dense clusters of oversized clams, pale crabs, and towering fields of crimson-plumed worms thriving around fissures spewing mineral-laden water heated by volcanic rock beneath the seafloor.

Subsequent investigations revealed that these hydrothermal vent communities were powered not by photosynthesis, but by **chemosynthesis**—a metabolic process in which specialized microbes extract chemical energy from inorganic compounds to fix carbon into organic molecules. As cold seawater percolates downward through fractures in the oceanic crust, high-temperature reactions with basalt convert dissolved sulfate into hydrogen sulfide, a compound acutely toxic to most surface-dwelling animals. Yet when that superheated, sulfide-rich fluid erupts back into the cold abyss, sulfur-oxidizing bacteria flourish, forming the primary producers of a self-contained food web utterly divorced from the Sun.

Few organisms exemplify this radical adaptation more vividly than the giant tube worm *Riftia pachyptila*. Growing inside protective chitinous tubes anchored near vent openings, adult *Riftia* possess neither a mouth, nor a gut, nor an anus—an anatomy that initially baffled zoologists. Research published in *Science* in 1981 resolved the enigma: the worm's body cavity houses a specialized organ called the **trophosome**, densely packed with intracellular, sulfur-oxidizing symbiotic bacteria. Using specialized hemoglobin molecules in its bright red gill plume, *Riftia* absorbs both oxygen and hydrogen sulfide from the surrounding water and transports them through its bloodstream to the trophosome. In return, the bacteria synthesize organic nutrients that nourish their host.

Beyond rewriting marine ecology, the discovery of hydrothermal vents widened the horizons of astrobiology. If intricate ecosystems can prosper in total darkness around geothermally active ocean floors on Earth, then analogous habitats might plausibly persist beneath the icy crusts of distant moons such as Jupiter's Europa or Saturn's Enceladus—worlds once dismissed as barren and inert.$md$,
    3,
    'medium'
  ),
  (
    '40000000-0000-4000-8000-000000000005',
    'Rails to Meadows: Adaptive Reuse and the Paradox of Elevated Urban Parks',
    'Urban Architecture',
    $md$### Rails to Meadows: Adaptive Reuse and the Paradox of Elevated Urban Parks

As manufacturing and freight shipping retreated from the centers of post-industrial cities during the late twentieth century, municipalities inherited a sprawling inventory of obsolete infrastructure: empty brick warehouses, silent power stations, and rusted railway viaducts. For decades, the standard municipal response to such relics was demolition, clearing the ground for conventional commercial redevelopment. In recent decades, however, urban planners and landscape architects have increasingly championed **adaptive reuse**—the practice of preserving historic industrial structures while reimagining them for contemporary civic life.

An early milestone in this movement emerged in Paris. Between 1988 and 1993, landscape architect Jacques Vergely and architect Philippe Mathieux transformed an abandoned nineteenth-century masonry railway viaduct in the city's twelfth arrondissement into the *Promenade Plantée*, later renamed the *Coulée Verte René-Dumont*. Stretching roughly 4.7 kilometers from near the Place de la Bastille toward the eastern edge of the city, the project converted a forgotten transit corridor into a serene, elevated garden lined with trellises, native perennials, and artisan workshops tucked inside the brick arches below.

Inspired directly by this Parisian precedent, New York City embarked on an even more prominent experiment on Manhattan's West Side. Completed in 1934 to lift freight trains off hazardous street-level avenues, the steel elevated rail line had fallen into disuse by 1980 as interstate trucking eclipsed urban rail freight. Rather than raze the decaying viaduct, community advocates persuaded city officials to preserve it. Following a 2004 design competition, landscape architects James Corner Field Operations, architects Diller Scofidio + Renfro, and planting designer Piet Oudolf reimagined the 1.45-mile corridor as the High Line. Opened in stages beginning in June 2009, the park deliberately echoed the wild, self-seeded vegetation that had colonized the abandoned tracks, weaving hardy grasses and seasonal wildflowers between tapered concrete planks and salvaged steel rails.

From an environmental and economic perspective, the High Line's revitalization appeared an unqualified triumph. Adaptive reuse conserved the embodied energy of the existing steel structure, attracted millions of annual visitors, and catalyzed billions of dollars in surrounding private investment and municipal tax revenue. Cities from Chicago to Seoul soon initiated their own elevated-park proposals in hopes of replicating that civic vitality.

Yet urban sociologists have highlighted a sobering paradox accompanying such celebrated interventions: **green gentrification**. When a striking new park dramatically elevates the desirability of a former industrial district, surrounding real estate values and commercial rents often surge rapidly. Longtime residents, small workshops, and neighborhood businesses can find themselves priced out of the very communities the amenity was meant to enrich. Consequently, contemporary urban designers increasingly argue that successful adaptive reuse cannot end at aesthetic brilliance; it must be paired with deliberate housing policies and community protections so that revitalized public space remains genuinely accessible to all.$md$,
    3,
    'easy'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.lessons (id, section, domain, title, content_markdown, order_index)
VALUES
  (
    '50000000-0000-4000-8000-000000000001',
    'reading_writing',
    'Craft and Structure',
    'Words in Context: Predicting Meaning Before Looking at the Choices',
    $md$## Words in Context: Predicting Meaning Before Looking at the Choices

Words in Context questions appear at the start of every Reading and Writing module and are among the fastest points to earn—if you resist the temptation to plug choices in blindly.

---

### 1. The 4-Step Method

1. **Cover the answer choices first.** Reading four tempting vocabulary words before you understand the sentence invites confirmation bias.
2. **Locate the context clue and logical pivot.** Every Words in Context passage on the SAT® exam includes an explicit clue—a definition, an example, a cause-and-effect link, or a contrast marker (*although, yet, whereas, rather than*).
3. **Write a plain-English prediction in the blank.** Your word does not need to sound academic; a simple phrase like *"disagreed with"* or *"short-lived"* locks in both **meaning** and **tone** (positive, negative, or neutral).
4. **Match your prediction and eliminate by precision.** Reject choices that are merely on-topic or that carry the wrong connotation or part of speech.

---

### 2. Worked Example

> **Passage:** Early critics dismissed the composer's minimalist score as monotonous, arguing that its recurring three-note motif lacked dramatic development. Subsequent musicologists, however, have contended that this apparent simplicity is actually _______: subtle shifts in tempo and orchestration gradually transform the motif into an emotionally charged climax.
>
> *Which choice completes the text with the most logical and precise word or phrase?*
> - **A)** deceptive
> - **B)** redundant
> - **C)** unprecedented
> - **D)** arbitrary

**Step-by-step walkthrough:**
- **Find the pivot:** *"however"* signals a contrast between early critics (*"monotonous ... lacked dramatic development"*) and subsequent musicologists.
- **Read the explanation after the colon:** A colon introduces proof of the blank. The musicologists say *"subtle shifts ... gradually transform the motif into an emotionally charged climax."* So the *"apparent simplicity"* is **not really simple**—it is misleading.
- **Predict:** *"misleading"* or *"only on the surface."*
- **Evaluate choices:**
  - **A) deceptive** — means misleading or giving a false impression. Exact match!
  - **B) redundant** — means needlessly repetitive (agrees with early critics, opposite of the *"however"* pivot).
  - **C) unprecedented** — means never done before (the passage never discusses whether anyone else used this technique).
  - **D) arbitrary** — means random or unreasoned (contradicts the careful *"subtle shifts"*).

**Correct Answer: A**

---

### 3. Common Traps

- **The "Sounds Smart" Trap:** Choosing an impressive academic word (like *unprecedented* or *ubiquitous*) even though the passage never supports its specific meaning.
- **The Secondary-Meaning Trap:** The SAT® exam frequently tests less common definitions of familiar words (e.g., *wanting* = lacking; *qualify* = limit or modify; *compromise* = weaken or endanger; *arrest* = stop or capture attention).
- **The Same-Topic Distractor:** A word that fits the general subject matter (e.g., *melodic* in a music passage) without satisfying the exact logical relationship in the sentence.
- **Ignoring Contrast Words:** Missing *albeit, nonetheless, notwithstanding,* or *whereas* flips the required meaning 180 degrees.

---

### 4. Quick Self-Check

**Question 1:** Although the archaeologist initially worried that coastal erosion had destroyed the settlement's ceramic record, the recent excavation yielded a _______ of intact vessels, providing enough data to reconstruct three centuries of regional trade.
- A) paucity &nbsp; B) profusion &nbsp; C) remnant &nbsp; D) distortion

**Question 2:** In her biography of the astronomer, the author refuses to _______ the scientist's well-documented rivalries; instead, she examines those disputes candidly to show how fierce competition accelerated major discoveries.
- A) gloss over &nbsp; B) elaborate on &nbsp; C) corroborate &nbsp; D) instigate

**Answer Key:**
- **1 -> B (`profusion`):** *"Although"* contrasts with *"worried that ... erosion had destroyed"* and *"enough data to reconstruct three centuries"* proves there was an abundance (*profusion*). *Paucity* means scarcity (opposite).
- **2 -> A (`gloss over`):** *"refuses to _______ ... instead, she examines those disputes candidly"* requires a phrase meaning *"hide or downplay"* (*gloss over*).$md$,
    1
  ),
  (
    '50000000-0000-4000-8000-000000000002',
    'reading_writing',
    'Standard English Conventions',
    'Sentence Boundaries: Mastering Clauses, Semicolons, and Colons',
    $md$## Sentence Boundaries: Mastering Clauses, Semicolons, and Colons

Standard English Conventions questions make up roughly a quarter of the Reading and Writing section, and **Boundary** questions (periods, semicolons, colons, commas, and dashes) follow strict, mechanical rules. Once you recognize clause types, you can solve them in under 25 seconds with near-100% accuracy.

---

### 1. The Clause-Boundary Toolkit

First, identify what sits to the **left** and **right** of the blank:
- **Independent Clause (IC):** Has a subject, a main verb, and expresses a complete thought (*"The rover collected basalt samples."*).
- **Dependent Clause (DC) or Phrase:** Cannot stand alone (*"Although the rover collected basalt samples,"* or *"Collecting basalt samples near the crater rim"*).

Use these exact legal pairings:

| Left + Right | Legal Punctuation |
|---|---|
| **IC + IC** | Period (`.`), Semicolon (`;`), Comma + FANBOYS (`, and / , but / , so`), or Colon (`:`) when the right side explains the left |
| **IC + DC / Phrase** | Comma (`,`) if nonessential, Dash (`—`), or Colon (`:`) if introducing an explanation/list — **never** a period or semicolon |
| **DC + IC** | Comma (`,`) — **never** a period or semicolon |
| **Subject + Verb** | **Never** separate a subject from its verb with a single comma |

**The Golden Rule of Semicolons:** On the SAT® exam, a semicolon (`;`) works identically to a period (`.`)—except in complex lists containing internal commas. If two choices differ *only* by `.` vs `;`, **both are wrong** unless one changes the wording!

---

### 2. Worked Example

> **Passage:** Designed in the 1960s to withstand hurricane-force winds, the suspension bridge relies on aerodynamic steel deck _______ engineers have since adopted the same tapered profile for long-span bridges across Asia and Europe.
>
> *Which choice completes the text so that it conforms to the conventions of Standard English?*
> - **A)** sections,
> - **B)** sections;
> - **C)** sections
> - **D)** sections, and that

**Step-by-step walkthrough:**
- **Check the left side:** *"Designed in the 1960s to withstand hurricane-force winds, the suspension bridge relies on aerodynamic steel deck sections."* -> Complete thought (**IC**).
- **Check the right side:** *"engineers have since adopted the same tapered profile for long-span bridges across Asia and Europe."* -> Complete thought (**IC**).
- **Apply the IC + IC rule:**
  - **A) `sections,`** creates a **comma splice** (joining two ICs with only a comma). Eliminate.
  - **B) `sections;`** legally joins two related ICs with a semicolon. Keep!
  - **C) `sections`** creates a **fused (run-on) sentence** with zero punctuation. Eliminate.
  - **D) `sections, and that`** adds an extraneous *"that"*, turning the second clause into a fragment (*"that engineers have since adopted..."*). Eliminate.

**Correct Answer: B**

---

### 3. Common Traps

- **The Comma Splice with "However":** Words like *however, therefore, moreover,* and *consequently* are **conjunctive adverbs**, NOT FANBOYS conjunctions. `IC, however, IC` is ALWAYS a comma splice. You need `IC; however, IC` or `IC. However, IC`.
- **The Unpaired Parenthetical:** Nonessential modifiers in the middle of a sentence must have matching punctuation on both sides—either two commas (`, ... ,`) or two dashes (`— ... —`), never one comma and one dash.
- **The Premature Colon:** A colon MUST be preceded by a complete independent clause. Never place a colon right after a verb or preposition like *"such as:"* or *"including:"*.

---

### 4. Quick Self-Check

**Question 1:** Botanists initially assumed the desert shrub bloomed only after heavy winter _______ satellite imagery later revealed brief flowering events triggered by coastal fog.
- A) rainfall, however, &nbsp; B) rainfall; however, &nbsp; C) rainfall, &nbsp; D) rainfall however

**Question 2:** The museum's conservation team restored the fragile tapestry using three traditional _______ natural indigo dye, unbleached linen thread, and beeswax-coated needles.
- A) materials: &nbsp; B) materials; &nbsp; C) materials, such as: &nbsp; D) materials.

**Answer Key:**
- **1 -> B (`rainfall; however,`):** Two ICs joined with the conjunctive adverb *however* require a semicolon before *however* and a comma after it.
- **2 -> A (`materials:`):** The left side is a complete IC and the right side is a list (not an IC), so a colon is required. A semicolon or period would leave a fragment, and *"such as:"* breaks the colon rule.$md$,
    2
  ),
  (
    '50000000-0000-4000-8000-000000000003',
    'math',
    'Algebra',
    'Linear Systems & Solution Counts: Algebraic Ratios and Desmos Strategy',
    $md$## Linear Systems & Solution Counts: Algebraic Ratios and Desmos Strategy

One of the most frequently tested Algebra concepts on the SAT® exam asks you to find an unknown constant $k$ (or $a, b$) so that a system of two linear equations has **no solution** or **infinitely many solutions**. You can solve these in seconds using coefficient ratios—and double-check every step in Desmos.

---

### 1. The Coefficient-Ratio Method

Write both linear equations in standard form:
$$a_1 x + b_1 y = c_1$$
$$a_2 x + b_2 y = c_2$$

Compare the ratios of the corresponding coefficients (assuming $a_2, b_2, c_2 \neq 0$):

1. **One Unique Solution (Intersecting Lines):** Different slopes.
   $$\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$$
2. **No Solution (Parallel, Distinct Lines):** Same slope, different $y$-intercepts.
   $$\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$$
3. **Infinitely Many Solutions (Coincident / Identical Lines):** Same slope AND same $y$-intercept.
   $$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$$

**Desmos Check:** Type both equations into Desmos and add a slider for the unknown constant. Adjust the slider until the lines are parallel (no solution) or overlap completely (infinitely many solutions).

---

### 2. Worked Example

> **Problem:** In the system of equations below, $k$ is a constant. If the system has **no solution**, what is the value of $k$?
> $$\begin{cases} 3x - 4y = 10 \\ kx + 8y = 15 \end{cases}$$

**Step-by-step walkthrough:**
- **Step 1 — Verify standard form:** Both equations are already aligned as $ax + by = c$, with $x$ first, $y$ second, and the constant on the right.
- **Step 2 — Set the $x$- and $y$-coefficient ratios equal:** For no solution, the lines must have the same slope, so:
  $$\frac{3}{k} = \frac{-4}{8}$$
- **Step 3 — Solve for $k$:** Simplify $\frac{-4}{8} = -\frac{1}{2}$, then cross-multiply:
  $$\frac{3}{k} = -\frac{1}{2} \implies -k = 6 \implies k = -6$$
- **Step 4 — Confirm the constants do NOT match the same ratio:**
  $$\frac{c_1}{c_2} = \frac{10}{15} = \frac{2}{3} \neq -\frac{1}{2}$$
  Because the ratio of the constants ($\frac{2}{3}$) differs from $-\frac{1}{2}$, the lines are parallel and distinct—confirming **no solution**.

**Correct Answer: $k = -6$**

---

### 3. Common Traps

- **Misaligned Terms:** Test writers often write one equation as $3x - 4y = 10$ and the second as $8y + kx = 15$ (swapping $x$ and $y$) or moving a term to the other side of the equals sign. Always rewrite both equations in $ax + by = c$ order before taking ratios.
- **Sign Drops:** Forgetting the negative sign in $-4y$ would yield $k = 6$ instead of $k = -6$.
- **Stopping Without Checking $c_1 / c_2$:** If a problem has two unknowns or asks for *no solution*, make sure the constants don't accidentally produce *infinitely many solutions*.
- **Solving for $x$ When the Question Asks for $x + y$:** On standard system questions, try adding or subtracting the two equations directly before isolating a single variable—often $x + y$ or $2x - y$ appears in one step!

---

### 4. Quick Self-Check

**Problem 1:** For what value of $p$ does the system below have **infinitely many solutions**?
$$\begin{cases} 2x + 5y = 12 \\ 6x + py = 36 \end{cases}$$

**Problem 2:** If $4x + 3y = 19$ and $2x + 3y = 11$, what is the value of $x + y$?

**Answer Key:**
- **1 -> $p = 15$:** Ratio is $\frac{2}{6} = \frac{12}{36} = \frac{1}{3}$, so $\frac{5}{p} = \frac{1}{3} \implies p = 15$.
- **2 -> $5$:** Subtract the second equation from the first: $2x = 8 \implies x = 4$. Substitute into $2(4) + 3y = 11 \implies 3y = 3 \implies y = 1$. Thus $x + y = 4 + 1 = 5$.$md$,
    3
  ),
  (
    '50000000-0000-4000-8000-000000000004',
    'math',
    'Advanced Math',
    'Quadratics Decoded: The Discriminant, Vertex Shortcuts, and Sum/Product of Roots',
    $md$## Quadratics Decoded: The Discriminant, Vertex Shortcuts, and Sum/Product of Roots

Advanced Math questions on the SAT® exam rarely reward brute-force factoring alone. Instead, they test whether you can choose the fastest quadratic tool—the **discriminant**, **Vieta's sum/product shortcuts**, or **vertex form**—to extract information without unnecessary algebra.

---

### 1. Three High-Yield Quadratic Tools

For any quadratic equation $ax^2 + bx + c = 0$ (with $a \neq 0$):

1. **The Discriminant ($\Delta = b^2 - 4ac$)** tells you how many **real solutions** exist without solving:
   - $b^2 - 4ac > 0 \implies$ **2 distinct real solutions**
   - $b^2 - 4ac = 0 \implies$ **1 real solution** (a repeated root; parabola is tangent to the $x$-axis)
   - $b^2 - 4ac < 0 \implies$ **0 real solutions**
2. **Sum and Product of Solutions (Vieta's Formulas):** Even when the roots are ugly radicals, their sum and product are instant:
   $$r_1 + r_2 = -\frac{b}{a}, \qquad r_1 \cdot r_2 = \frac{c}{a}$$
3. **Vertex Shortcut:** The parabola $f(x) = ax^2 + bx + c$ reaches its minimum (if $a > 0$) or maximum (if $a < 0$) at:
   $$x_v = -\frac{b}{2a}, \qquad y_v = f(x_v)$$
   In vertex form $f(x) = a(x - h)^2 + k$, the vertex $(h, k)$ appears directly as constants.

---

### 2. Worked Example

> **Problem:** The quadratic equation $2x^2 - 12x + c = 0$, where $c$ is a constant, has **exactly one real solution**. What is the value of $c$, and what is the sum of the solutions to the related equation $2x^2 - 12x + 7 = 0$?

**Step-by-step walkthrough:**
- **Part 1 — Find $c$ using the discriminant:**
  Here $a = 2$ and $b = -12$. For exactly one real solution, set $b^2 - 4ac = 0$:
  $$(-12)^2 - 4(2)(c) = 0$$
  $$144 - 8c = 0 \implies 8c = 144 \implies c = 18$$
  *(Check: $2x^2 - 12x + 18 = 2(x - 3)^2 = 0$, which has the single repeated root $x = 3$.)*
- **Part 2 — Find the sum of solutions to $2x^2 - 12x + 7 = 0$:**
  First verify real solutions exist: $(-12)^2 - 4(2)(7) = 144 - 56 = 88 > 0$ (two distinct real roots).
  Now apply Vieta's sum formula—no quadratic formula needed:
  $$r_1 + r_2 = -\frac{b}{a} = -\frac{-12}{2} = 6$$

**Correct Answers: $c = 18$; sum of solutions $= 6$.**

---

### 3. Common Traps

- **Forgetting to Set One Side Equal to $0$:** Before reading $a$, $b$, and $c$, move every term to one side. In $x^2 - 6x = -9$, $c$ is $+9$, NOT $-9$.
- **Forgetting to Divide by $a$:** The sum of roots is $-\frac{b}{a}$, not $-b$. When $a = 2$, forgetting to divide doubles your answer.
- **Confusing "Vertex $x$-Coordinate" with "Minimum Value":** If a question asks for the *minimum value* of $f(x)$, it wants the **$y$-coordinate** $f(x_v)$, not $x_v$.
- **Dropping the Negative on $b$:** Always wrap negative $b$ values in parentheses when squaring: $(-12)^2 = 144$, whereas typing `-12^2` in a calculator gives `-144`.

---

### 4. Quick Self-Check

**Problem 1:** For what value of $k$ does $x^2 + kx + 25 = 0$ have **no real solutions** if $k$ is a positive integer? Give the greatest possible integer value of $k$.

**Problem 2:** What is the minimum value of the function $g(x) = 3x^2 - 18x + 31$?

**Answer Key:**
- **1 -> $k = 9$:** No real solutions requires $k^2 - 4(1)(25) < 0 \implies k^2 < 100 \implies -10 < k < 10$. The greatest positive integer is $k = 9$.
- **2 -> $4$:** The $x$-coordinate of the vertex is $x_v = -\frac{-18}{2(3)} = 3$. Substitute $x = 3$: $g(3) = 3(3)^2 - 18(3) + 31 = 27 - 54 + 31 = 4$.$md$,
    4
  )
ON CONFLICT (id) DO NOTHING;


COMMIT;
