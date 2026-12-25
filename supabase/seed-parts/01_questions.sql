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
