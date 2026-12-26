-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 15 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000001eb .. 00000000-0000-4000-c001-00000000020d
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000001eb$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$The mean daily harvest over 11 days is 22 kilograms. The mean
for the first six days is 19 kilograms, and the mean for the last
six days is 25 kilograms. How many kilograms were harvested
on the sixth day?$seed$,
  $seed${"A":"24","B":"26","C":"22","D":"20"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (22) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 22, whereas distractors like A) 24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ec$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$A data set consists of 3, 3, 5, 5, 5, 8, 8, 8, 8,and 12. Exactly one
value is replaced by 5 so that 5 becomes the unique mode.
What is the mean of the new data set?$seed$,
  $seed${"A":"6.0","B":"6.5","C":"6.8","D":"6.2"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (6.2) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 6.2, whereas distractors like A) 6.0 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ed$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$For a study, a research team measured the heights of 380 king
penguins from the Kerguelen Islands and 190 king penguins
from the Falkland Islands. The research team determined that
the mean height of the 380 king penguins from the Kerguelen
Islands was 87 centimeters and the mean height of the 190
king penguins from the Falkland Islands was 93 centimeters.
What was the mean height, in centimeters, of all 570 king
penguins the research team measured for this study?$seed$,
  $seed${"A":"91","B":"89","C":"90","D":"88"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (89) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 89, whereas distractors like A) 91 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ee$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A data set of 77 different numbers has a mean of 1,073. A new
data set is created by adding 93 to each number in the original
data set that is greater than the median and subtracting 93
from each number in the original data set that is less than the
median. Which of the following measures does NOT have the
same value in both the original and the new data sets?$seed$,
  $seed${"A":"Sum of the numbers","B":"Mean","C":"Standard deviation","D":"Median"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Standard deviation) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces Standard deviation, whereas distractors like A) Sum of the numbers arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ef$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A digital marketing agency has three groups of clients. The
