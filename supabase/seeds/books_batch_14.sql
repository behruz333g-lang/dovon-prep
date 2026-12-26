-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 14 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000001c8 .. 00000000-0000-4000-c001-0000000001ea
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000001c8$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$The probabilities that a required formula appears in each of three books are 0.6, 0.7, and 0.8, respectively. These events are
independent. What is the probability that the formula appears in at least two of the three books?$seed$,
  $seed${"A":"0.788","B":"0.336","C":"0.452","D":"0.212"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (0.788) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 0.788, whereas distractors like B) 0.336 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c9$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$A device has two components. The probabilities that the
components fail are 0.15 and 0.20, respectively, and the
failures are independent. The device does not work if at least
one component fails. What is the probability that the device
does not work?$seed$,
  $seed${"A":"0.68","B":"0.35","C":"0.32","D":"0.03"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (0.32) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 0.32, whereas distractors like A) 0.68 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ca$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$A sleep study had 59 participants. Of these, 53 had an average
of more than 120 minutes of rapid eye movement (REM) sleep
per night. If one participant is selected at random, what is the
probability that the participant had this average?$seed$,
  $seed${"A":"$\\frac{53}{100}$","B":"$\\frac{59}{100}$","C":"$\\frac{53}{59}$","D":"$\\frac{59}{53}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{53}{59}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{53}{59}$, whereas distractors like A) $\frac{53}{100}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001cb$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$A bag contains 20 marbles: 8 red, 10 green, and 2 blue. If one
marble is selected at random, what is the probability of
selecting a red marble?$seed$,
  $seed${"A":"$\\frac{2}{20}$","B":"$\\frac{8}{20}$","C":"$\\frac{10}{20}$","D":"$\\frac{12}{20}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{8}{20}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{8}{20}$, whereas distractors like A) $\frac{2}{20}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001cc$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$Jerry randomly chooses one of 27 unlabeled sandwiches. Ten
are Italian subs. What is the probability that he does NOT
choose an Italian sub?$seed$,
  $seed${"A":"$\\frac{1}{10}$","B":"$\\frac{10}{27}$","C":"$\\frac{17}{27}$","D":"$\\frac{17}{37}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{17}{27}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{17}{27}$, whereas distractors like A) $\frac{1}{10}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001cd$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$A choir of 48 singers has 12 members who sing bass. If one
singer is selected at random, what is the probability of
selecting a singer who sings bass?$seed$,
  $seed${"A":"$\\frac{1}{48}$","B":"$\\frac{12}{48}$","C":"$\\frac{36}{48}$","D":"$\\frac{48}{48}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{12}{48}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{12}{48}$, whereas distractors like A) $\frac{1}{48}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ce$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$The first container holds 3 black balls and 2 red balls. The
second container holds 2 black balls and 3 red balls. One ball
is randomly transferred from the first container to the second.
Then one ball is randomly selected from the second container.
What is the probability that the selected ball is red?$seed$,
  $seed${"A":"$\\frac{17}{20}$","B":"$\\frac{17}{30}$","C":"$\\frac{17}{60}$","D":"$\\frac{13}{30}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{17}{30}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{17}{30}$, whereas distractors like A) $\frac{17}{20}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001cf$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$Three squares have the same center and side lengths 1, 2, and
3. A point is selected uniformly at random inside the largest
square. What is the probability that it is also inside the
smallest square?$seed$,
  $seed${"A":"1 9","B":"1 3","C":"1 [?]","D":"4 9"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (1 9) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 1 9, whereas distractors like B) 1 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d0$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$Container A holds 4 red and 4 blue balls, container B holds 3
red and 4 blue balls, and container C holds 5 red and 3 blue
balls. One container is chosen with equal probability, and then
one ball is selected at random from that container. What is the
probability of selecting a red ball?$seed$,
  $seed${"A":"1 3","B":"$\\frac{1}{168}$","C":"$\\frac{87}{168}$","D":"$\\frac{87}{56}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{87}{168}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{87}{168}$, whereas distractors like A) 1 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d1$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$A bowl has 12 red marbles, 6 blue marbles, and an unknown
number of black marbles. The probability of randomly
choosing blue is 1. How many black marbles are there?
7$seed$,
  $seed${"A":"8","B":"12","C":"18","D":"24"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (24) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 24, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d2$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$Julia guesses independently on 4 questions. Each has 5
choices, exactly one correct. If each choice is equally likely,
what is the probability that all 4 answers are correct?$seed$,
  $seed${"A":"$\\frac{1}{625}$","B":"$\\frac{4}{625}$","C":"$\\frac{1}{125}$","D":"1 5"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($\frac{1}{625}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{1}{625}$, whereas distractors like B) $\frac{4}{625}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d3$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$Each block in a construction set has one shape: 24 are squares,
8 are triangles, and 32 are circles or trapezoids. The
probability of randomly selecting a trapezoid, given that the
block is not a square, is 1. How many circles are there?
8$seed$,
  $seed${"A":"27","B":"18","C":"24","D":"36"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (27) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 27, whereas distractors like B) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d4$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$A bowl contains red, green, blue, and black marbles. The
probability of red or green is 3, of red or blue is 2, and of not
5 3
green is$\frac{11}{12}$. Given that a randomly selected marble is not
green, what is the probability that it is black?$seed$,
  $seed${"A":"$\\frac{3}{11}$","B":"$\\frac{8}{11}$","C":"$\\frac{7}{11}$","D":"$\\frac{5}{11}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($\frac{3}{11}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{3}{11}$, whereas distractors like B) $\frac{8}{11}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d5$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$Ribbon Blue package Red package Total
Pink 246 178 424
White 304 158 462
Total 550 336 886
A white ribbon is selected at random. The probability that it
has a blue package is$\frac{152}{0.5k}$. What does k represent?$seed$,
  $seed${"A":"The total number of ribbons.","B":"The number of white ribbons.","C":"The number with blue packages.","D":"The number with red packages."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The number of white ribbons.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces The number of white ribbons., whereas distractors like A) The total number of ribbons. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d6$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$Age (years) 1-3 items 4-6 items 7+ items Total
$$16-25 71 17 2 90$$
$$26-35 43 32 60 135$$
$$36-45 11 6 3 20$$
Total 125 55 65 245
Three different customers younger than 36 are selected at
random without replacement. The first is 17 years old and
owns 6 items. What is the probability that the next two are
aged 16-25 and own 4-6 items?$seed$,
  $seed${"A":"((17(16))/(245(244)))","B":"((16(15))/(245(244)))","C":"((17(16))/(90(89)))","D":"((16(15))/(224(223)))"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (((16(15))/(224(223)))) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces ((16(15))/(224(223))), whereas distractors like A) ((17(16))/(245(244))) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d7$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$hard$seed$, NULL,
  $seed$Factory A produces twice as many items as Factory B. Of the
items produced by Factory A, 60% are of premium quality; for
Factory B, the proportion is 84%. An item is selected at
random from the combined production. Given that it is of
premium quality, what is the probability that it was produced
by Factory A?$seed$,
  $seed${"A":"$\\frac{11}{18}$","B":"$\\frac{10}{17}$","C":"$\\frac{12}{19}$","D":"$\\frac{13}{15}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{10}{17}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{10}{17}$, whereas distractors like A) $\frac{11}{18}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d8$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$In each of the following data sets of 5 values,p is a constant.
Which of these data sets has the largest standard deviation?$seed$,
  $seed${"A":"p - 4,p,p,p,p + 4","B":"p - 1,p - 1,p,p + 1,p + 1","C":"p,p,p,p,p","D":"p - 5,p - 4,p,p + 4,p + 5"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (p - 5,p - 4,p,p + 4,p + 5) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces p - 5,p - 4,p,p + 4,p + 5, whereas distractors like A) p - 4,p,p,p,p + 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001d9$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$For the data set a, 26, 28,b, 33, 49,c, the data values are listed
in ascending order, where a b,, and c are constants. For this
data set, the mean is 35, the median is 28, and the range is 71.
What is the value of c?$seed$,
  $seed${"A":"55","B":"71","C":"76","D":"97"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (76) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 76, whereas distractors like A) 55 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001da$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$A data set contains 20 integers, each from 10 to 20, inclusive.
The mean is 17. What is the greatest possible number of values
equal to 20?$seed$,
  $seed${"A":"12","B":"14","C":"13","D":"15"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (14) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 14, whereas distractors like A) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001db$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$A list of 10 data values is shown.
10, 14, 22, 6, 24, 26, 14, 8, 8, 8
What is the mean of these data?$seed$,
  $seed${"A":"8","B":"12","C":"14","D":"20"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (14) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 14, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001dc$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$A data set containing n numbers has a mean of 18. When 12 and 30 are removed, the mean of the remaining numbers is 17. What
is the value of n?$seed$,
  $seed${"A":"8","B":"6","C":"10","D":"12"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (8) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 8, whereas distractors like B) 6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001dd$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$Data set J: 14, 14, 15, 15, 16, 17, 17, 18, 18. Data set K: 14, 16, 16, 16, 16, 16, 16, 16, 18. Which statistic is greater for J than for K?$seed$,
  $seed${"A":"Mean","B":"Median","C":"Range","D":"Standard deviation"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Standard deviation) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces Standard deviation, whereas distractors like A) Mean arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001de$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$Nine real numbers have a median of 18. The values t and 36 -
t are added, where t can be any real number. Which statement
describes the median of the resulting 11 numbers?$seed$,
  $seed${"A":"It is always 20.","B":"It is always 16.","C":"It is always 18.","D":"It depends on t."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (It is always 18.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces It is always 18., whereas distractors like A) It is always 20. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001df$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$Seven distinct positive integers have a least value of 3, a
median of 10, and a range of 18. What is the greatest possible
mean?$seed$,
  $seed${"A":"$\\frac{89}{7}$","B":"13","C":"$\\frac{90}{7}$","D":"$\\frac{88}{7}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{90}{7}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces $\frac{90}{7}$, whereas distractors like A) $\frac{89}{7}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e0$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$For each number x in the data set-6, -4, -3, -1, 0, 2, 3, 4,
and 6, a new value is calculated using $y = (x$ - 1)2. What is the
median of the nine new values?$seed$,
  $seed${"A":"4","B":"16","C":"1","D":"9"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (9) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 9, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e1$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$Five positive integers have a median of 12, a mean of 14, and a
range of 20. Repeated values are allowed. What is the least
possible value of the greatest number?$seed$,
  $seed${"A":"22","B":"20","C":"21","D":"24"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (22) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 22, whereas distractors like B) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e2$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$Data set A consists of 10 positive integers less than 60. The list
gives 9 of the integers from data set A: 42, 46, 44, 42, 38, 39,
40, 47, 40. The mean of these 9 integers is 42. If the mean of
data set A is an integer that is greater than 42, what is the
value of the largest integer from data set A?$seed$,
  $seed${"A":"43","B":"47","C":"52","D":"59"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (52) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 52, whereas distractors like A) 43 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e3$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$For the given data set, the values are listed in ascending order,
where a b,, and c are constants. The mean is 36, the median is
29, and the range is 71. What is the value of c?
a, 26, 29,b, 33, 46,c$seed$,
  $seed${"A":"55","B":"71","C":"80","D":"97"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (80) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 80, whereas distractors like A) 55 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e4$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$A set of 11 distinct numbers has a median of 18. The two least
numbers and the greatest number are removed. The median of
the remaining eight numbers is 21. What is the least number
greater than 18 in the original set?$seed$,
  $seed${"A":"21","B":"22","C":"26","D":"24"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (24) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 24, whereas distractors like A) 21 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e5$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$The numbers 4, 9, 11, 15, 18,x,and 2x have a median of 11.
How many positive integer values of x are possible?$seed$,
  $seed${"A":"4","B":"6","C":"7","D":"5"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (6) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 6, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e6$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A farmer gave two groups of chickens different types of chicken feed for a month to measure the effect on egg production. The lists
give the number of eggs collected from each chicken in each of the two groups. Group G: 8, 16, 18, 18, 23 Group H: 16, 18, 18, 23
Which statement correctly compares the median number of eggs collected for group G and the median number of eggs collected
for group H?$seed$,
  $seed${"A":"The median number of eggs collected for group G is equal to the median number of eggs collected for group H.","B":"The median number of eggs collected for group G is greater than the median number of eggs collected for group H.","C":"The median number of eggs collected for group G is less than the median number of eggs collected for group H.","D":"There is not enough information to compare the median number of eggs collected for group G and the median number of eggs collected for group H."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The median number of eggs collected for group G is equal to the median number of eggs collected for group H.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The median number of eggs collected for group G is equal to the median number of eggs collected for group H., whereas distractors like B) The median number of eggs collected for group G is greater than the median number of eggs collected for group H. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e7$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$In an examination, 80% of the participants from Region A and 60% of the participants from Region B were successful. For the two
regions combined, 74% were successful. Region A had 60 more participants than Region B. How many participants were there in
total?$seed$,
  $seed${"A":"150","B":"200","C":"120","D":"180"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (150) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 150, whereas distractors like B) 200 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e8$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$The list 12, 21, 23, 33, 39, 42, 44 shows the 7 values in a data set.
Which of the following data sets has the same median as the
given list?$seed$,
  $seed${"A":"21, 24, 25, 28, 33, 33, 39","B":"12, 15, 28, 33, 35, 39, 39","C":"21, 28, 33, 39, 41, 43, 46","D":"22, 25, 36, 38, 49, 50, 54"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (12, 15, 28, 33, 35, 39, 39) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 12, 15, 28, 33, 35, 39, 39, whereas distractors like A) 21, 24, 25, 28, 33, 33, 39 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001e9$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Data set A:8, 11, 12, 15, 21, 27
Data set B:9, 12, 13, 16, 22,h
Data sets A and B each consist of 6 values as shown, where h is
a constant. If the standard deviation of data set A is greater
than the standard deviation of data set B, which of the
following could be the value of h?
I. 23
II. 28
III. 29$seed$,
  $seed${"A":"I only","B":"II only","C":"III only","D":"II or III"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces I only, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ea$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$80 people each bowled one game at Brick Alley Bowling last
Friday. 60 people scored between 50 and 100, 18 people
scored between 101 and 185, and the remaining two players
bowled a score between 280 and 300. Which of the following
statements about the mean and median of the 80 scores is
true?$seed$,
  $seed${"A":"The mean is less than the median.","B":"The median is less than the mean.","C":"The median and mean are equal.","D":"There is not enough information to determine whether the mean or median is greater."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (There is not enough information to determine whether the mean or median is greater.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces There is not enough information to determine whether the mean or median is greater., whereas distractors like A) The mean is less than the median. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
