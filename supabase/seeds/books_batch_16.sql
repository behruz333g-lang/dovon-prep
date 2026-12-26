-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 16 (35 questions)
-- Range: 00000000-0000-4000-c001-00000000020e .. 00000000-0000-4000-c001-000000000230
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-00000000020e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$Two random samples from a large company estimated support for a new division. The first estimate was 68%, with a margin of
error of 9.7%; the second was 84%, with a margin of error of 6.7%. The margins were calculated in the same way. Why was the
second margin smaller?$seed$,
  $seed${"A":"The first sample had fewer employees.","B":"The first sample had more employees.","C":"The first sample had a lower percentage in favor.","D":"The first sample had a higher percentage in favor."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The first sample had fewer employees.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The first sample had fewer employees., whereas distractors like B) The first sample had more employees. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000020f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A random sample gives an estimated population mean of 178, with a margin of error of 1.5. Which range describes the plausible
values for the population mean?$seed$,
  $seed${"A":"Between 175 and 178","B":"Between 176.5 and 179.5","C":"Less than 176.5","D":"Greater than 179.5"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Between 176.5 and 179.5) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Between 176.5 and 179.5, whereas distractors like A) Between 175 and 178 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000210$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$For a study, a group of gophers will be selected from a habitat consisting of 220 gophers, and a group of groundhogs will be