first group consists of 8 clients who are charged a monthly fee
of at least $\$170$ but no more than $\$190$. The second group
consists of 11 clients who are charged a monthly fee of at least
$\$200$ but no more than $\$230$. The third group consists of 21
clients who are charged a monthly fee of at least $\$240$ but no
more than $\$300$. If a new client who is charged a monthly fee
of $\$250$ is added to the third group, what will be the effect on
the mean monthly fee charged by the agency?$seed$,
  $seed${"A":"The mean will increase.","B":"The mean will decrease.","C":"The mean will remain the same.","D":"There is not enough information to determine how the mean will change."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (There is not enough information to determine how the mean will change.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces There is not enough information to determine how the mean will change., whereas distractors like A) The mean will increase. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f0$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$$$F = 32 + 1.8 C$$
A set of temperatures measured in degrees Celsius has a mean
of 20 and a standard deviation of 4. Each temperature C is
converted to a temperature F in degrees Fahrenheit using the
equation shown. What are the mean and standard deviation,
respectively, of the temperatures in degrees Fahrenheit?$seed$,
  $seed${"A":"68 and 7.2","B":"68 and 39.2","C":"36 and 7.2","D":"68 and 4"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (68 and 7.2) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 68 and 7.2, whereas distractors like B) 68 and 39.2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f1$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$A
B
0 2 4 6 8 10 12 14 16 18 20 22 24
The boxplots summarize data sets A and B. Which statement is true?$seed$,
  $seed${"A":"A has the greater median and greater interquartile range.","B":"A has the greater median, but B has the greater interquartile range.","C":"B has the greater median and greater interquartile range.","D":"The medians and interquartile ranges are equal."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (B has the greater median and greater interquartile range.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces B has the greater median and greater interquartile range., whereas distractors like A) A has the greater median and greater interquartile range. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f2$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$Team A
50
40
30
20
Frequency
10
0
15 20 25 30 35 40 45 50
Score
The histograms summarize the distributions of scores for team A and team B. Which statement best compares the standard
deviations of the scores?$seed$,
  $seed${"A":"The standard deviation for team A is less than that for team B.","B":"The standard deviation for team A is greater than that for team B.","C":"The standard deviations are equal.","D":"There is not enough information to compare the standard deviations."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The standard deviation for team A is less than that for team B.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The standard deviation for team A is less than that for team B., whereas distractors like B) The standard deviation for team A is greater than that for team B. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f3$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Data set A consists of 20 different values that have a minimum
of 22, a maximum of 86, a mean of 54, and a standard
deviation of 15. The values 22 and 86 are removed from the set
to create data set B, which consists of 18 different values.
Which of the following statements is true?$seed$,
  $seed${"A":"The mean of data set B is greater than 54.","B":"The mean of data set B is less than 54.","C":"The standard deviation of data set B is greater than 15.","D":"The standard deviation of data set B is less than 15."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The standard deviation of data set B is less than 15.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The standard deviation of data set B is less than 15., whereas distractors like A) The mean of data set B is greater than 54. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f4$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$Ari examined 86 plants with masses from 2.8 to 6.2 kilograms.
Chihiro examined the same plants and one additional plant
with mass 11.7 kilograms. Which statement must be true?$seed$,
  $seed${"A":"The standard deviation of the masses for Ari's set is greater than that for Chihiro's set.","B":"The range of the masses for Ari's set is greater than that for Chihiro's set.","C":"The median mass for Ari's set is less than that for Chihiro's set.","D":"The mean mass for Ari's set is less than that for Chihiro's set."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The mean mass for Ari's set is less than that for Chihiro's set.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The mean mass for Ari's set is less than that for Chihiro's set., whereas distractors like A) The standard deviation of the masses for Ari's set is greater than that for Chihiro's set. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f5$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Five numbers form an increasing arithmetic progression.
Their median is 24, and their population standard deviation is
6 2. What is the least of these numbers?$seed$,
  $seed${"A":"18","B":"12","C":"6","D":"24"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (12) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 12, whereas distractors like A) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f6$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$medium$seed$, NULL,
  $seed$For samples from water springs, the partial pressure of carbon
dioxide in a closed system ranged from 0.014 to 0.180
atmosphere. In an open system, it ranged from 0.00049 to
0.05900 atmosphere. Which statement best compares the
ranges?$seed$,
  $seed${"A":"The range for closed systems is less than that for open systems.","B":"The range for closed systems is greater than that for open systems.","C":"The ranges are equal.","D":"There is not enough information to compare the ranges."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The range for closed systems is greater than that for open systems.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The range for closed systems is greater than that for open systems., whereas distractors like A) The range for closed systems is less than that for open systems. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f7$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$169, 185, 251, 272, 288
What is the minimum value of the data set shown?$seed$,
  $seed${"A":"119","B":"169","C":"251","D":"288"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (169) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 169, whereas distractors like A) 119 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f8$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$All 15 unordered pairs of distinct elements from the set
{1, 3, 5, 7, 9, 11}are formed, with each pair used once. The sum
of each pair is recorded. What is the mode of these 15 sums?$seed$,
  $seed${"A":"10","B":"12","C":"16","D":"14"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (12) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 12, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001f9$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A data set of 27 distinct numbers has mean 18 and median 18.
A new set is formed by adding 20 to every value greater than
the median, leaving all other values unchanged. Which
measure remains unchanged?$seed$,
  $seed${"A":"Mean","B":"Range","C":"Median","D":"Sum of the values"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Median) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces Median, whereas distractors like A) Mean arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001fa$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Three groups have means of 24, 30, and 42, respectively. The
ratio of the number of members in the first group to that in
the second group is 2:3. If the mean of all three groups
combined is 32, what fraction of all the members belong to the
third group?$seed$,
  $seed${"A":"1 4","B":"$\\frac{11}{36}$","C":"$\\frac{5}{18}$","D":"1 3"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{11}{36}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces $\frac{11}{36}$, whereas distractors like A) 1 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001fb$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A farmer gave two groups of chickens different feeds for one month. The lists give the eggs collected from each chicken. Group G:
8, 16, 18, 18, 24 Group H: 16, 18, 18, 24 How does the median for group G compare with the median for group H?$seed$,
  $seed${"A":"It is equal.","B":"It is greater.","C":"It is less.","D":"There is not enough information."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It is equal.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces It is equal., whereas distractors like B) It is greater. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001fc$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Data set A contains nine values, all equal to 5. Data set B contains all nine values in A and one additional value, 100. Which
statement correctly compares the means and medians of A and B?$seed$,
  $seed${"A":"Only the means are different.","B":"Only the medians are different.","C":"Both the means and the medians are different.","D":"Neither the means nor the medians are different."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Only the means are different.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces Only the means are different., whereas distractors like B) Only the medians are different. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001fd$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Two running teams each have 10 members. The mean race
time is 3.41 minutes for Team A and 3.79 minutes for Team B.
Which statements must be true?
I. Every member of A has a shorter time than every member of
B.
II. The median time for A is less than the median time for B.
III. At least one member of B has a longer time than at least
one member of A.$seed$,
  $seed${"A":"III only","B":"I and II only","C":"I and III only","D":"I, II, and III"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (III only) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces III only, whereas distractors like B) I and II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001fe$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A final grade is based on homework (20%), a project (30%), and an exam (50%). A student scores 86 on homework and 78 on the
project. Part 1 and part 2 count for 40% and 60% of the exam grade, respectively. If the student scores 70 on part 1 and earns a
final grade of 84, what is the score on part 2?$seed$,
  $seed${"A":"90","B":"98","C":"94","D":"96"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (98) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 98, whereas distractors like A) 90 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ff$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$One group of four numbers has a mean of 10 and a population
standard deviation of 2. Another group of 12 numbers has a
mean of 18 and a population standard deviation of 2. What is
the population standard deviation of the combined 16
numbers?$seed$,
  $seed${"A":"2","B":"6","C":"2 5","D":"4"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (4) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 4, whereas distractors like A) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000200$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Two groups each contain 10 numbers. Their means are 50 and
62, respectively, and each group has a population standard
deviation of 4. What is the population standard deviation of
the combined 20 numbers?$seed$,
  $seed${"A":"4","B":"6","C":"2 13","D":"10"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (2 13) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 2 13, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000201$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Each data set below has a mean of 6 and a range of 8. Which
has the least population standard deviation?$seed$,
  $seed${"A":"2, 6, 6, 6, 10","B":"2, 4, 6, 8, 10","C":"2, 2, 6, 10, 10","D":"2, 5, 6, 7, 10"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (2, 6, 6, 6, 10) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces 2, 6, 6, 6, 10, whereas distractors like B) 2, 4, 6, 8, 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000202$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Data set A
4 5 6 7 8 9 10
Data set B
4 5 6 7 8 9 10
The dot plots show data sets A and B. Which statements must
be true?
I. The medians of A and B are equal.
II. The standard deviations of A and B are equal.$seed$,
  $seed${"A":"I and II","B":"I only","C":"II only","D":"Neither I nor II"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Neither I nor II) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces Neither I nor II, whereas distractors like A) I and II arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000203$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$A coach recorded the number of laps completed by each runner in two training groups during a practice session. The lists give the
number of laps completed by each runner in each group.
Group R: 8, 14, 19, 23, 26, 31
Group S: 14, 19, 23, 26, 31
Which statement correctly compares the median number of laps for group R and the median number of laps for group S?$seed$,
  $seed${"A":"There is not enough information to compare the median number of laps for group R and the median number of laps for group S.","B":"The median number of laps for group R is equal to the median number of laps for group S.","C":"The median number of laps for group R is greater than the median number of laps for group S.","D":"The median number of laps for group R is less than the median number of laps for group S."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The median number of laps for group R is less than the median number of laps for group S.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The median number of laps for group R is less than the median number of laps for group S., whereas distractors like A) There is not enough information to compare the median number of laps for group R and the median number of laps for group S. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000204$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$One-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$Data set X: 13, 16, 19, 21, 24, 25, 25, 26, 38
Data set Y: 13, 16, 19, 21, 24, 25, 25, 26, 33
Data set Y is created by replacing 38 in data set X with 33. Which statement is true about the means and medians of data sets X
and Y?$seed$,
  $seed${"A":"The mean of X is greater than the mean of Y, and the medians are equal.","B":"The mean of X is greater than the mean of Y, and the median of X is greater than the median of Y.","C":"The means are equal, and the medians are equal.","D":"The mean of X is less than the mean of Y, and the median of X is greater than the median of Y."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The mean of X is greater than the mean of Y, and the medians are equal.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (One-variable data) principles directly to the given conditions produces The mean of X is greater than the mean of Y, and the medians are equal., whereas distractors like B) The mean of X is greater than the mean of Y, and the median of X is greater than the median of Y. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000205$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Two-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$A line of best fit for test score y and study time x, in hours, is $y = 4.2$ x + 18. Which is the best interpretation of 4.2?$seed$,
  $seed${"A":"The predicted score when x = 0","B":"The predicted increase in score for each additional hour studied","C":"The number of hours needed for a score of 18","D":"The greatest possible score"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The predicted increase in score for each additional hour studied) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Two-variable data) principles directly to the given conditions produces The predicted increase in score for each additional hour studied, whereas distractors like A) The predicted score when x = 0 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000206$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Two-variable data$seed$, $seed$easy$seed$, NULL,
  $seed$525
