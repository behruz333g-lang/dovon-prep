-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 17 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000231 .. 00000000-0000-4000-c001-000000000253
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000231$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$Number of hours Junior class Senior class
1 25 30
2 80 70
3 50 60
4 35 35
5 10 5
If there are 600 students in the junior class and 400 students in the senior class, which of the following is an accurate prediction
comparing the number of members of each class who complete four hours of homework on an average school night, based on the
data from the random samples?$seed$,
  $seed${"A":"The total number of students who complete four hours of homework in the junior class is 35 more than in the senior class.","B":"The total number of students who complete four hours of homework in the senior class is 35 more than in the junior class.","C":"The total number of students who complete four hours of homework in the junior class is 200 more than in the senior class.","D":"The total number of students who complete four hours of homework is the same in both classes."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The total number of students who complete four hours of homework in the junior class is 35 more than in the senior class.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The total number of students who complete four hours of homework in the junior class is 35 more than in the senior class., whereas distractors like B) The total number of students who complete four hours of homework in the senior class is 35 more than in the junior class. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000232$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A group of 40 employees selected at random from all the employees at a company were surveyed about the number of books they
read last year. From the data collected, it was estimated that the mean number of books employees at the company read last year
is 6.8, with an associated margin of error of 1.1. Which of the following is the most appropriate conclusion?$seed$,
  $seed${"A":"It is plausible that the actual mean number of books employees at the company read last year is less than 5.7.","B":"It is plausible that the actual mean number of books employees at the company read last year is between 5.7 and 7.9.","C":"It is plausible that every employee at the company read between 6.8 and 10.1 books last year.","D":"It is plausible that the actual mean number of books employees at the company read last year is greater than 7.9."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (It is plausible that the actual mean number of books employees at the company read last year is between 5.7 and 7.9.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces It is plausible that the actual mean number of books employees at the company read last year is between 5.7 and 7.9., whereas distractors like A) It is plausible that the actual mean number of books employees at the company read last year is less than 5.7. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000233$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A survey of 9,000 randomly selected dentists practicing in the United States (US) found that 3,600 of them used text messaging
to remind clients of upcoming appointments. If there were 147,000 practicing dentists in the US, approximately how many of
them used text messaging for that purpose?$seed$,
  $seed${"A":"12,600 dentists","B":"58,800 dentists","C":"159,600 dentists","D":"367,500 dentists"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (58,800 dentists) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 58,800 dentists, whereas distractors like A) 12,600 dentists arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000234$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$In a televised contest, 10% of viewers vote. Of the votes, 30%
are cast through social media and the rest through text
messages. Candidate 2 receives 70% of the social media votes
and 40% of the text-message votes. Each voter casts one vote.
Which conclusion is supported by these results?$seed$,
  $seed${"A":"Most viewers prefer Candidate 2.","B":"Candidate 2 receives most of the votes.","C":"Using social media causes a voter to prefer Candidate 2.","D":"Among voters, those using social media are more likely to vote for Candidate 2 than those using text messages."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Among voters, those using social media are more likely to vote for Candidate 2 than those using text messages.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Among voters, those using social media are more likely to vote for Candidate 2 than those using text messages., whereas distractors like A) Most viewers prefer Candidate 2. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000235$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A machine fills bags with approximately 29 ounces of walnuts.
To test the accuracy of the filling process, 169 bags of walnuts
were selected at random and weighed. Based on the sample, it
is estimated that the average weight of all bags of walnuts
filled by the machine in an 8-hour period is 28.88 ounces,
with an associated margin of error of 0.13 ounce. Which of the
following is the best interpretation of this estimate?$seed$,
  $seed${"A":"Plausible values for the average weight of all bags of walnuts filled by the machine are between 28.75 ounces and 29.01 ounces.","B":"Plausible values for the average weight of all bags of walnuts filled by the machine are less than 28.75 ounces or greater than 29.01 ounces.","C":"The average weight of all bags of walnuts filled by the machine is less than 28.99 ounces.","D":"The average weight of all bags of walnuts filled by the machine is greater than 28.99 ounces."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Plausible values for the average weight of all bags of walnuts filled by the machine are between 28.75 ounces and 29.01 ounces.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Plausible values for the average weight of all bags of walnuts filled by the machine are between 28.75 ounces and 29.01 ounces., whereas distractors like B) Plausible values for the average weight of all bags of walnuts filled by the machine are less than 28.75 ounces or greater than 29.01 ounces. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000236$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A survey was conducted in Madison to estimate the percent of adult residents who support the addition of a gas station at a
popular intersection in their town. Based on the survey, it is estimated that 27% of all adult residents of Madison support this
addition, with an associated margin of error of 6 percentage points. Which of the following is the most appropriate conclusion
about all adult residents of Madison?$seed$,
  $seed${"A":"Plausible values for the percent who support the addition are between 21% and 33%.","B":"Plausible values for the percent who support the addition are either less than 21% or more than 33%.","C":"The addition is supported by exactly 21% of all adult residents.","D":"The addition is supported by more than 33% of all adult residents."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Plausible values for the percent who support the addition are between 21% and 33%.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Plausible values for the percent who support the addition are between 21% and 33%., whereas distractors like B) Plausible values for the percent who support the addition are either less than 21% or more than 33%. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000237$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$Researchers select 100 allergy patients at random to compare a new vaccine with a traditional treatment. Which way of assigning
treatments is most likely to produce a reliable conclusion?$seed$,
  $seed${"A":"Give the vaccine to patients with multiple allergies.","B":"Give the vaccine to patients below the median weight.","C":"Let patients form two equal groups; choose the vaccine group by a coin toss.","D":"Give patients random numbers; assign those with even numbers to the vaccine."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Give patients random numbers; assign those with even numbers to the vaccine.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Give patients random numbers; assign those with even numbers to the vaccine., whereas distractors like A) Give the vaccine to patients with multiple allergies. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000238$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$One number is removed from the list 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, and the median of the remaining 9 numbers is 12. What is the
sum of all the numbers that could have been removed?$seed$,
  $seed${"A":"90","B":"102","C":"70","D":"80"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (90) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces 90, whereas distractors like B) 102 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000239$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A machine fills bags with approximately 10 ounces of cranberries. To test the accuracy of the filling process, 148 bags of
cranberries were selected at random and weighed. Based on the sample, it is estimated that the average weight of all bags of
cranberries filled by the machine in an 8-hour period is 9.89 ounces, with an associated margin of error of 0.14 ounce. Which of
the following is the best interpretation of this estimate?$seed$,
  $seed${"A":"Plausible values for the average weight of all bags of cranberries filled by the machine are between 9.75 ounces and 10.03 ounces.","B":"Plausible values for the average weight of all bags of cranberries filled by the machine are less than 9.75 ounces or greater than 10.03 ounces.","C":"The average weight of all bags of cranberries filled by the machine is greater than 9.99 ounces.","D":"The average weight of all bags of cranberries filled by the machine is less than 9.99 ounces."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Plausible values for the average weight of all bags of cranberries filled by the machine are between 9.75 ounces and 10.03 ounces.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Plausible values for the average weight of all bags of cranberries filled by the machine are between 9.75 ounces and 10.03 ounces., whereas distractors like B) Plausible values for the average weight of all bags of cranberries filled by the machine are less than 9.75 ounces or greater than 10.03 ounces. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000023a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A researcher conducted a study to determine if certain memorization strategies could improve the performance of chess players.
For the study, the researcher selected a random sample of adults who are competing in a chess tournament. At the end of the
study, 80% of those sampled reported that they did not find the memorization strategies to be useful during their chess games.
Which of the following is the largest population to which the results of this study can be applied?$seed$,
  $seed${"A":"All chess players who compete in tournaments","B":"All adults who compete in chess tournaments","C":"All chess players competing in the tournament","D":"All adults competing in the tournament"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (All adults competing in the tournament) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces All adults competing in the tournament, whereas distractors like A) All chess players who compete in tournaments arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000023b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A company that produces only one type of item wants to
estimate the percent of the items produced in a typical week
that are defective. A random sample of 400 of the items
produced in a certain week were tested. Based on the sample,
it is estimated that 8.5% of all items produced by the company
in this week were defective, with an associated margin of error
of 2.73%. Based on the estimate and associated margin of
error, which of the following is the most appropriate
conclusion about all items produced by the company during
this week?$seed$,
  $seed${"A":"2.73% of all items are defective.","B":"It is plausible that between 5.77% and 11.23% of the items are defective.","C":"8.5% of all items are defective.","D":"It is plausible that more than 11.23% of the items are defective."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (It is plausible that between 5.77% and 11.23% of the items are defective.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces It is plausible that between 5.77% and 11.23% of the items are defective., whereas distractors like A) 2.73% of all items are defective. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000023c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$The manager of a gym selected a sample of 139 members at
random to estimate the percentage of the gym's members that
would continue to pay for a membership if the price increased.
From the survey, the manager estimates that 82% of the gym's
members would continue to pay for membership if the price
increased, with associated margin of error of 6.39%. If the
survey is repeated with a random sample of 278 members and
the results are calculated in the same way, which of the
following will be the most likely effect of using the larger
random sample compared to the smaller random sample?$seed$,
  $seed${"A":"The margin of error will be lower.","B":"The margin of error will be higher.","C":"The estimate of the percentage of the gym's members that would continue to pay for a membership if the price increased will be lower.","D":"The estimate of the percentage of the gym's members that would continue to pay for a membership if the price increased will be higher."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The margin of error will be lower.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The margin of error will be lower., whereas distractors like B) The margin of error will be higher. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000023d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$To estimate the proportion of a population that has a certain
characteristic, a random sample was selected from the
population. Based on the sample, it is estimated that the
proportion of the population that has the characteristic is 0.2,
with an associated margin of error of 0.08. Based on this
estimate and margin of error, which of the following is the
most appropriate conclusion about the proportion of the
population that has the characteristic?$seed$,
  $seed${"A":"It is plausible that the proportion is between 0.12 and 0.28.","B":"It is plausible that the proportion is less than 0.12.","C":"The proportion is exactly 0.2.","D":"It is plausible that the proportion is greater than 0.28."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It is plausible that the proportion is between 0.12 and 0.28.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces It is plausible that the proportion is between 0.12 and 0.28., whereas distractors like B) It is plausible that the proportion is less than 0.12. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000023e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A researcher is designing a study to investigate the average
number of hours a student at a high school spends reading per
day. The researcher will report the average number of hours a
student at the high school spends reading with an associated
margin of error. The researcher is considering using a random
sample of either 105 or 210 students from the high school.
Which of the following could be the most likely effect of using
the larger random sample compared to the smaller random
sample?$seed$,
  $seed${"A":"The reported margin of error would be lower.","B":"The reported margin of error would be higher.","C":"The reported average number of hours would be lower.","D":"The reported average number of hours would be higher."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The reported margin of error would be lower.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces The reported margin of error would be lower., whereas distractors like B) The reported margin of error would be higher. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000023f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$In the data set 3, 4, 5, 6, 42, the value 42 is replaced by 420. Which statistic changes the least?$seed$,
  $seed${"A":"Mean","B":"Median","C":"Range","D":"Standard deviation"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Median) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Median, whereas distractors like A) Mean arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000240$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A survey was conducted in Madison to estimate the percent of adult residents who support the addition of streetlights at every
corner in their town. Based on the survey, it is estimated that 40% of all adult residents of Madison support the addition of
streetlights at every corner in their town, with an associated margin of error of 6%. Which of the following is the most appropriate
conclusion about all adult residents of Madison?$seed$,
  $seed${"A":"Plausible values for the percent of all adult residents of Madison who support the addition of streetlights at every corner in their town are between 34% and 46%.","B":"The addition of streetlights at every corner in the town is supported by exactly 34% of all adult residents of Madison.","C":"Plausible values for the percent of all adult residents of Madison who support the addition of streetlights at every corner in their town are either less than 34% or more than 46%.","D":"The addition of streetlights at every corner in the town is supported by more than 46% of all adult residents of Madison."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Plausible values for the percent of all adult residents of Madison who support the addition of streetlights at every corner in their town are between 34% and 46%.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces Plausible values for the percent of all adult residents of Madison who support the addition of streetlights at every corner in their town are between 34% and 46%., whereas distractors like B) The addition of streetlights at every corner in the town is supported by exactly 34% of all adult residents of Madison. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000241$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Inference from sample statistics$seed$, $seed$hard$seed$, NULL,
  $seed$A survey estimates that 78.29% of respondents support a proposal. The estimate has a margin of error of 2.9 percentage points. If
the survey is repeated using twice as many randomly selected respondents and the same sampling method and confidence level,
which statement about the new margin of error is most likely true?$seed$,
  $seed${"A":"It will be less than 2.9 percentage points.","B":"It will be between 2.9 and 4.9 percentage points.","C":"It will be between 3.8 and 6.7 percentage points.","D":"It will be greater than 6.7 percentage points."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It will be less than 2.9 percentage points.) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Inference from sample statistics) principles directly to the given conditions produces It will be less than 2.9 percentage points., whereas distractors like B) It will be between 2.9 and 4.9 percentage points. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000242$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$Trapezoid CDEF is similar to trapezoid JKLM, such that C, D,