selected from a habitat consisting of 200 groundhogs. Some of the gophers and groundhogs will be in a treatment group, and
some will be in a control group. Which of the following is necessary for this study to attempt to establish a cause-and-effect
relationship between two variables?$seed$,
  $seed${"A":"The number of gophers in the treatment group is equal to the number of groundhogs in the treatment group, and the number of gophers in the control group is equal to the number of groundhogs in the control group.","B":"The gophers and the groundhogs are randomly selected from their respective habitats.","C":"The gophers and the groundhogs are randomly assigned to the treatment and control groups.","D":"The average age of the gophers in the treatment group is equal to the average age of the groundhogs in the treatment group, and the average age of the gophers in the control group is equal to the average age of the groundhogs in the control group."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (The gophers and the groundhogs are randomly assigned to the treatment and control groups.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The gophers and the groundhogs are randomly assigned to the treatment and control groups., whereas distractors like A) The number of gophers in the treatment group is equal to the number of groundhogs in the treatment group, and the number of gophers in the control group is equal to the number of groundhogs in the control group. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000211$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A survey estimates that 51% of adult residents of Arlington support a new gas station, with a margin of error of 7%. Which
conclusion is most appropriate?$seed$,
  $seed${"A":"More than 58% support the gas station.","B":"Plausible percentages are between 44% and 58%.","C":"Plausible percentages are below 44% or above 58%.","D":"Exactly 44% support the gas station."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Plausible percentages are between 44% and 58%.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Plausible percentages are between 44% and 58%., whereas distractors like A) More than 58% support the gas station. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000212$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$For a study, a group of beavers will be selected from a population of 370 beavers, and a group of otters will be selected from a
population of 420 otters. Some animals will be in a treatment group, and others will be in a control group. Which is necessary for
this study to attempt to establish a cause-and-effect relationship between two variables?$seed$,
  $seed${"A":"The total number of beavers in the study equals the total number of otters.","B":"The beavers and otters are randomly selected from their habitats.","C":"The female-to-male ratio of otters in the treatment group equals that of beavers in the treatment group.","D":"The beavers and otters are randomly assigned to the treatment and control groups."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The beavers and otters are randomly assigned to the treatment and control groups.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The beavers and otters are randomly assigned to the treatment and control groups., whereas distractors like A) The total number of beavers in the study equals the total number of otters. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000213$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$To determine if age and gender are related to pet ownership at
his school, Mark selected a random sample of 50 male 14- to
15-year-old students from the school and a random sample of
60 female 17- to 18-year-old students from the school. For
each student, he recorded the student's age, gender, and
whether the student owned a pet. Which of the following
provides the best explanation for why Mark cannot draw a
valid conclusion from this study?$seed$,
  $seed${"A":"The sample sizes are too small.","B":"The two samples are not of equal size.","C":"Mark will be unable to tell whether a difference in pet ownership is related to age because the two age groups are too close in age.","D":"Mark will be unable to tell whether a difference in pet ownership is related to gender because of the difference in age. Similarly, he will be unable to tell whether a difference in pet ownership is related to age."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Mark will be unable to tell whether a difference in pet ownership is related to gender because of the difference in age. Similarly, he will be unable to tell whether a difference in pet ownership is related to age.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Mark will be unable to tell whether a difference in pet ownership is related to gender because of the difference in age. Similarly, he will be unable to tell whether a difference in pet ownership is related to age., whereas distractors like A) The sample sizes are too small. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000214$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$easy$seed$, NULL,
  $seed$A Spanish club has 55 students. A random sample of its students was surveyed, and 20% intended to enroll in a new study
program. Which is the best estimate of the total number of club students who intend to enroll?$seed$,
  $seed${"A":"11","B":"20","C":"44","D":"55"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (11) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 11, whereas distractors like B) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000215$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A market researcher collected data on the price of an iced coffee at 42 locations selected at random in a state. The mean price in
the state was estimated to be 1.37,withamarginof errorof 0.05. Which is a plausible statement about the mean price of an iced
coffee at all locations that sell this product in the state?$seed$,
  $seed${"A":"It is between $\\\\$1$ and $\\\\$1$.","B":"It is either less than $\\\\$1$ or greater than $\\\\$1$.","C":"It is less than $\\\\$1$.","D":"It is greater than $\\\\$1$."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It is between $\\$1$ and $\\$1$.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces It is between $\\$1$ and $\\$1$., whereas distractors like B) It is either less than $\\$1$ or greater than $\\$1$. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000216$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A researcher selected 26 guinea pigs from one habitat and 18 wild cavies from another habitat at random in Venezuela. A field
within each habitat was divided into equally sized virtual squares, and the animals were allowed to wander for a fixed time. The
researcher counted how many squares the animals crossed during early adolescence and again during late adolescence. In early
adolescence, the wild cavies crossed significantly more squares than the guinea pigs. Both groups crossed fewer squares in late
adolescence than in early adolescence. Which statement is an appropriate conclusion from the study?$seed$,
  $seed${"A":"The statistically significant difference between the two age groups was caused by differences in habitat.","B":"The statistically significant difference between the two age groups was caused by aging.","C":"The statistically significant difference during early adolescence between the two groups of animals can be generalized to all guinea pigs and wild cavies.","D":"The statistically significant difference during early adolescence between the two groups of animals can only be generalized to the habitats in the study."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The statistically significant difference during early adolescence between the two groups of animals can only be generalized to the habitats in the study.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The statistically significant difference during early adolescence between the two groups of animals can only be generalized to the habitats in the study., whereas distractors like A) The statistically significant difference between the two age groups was caused by differences in habitat. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000217$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$easy$seed$, NULL,
  $seed$Twenty numbers have a mean of 15. Each of the 5 smallest numbers is doubled, and the other numbers are unchanged. The new
mean of all 20 numbers is 18.5. What was the original mean of the 5 numbers that were changed?$seed$,
  $seed${"A":"14","B":"12","C":"15","D":"13"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (14) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 14, whereas distractors like B) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000218$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A snack company advertises that bags of pretzels produced by the company weigh, on average, 1 pound each. To test this, Sam
selected at random 40 bags of pretzels produced by the company and weighed each bag. Based on his measurements, Sam
estimated that for all bags of pretzels produced by the company, the average weight per bag is 1.05 pounds, with a margin of error
of 0.06 pounds. For all bags of pretzels produced by the company, let w be the mean weight per bag, in pounds. Which of the
following is the most appropriate conclusion about w?$seed$,
  $seed${"A":"$0.99 \\le w \\le 1.05$","B":"$w = 1.05$","C":"$1.05 \\le w \\le 1.11$","D":"$0.99 \\le w \\le 1.11$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($0.99 \le w \le 1.11$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces $0.99 \le w \le 1.11$, whereas distractors like A) $0.99 \le w \le 1.05$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000219$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$easy$seed$, NULL,
  $seed$Groups A and B have mean scores of 8 and 14, respectively. Their combined mean is 11.6. Five people with a score of 8 leave group
A, and five people with a score of 14 join group B. The new combined mean is 12.2. How many people were originally in group B?$seed$,
  $seed${"A":"25","B":"20","C":"35","D":"30"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (30) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 30, whereas distractors like A) 25 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000021a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A district board in a certain state is proposing a change to the time school starts to all high schools in the district. A sample of 353
high school students was selected at random from all high school students in the district. The selected students were asked if they
approved of the proposed change, and 300 students responded that they did not approve. Which of the following is the largest
population that the results of the survey can be generalized to?$seed$,
  $seed${"A":"All high school students in the district.","B":"The 353 students who were surveyed.","C":"The 300 students that responded that they did not approve of the proposed change.","D":"All high school students in the state."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (All high school students in the district.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces All high school students in the district., whereas distractors like B) The 353 students who were surveyed. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000021b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$To determine the median number of a store's visitors per day, the store owner calculated the median number of visitors for 11
consecutive Wednesdays. For these 11 Wednesdays, the median number of the store's visitors per day was 44. Which statement
must be true?$seed$,
  $seed${"A":"The median number of the store's visitors per day is 44.","B":"A determination about the median number of the store's visitors per day should not be made because no other stores","C":"The sampling method is flawed and may produce a biased estimate of the median number of the store's visitors per day.","D":"are considered in the sample. The sampling method is not flawed and is likely to produce an unbiased estimate of the median number of the store's visitors per day."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (The sampling method is flawed and may produce a biased estimate of the median number of the store's visitors per day.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The sampling method is flawed and may produce a biased estimate of the median number of the store's visitors per day., whereas distractors like A) The median number of the store's visitors per day is 44. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000021c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A development company is advertising that the mean area of
the apartments in a new complex is 1,450 square feet. The
complex consists of 10 buildings with a total of 1,000
apartments. A sample of 50 apartments will be selected from
the complex to test the company's statement about the mean
apartment area. Which of the following is an unbiased
sampling method?$seed$,
  $seed${"A":"Select the first 50 apartments built.","B":"Select the first 50 apartments that are occupied.","C":"Select at random 5 top-floor apartments from each of the buildings.","D":"Select at random 50 apartments from all the apartments in the 10 buildings."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Select at random 50 apartments from all the apartments in the 10 buildings.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Select at random 50 apartments from all the apartments in the 10 buildings., whereas distractors like A) Select the first 50 apartments built. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000021d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$For a data set,Q1 = 10 and Q3 = 18. What is the smallest
integer greater than Q3 that would be classified as an upper
outlier using the 1.5(IQR) rule?$seed$,
  $seed${"A":"29","B":"30","C":"31","D":"32"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (31) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 31, whereas distractors like A) 29 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000021e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A polling agency surveys 1,000 randomly selected adults in a
large city. Of those surveyed, 78% say they are satisfied with
the city's air quality. Which statements must be true?
I. Exactly 78% of all adults in the city are satisfied.
II. Exactly 78% in another random sample of 1,000 adults
from this city would be satisfied.
III. Exactly 78% in a random sample of 1,000 adults from a
different city would be satisfied.$seed$,
  $seed${"A":"None","B":"II only","C":"I and II only","D":"I and III only"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (None) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces None, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000021f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A nutritionist wants to conduct a survey to estimate the mean number of servings of vegetables eaten by a certain group of people
each day. The nutritionist has not yet decided which group of people to survey. Assume the same sample size and confidence level
for all groups. Surveying a random sample from which of the following groups would most likely result in the smallest margin of
error?$seed$,
  $seed${"A":"Residents of the same city","B":"Customers of a certain restaurant","C":"Viewers of the same television show","D":"Students who are following the same daily diet plan"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Students who are following the same daily diet plan) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Students who are following the same daily diet plan, whereas distractors like A) Residents of the same city arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000220$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A biologist wants to test whether fertilizer affects corn growth. The biologist obtains two packages of 750 seeds each, plants one
package in fertilized soil in one half of a greenhouse, and plants the other package in unfertilized soil in the other half. Which
change best reduces confounding by both seed package and greenhouse location?$seed$,
  $seed${"A":"Make no changes.","B":"Give fertilizer to all 1,500 seeds.","C":"Plant one package outdoors and the other in the greenhouse.","D":"Within each package, randomly assign half the seeds to fertilized pots and half to unfertilized pots; randomly distribute the pots throughout the greenhouse."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Within each package, randomly assign half the seeds to fertilized pots and half to unfertilized pots; randomly distribute the pots throughout the greenhouse.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Within each package, randomly assign half the seeds to fertilized pots and half to unfertilized pots; randomly distribute the pots throughout the greenhouse., whereas distractors like A) Make no changes. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000221$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$The mean of 30 measurements was calculated as 48.6 from the recorded values. Two recording errors were then found: 12 had
been recorded instead of 21, and 71 had been recorded instead of 17. What is the mean after correcting these errors?$seed$,
  $seed${"A":"50.1","B":"47.7","C":"47.1","D":"49.2"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (47.1) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 47.1, whereas distractors like A) 50.1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000222$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$To study the effect of magnesium supplementation on the sleep quality of adults, a researcher selected 190 adults at random from
a community center. Each participant was randomly assigned to take a magnesium supplement or a placebo each day for 6 weeks.
At the end of the 6 weeks, the researcher found a statistically significant improvement in sleep quality due to the supplement.
What feature of this study allowed the researcher to conclude that the supplement caused the improved sleep quality?$seed$,
  $seed${"A":"There were more than 100 participants in the study.","B":"The participants were selected at random from the community center.","C":"The sleep efficiency of each participant was measured again at the end of 6 weeks.","D":"Each participant was randomly assigned to take a magnesium supplement or a placebo."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Each participant was randomly assigned to take a magnesium supplement or a placebo.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Each participant was randomly assigned to take a magnesium supplement or a placebo., whereas distractors like A) There were more than 100 participants in the study. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000223$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$An inspector randomly checked 370 scales from a population of 8,000 scales. From the sample, the inspector estimated that 9%
of all scales were inaccurate, with a margin of error of 2.9 percentage points. Which conclusion is most appropriate?$seed$,
  $seed${"A":"It is plausible that between 488 and 952 scales in the population are inaccurate.","B":"It is plausible that fewer than 488 scales in the population are inaccurate.","C":"Exactly 720 scales in the population are inaccurate.","D":"It is plausible that more than 952 scales in the population are inaccurate."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It is plausible that between 488 and 952 scales in the population are inaccurate.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces It is plausible that between 488 and 952 scales in the population are inaccurate., whereas distractors like B) It is plausible that fewer than 488 scales in the population are inaccurate. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000224$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A random sample of 1,000 people is used to estimate that 35%
of a population of 50,000 support proposed legislation, with a
margin of error of 3 percentage points. Which is a plausible
number of people in the population who support the
legislation, based on this estimate?$seed$,
  $seed${"A":"350","B":"650","C":"16,750","D":"31,750"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (16,750) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 16,750, whereas distractors like A) 350 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000225$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$Near the end of a US cable news show, the host invites viewers
to answer a poll on the show's website about a new federal
policy. Of those responding, 28% answer "Yes" and 70%
answer "No." Why are these results unlikely to represent the
views of the US population?$seed$,
  $seed${"A":"The percentages do not add to 100%, so every possible conclusion is invalid.","B":"The respondents are not a random sample of the US population.","C":"A poll must receive 50% \"Yes\" responses and 50% \"No\" responses.","D":"The show did not allow enough time to respond."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The respondents are not a random sample of the US population.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The respondents are not a random sample of the US population., whereas distractors like A) The percentages do not add to 100%, so every possible conclusion is invalid. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000226$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$In a sample of 26 students, 34.6% have two or more siblings. A
region has 1,800 classes with an average of 26 students per
class. If the sample is representative of these students, which
choice best estimates how many students in the region have
fewer than two siblings?$seed$,
  $seed${"A":"600","B":"1,200","C":"16,200","D":"30,600"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (30,600) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 30,600, whereas distractors like A) 600 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000227$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$A quality-control expert tests a random sample of 1,000 tennis
balls made by a company and finds that 13 are defective.
Which inference about the company's tennis balls is most
supported?$seed$,
  $seed${"A":"98.7% are defective.","B":"98.7% are not defective.","C":"9.87% are defective.","D":"9.87% are not defective."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (98.7% are not defective.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 98.7% are not defective., whereas distractors like A) 98.7% are defective. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000228$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A university has several liberal arts programs. An organizer
randomly selects 21 professors from one of these programs
and asks whether they would use a new textbook. Fourteen
answer yes. What is the largest group to which these survey
results can be generalized?$seed$,
  $seed${"A":"The 14 professors who answered yes","B":"All professors across all liberal arts programs at the university","C":"All professors in the sampled program","D":"All professors at the university"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (All professors in the sampled program) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces All professors in the sampled program, whereas distractors like A) The 14 professors who answered yes arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000229$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A random sample of the 120 members of a cycling club was
given a survey. The survey asked the cycling club members
whether they plan to compete in an upcoming race. Of those
surveyed, 45% responded that they do not plan to compete in
the upcoming race. Which of the following is the best estimate
of the total number of cycling club members who do not plan
to compete in the upcoming race, based on the survey?$seed$,
  $seed${"A":"45","B":"54","C":"66","D":"120"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (54) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 54, whereas distractors like A) 45 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000022a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$medium$seed$, NULL,
  $seed$Researchers recruit 200 volunteers and randomly assign them to use either Study Method A or Study Method B. The volunteers
using Method A have a statistically significantly higher mean score than those using Method B. Which conclusion is best
supported?$seed$,
  $seed${"A":"The experiment provides evidence that Method A causes higher scores than Method B for the volunteers studied.","B":"Method A causes higher scores than Method B for all students.","C":"Students who choose Method A are naturally stronger.","D":"No comparison can be made because the participants were volunteers."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The experiment provides evidence that Method A causes higher scores than Method B for the volunteers studied.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The experiment provides evidence that Method A causes higher scores than Method B for the volunteers studied., whereas distractors like B) Method A causes higher scores than Method B for all students. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000022b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$For a survey, a sample of 996 people was selected at random from all registered voters in a county. Based on the survey, it is
estimated that 42% of all registered voters in the county are in favor of a new law, with an associated margin of error of 3.07%.
Which of the following best describes the plausible values for the percent of all registered voters in the county who are in favor of
the new law?$seed$,
  $seed${"A":"Any value greater than 38.93% and less than 45.07%","B":"Any value greater than 38.93%","C":"Any value less than 38.92% or greater than 45.07%","D":"Any value less than 45.07%"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Any value greater than 38.93% and less than 45.07%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Any value greater than 38.93% and less than 45.07%, whereas distractors like B) Any value greater than 38.93% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000022c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$Plant Survey count
Annuals 159
Perennials 295
A total of 454 gardeners selected at random were asked if they
preferred perennials or annuals. According to the survey
results, if 5,448 gardeners were choosing plants, how many
more would prefer perennials than annuals?$seed$,
  $seed${"A":"136","B":"1632","C":"1908","D":"3540"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (1632) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 1632, whereas distractors like A) 136 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000022d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$Two candidates are running for governor of a state. A recent
poll reports that out of a random sample of 250 voters, 110
support Candidate A and 140 support Candidate B. An
estimated 500,000 state residents are expected to vote on
election day. According to the poll, Candidate B is expected to
receive how many more votes than Candidate A?$seed$,
  $seed${"A":"60,000","B":"130,000","C":"220,000","D":"280,000"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (60,000) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 60,000, whereas distractors like B) 130,000 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000022e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A survey was conducted in Franklin to estimate number of adult residents who supported the addition of a parking garage in their
town. Based on the survey, it is estimated that 77% of all adult residents of Franklin support the addition of a parking garage in
their town, with an associated margin of error of 5%. Which of the following is the most appropriate conclusion about all adult
residents of Franklin?$seed$,
  $seed${"A":"Plausible values for the percent of all adult residents of Franklin who support the addition of a parking garage in their town are between 72% and 82%.","B":"The addition of a parking garage in the town is supported by exactly 72% of all adult residents of Franklin.","C":"Plausible values for the percent of all adult residents of Franklin who support the addition of a parking garage in their town are either less than 72% or more than 82%.","D":"The addition of a parking garage in the town is supported by more than 82% of all adult residents of Franklin."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Plausible values for the percent of all adult residents of Franklin who support the addition of a parking garage in their town are between 72% and 82%.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Plausible values for the percent of all adult residents of Franklin who support the addition of a parking garage in their town are between 72% and 82%., whereas distractors like B) The addition of a parking garage in the town is supported by exactly 72% of all adult residents of Franklin. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000022f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A random sample of 500 residents of a town included 173
residents who primarily spoke a language other than English
at home, with a margin of error of 25 residents per 500
residents and a confidence level of 98%. If the town has
25,000 residents, how many residents primarily speak a
language other than English at home, with the 98% confidence
level?$seed$,
  $seed${"A":"7,400 to 9,900 residents","B":"8,625 to 8,675 residents","C":"24,475 to 24,525 residents","D":"23,250 to 25,750 residents"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (7,400 to 9,900 residents) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 7,400 to 9,900 residents, whereas distractors like B) 8,625 to 8,675 residents arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000230$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A random sample of 5,000 students out of 60,000
undergraduate students at a university were surveyed about a
potential change to the registration system. According to the
survey results, 75% of the respondents did not support the
existing registration system, with a 4% margin of error. Which
of the following represents a reasonable total number of
students who did not support the existing registration system?$seed$,
  $seed${"A":"1,250","B":"3,750","C":"13,800","D":"43,800"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (43,800) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 43,800, whereas distractors like A) 1,250 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
