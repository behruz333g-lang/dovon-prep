-- =============================================================================
-- Dovon Prep — 300-Question Bank: Batch 6 (50 Math Questions)
-- Domains: Problem-Solving and Data Analysis (25: 8E, 8M, 9H)
--          Geometry and Trigonometry (25: 8E, 8M, 9H)
-- IDs: 00000000-0000-4000-b006-000000000001 .. 00000000-0000-4000-b006-000000000050
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
-- === PROBLEM-SOLVING AND DATA ANALYSIS: EASY (0001 - 0008) ===
(
  $seed$00000000-0000-4000-b006-000000000001$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$In a school library of $450$ science books, $18\%$ are astronomy titles. How many astronomy books are in the library?$seed$,
  $seed${"A": "$81$", "B": "$54$", "C": "$18$", "D": "$90$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Compute $0.18 \times 450 = 81$. Trap B ($54$) computes $12\%$ instead of $18\%$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000002$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios$seed$, $seed$easy$seed$, NULL,
  $seed$A paint mixture uses red and white paint in the ratio $3 : 7$. If a painter uses $21$ liters of white paint, how many liters of red paint are needed?$seed$,
  $seed${"A": "$9$", "B": "$7$", "C": "$6$", "D": "$14$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Set $\frac{3}{7} = \frac{r}{21} \implies r = 3 \times 3 = 9$ liters. Trap D ($14$) subtracts $21 - 7$ instead of scaling proportionally.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000003$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Unit Rates$seed$, $seed$easy$seed$, NULL,
  $seed$A cyclist rides $54$ kilometers in $3$ hours at a constant speed. At this rate, how many kilometers does the cyclist travel in $5$ hours?$seed$,
  $seed${"A": "$90$", "B": "$80$", "C": "$72$", "D": "$108$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Speed $= \frac{54}{3} = 18\text{ km/h}$. In $5$ hours, distance $= 18 \times 5 = 90\text{ km}$. Trap D ($108$) doubles $54$ (for $6$ hours).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000004$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Mean and Median$seed$, $seed$easy$seed$, NULL,
  $seed$What is the median of the seven test scores $\{74, 88, 91, 65, 82, 102, 79\}$?$seed$,
  $seed${"A": "$82$", "B": "$83$", "C": "$79$", "D": "$88$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Sort the values: $65, 74, 79, 82, 88, 91, 102$. The 4th (middle) score is $82$. Trap B ($83$) computes the arithmetic mean ($\frac{581}{7} = 83$) instead of the median.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000005$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$easy$seed$, NULL,
  $seed$A jar contains $6$ mint candies, $10$ lemon candies, and $4$ cherry candies. If one candy is picked at random, what is the probability that it is lemon?$seed$,
  $seed${"A": "$\\frac{1}{10}$", "B": "$\\frac{1}{4}$", "C": "$\\frac{3}{10}$", "D": "$\\frac{1}{2}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Total candies $= 6 + 10 + 4 = 20$. Probability of lemon $= \frac{10}{20} = \frac{1}{2}$. Trap C ($\frac{3}{10}$) gives the probability of mint.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000006$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Unit Conversion$seed$, $seed$easy$seed$, NULL,
  $seed$A delivery truck travels $15$ meters per second. What is its speed in kilometers per hour? ($1\text{ km} = 1{,}000\text{ m}$, $1\text{ hour} = 3{,}600\text{ seconds}$)$seed$,
  $seed${"A": "$24$", "B": "$36$", "C": "$45$", "D": "$54$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Multiply $15\text{ m/s}$ by $3{,}600\text{ s/h}$ and divide by $1{,}000\text{ m/km}$: $15 \times 3.6 = 54\text{ km/h}$. Trap C ($45$) multiplies by $3$ instead of $3.6$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000007$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$The price of a monitor dropped from $\$250$ to $\$200$. By what percent did the price decrease?$seed$,
  $seed${"A": "$20\\%$", "B": "$25\\%$", "C": "$50\\%$", "D": "$80\\%$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Percent decrease $= \frac{250 - 200}{250} \times 100\% = \frac{50}{250} = 20\%$. Trap B ($25\%$) divides the $\$50$ drop by the new price $\$200$ instead of the original $\$250$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000008$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Two-Way Tables$seed$, $seed$easy$seed$, NULL,
  $seed$Among $120$ club members, $70$ play chess and $50$ do not. Of the chess players, $28$ also play Go. If a chess player is selected at random, what is the probability that this student also plays Go?$seed$,
  $seed${"A": "$\\frac{7}{30}$", "B": "$\\frac{28}{50}$", "C": "$\\frac{7}{12}$", "D": "$\\frac{2}{5}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Restrict to the $70$ chess players: $\frac{28}{70} = \frac{2}{5}$. Trap A ($\frac{28}{120} = \frac{7}{30}$) divides by all $120$ members instead of the $70$ chess players.$seed$,
  true, NULL
),

-- === PROBLEM-SOLVING AND DATA ANALYSIS: MEDIUM (0009 - 0016) ===
(
  $seed$00000000-0000-4000-b006-000000000009$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percent Greater Than$seed$, $seed$medium$seed$, NULL,
  $seed$A positive number $x$ is $140\%$ greater than $50$. What is the value of $x$?$seed$,
  $seed${"A": "$70$", "B": "$90$", "C": "$190$", "D": "$120$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Being $140\%$ *greater than* $50$ means $50 + 1.40(50) = 2.40(50) = 120$. Trap A ($70$) computes $140\%$ *of* $50$ ($1.40 \times 50 = 70$) instead of adding $140\%$ to $50$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000010$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Successive Percents$seed$, $seed$medium$seed$, NULL,
  $seed$A store raises the price of a winter coat by $20\%$ in November and then discounts that November price by $20\%$ in January. The January price is what percent of the original pre-November price?$seed$,
  $seed${"A": "$96\\%$", "B": "$100\\%$", "C": "$104\\%$", "D": "$120\\%$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Start with $100\%$: after $+20\%$, price is $1.20$. After $-20\%$, price is $1.20 \times 0.80 = 0.96 = 96\%$. Trap B ($100\%$) assumes $+20\%$ and $-20\%$ cancel out.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000011$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Margin of Error$seed$, $seed$medium$seed$, NULL,
  $seed$A survey of $600$ randomly selected registered voters in a city found that $58\%$ support building a new tram line, with a margin of error of $\pm 4\%$. Based on this survey, which value is a plausible percentage of ALL registered voters in the city who support the tram line?$seed$,
  $seed${"A": "$49\\%$", "B": "$53\\%$", "C": "$64\\%$", "D": "$61\\%$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$The plausible confidence interval is $58\% - 4\%$ to $58\% + 4\%$, i.e., $54\%$ to $62\%$. Only $61\%$ lies within this interval. Trap B ($53\%$) falls just below the $54\%$ lower bound.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000012$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Density and Unit Conversion$seed$, $seed$medium$seed$, NULL,
  $seed$A metal cube has side length $20\text{ cm}$ and mass $6.4\text{ kg}$. What is the density of the metal, in grams per cubic centimeter? ($1\text{ kg} = 1{,}000\text{ g}$)$seed$,
  $seed${"A": "$0.32$", "B": "$8.00$", "C": "$3.20$", "D": "$0.80$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Mass $= 6{,}400\text{ g}$. Volume $= 20^3 = 8{,}000\text{ cm}^3$. Density $= \frac{6{,}400}{8{,}000} = 0.80\text{ g/cm}^3$. Trap A ($0.32$) divides $6.4$ by $20$ instead of $20^3$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000013$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Comparing Distributions$seed$, $seed$medium$seed$, NULL,
  $seed$Data set $A$ is $\{4, 6, 8, 10, 12\}$ and data set $B$ is $\{2, 6, 8, 10, 14\}$. Which statement correctly compares the means and standard deviations of $A$ and $B$?$seed$,
  $seed${"A": "Set $B$ has a greater mean and greater standard deviation than Set $A$.", "B": "Set $A$ and Set $B$ have equal means and equal standard deviations.", "C": "Set $A$ has a greater mean, and Set $B$ has a greater standard deviation.", "D": "Set $A$ and Set $B$ have the same mean, and Set $B$ has a greater standard deviation."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Both sets are symmetric around $8$, so both have mean $8$. Set $B$ spreads further from $8$ ($2$ and $14$ vs. $4$ and $12$), giving it a greater standard deviation. Trap B misses the wider spread of $B$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000014$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Weighted Averages$seed$, $seed$medium$seed$, NULL,
  $seed$A biology class has $15$ students whose quiz average is $78$, and $10$ students whose quiz average is $88$. What is the mean score of all $25$ students combined?$seed$,
  $seed${"A": "$81$", "B": "$84$", "C": "$83$", "D": "$82$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Total points $= 15(78) + 10(88) = 1{,}170 + 880 = 2{,}050$. Combined mean $= \frac{2{,}050}{25} = 82$. Trap C ($83$) takes the unweighted average $\frac{78 + 88}{2} = 83$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000015$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Line of Best Fit$seed$, $seed$medium$seed$, NULL,
  $seed$A scatterplot models the fuel efficiency $E$, in miles per gallon, of a sedan driven at speed $s$, in miles per hour, using $E = 46 - 0.25s$ for $40 \le s \le 80$. At $s = 64\text{ mph}$, the sedan's observed fuel efficiency is $27\text{ mpg}$. What is the residual (observed minus predicted) at $s = 64$?$seed$,
  $seed${"A": "$-3$", "B": "$3$", "C": "$27$", "D": "$30$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Predicted efficiency at $64$ is $E(64) = 46 - 0.25(64) = 46 - 16 = 30\text{ mpg}$. Residual $= \text{observed} - \text{predicted} = 27 - 30 = -3$. Trap B ($3$) reverses the subtraction order.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000016$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios and Proportions$seed$, $seed$medium$seed$, NULL,
  $seed$On a map, $2.5$ centimeters represents $40$ kilometers. Two cities on the map are separated by a rectangular field whose area on the map is $15\text{ cm}^2$. What actual land area, in square kilometers, does this field cover?$seed$,
  $seed${"A": "$240$", "B": "$960$", "C": "$15{,}360$", "D": "$3{,}840$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$The linear scale is $1\text{ cm} = \frac{40}{2.5} = 16\text{ km}$. Therefore the area scale is $1\text{ cm}^2 = 16^2 = 256\text{ km}^2$. Multiply $15 \times 256 = 3{,}840\text{ km}^2$. Trap A ($240$) forgets to square the linear scale factor.$seed$,
  true, NULL
),

-- === PROBLEM-SOLVING AND DATA ANALYSIS: HARD (0017 - 0025) ===
(
  $seed$00000000-0000-4000-b006-000000000017$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percent Change$seed$, $seed$hard$seed$, NULL,
  $seed$If $p$ is $25\%$ less than $q$, and $q$ is $60\%$ greater than $r$ ($r > 0$), then $p$ is what percent greater than $r$?$seed$,
  $seed${"A": "$20\\%$", "B": "$35\\%$", "C": "$85\\%$", "D": "$120\\%$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Write $q = 1.60r$ and $p = 0.75q = 0.75(1.60r) = 1.20r$. Thus $p$ is $20\%$ greater than $r$. Trap B ($35\%$) subtracts $60\% - 25\%$ directly; Trap D ($120\%$) confuses $1.20r$ with $120\%$ *greater* rather than $120\%$ *of* $r$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000018$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Outliers and Median$seed$, $seed$hard$seed$, NULL,
  $seed$A set of $9$ distinct positive integers has median $18$ and mean $20$. If the greatest integer in the set is increased by $18$ while the other $8$ integers remain unchanged, which statement must be true of the new set?$seed$,
  $seed${"A": "The median increases to $20$ and the mean increases to $22$.", "B": "The median increases to $20$ and the mean stays $20$.", "C": "The median stays $18$ and the mean increases to $38$.", "D": "The median stays $18$ and the mean increases to $22$."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Increasing the largest number leaves the 5th sorted value (the median) unchanged at $18$. Meanwhile, the sum increases by $18$, so the mean rises by $\frac{18}{9} = 2$, from $20$ to $22$. Trap C adds $18$ directly to the mean without dividing by $9$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000019$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Sampling and Generalization$seed$, $seed$hard$seed$, NULL,
  $seed$A streaming platform wants to estimate what proportion of all $80{,}000$ subscribers prefer documentaries. Analysts email a voluntary survey to $2{,}000$ subscribers who watched at least three documentaries last month, and $72\%$ of respondents select documentaries. Why can this result NOT be generalized to all $80{,}000$ subscribers?$seed$,
  $seed${"A": "The sample size of $2{,}000$ is too small compared with $80{,}000$.", "B": "The sample was restricted to heavy documentary viewers and used voluntary responses, introducing selection bias.", "C": "Analysts failed to measure the exact age of each subscriber.", "D": "A random sample cannot produce percentages above $50\\%$."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Selecting only subscribers who already watched $\ge 3$ documentaries plus voluntary opt-in creates severe sampling bias toward documentary fans. Trap A incorrectly blames a $2{,}000$-person sample size, which would be plenty if randomly chosen.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000020$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Mixtures and Concentrations$seed$, $seed$hard$seed$, NULL,
  $seed$A chemist has $16$ liters of a $30\%$ saline solution. How many liters of pure water must evaporate from the solution so that the remaining liquid is a $40\%$ saline solution?$seed$,
  $seed${"A": "$3.2$", "B": "$4.0$", "C": "$4.8$", "D": "$5.3$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Pure salt amount stays constant: $0.30(16) = 4.8$ liters of salt. Let $w$ be liters evaporated: $\frac{4.8}{16 - w} = 0.40 \implies 4.8 = 0.40(16 - w) = 6.4 - 0.40w \implies 0.40w = 1.6 \implies w = 4.0$ liters. Trap C ($4.8$) mistakes the amount of salt for water evaporated.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000021$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Conditional Probability$seed$, $seed$hard$seed$, NULL,
  $seed$At a testing clinic, $2\%$ of visitors actually carry a certain virus. A rapid test correctly returns positive $95\%$ of the time for carriers, and incorrectly returns positive $10\%$ of the time for non-carriers. Out of $1{,}000$ visitors, approximately what fraction of all positive test results belong to actual carriers?$seed$,
  $seed${"A": "$\\frac{19}{117}$", "B": "$\\frac{19}{20}$", "C": "$\\frac{1}{5}$", "D": "$\\frac{19}{1000}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Out of $1{,}000$: $20$ are carriers ($0.95 \times 20 = 19$ test positive) and $980$ are non-carriers ($0.10 \times 980 = 98$ false positives). Total positives $= 19 + 98 = 117$. Carrier fraction among positives $= \frac{19}{117}$. Trap B ($\frac{19}{20} = 95\%$) confuses sensitivity with positive predictive value.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000022$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Mean vs. Range$seed$, $seed$hard$seed$, NULL,
  $seed$The five integers $a \le b \le c \le d \le e$ have mean $14$, median $12$, and unique mode $10$. What is the greatest possible value of $e$?$seed$,
  $seed${"A": "$18$", "B": "$22$", "C": "$26$", "D": "$25$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Sum $= 5(14) = 70$, median $c = 12$, and unique mode $10$ forces $a = b = 10$. To maximize $e$, minimize $d$: since $10$ is the unique mode, $d$ cannot be $12$ (otherwise $10$ and $12$ would tie), so the least valid integer is $d = 13$. Hence $e = 70 - (10 + 10 + 12 + 13) = 25$. Trap D ($26$) sets $d = 12$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000023$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Rates and Ratios$seed$, $seed$hard$seed$, NULL,
  $seed$Pipe X alone fills a reservoir in $6$ hours, and Pipe Y alone fills the same reservoir in $10$ hours. Pipe X runs alone for $2$ hours, after which both Pipe X and Pipe Y run together until the reservoir is full. How many additional hours do both pipes run together?$seed$,
  $seed${"A": "$2.0$", "B": "$2.5$", "C": "$3.0$", "D": "$3.75$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$In $2$ hours, Pipe X fills $\frac{2}{6} = \frac{1}{3}$ of the reservoir, leaving $\frac{2}{3}$. Combined rate $= \frac{1}{6} + \frac{1}{10} = \frac{8}{30} = \frac{4}{15}$ tank/hour. Time to finish $= \frac{2/3}{4/15} = \frac{2}{3} \cdot \frac{15}{4} = \frac{30}{12} = 2.5$ hours. Trap D ($3.75$) solves for filling the whole tank together without subtracting Pipe X's first $2$ hours.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000024$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Standard Deviation$seed$, $seed$hard$seed$, NULL,
  $seed$Set $K$ contains $10$ numbers with standard deviation $s > 0$. A new set $M$ is formed by adding $12$ to every number in $K$ and then dividing every resulting value by $2$. What is the standard deviation of set $M$?$seed$,
  $seed${"A": "$\\frac{s}{2} + 6$", "B": "$\\frac{s}{2} + 12$", "C": "$2s$", "D": "$\\frac{s}{2}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Adding a constant ($+12$) shifts all values equally and does not alter spread; dividing by $2$ scales standard deviation by $\frac{1}{2}$, giving $\frac{s}{2}$. Trap A adds $\frac{12}{2} = 6$ to the standard deviation.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000025$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Compound Ratios$seed$, $seed$hard$seed$, NULL,
  $seed$In a wildlife reserve, the ratio of deer to foxes is $9 : 2$, and the ratio of foxes to owls is $3 : 5$. If there are $12$ more owls than foxes, how many deer live in the reserve?$seed$,
  $seed${"A": "$36$", "B": "$54$", "C": "$81$", "D": "$90$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Unify foxes to $\text{lcm}(2, 3) = 6$: deer : foxes : owls $= 27 : 6 : 10$. Let numbers be $27k, 6k, 10k$. Given $10k - 6k = 12 \implies 4k = 12 \implies k = 3$. Number of deer $= 27(3) = 81$. Trap B ($54$) uses $k = 2$.$seed$,
  true, NULL
),

-- === GEOMETRY AND TRIGONOMETRY: EASY (0026 - 0033) ===
(
  $seed$00000000-0000-4000-b006-000000000026$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Angles and Triangles$seed$, $seed$easy$seed$, NULL,
  $seed$An isosceles triangle has two equal base angles measuring $x^\circ$ each and a vertex angle measuring $44^\circ$. What is the value of $x$?$seed$,
  $seed${"A": "$44$", "B": "$68$", "C": "$88$", "D": "$136$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Triangle angles sum to $180^\circ$: $2x + 44 = 180 \implies 2x = 136 \implies x = 68$. Trap D ($136$) stops before dividing by $2$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000027$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$A circle has area $64\pi$ square centimeters. What is the circumference of the circle, in centimeters?$seed$,
  $seed${"A": "$8\\pi$", "B": "$16\\pi$", "C": "$32\\pi$", "D": "$128\\pi$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$From $\pi r^2 = 64\pi$, we get $r = 8$. Circumference $C = 2\pi r = 2\pi(8) = 16\pi$. Trap A ($8\pi$) confuses circumference with $\pi r$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000028$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right Triangles$seed$, $seed$easy$seed$, NULL,
  $seed$In a right triangle, the two legs have lengths $9$ and $12$. What is the length of the hypotenuse?$seed$,
  $seed${"A": "$15$", "B": "$18$", "C": "$21$", "D": "$225$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$By the Pythagorean theorem, $c = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15$ ($3\text{-}4\text{-}5$ triple scaled by $3$). Trap D ($225$) forgets to take the square root.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000029$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area$seed$, $seed$easy$seed$, NULL,
  $seed$A square has perimeter $52$ meters. What is the area of the square, in square meters?$seed$,
  $seed${"A": "$13$", "B": "$104$", "C": "$169$", "D": "$208$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Side length $s = \frac{52}{4} = 13$ meters. Area $= s^2 = 13^2 = 169$. Trap A ($13$) stops after finding the side length.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000030$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right rectangular prism has base area $28$ square inches and height $7$ inches. What is its volume, in cubic inches?$seed$,
  $seed${"A": "$35$", "B": "$98$", "C": "$196$", "D": "$392$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Volume $= (\text{base area}) \times \text{height} = 28 \times 7 = 196$. Trap B ($98$) halves the product as if it were a triangular prism or pyramid.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000031$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Parallel Lines$seed$, $seed$easy$seed$, NULL,
  $seed$Two parallel lines are cut by a transversal, forming a pair of same-side interior angles measuring $(3x + 15)^\circ$ and $(2x + 35)^\circ$. What is the value of $x$?$seed$,
  $seed${"A": "$10$", "B": "$20$", "C": "$26$", "D": "$50$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Same-side interior angles between parallel lines are supplementary ($180^\circ$): $(3x + 15) + (2x + 35) = 180 \implies 5x + 50 = 180 \implies 5x = 130 \implies x = 26$. Trap B ($20$) sets the two angles equal instead of summing to $180^\circ$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000032$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Trigonometric Ratios$seed$, $seed$easy$seed$, NULL,
  $seed$In right triangle $PQR$ with $\angle Q = 90^\circ$, $PQ = 8$ and $PR = 17$. What is the value of $\sin R$?$seed$,
  $seed${"A": "$\\frac{8}{15}$", "B": "$\\frac{8}{17}$", "C": "$\\frac{15}{17}$", "D": "$\\frac{17}{8}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Side $PQ = 8$ is opposite angle $R$, and $PR = 17$ is the hypotenuse. Therefore $\sin R = \frac{\text{opposite}}{\text{hypotenuse}} = \frac{8}{17}$. Trap C ($\frac{15}{17}$) gives $\cos R$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000033$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circle Equations$seed$, $seed$easy$seed$, NULL,
  $seed$A circle in the $xy$-plane has center $(-4, 7)$ and radius $5$. Which equation represents this circle?$seed$,
  $seed${"A": "$(x - 4)^2 + (y + 7)^2 = 25$", "B": "$(x + 4)^2 + (y - 7)^2 = 5$", "C": "$(x + 4)^2 + (y - 7)^2 = 25$", "D": "$(x - 4)^2 + (y - 7)^2 = 25$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$In $(x - h)^2 + (y - k)^2 = r^2$, plug in $h = -4, k = 7, r = 5$: $(x + 4)^2 + (y - 7)^2 = 25$. Trap B forgets to square $r = 5$.$seed$,
  true, NULL
),

-- === GEOMETRY AND TRIGONOMETRY: MEDIUM (0034 - 0041) ===
(
  $seed$00000000-0000-4000-b006-000000000034$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Similar Triangles$seed$, $seed$medium$seed$, NULL,
  $seed$Triangles $ABC$ and $DEF$ are similar, where $A, B, C$ correspond to $D, E, F$ respectively. If $AB = 9$, $DE = 15$, and the perimeter of triangle $ABC$ is $27$, what is the perimeter of triangle $DEF$?$seed$,
  $seed${"A": "$33$", "B": "$40.5$", "C": "$45$", "D": "$75$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$The side scale factor from $ABC$ to $DEF$ is $\frac{15}{9} = \frac{5}{3}$. Perimeters scale linearly: $27 \times \frac{5}{3} = 45$. Trap D ($75$) squares the scale factor $\frac{25}{9}$, which applies to area rather than perimeter.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000035$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Arc Length & Sector Area$seed$, $seed$medium$seed$, NULL,
  $seed$In a circle of radius $12$, a sector has central angle $\frac{5\pi}{6}$ radians. What is the area of this sector?$seed$,
  $seed${"A": "$10\\pi$", "B": "$30\\pi$", "C": "$60\\pi$", "D": "$120\\pi$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Sector area $A = \frac{1}{2}r^2\theta = \frac{1}{2}(12^2)\left(\frac{5\pi}{6}\right) = 72 \cdot \frac{5\pi}{6} = 60\pi$. Trap A ($10\pi$) computes arc length $r\theta$ instead of sector area.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000036$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Complementary Angles$seed$, $seed$medium$seed$, NULL,
  $seed$In right triangle $XYZ$, $\angle Z = 90^\circ$. If $\sin X = 0.62$, what is the value of $\cos Y$?$seed$,
  $seed${"A": "$0.38$", "B": "$0.62$", "C": "$0.78$", "D": "$1.61$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Because $X + Y = 90^\circ$, angles $X$ and $Y$ are complementary, so $\cos Y = \sin X = 0.62$. Trap A ($0.38$) subtracts $1 - 0.62$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000037$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$3D Volume$seed$, $seed$medium$seed$, NULL,
  $seed$A right circular cone has radius $6$ and volume $96\pi$. What is the height of the cone?$seed$,
  $seed${"A": "$4$", "B": "$8$", "C": "$12$", "D": "$16$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Use $V = \frac{1}{3}\pi r^2 h$: $96\pi = \frac{1}{3}\pi(36)h = 12\pi h \implies h = \frac{96}{12} = 8$. Trap D ($16$) uses radius $3\sqrt{2}$ or doubles $h$ accidentally.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000038$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Coordinate Distance$seed$, $seed$medium$seed$, NULL,
  $seed$Points $A(-3, 2)$ and $B(5, 8)$ are endpoints of a diameter of a circle in the $xy$-plane. What is the radius of the circle?$seed$,
  $seed${"A": "$5$", "B": "$6$", "C": "$10$", "D": "$25$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Diameter $d = \sqrt{(5 - (-3))^2 + (8 - 2)^2} = \sqrt{8^2 + 6^2} = \sqrt{100} = 10$. Radius $r = \frac{10}{2} = 5$. Trap C ($10$) gives the diameter rather than the radius.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000039$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Special Right Triangles$seed$, $seed$medium$seed$, NULL,
  $seed$A square has diagonal length $10\sqrt{2}$. What is the perimeter of the square?$seed$,
  $seed${"A": "$20$", "B": "$40$", "C": "$40\\sqrt{2}$", "D": "$100$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$A square's diagonal splits it into two $45^\circ\text{-}45^\circ\text{-}90^\circ$ triangles with hypotenuse $s\sqrt{2} = 10\sqrt{2} \implies s = 10$. Perimeter $= 4(10) = 40$. Trap C multiplies the diagonal directly by $4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000040$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Radians and Degrees$seed$, $seed$medium$seed$, NULL,
  $seed$An angle measures $\frac{7\pi}{12}$ radians. What is the measure of this angle in degrees?$seed$,
  $seed${"A": "$75^\\circ$", "B": "$95^\\circ$", "C": "$105^\\circ$", "D": "$210^\\circ$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Multiply by $\frac{180^\circ}{\pi}$: $\frac{7\pi}{12} \cdot \frac{180^\circ}{\pi} = 7 \times 15^\circ = 105^\circ$. Trap D ($210^\circ$) multiplies by $\frac{360}{\pi}$ instead of $\frac{180}{\pi}$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000041$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Surface Area$seed$, $seed$medium$seed$, NULL,
  $seed$Cube $A$ has edge length $3$ inches, and Cube $B$ has edge length $9$ inches. What is the ratio of the surface area of Cube $B$ to the surface area of Cube $A$?$seed$,
  $seed${"A": "$3 : 1$", "B": "$6 : 1$", "C": "$9 : 1$", "D": "$27 : 1$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$The linear scale factor is $\frac{9}{3} = 3$. Surface area scales with the square of the linear factor: $3^2 = 9$, so $9 : 1$. Trap D ($27 : 1$) gives the volume ratio $3^3$ instead of surface area.$seed$,
  true, NULL
),

-- === GEOMETRY AND TRIGONOMETRY: HARD (0042 - 0050) ===
(
  $seed$00000000-0000-4000-b006-000000000042$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Completing Square Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle in the $xy$-plane is defined by $x^2 + y^2 + 10x - 6y + k = 0$. If the circle has radius $4$, what is the value of $k$?$seed$,
  $seed${"A": "$18$", "B": "$22$", "C": "$30$", "D": "$34$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Complete the square: $(x^2 + 10x + 25) + (y^2 - 6y + 9) = -k + 25 + 9 = 34 - k$. Since $r = 4$, $r^2 = 16$: $34 - k = 16 \implies k = 18$. Trap C ($30$) uses $r = 4$ instead of $r^2 = 16$ ($34 - 4 = 30$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000043$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$In right triangle $ABC$, $\angle B = 90^\circ$ and $\cos A = \frac{12}{13}$. If $AC = 39$, what is the perimeter of triangle $ABC$?$seed$,
  $seed${"A": "$30$", "B": "$60$", "C": "$90$", "D": "$180$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$A $5\text{-}12\text{-}13$ right triangle has adjacent leg $12k$ and hypotenuse $13k$. Since $AC = 39 = 13(3)$, $k = 3$, making sides $5(3) = 15$, $12(3) = 36$, and $39$. Perimeter $= 15 + 36 + 39 = 90$. Trap A ($30$) computes the unscaled perimeter $5 + 12 + 13$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000044$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Inscribed Right Triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In a circle centered at $O$, chord $AB$ has length $12$ and is located $8$ units from the center $O$. What is the circumference of the circle?$seed$,
  $seed${"A": "$10\\pi$", "B": "$16\\pi$", "C": "$20\\pi$", "D": "$100\\pi$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$A perpendicular from $O$ to chord $AB$ bisects $AB$ into two segments of length $6$. By the Pythagorean theorem, radius $r = \sqrt{6^2 + 8^2} = 10$. Circumference $= 2\pi r = 20\pi$. Trap A ($10\pi$) uses radius instead of diameter, or uses $r = 5$ without bisecting $12$ cleanly.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000045$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Similar Solids$seed$, $seed$hard$seed$, NULL,
  $seed$Right circular cylinder $A$ has radius $r$ and height $h$. Cylinder $B$ has twice the radius of $A$ and half the height of $A$. What is the ratio of the volume of Cylinder $B$ to the volume of Cylinder $A$?$seed$,
  $seed${"A": "$1 : 1$", "B": "$2 : 1$", "C": "$4 : 1$", "D": "$8 : 1$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$$V_A = \pi r^2 h$. For $B$: $r_B = 2r$ and $h_B = \frac{h}{2}$, so $V_B = \pi (2r)^2 \left(\frac{h}{2}\right) = \pi (4r^2) \frac{h}{2} = 2\pi r^2 h = 2V_A$. Ratio is $2 : 1$. Trap A ($1 : 1$) forgets that radius is squared in the volume formula.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000046$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circle Tangents$seed$, $seed$hard$seed$, NULL,
  $seed$In the $xy$-plane, a circle centered at $(5, -2)$ is tangent to the $y$-axis. What is the area of this circle?$seed$,
  $seed${"A": "$4\\pi$", "B": "$10\\pi$", "C": "$25\\pi$", "D": "$29\\pi$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Being tangent to the $y$-axis ($x = 0$) means the radius equals the horizontal distance from the center $(5, -2)$ to $x = 0$, so $r = 5$. Area $= \pi(5^2) = 25\pi$. Trap A ($4\pi$) uses $|y| = 2$ (tangency to the $x$-axis instead).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000047$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Triangles & Trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle $PQR$, $PQ = PR = 13$ and $QR = 10$. What is the value of $\tan Q$?$seed$,
  $seed${"A": "$\\frac{5}{12}$", "B": "$\\frac{5}{13}$", "C": "$\\frac{12}{13}$", "D": "$\\frac{12}{5}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Drop the altitude from vertex $P$ to base $QR$ at midpoint $M$. Then $QM = 5$ and $PM = \sqrt{13^2 - 5^2} = 12$. In right triangle $PMQ$, $\tan Q = \frac{\text{opposite}}{\text{adjacent}} = \frac{12}{5}$. Trap C ($\frac{12}{13}$) gives $\sin Q$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000048$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Submerged Volume$seed$, $seed$hard$seed$, NULL,
  $seed$A cylindrical glass with internal radius $5\text{ cm}$ contains water to a depth of $8\text{ cm}$. A solid metal sphere of radius $3\text{ cm}$ is dropped into the glass and sits completely submerged at the bottom without overflowing. By how many centimeters does the water level rise?$seed$,
  $seed${"A": "$1.08$", "B": "$1.44$", "C": "$1.80$", "D": "$2.16$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Sphere volume $V = \frac{4}{3}\pi(3^3) = 36\pi$. Displaced water forms a cylinder of radius $5$ and height $\Delta h$: $\pi(5^2)\Delta h = 36\pi \implies 25\Delta h = 36 \implies \Delta h = \frac{36}{25} = 1.44\text{ cm}$. Trap A ($1.08$) omits the $\frac{4}{3}$ factor when computing displaced sphere volume ($27 / 25 = 1.08$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000049$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Parallel Segment Ratios$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle $ABC$, point $D$ lies on $AB$ and point $E$ lies on $AC$ such that segment $DE$ is parallel to $BC$. If $AD = 6$, $DB = 4$, and the area of triangle $ADE$ is $18$, what is the area of trapezoid $DBCE$?$seed$,
  $seed${"A": "$12$", "B": "$30$", "C": "$32$", "D": "$50$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Triangles $ADE$ and $ABC$ are similar with linear ratio $\frac{AB}{AD} = \frac{6 + 4}{6} = \frac{10}{6} = \frac{5}{3}$. Area ratio is $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$, so $\text{Area}(ABC) = 18 \cdot \frac{25}{9} = 50$. Trapezoid $DBCE = \text{Area}(ABC) - \text{Area}(ADE) = 50 - 18 = 32$. Trap D ($50$) gives the total area of $\triangle ABC$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b006-000000000050$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Coordinate Polygons$seed$, $seed$hard$seed$, NULL,
  $seed$In the $xy$-plane, rhombus $PQRS$ has diagonals intersecting at $(4, 3)$. If vertex $P$ is at $(1, 7)$ and vertex $Q$ is at $(8, 6)$, what are the coordinates of vertex $R$ (opposite to $P$)?$seed$,
  $seed${"A": "$(0, 0)$", "B": "$(7, -1)$", "C": "$(7, 0)$", "D": "$(9, 5)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$In any rhombus, the diagonals bisect each other, so $(4, 3)$ is the midpoint of $PR$. Set $\frac{1 + x_R}{2} = 4 \implies x_R = 7$, and $\frac{7 + y_R}{2} = 3 \implies y_R = -1$. Thus $R = (7, -1)$. Trap A $(0, 0)$ finds $S$ (opposite to $Q$: $(8+x_S)/2=4 \implies 0$, $(6+y_S)/2=3 \implies 0$).$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