490
d 455
420
385
230 240
Which of the following equations is the most appropriate linear model for the data shown?$seed$,
  $seed${"A":"$d = -62.1 + 2.02 t$","B":"$d = 162.1 + 2.02 t$","C":"$d = 357.8 + 2.02 t$","D":"$d = 392.8 + 2.02 t$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($d = -62.1 + 2.02 t$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Two-variable data) principles directly to the given conditions produces $d = -62.1 + 2.02 t$, whereas distractors like B) $d = 162.1 + 2.02 t$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000207$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Two-variable data$seed$, $seed$hard$seed$, NULL,
  $seed$y
$$60 (6, 51)$$
40
20
0 x
0 2 4 6 8
The model $y = 7$ x + 5 predicts y for a given x. For the observed point(6, 51), what is the residual?$seed$,
  $seed${"A":"-4","B":"4","C":"47","D":"51"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (4) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Two-variable data) principles directly to the given conditions produces 4, whereas distractors like A) -4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000208$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A community organization surveyed a random sample of residents of the community to estimate the percentage of residents who
visit their local library at least once per month. From the survey, the organization estimates that 13% of residents of the
community visit their local library at least once per month, with an associated margin of error of 3.4%. The organization repeated
the survey with a random sample of residents that was double the original sample size. Assuming the estimated percentage and
confidence level are the same for both surveys and the margins of error are calculated in the same way, which of the following is
true about the margin of error associated with the estimate from the larger sample?$seed$,
  $seed${"A":"The margin of error is less than 3.4%.","B":"The margin of error is 6.8%.","C":"The margin of error is greater than 13%.","D":"The margin of error is 26%."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The margin of error is less than 3.4%.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The margin of error is less than 3.4%., whereas distractors like B) The margin of error is 6.8%. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000209$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$easy$seed$, NULL,
  $seed$The mean score of 18 students is 72. After 4 more students join the group, the mean score is 75. None of the 4 new students scored
