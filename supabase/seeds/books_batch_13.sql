-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 13 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000001a5 .. 00000000-0000-4000-c001-0000000001c7
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000001a5$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A certain town has an area of 12,669,184 square yards. What is
the area, in square miles, of this town? (1 mile = 1,760 yards)$seed$,
  $seed${"A":"2.02","B":"7,198.4","C":"4.09","D":"3,559.38"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (4.09) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 4.09, whereas distractors like A) 2.02 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a6$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A whale swam a distance of 232,320 yards. How far did the
whale swim in miles? (1 mile = 1,760 yards)$seed$,
  $seed${"A":"132","B":"232","C":"66","D":"264"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (132) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 132, whereas distractors like B) 232 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a7$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$How many cups, each with a capacity of 6 fluid ounces, can be
filled with lemonade from a cooler that holds 9 gallons of
lemonade? (1 gallon = 128 fluid ounces)$seed$,
  $seed${"A":"192","B":"128","C":"64","D":"256"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (192) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 192, whereas distractors like B) 128 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a8$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$The diameter of Pluto is 1,477 miles. Which of the following
best approximates the circumference of Pluto in kilometers? (1
kilometer = 0.6214 miles)$seed$,
  $seed${"A":"2,380","B":"5,766","C":"7,467","D":"14,935"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (7,467) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 7,467, whereas distractors like A) 2,380 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001a9$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$One gallon of sealant costs $\$19$ and covers 350 square feet. A
