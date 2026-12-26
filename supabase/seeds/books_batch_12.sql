-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 12 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000182 .. 00000000-0000-4000-c001-0000000001a4
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000182$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$At the start of a study, a mixture contained equal
masses of chemicals A and B. From the start to the
end, the mass of chemical A increased by 2,600% and
the mass of chemical B increased by 380%. At the
end, the mass of chemical A was approximately how
many times as great as the mass of chemical B?$seed$,
  $seed${"A":"29.80","B":"22.20","C":"6.84","D":"5.63"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (5.63) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 5.63, whereas distractors like A) 29.80 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000183$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$At a hotel, guests used the pool for a total of t hours
in March and 3.49t hours in April, where $t > 0.$ What
is the percent increase from March to April?$seed$,
  $seed${"A":"2.49%","B":"3.49%","C":"249%","D":"349%"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (249%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 249%, whereas distractors like A) 2.49% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000184$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$The percent increase in mass of a certain red kangaroo from 70 days old to 140 days old was 563%. If
this red kangaroo's mass was k grams at 70 days old,
which expression represents its mass, in grams, at
140 days old?$seed$,
  $seed${"A":"6.63k","B":"5.63k","C":"1.08k","D":"0.08k"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (6.63k) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 6.63k, whereas distractors like B) 5.63k arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000185$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$The population density of Town A is 120 people per
square mile, and the population density of Town B
is 90 people per square mile. Town A has a population of 20,640 people, and Town B has a population
of 3,870 people. The area, in square miles, of Town A
is k times the area, in square miles, of Town B. What
is the value of k?$seed$,
  $seed${"A":"4","B":"8","C":"16,770","D":"24,510"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (4) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 4, whereas distractors like B) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000186$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$In a box of drawing supplies, 30% are colored pencils, and the rest are markers. There are 280 markers in the box. How many colored pencils are in the
box?$seed$,
  $seed${"A":"84","B":"120","C":"280","D":"400"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (120) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 120, whereas distractors like A) 84 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000187$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$If $x > 0$ and x is 24% of y, which expression represents y in terms of x?$seed$,
  $seed${"A":"$\\frac{6x}{25}$","B":"$\\frac{19x}{25}$","C":"$\\frac{25}{6x}$","D":"$\\frac{25x}{6}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{25x}{6}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces $\frac{25x}{6}$, whereas distractors like A) $\frac{6x}{25}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000188$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$A gallery had x artifacts in a collection. When more
artifacts were added to the collection, the number
of artifacts increased by 149%. What is the resulting
number of artifacts in the collection in terms of x?$seed$,
  $seed${"A":"5.10x","B":"0.51x","C":"1.49x","D":"2.49x"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (2.49x) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 2.49x, whereas distractors like A) 5.10x arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000189$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$On Monday, the price of a stock was $\$15.80$. On Friday, the price of the stock was $\$18.17$. The price of
the stock on Friday was p% of the price of the stock
on Monday. What is the value of p?$seed$,
  $seed${"A":"185","B":"115","C":"85","D":"15"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (115) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 115, whereas distractors like A) 185 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000018a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$One gallon of paint will cover 20 square feet of a surface. A room has a total wall area of w square feet.
Which equation represents the total amount of paint
P, in gallons, needed to paint the walls of the room
twice?$seed$,
  $seed${"A":"$P = 40 w$","B":"$P = 20 w$","C":"$P = \\frac{w}{10}$","D":"$P = \\frac{w}{20}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($P = \frac{w}{10}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $P = \frac{w}{10}$, whereas distractors like A) $P = 40 w$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000018b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$A square map has a side length of 35 inches, and 1
inch on the map represents an actual distance of 13
miles. A smaller version of the same map is printed
as a square with a side length 70% shorter than the
side length of the previous map. On the smaller map,
which of the following is closest to the actual distance, in miles, represented by 1 inch?$seed$,
  $seed${"A":"3.90","B":"7.65","C":"24.50","D":"43.33"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (43.33) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 43.33, whereas distractors like A) 3.90 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000018c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$Year Subscriptions sold
5,600
$$\frac{2012}{2013}$$
5,880
The manager of an online news service received the
report above on the number of subscriptions sold
by the service. The manager estimated that the percent increase from 2012 to 2013 would be double the
percent increase from 2013 to 2014. How many subscriptions did the manager expect would be sold in
2014?$seed$,
  $seed${"A":"6,020","B":"6,027","C":"6,440","D":"6,468"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (6,027) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 6,027, whereas distractors like A) 6,020 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000018d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$John produces x packages per hour and works for
7 hours. Karen produces y packages per hour and
works for 6 hours. Which expression gives the average number of packages produced per hour worked
across their combined 13 hours of work?$seed$,
  $seed${"A":"$+ \\frac{x}{2}\\frac{y}{2}$","B":"$\\frac{7x+ 6y}{13}$","C":"$\\frac{7x+ 6y}{2}$","D":"7x + 6 y"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{7x+ 6y}{13}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{7x+ 6y}{13}$, whereas distractors like A) $+ \frac{x}{2}\frac{y}{2}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000018e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$A business owner plans to buy the same model of
chair for each of 81 employees. The $\$14,000$ budget
includes 7% sales tax. Which is closest to the maximum price per chair before tax, in dollars?$seed$,
  $seed${"A":"151","B":"162","C":"173","D":"185"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (162) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 162, whereas distractors like A) 151 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000018f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$The positive number a is 2,352% of the sum of positive numbers b and c, and b is 84% of c. What percent
of b is a?$seed$,
  $seed${"A":"5,152%","B":"2,436%","C":"51.52%","D":"24.36%"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (5,152%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 5,152%, whereas distractors like B) 2,436% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000190$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$The number 0.0036 is 0.6% of a, and 84 is 350% of b,
where a and b are positive. What percentage of a is
b?$seed$,
  $seed${"A":"40%","B":"144%","C":"1,440%","D":"4,000%"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (4,000%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 4,000%, whereas distractors like A) 40% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000191$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$Exactly 3 gallons of paint were spread uniformly
over 960 square feet of wall area. What was the rate,
in gallons per square foot, at which the paint was
used?$seed$,
  $seed${"A":"$\\frac{1}{960}$","B":"$\\frac{1}{320}$","C":"320","D":"960"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{1}{320}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{1}{320}$, whereas distractors like A) $\frac{1}{960}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000192$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$The sum of three numbers, a,b, and c, is 400. The
number a is 40% less than the sum of b and c. What
is b+ c?$seed$,
  $seed${"A":"40","B":"60","C":"150","D":"250"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (250) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 250, whereas distractors like A) 40 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000193$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$Objects R and S each travel at a constant speed. The
speed of R is half the speed of S. Object R travels 4x
inches in y seconds, where $x > 0$ and $y > 0.$ Which
expression gives the time, in seconds, for S to travel
24x inches?$seed$,
  $seed${"A":"12y","B":"3y","C":"16y","D":"6y"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (3y) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 3y, whereas distractors like A) 12y arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000194$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A large egg provides 6 grams of protein and costs
$\$0.36$. A cup of milk provides 8 grams of protein and
costs $\$0.24$. What is the ratio of the cost per gram of
protein in the egg to the cost per gram of protein in
the milk?$seed$,
  $seed${"A":"1 : 2","B":"2 : 3","C":"3 : 4","D":"2 : 1"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (2 : 1) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 2 : 1, whereas distractors like A) 1 : 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000195$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$The ratio of x to y is 5 to 6. If $x = 7$ t, which expression
equals y?$seed$,
  $seed${"A":"$\\frac{5t}{42}$","B":"$\\frac{35t}{6}$","C":"$\\frac{42t}{5}$","D":"$\\frac{6t}{35}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{42t}{5}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{42t}{5}$, whereas distractors like A) $\frac{5t}{42}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000196$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$A number p is 160% greater than a positive number
q. A number r is 35% less than p. A numbers is 20%
greater than r. The numbers is how many times the
number q?$seed$,
  $seed${"A":"1.248","B":"1.690","C":"2.028","D":"2.450"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (2.028) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 2.028, whereas distractors like A) 1.248 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000197$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$The ratio of x to y is 4 to 7. If $x = 11$ t, which expression gives y in terms of t?$seed$,
  $seed${"A":"$\\frac{4t}{77}$","B":"$\\frac{7t}{44}$","C":"$\\frac{44t}{7}$","D":"$\\frac{77t}{4}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{77t}{4}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{77t}{4}$, whereas distractors like A) $\frac{4t}{77}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000198$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$Last year, a company's expenses were 52% of its revenue. This year, its revenue increased by 25% and its
expenses increased by 10%. Profit equals revenue
minus expenses. What percent of this year's revenue is profit?$seed$,
  $seed${"A":"45.76%","B":"48%","C":"57.2%","D":"54.24%"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (54.24%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 54.24%, whereas distractors like A) 45.76% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000199$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$A chemist mixes 120 grams of a 12% salt solution with
x grams of a 32% salt solution. The chemist removes
25% of the well-mixed solution and then evaporates
30 grams of pure water from what remains. The final solution is 24% salt by mass. What is x?$seed$,
  $seed${"A":"30","B":"60","C":"90","D":"120"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (60) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 60, whereas distractors like A) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000019a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$In a group of students,60% of the club members are
juniors, and two-thirds of the juniors are club members. Also,40% of the seniors are club members. Every student is either a junior or a senior. What fraction of all students in the group are juniors?$seed$,
  $seed${"A":"$\\frac{10}{19}$","B":"$\\frac{3}{5}$","C":"$\\frac{2}{3}$","D":"$\\frac{9}{19}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{9}{19}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces $\frac{9}{19}$, whereas distractors like A) $\frac{10}{19}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000019b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$What length, in meters, is equivalent to a length of 140
decimeters? (1 meter = 10 decimeters)$seed$,
  $seed${"A":"1.4","B":"14","C":"140","D":"1,400"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (14) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 14, whereas distractors like A) 1.4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000019c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$What length, in centimeters, is equivalent to a length of 98
meters? (1 meter = 100 centimeters)$seed$,
  $seed${"A":"0.098","B":"0.98","C":"9,800","D":"98,000"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (9,800) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 9,800, whereas distractors like A) 0.098 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000019d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$During an experiment, a particle's speed was 41 feet per
second. What is this speed in feet per minute?$seed$,
  $seed${"A":"71","B":"101","C":"1,230","D":"2,460"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (2,460) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 2,460, whereas distractors like A) 71 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000019e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A commercial water pump drains water from a reservoir at a
constant rate of 180 gallons per minute. At this rate, how
many hours will it take to drain 32,400 gallons of water?$seed$,
  $seed${"A":"2.5","B":"3.0","C":"3.5","D":"4.0"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (3.0) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 3.0, whereas distractors like A) 2.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000019f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The area of a rectangular region is increasing at a rate of 220
square feet per hour. Which of the following is closest to this
rate in square meters per minute? (Use 1 meter = 3.28 feet.)$seed$,
  $seed${"A":"0.34","B":"1.12","C":"12.03","D":"20.45"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (0.34) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 0.34, whereas distractors like B) 1.12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a0$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$One gallon of resin costs$\$79$ and will cover 48 square feet of a
countertop. The countertops in a given room have a total
surface area of k square feet. Which equation represents the
cost c, in dollars, of resin needed to cover the countertops
twice?$seed$,
  $seed${"A":"$c = \\frac{48k}{79}$","B":"$c = \\frac{96k}{79}$","C":"$c = 79(^k) 24$","D":"$c = 79(^k) 96$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($c = 79(^k) 24$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $c = 79(^k) 24$, whereas distractors like A) $c = \frac{48k}{79}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a1$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The area of a rectangular region is increasing at a rate of 210 square feet per hour. Which of the following is closest to this rate in
square meters per minute? Use 1 meter = 3.28 feet.$seed$,
  $seed${"A":"0.33","B":"1.07","C":"11.48","D":"19.52"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (0.33) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 0.33, whereas distractors like B) 1.07 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a2$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The weight limit of a certain elevator is 1,800 pounds. What is
the approximate weight limit of the elevator in kilograms? (1
kilogram = 2.2046 pounds)$seed$,
  $seed${"A":"816","B":"1494","C":"2168","D":"3968"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (816) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 816, whereas distractors like B) 1494 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a3$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The function $F(x) = (9)(x - 273$.15) + 32 gives the
5
temperature, in degrees Fahrenheit, that corresponds to a
temperature of x kelvins. If a temperature increased by 6.80
kelvins, by how much did the temperature increase, in degrees
Fahrenheit?$seed$,
  $seed${"A":"12.24","B":"44.24","C":"479.43","D":"511.43"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (12.24) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 12.24, whereas distractors like B) 44.24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a4$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$On average, a certain tree grows 51 centimeters every m
months. At this rate, which expression represents the number
of centimeters the tree grows every k years, where m and k are
positive?$seed$,
  $seed${"A":"$\\frac{17m}{4k}$","B":"$\\frac{17k}{4m}$","C":"$\\frac{612m}{k}$","D":"$\\frac{612k}{m}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{612k}{m}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{612k}{m}$, whereas distractors like A) $\frac{17m}{4k}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