E, and F correspond to J, K, L, and M, respectively. The length
of each side of trapezoid JKLM is 3 times the length of its
corresponding side in trapezoid CDEF. The measure of angle C
is $42^\circ$. What is the measure of angle J?$seed$,
  $seed${"A":"$39^\\circ$","B":"$42^\\circ$","C":"$45^\\circ$","D":"$126^\\circ$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($42^\circ$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $42^\circ$, whereas distractors like A) $39^\circ$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000243$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$Two lines intersect, forming two acute angles and two obtuse
angles. One angle measures(9x - $190)^\circ$. Which expression
CANNOT be the sum, in degrees, of the measures of any two
of these angles?$seed$,
  $seed${"A":"-18 x + 380","B":"-18 x + 740","C":"18x - 380","D":"180"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-18 x + 380) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces -18 x + 380, whereas distractors like B) -18 x + 740 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000244$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$Line k is defined by 9x + 3 $y = 1.$ Line j is perpendicular to line k in the xy-plane and is defined by ax - 5 by = 1, where a and b
are constants. Which relationship must be true?$seed$,
  $seed${"A":"$3a + 5 b = 0$","B":"$3a - 5 b = 0$","C":"$a + 15 b = 0$","D":"$a - 15 b = 0$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($3a - 5 b = 0$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $3a - 5 b = 0$, whereas distractors like A) $3a + 5 b = 0$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000245$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$Two lines intersect to form 2 acute and 2 obtuse angles. The
measure of one of the obtuse angles is(9x + 280) degrees.
Which of the following cannot be the sum of the measures of
any two of these angles?$seed$,
  $seed${"A":"-18 x - 200","B":"18x + 560","C":"180","D":"18x + 280"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (18x + 280) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 18x + 280, whereas distractors like A) -18 x - 200 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000246$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$Two intersecting lines form two acute and two obtuse angles.
The obtuse angles measure(2x + $78)^\circ$ and (15 x - $13)^\circ$. What
is the sum of the measures of the acute angles?$seed$,
  $seed${"A":"$14^\\circ$","B":"$92^\\circ$","C":"$176^\\circ$","D":"$180^\\circ$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($176^\circ$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $176^\circ$, whereas distractors like A) $14^\circ$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000247$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$A jogger starts running from point A with coordinates(0, 0)
and reaches point B with coordinates(3, 9). He turns 90
degrees to the right relative to his initial direction and
continues running in a straight line for the same distance as he
ran from A to B, stopping at point C. What are the
coordinates of point C?$seed$,
  $seed${"A":"(2, 10)","B":"(-9, 3)","C":"(12, 6)","D":"(-2, 10)"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ((12, 6)) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces (12, 6), whereas distractors like A) (2, 10) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000248$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$Triangle XY Z has angles measuring x y,, and z degrees,
respectively. The measure of angle Z is 32 degrees and x >
$y > z.$ Knowing the value of which expression is NOT
sufficient to determine all three angle measures?$seed$,
  $seed${"A":"32 - x - 3 y","B":"32 - 3 x - 3 y","C":"32 + 3 x - 3 y","D":"32 + x - 3 y"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (32 - 3 x - 3 y) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 32 - 3 x - 3 y, whereas distractors like A) 32 - x - 3 y arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000249$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$A transversal intersects two parallel lines, forming four acute
and four obtuse angles. One angle measures(7x - $250)^\circ$. The
sum of four of the eight angle measures is $k^\circ$. Which
expression cannot represent k for all allowable values of x?$seed$,
  $seed${"A":"-14 x + 1540","B":"14x - 320","C":"-28 x + 1720","D":"360"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-14 x + 1540) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces -14 x + 1540, whereas distractors like B) 14x - 320 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000024a$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$Which information is sufficient to prove that angles J and L
are congruent?
I. Angles J and L are complementary.
II. Angles J and L are vertical angles.$seed$,
  $seed${"A":"I is sufficient, but II is not.","B":"II is sufficient, but I is not.","C":"I is sufficient, and II is sufficient.","D":"Neither I nor II is sufficient."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (II is sufficient, but I is not.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces II is sufficient, but I is not., whereas distractors like A) I is sufficient, but II is not. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000024b$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$Two lines intersect at exactly one point, forming two acute
angles and two obtuse angles. One angle measures(9x - $110)^\circ$
. Which expression could NOT be the sum, in degrees, of the
measures of any two of these angles?$seed$,
  $seed${"A":"-18 x + 220","B":"-18 x + 580","C":"18x - 220","D":"180"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-18 x + 220) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces -18 x + 220, whereas distractors like B) -18 x + 580 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000024c$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$easy$seed$, NULL,
  $seed$In triangle DEF, the measure of angle D is $143^\circ$. Which of the
following could be the measure, in degrees, of angle E?$seed$,
  $seed${"A":"36","B":"38","C":"90","D":"144"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (36) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 36, whereas distractors like B) 38 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000024d$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$easy$seed$, NULL,
  $seed$In triangle ABC, side AB is 78 inches long, and side BC is 74
inches long. Which of the following cannot be the length, in
inches, of side AC?$seed$,
  $seed${"A":"4.1","B":"74","C":"78","D":"152"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (152) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 152, whereas distractors like A) 4.1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000024e$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$easy$seed$, NULL,
  $seed$The triangle inequality theorem states that the sum of any two
side lengths of a triangle must be greater than the third side
length. If two side lengths are 9 and 13, which inequality
represents the possible lengths x of the third side?$seed$,
  $seed${"A":"$x < 22$","B":"$x > 22$","C":"$4 < x < 22$","D":"$x < 4 or x > 22$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($4 < x < 22$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $4 < x < 22$, whereas distractors like A) $x < 22$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000024f$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$easy$seed$, NULL,
  $seed$Three line segments have different lengths: 28, 52, and p.
Which statement provides sufficient information to prove that
a triangle can be formed with these three segments as its
sides?$seed$,
  $seed${"A":"$p > 24$","B":"$28 < p < 52$","C":"$p < 80$","D":"No additional information is necessary to determine that a triangle can be formed with these three segments as its sides."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($28 < p < 52$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $28 < p < 52$, whereas distractors like A) $p > 24$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000250$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has diagonal length 106 and one side length 9.
What is its perimeter?$seed$,
  $seed${"A":"106","B":"45","C":"28","D":"14"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (28) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 28, whereas distractors like A) 106 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000251$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In isosceles triangle ABC, sides AB and AC are congruent.
Point D divides side BC such that the length of BD is 2 of the
3
length of BC. Point E lies on side AB and point F lies on side
AC such that when segments DE and DF are drawn, angle
BED is congruent to angle CFD. If the length of BE is 12, what
is the length of CF?$seed$,
  $seed${"A":"6","B":"18","C":"48","D":"72"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (6) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 6, whereas distractors like B) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000252$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$easy$seed$, NULL,
  $seed$In triangle ABC, angle A is a right angle,AC = 15, and
AB = 16. Point D is the midpoint of AC. Point E lies on
median BD such that BE:ED = 2 : 1. What is the length of
CE?$seed$,
  $seed${"A":"$\\frac{31}{3}$","B":"$\\frac{55}{6}$","C":"$\\frac{34}{3}$","D":"$\\frac{51}{5}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{34}{3}$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $\frac{34}{3}$, whereas distractors like A) $\frac{31}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000253$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$Rectangle X has a length of 24 millimeters (mm) and a width
of 7.5 mm. Right triangle Y has a base of 60 mm. The area of
rectangle X is 3 times the area of right triangle Y. What is the
height, in mm, of right triangle Y?$seed$,
  $seed${"A":"1","B":"2","C":"3","D":"6"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 2, whereas distractors like A) 1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