deck has area d square feet. Which equation gives the cost c, in
dollars, of the sealant needed to cover the deck twice?$seed$,
  $seed${"A":"$c = \\frac{350d}{19}$","B":"$c = \\frac{700d}{19}$","C":"$c = \\frac{19d}{175}$","D":"$c = \\frac{19d}{350}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($c = \frac{19d}{175}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $c = \frac{19d}{175}$, whereas distractors like A) $c = \frac{350d}{19}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001aa$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$An architectural model of a square campus has a side length of
405 inches, and 1 inch on the model is equal to an actual
distance of 270 feet. A smaller version of the same campus is
constructed with the side length of the square 65% shorter
than the side length of the previous model. On the smaller
model, which of the following is closest to the actual distance,
in feet, represented by 1 inch?$seed$,
  $seed${"A":"94.5","B":"175.5","C":"415.38","D":"771.43"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (771.43) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 771.43, whereas distractors like A) 94.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ab$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A category 3 hurricane rains 3 inches per hour for 36 hours.
Which of the following is closest to the total feet of rain over
the 36 hours? (1 foot = 12 inches)$seed$,
  $seed${"A":"9","B":"12","C":"108","D":"1296"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (9) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 9, whereas distractors like B) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ac$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$James is walking at a speed of 5 miles per hour through
downtown Manhattan. If James walks for two hours, how
many city blocks does he walk? (1 city block =$\frac{1}{20}$of a mile)$seed$,
  $seed${"A":"10","B":"50","C":"100","D":"200"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (200) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 200, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ad$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$During the first 24 hours of a snowstorm, snow fell at a
constant rate of 3 inches per hour. Which of the following is
closest to the total amount of snow that fell during the first 7
hours of the storm in millimeters? (5 inches = 127 millimeters)$seed$,
  $seed${"A":"0.12","B":"21","C":"76","D":"533"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (533) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 533, whereas distractors like A) 0.12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ae$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A set of 4 tires weighs 120 pounds. What is the approximate
weight of the set of 4 tires in kilograms? (1 kilogram = 2.2046
pounds)$seed$,
  $seed${"A":"22","B":"54","C":"122","D":"265"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (54) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 54, whereas distractors like A) 22 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001af$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A bakery purchases flour in 50-gallon bags. The flour is mixed
with water to make loaves of bread. Each loaf of bread is made
by mixing 3 quarts of flour with 2 quarts of water. What is the
maximum number of loaves of bread that can be made from
two 50-gallon bags of flour? (1 gallon = 4 quarts)$seed$,
  $seed${"A":"66","B":"133","C":"150","D":"200"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (133) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 133, whereas distractors like A) 66 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b0$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A laboratory receives a compound in 4-decagram vials. How
many 1-centigram doses are contained in one 4-decagram
vial? (1 decagram = 10 grams; 100 centigrams = 1 gram)$seed$,
  $seed${"A":"0.04","B":"4","C":"400","D":"4,000"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (4,000) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 4,000, whereas distractors like A) 0.04 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b1$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$A racehorse runs at an average speed of 80 kilometers per
hour. Which of the following is closest to this speed in meters
per second? (1 kilometer = 1,000 meters)$seed$,
  $seed${"A":"22","B":"44","C":"133","D":"1,320"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (22) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 22, whereas distractors like B) 44 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b2$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$If a 6-foot giant sub is cut in half and each half is cut into
quarters, how many inches long are the resulting pieces of the
sub? (1 foot = 12 inches)$seed$,
  $seed${"A":"9","B":"18","C":"36","D":"72"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (9) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 9, whereas distractors like B) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b3$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A gardener is preparing a potting bed in the shape of a
rectangular prism. The dimensions of a rectangular prism are
6 feet by 12 feet by 44 inches. If it costs $\$108$ per cubic yard to
prepare the potting bed, how much does the gardener need to
spend? (1 yard = 3 feet; 1 foot = 12 inches)$seed$,
  $seed${"A":"1056","B":"1024","C":"1032","D":"1064"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (1056) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 1056, whereas distractors like B) 1024 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b4$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$An Olympic bicyclist broke a record during a race in the
French hills. He biked 13 miles in 17 minutes. What was his
average speed, to the nearest integer, in miles per hour?$seed$,
  $seed${"A":"46","B":"23","C":"92","D":"69"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (46) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 46, whereas distractors like B) 23 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b5$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$On average, a certain weed grows 63 centimeters every m
months. At this rate, which expression represents the number
of centimeters, on average, the weed grows every t years?$seed$,
  $seed${"A":"$\\frac{21m}{4t}$","B":"$\\frac{21t}{4m}$","C":"$\\frac{756m}{t}$","D":"$\\frac{756t}{m}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{756t}{m}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{756t}{m}$, whereas distractors like A) $\frac{21m}{4t}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b6$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A pickup truck bed holds 8 cubic meters of soil. How many
cubic centimeters of soil does the pickup truck bed hold? (100
centimeters = 1 meter)$seed$,
  $seed${"A":"8,000","B":"80,000","C":"800,000","D":"8,000,000"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (8,000,000) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 8,000,000, whereas distractors like A) 8,000 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b7$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$On a 14-mile road there are 8 rest stops placed at equal
intervals, including one at each end of the road. What is the
distance, in feet, between two consecutive stops? (1 mile =
5,280 feet)$seed$,
  $seed${"A":"10560","B":"11240","C":"5230","D":"5260"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (10560) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 10560, whereas distractors like B) 11240 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b8$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$There are 640 acres in 1 square mile. The area of a nature
preserve is increasing at a rate of 4 acres per year. Which of
the following is closest to the rate at which the area of the
forest is increasing, in square kilometers per year? (Use 1
kilometer = 0.62 mile.)$seed$,
  $seed${"A":"0.0024","B":"0.0040","C":"0.0100","D":"0.0163"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (0.0163) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 0.0163, whereas distractors like A) 0.0024 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001b9$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$The speed of a white-throated needletail, a type of bird, in
flight was measured to be 49 miles per hour. What was the
white-throated needletail's measured speed, in kilometers per
hour? (Use 1 mile = 1.6 kilometers.)$seed$,
  $seed${"A":"30.6","B":"47.4","C":"50.6","D":"78.4"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (78.4) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 78.4, whereas distractors like A) 30.6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001ba$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A racecar has tires with a radius of 1 foot. The racecar
completes one lap of a race in 53 seconds, and the tires rotate
at an average rate of 2,876 times per minute. To the closest
hundredth of a mile, what is the length of the racetrack? (1
mile = 5280 feet)$seed$,
  $seed${"A":"3.02","B":"3.05","C":"3.08","D":"3.11"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3.02) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 3.02, whereas distractors like B) 3.05 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001bb$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A certain hybrid car uses 39 gallons of gasoline to travel 1,950
miles. At this rate, how many kilometers does the car travel
using 39 gallons of gasoline? (Use 1 mile = 1.6 kilometers.)$seed$,
  $seed${"A":"312","B":"3,120","C":"31,200","D":"312,000"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (3,120) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 3,120, whereas distractors like A) 312 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001bc$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$A triathlon is a multisport race consisting of three different
legs. A triathlon participant completed the cycling leg with an
average speed of 19.3 miles per hour. What was the average
speed, in yards per hour, of the participant during the cycling
leg? (1 mile = 1760 yards)$seed$,
  $seed${"A":"33968","B":"91.2","C":"57.9","D":"5280"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (33968) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 33968, whereas distractors like B) 91.2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001bd$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$An object moves at a speed of$\frac{3}{50}$feet per second. What is this
speed, in yards per second? (3 feet = 1 yard)$seed$,
  $seed${"A":"50","B":"6","C":"$\\frac{9}{50}$","D":"$\\frac{1}{50}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{1}{50}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces $\frac{1}{50}$, whereas distractors like A) 50 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001be$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$An open-top rectangular pool is 5.4 meters long, 3.6 meters
wide, and 2.4 meters deep. Its bottom and four inner walls are
covered with identical square tiles without cutting any tile. If
laying each tile takes 15 seconds, what is the minimum time, in
minutes, needed to complete the work?$seed$,
  $seed${"A":"42.5","B":"43","C":"43.5","D":"44"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (43.5) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 43.5, whereas distractors like A) 42.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001bf$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$hard$seed$, NULL,
  $seed$Working together, workers A and B can complete a job in 9
hours, workers A and C can complete it in 12 hours, and
workers B and C can complete it in 18 hours. How many hours
would all three workers need to complete the job together?$seed$,
  $seed${"A":"6","B":"16","C":"12","D":"8"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (8) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 8, whereas distractors like A) 6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c0$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$Ali walks to school with probability 0.6 and takes the bus with probability 0.4. If he walks, the probability that he is late is 0.25. If
he takes the bus, the probability that he is late is 0.2. Given that Ali arrives on time, what is the probability that he took the bus?$seed$,
  $seed${"A":"$\\frac{38}{77}$","B":"$\\frac{34}{77}$","C":"$\\frac{39}{77}$","D":"$\\frac{32}{77}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{32}{77}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{32}{77}$, whereas distractors like A) $\frac{38}{77}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c1$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$easy$seed$, NULL,
  $seed$Three archers each take one shot at a target independently. Their probabilities of hitting the target are 0.6, 0.8, and 0.3,
respectively. Given that exactly two shots hit the target, what is the probability that the first archer hit the target?$seed$,
  $seed${"A":"$\\frac{27}{40}$","B":"$\\frac{9}{11}$","C":"$\\frac{31}{39}$","D":"$\\frac{13}{20}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{31}{39}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{31}{39}$, whereas distractors like A) $\frac{27}{40}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c2$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$easy$seed$, NULL,
  $seed$The probability of rain on a certain day is 0.3. A forecaster predicts rain on 70% of rainy days and predicts no rain on 90% of days
without rain. Given that the forecaster predicts rain, what is the probability that it actually rains?$seed$,
  $seed${"A":"0.75","B":"0.21","C":"0.28","D":"0.3"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (0.75) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 0.75, whereas distractors like B) 0.21 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c3$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$A question has four answer choices, exactly one of which is correct. Sardor randomly chooses one of two methods, each with
probability 0.5. In the first method, he guesses among all four choices. In the second method, two incorrect choices are
eliminated, and he guesses between the two remaining choices. What is the probability that he answers correctly?$seed$,
  $seed${"A":"2 5","B":"$\\frac{5}{12}$","C":"3 8","D":"$\\frac{7}{16}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (3 8) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 3 8, whereas distractors like A) 2 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c4$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$At a convention center, there are 375 visitors. Each is in either
room A, B, or C. If one visitor is selected at random, the
probability of selecting a visitor in room A is 0.68, and the
probability of selecting a visitor in room B is 0.24. How many
visitors are in room C?$seed$,
  $seed${"A":"8","B":"30","C":"61","D":"165"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (30) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 30, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c5$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$easy$seed$, NULL,
  $seed$Qobiljon presses one of the number keys from 1 to 9 on a phone three times. Each press is independent, and each key is equally
likely to be selected. What is the probability that at least two of the three presses select the same key?$seed$,
  $seed${"A":"$\\frac{8}{27}$","B":"$\\frac{25}{81}$","C":"$\\frac{3}{16}$","D":"$\\frac{1}{9}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{25}{81}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{25}{81}$, whereas distractors like A) $\frac{8}{27}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c6$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$Buses on two routes pass a stop every 10 minutes and every 7 minutes, respectively. When Kozim arrives, the waiting times for the
next buses are independent and uniformly distributed from 0 to 10 minutes and from 0 to 7 minutes, respectively. What is the
probability that Kozim can board at least one bus within 3 minutes?$seed$,
  $seed${"A":"2 7","B":"2 5","C":"3 5","D":"$\\frac{9}{10}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (3 5) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces 3 5, whereas distractors like A) 2 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000001c7$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$easy$seed$, NULL,
  $seed$Set K consists of all positive integers less than or equal to 250,
with no repeated integers. If a number is selected at random
from set K, what is the probability of selecting a number that
is even and less than or equal to 30?$seed$,
  $seed${"A":"$\\frac{3}{50}$","B":"$\\frac{2}{25}$","C":"$\\frac{3}{28}$","D":"$\\frac{3}{25}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($\frac{3}{50}$) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Probability) principles directly to the given conditions produces $\frac{3}{50}$, whereas distractors like B) $\frac{2}{25}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