more than 90. What is the smallest possible score among these 4 students?$seed$,
  $seed${"A":"81","B":"78","C":"87","D":"84"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (84) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 84, whereas distractors like A) 81 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000020a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A town manager selected 2 random samples of residents in the town to estimate the percentage of all residents that planned to
vote in favor of a new business in the downtown area. Based on the first sample, he estimated that 75% of the residents in town
planned to vote in favor, with an associated margin of error of 8.3%. Based on the second sample, he estimated that 83% of the
residents in the town planned to vote in favor, with an associated margin of error of 6.7%. Assuming the margins of error were
calculated using the same method and confidence level and the same assumed population variability, which of the following best
explains why the first sample obtained a larger margin of error than the second sample?$seed$,
  $seed${"A":"The first sample contained fewer residents than the second sample.","B":"The first sample contained more residents than the second sample.","C":"The first sample contained a lower percentage of residents that planned to vote in favor of a new business in the downtown area.","D":"The first sample contained higher percentage of residents that planned to vote in favor of a new business in the downtown area."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The first sample contained fewer residents than the second sample.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The first sample contained fewer residents than the second sample., whereas distractors like B) The first sample contained more residents than the second sample. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000020b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$easy$seed$, NULL,
  $seed$A random sample of 8,000 men was surveyed. Regular chocolate eaters scored higher on a standardized test than non-chocolate
eaters. Which conclusion is best supported?$seed$,
  $seed${"A":"Chocolate eating causes higher scores for men and women.","B":"Chocolate eating causes higher scores for men, but not necessarily women.","C":"Chocolate eating is associated with higher scores for men and women; causation is not established.","D":"Chocolate eating is associated with higher scores for men; causation and effects for women are not established."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Chocolate eating is associated with higher scores for men; causation and effects for women are not established.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Chocolate eating is associated with higher scores for men; causation and effects for women are not established., whereas distractors like A) Chocolate eating causes higher scores for men and women. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000020c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A company studied time spent studying per night and grade point average for students in grades 9, 10, and 11. A random sample
of 5,600 students was selected from these grades in one large US school district. Students reported studying less than 1 hour, from
1 to 3 hours, or more than 3 hours per night. Which feature prevents the results from being generalized to all US students in
grades 9, 10, and 11?$seed$,
  $seed${"A":"The selected students are not all from the same school in the district.","B":"The number of selected students is too small.","C":"The number of selected students in grades 10 and 11 is greater than the number in grade 9.","D":"The students were not selected at random from all US students in grades 9, 10, and 11."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The students were not selected at random from all US students in grades 9, 10, and 11.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The students were not selected at random from all US students in grades 9, 10, and 11., whereas distractors like A) The selected students are not all from the same school in the district. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000020d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A science club from a certain high school in Ohio conducted an experiment to study the effects of smell on taste. A sample of 125
students was selected at random from the high school to participate in the experiment. First, the students tasted a pureed food
sample while wearing covered goggles and nose plugs. Then, the students tasted the same pureed food sample without nose plugs.
Fifty students were able to correctly identify the pureed food sample while wearing nose plugs. Which of the following is the
largest population to which the results of the experiment can be generalized?$seed$,
  $seed${"A":"The 50 students who were able to correctly identify the pureed food sample while wearing nose plugs","B":"All students from the high school","C":"The 125 students who participated in the experiment","D":"All students from high schools in Ohio"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (All students from the high school) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces All students from the high school, whereas distractors like A) The 50 students who were able to correctly identify the pureed food sample while wearing nose plugs arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
