import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "easy",
    passage: null,
    question_text:
      "On a state highway map, $1$ inch represents an actual distance of $18$ miles. Two cities are $4.5$ inches apart on the map. What is the actual distance, in miles, between the two cities?",
    options: {
      A: "$4$",
      B: "$22.5$",
      C: "$72$",
      D: "$81$",
    },
    correct_option: "D",
    explanation:
      "Set up a proportion using the map scale: $\\frac{1\\text{ in}}{18\\text{ mi}} = \\frac{4.5\\text{ in}}{d\\text{ mi}}$. Solving for $d$ gives $d = 4.5 \\times 18 = 81$ miles. Choice A ($4$) comes from dividing $18$ by $4.5$, Choice B ($22.5$) comes from adding $18 + 4.5$, and Choice C ($72$) comes from multiplying $4 \\times 18$ and omitting the $0.5$ inch.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "easy",
    passage: null,
    question_text:
      "A bakery recipe uses $3$ cups of flour for every $2$ cups of sugar. If a baker uses $15$ cups of flour, how many cups of sugar are needed to maintain the same ratio?",
    options: {
      A: "$5$",
      B: "$10$",
      C: "$14$",
      D: "$22.5$",
    },
    correct_option: "B",
    explanation:
      "The ratio of flour to sugar is $3:2$. Setting up the proportion $\\frac{3}{2} = \\frac{15}{s}$ gives $3s = 30$, so $s = 10$ cups of sugar. Choice D ($22.5$) reverses the ratio by multiplying $15 \\times \\frac{3}{2}$, and Choice C ($14$) subtracts $1$ instead of scaling proportionally.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "easy",
    passage: null,
    question_text:
      "An office printer prints $360$ pages in $12$ minutes at a constant rate. How many pages will it print in $20$ minutes at this same rate?",
    options: {
      A: "$600$",
      B: "$216$",
      C: "$368$",
      D: "$720$",
    },
    correct_option: "A",
    explanation:
      "First find the unit rate: $\\frac{360\\text{ pages}}{12\\text{ min}} = 30\\text{ pages/min}$. In $20$ minutes, the printer produces $30 \\times 20 = 600$ pages. Choice B ($216$) comes from setting up an inverse proportion ($360 \\times \\frac{12}{20}$), and Choice C ($368$) adds $20 - 12 = 8$ instead of multiplying by the rate.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "easy",
    passage: null,
    question_text:
      "A liquid solution has a density of $1.25$ grams per milliliter. What is the mass, in grams, of $240$ milliliters of this solution?",
    options: {
      A: "$192$",
      B: "$241.25$",
      C: "$300$",
      D: "$320$",
    },
    correct_option: "C",
    explanation:
      "Mass equals density multiplied by volume: $1.25\\text{ g/mL} \\times 240\\text{ mL} = 300\\text{ grams}$. Choice A ($192$) results from dividing $240$ by $1.25$ instead of multiplying, and Choice B ($241.25$) comes from adding the two given numbers.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "medium",
    passage: null,
    question_text:
      "A commuter train travels at a constant speed of $90$ kilometers per hour. What is the train's speed in meters per second?",
    options: {
      A: "$25$",
      B: "$32.4$",
      C: "$324$",
      D: "$1{,}500$",
    },
    correct_option: "A",
    explanation:
      "Convert kilometers to meters ($1\\text{ km} = 1{,}000\\text{ m}$) and hours to seconds ($1\\text{ hr} = 3{,}600\\text{ s}$): $\\frac{90\\text{ km}}{1\\text{ hr}} \\times \\frac{1{,}000\\text{ m}}{1\\text{ km}} \\times \\frac{1\\text{ hr}}{3{,}600\\text{ s}} = \\frac{90{,}000}{3{,}600} = 25$ meters per second. Choice D ($1{,}500$) divides by $60$ minutes instead of $3{,}600$ seconds, and Choice C ($324$) multiplies $90$ by $3.6$ instead of dividing.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "medium",
    passage: null,
    question_text:
      "A rectangular wall mural has an area of $18$ square yards. What is the area of the mural in square feet? ($1$ yard $= 3$ feet)",
    options: {
      A: "$6$",
      B: "$54$",
      C: "$162$",
      D: "$216$",
    },
    correct_option: "C",
    explanation:
      "Since $1\\text{ yard} = 3\\text{ feet}$, $1\\text{ square yard} = (3\\text{ feet})^2 = 9\\text{ square feet}$. Therefore, $18\\text{ yd}^2 \\times 9\\text{ ft}^2/\\text{yd}^2 = 162$ square feet. Choice B ($54$) is a common error from multiplying $18$ by $3$ instead of $3^2 = 9$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "medium",
    passage: null,
    question_text:
      "In a wildlife preserve, the ratio of deer to foxes to hawks is $7:3:2$. If there are $45$ more deer than hawks in the preserve, how many foxes are in the preserve?",
    options: {
      A: "$15$",
      B: "$18$",
      C: "$27$",
      D: "$63$",
    },
    correct_option: "C",
    explanation:
      "Let the numbers of deer, foxes, and hawks be $7k$, $3k$, and $2k$, respectively. The difference between deer and hawks is $7k - 2k = 5k = 45$, which gives $k = 9$. The number of foxes is $3k = 3(9) = 27$. Choice B ($18$) is the number of hawks ($2k$), Choice D ($63$) is the number of deer ($7k$), and Choice A ($15$) comes from dividing $45$ by the fox ratio part $3$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "hard",
    passage: null,
    question_text:
      "Water flows into a reservoir tank at a constant rate of $4.5$ gallons per minute. Given that $1$ gallon $= 128$ fluid ounces and $1$ cup $= 8$ fluid ounces, at what rate, in cups per second, does water flow into the tank?",
    options: {
      A: "$0.075$",
      B: "$1.2$",
      C: "$9.6$",
      D: "$72$",
    },
    correct_option: "B",
    explanation:
      "First convert gallons per minute to cups per minute: $1\\text{ gallon} = \\frac{128}{8} = 16\\text{ cups}$, so $4.5\\text{ gal/min} \\times 16\\text{ cups/gal} = 72\\text{ cups/min}$. Next divide by $60$ seconds per minute: $\\frac{72}{60} = 1.2$ cups per second. Choice D ($72$) omits the conversion from minutes to seconds, and Choice C ($9.6$) finds fluid ounces per second ($\\frac{4.5 \\times 128}{60}$) instead of cups per second.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    difficulty: "hard",
    passage: null,
    question_text:
      "A solid metal bar has a mass of $1.56$ kilograms and a volume of $200$ cubic centimeters. A second solid object made of the same metal is a cube with an edge length of $5$ centimeters. What is the mass, in grams, of the cube? ($1$ kilogram $= 1{,}000$ grams)",
    options: {
      A: "$39$",
      B: "$195$",
      C: "$975$",
      D: "$1{,}950$",
    },
    correct_option: "C",
    explanation:
      "Convert $1.56\\text{ kg}$ to $1{,}560\\text{ g}$. The density of the metal is $\\frac{1{,}560\\text{ g}}{200\\text{ cm}^3} = 7.8\\text{ g/cm}^3$. The volume of the $5\\text{ cm}$ cube is $5^3 = 125\\text{ cm}^3$, so its mass is $7.8 \\times 125 = 975$ grams. Choice A ($39$) multiplies density by $5$ instead of $5^3$, and Choice B ($195$) multiplies density by $5^2 = 25$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "easy",
    passage: null,
    question_text:
      "A winter jacket originally priced at $\\$80$ increases in price by $15\\%$. What is the new price of the jacket?",
    options: {
      A: "$\\$68$",
      B: "$\\$92$",
      C: "$\\$95$",
      D: "$\\$120$",
    },
    correct_option: "B",
    explanation:
      "A $15\\%$ increase means the new price is $100\\% + 15\\% = 115\\%$ of the original price: $80 \\times 1.15 = 92$ dollars. Choice A ($\\$68$) calculates a $15\\%$ discount ($80 \\times 0.85$), and Choice C ($\\$95$) adds $15$ dollars instead of $15\\%$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "easy",
    passage: null,
    question_text:
      "In a youth orchestra of $120$ musicians, $35\\%$ play string instruments. How many musicians in the orchestra do NOT play string instruments?",
    options: {
      A: "$42$",
      B: "$65$",
      C: "$78$",
      D: "$85$",
    },
    correct_option: "C",
    explanation:
      "Since $35\\%$ play string instruments, $100\\% - 35\\% = 65\\%$ do not play string instruments. Multiply $120 \\times 0.65 = 78$ musicians. Choice A ($42$) is the number who do play string instruments ($120 \\times 0.35$), and Choice D ($85$) subtracts $35$ directly from $120$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "easy",
    passage: null,
    question_text:
      "During a clearance sale, a bicycle is discounted by $20\\%$ off its original price. If the sale price is $\\$240$, what was the original price of the bicycle?",
    options: {
      A: "$\\$192$",
      B: "$\\$260$",
      C: "$\\$288$",
      D: "$\\$300$",
    },
    correct_option: "D",
    explanation:
      "After a $20\\%$ discount, the sale price is $80\\%$ of the original price $P$: $0.80P = 240$, so $P = \\frac{240}{0.80} = 300$ dollars. Choice C ($\\$288$) is the common mistake of increasing the sale price by $20\\%$ ($240 \\times 1.20$) instead of dividing by $0.80$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "medium",
    passage: null,
    question_text:
      "The positive number $x$ is $140\\%$ greater than the positive number $y$. If $x = 84$, what is the value of $y$?",
    options: {
      A: "$35$",
      B: "$50.4$",
      C: "$60$",
      D: "$117.6$",
    },
    correct_option: "A",
    explanation:
      "\"$140\\%$ greater than $y$\" means $x = y + 1.40y = 2.40y$. Substituting $x = 84$ gives $84 = 2.40y$, so $y = \\frac{84}{2.40} = 35$. Choice C ($60$) is the classic trap of solving $1.40y = 84$ instead of $2.40y = 84$, confusing \"$140\\%$ of $y$\" with \"$140\\%$ greater than $y$.\"",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "medium",
    passage: null,
    question_text:
      "A stock's price increased by $30\\%$ on Monday and then decreased by $20\\%$ on Tuesday. What was the net percent change in the stock's price from Monday's opening to Tuesday's closing?",
    options: {
      A: "$4\\%$ decrease",
      B: "$4\\%$ increase",
      C: "$6\\%$ increase",
      D: "$10\\%$ increase",
    },
    correct_option: "B",
    explanation:
      "Starting from an initial value $P$, a $30\\%$ increase multiplies by $1.30$, and a subsequent $20\\%$ decrease multiplies by $0.80$. The combined factor is $1.30 \\times 0.80 = 1.04$, which represents a $4\\%$ net increase. Choice D ($10\\%$ increase) comes from simply subtracting $30\\% - 20\\% = 10\\%$ without accounting for the new base after Monday.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "medium",
    passage: null,
    question_text:
      "In 2021, a city science museum recorded $16{,}000$ visitors. In 2022, it recorded $20{,}000$ visitors. By what percent did the number of visitors increase from 2021 to 2022?",
    options: {
      A: "$20\\%$",
      B: "$25\\%$",
      C: "$80\\%$",
      D: "$125\\%$",
    },
    correct_option: "B",
    explanation:
      "Percent increase is calculated relative to the original 2021 value: $\\frac{20{,}000 - 16{,}000}{16{,}000} = \\frac{4{,}000}{16{,}000} = 0.25 = 25\\%$. Choice A ($20\\%$) divides the increase by the 2022 value ($\\frac{4{,}000}{20{,}000}$), and Choice D ($125\\%$) computes $\\frac{20{,}000}{16{,}000}$ without subtracting $100\\%$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "hard",
    passage: null,
    question_text:
      "The number $a$ is $60\\%$ greater than $b$, and $b$ is $25\\%$ less than $c$. If $a = 96$, what is the value of $c$?",
    options: {
      A: "$72$",
      B: "$75$",
      C: "$80$",
      D: "$120$",
    },
    correct_option: "C",
    explanation:
      "Since $a$ is $60\\%$ greater than $b$, $a = 1.60b$, so $96 = 1.60b \\implies b = 60$. Since $b$ is $25\\%$ less than $c$, $b = 0.75c$, so $60 = 0.75c \\implies c = \\frac{60}{0.75} = 80$. Choice B ($75$) increases $b = 60$ by $25\\%$ ($60 \\times 1.25$) instead of dividing by $0.75$, and Choice D ($120$) comes from misinterpreting \"$60\\%$ greater\" as $a = 0.60b$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "hard",
    passage: null,
    question_text:
      "A bookstore purchases $n$ notebooks at a wholesale cost of $w$ dollars each. The store marks up the price of each notebook by $80\\%$ over the wholesale cost, and then during a sale offers a $15\\%$ discount off the marked-up price. Which expression represents the total sale price, in dollars, of $n$ notebooks?",
    options: {
      A: "$1.53nw$",
      B: "$1.65nw$",
      C: "$0.68nw$",
      D: "$0.27nw$",
    },
    correct_option: "A",
    explanation:
      "An $80\\%$ markup gives a price of $1.80w$ per notebook. A $15\\%$ discount off that marked-up price leaves $85\\%$ of it: $0.85 \\times 1.80w = 1.53w$ per notebook. For $n$ notebooks, the total sale price is $1.53nw$. Choice B ($1.65nw$) subtracts $15\\%$ from $80\\%$ directly ($1 + 0.80 - 0.15$), and Choice D ($0.27nw$) is only the dollar amount of the discount ($0.15 \\times 1.80nw$).",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    difficulty: "hard",
    passage: null,
    question_text:
      "Solution A is $15\\%$ salt by mass, and Solution B is $40\\%$ salt by mass. A chemist mixes $x$ grams of Solution A with $200$ grams of Solution B to produce a mixture that is $25\\%$ salt by mass. What is the value of $x$?",
    options: {
      A: "$120$",
      B: "$300$",
      C: "$450$",
      D: "$500$",
    },
    correct_option: "B",
    explanation:
      "Equate the total mass of salt before and after mixing: $0.15x + 0.40(200) = 0.25(x + 200)$. This simplifies to $0.15x + 80 = 0.25x + 50$, so $30 = 0.10x$ and $x = 300$. Choice D ($500$) is the total mass of the final mixture ($300 + 200$), and Choice A ($120$) divides $30$ by $0.25$ instead of $0.10$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "easy",
    passage:
      "| Quiz Score | Frequency |\n| :--- | :---: |\n| $5$ | $2$ |\n| $6$ | $5$ |\n| $8$ | $3$ |\n| $10$ | $5$ |",
    question_text:
      "The frequency table summarizes the quiz scores of $15$ students in a chemistry class. What is the median quiz score?",
    options: {
      A: "$6$",
      B: "$7$",
      C: "$7.6$",
      D: "$8$",
    },
    correct_option: "D",
    explanation:
      "With $15$ scores in ascending order, the median is the $\\frac{15 + 1}{2} = 8$th value. The first $2$ values are $5$, and the next $5$ values (3rd through 7th) are $6$. The 8th, 9th, and 10th values are $8$, so the median is $8$. Choice B ($7$) is the median of the four distinct listed scores $\\{5, 6, 8, 10\\}$ ignoring frequencies, and Choice C ($7.6$) is the mean.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "easy",
    passage: null,
    question_text:
      "The arithmetic mean of $5$ numbers is $14$. Four of the numbers are $10$, $12$, $16$, and $19$. What is the fifth number?",
    options: {
      A: "$11$",
      B: "$13$",
      C: "$14$",
      D: "$15$",
    },
    correct_option: "B",
    explanation:
      "If the mean of $5$ numbers is $14$, their sum is $5 \\times 14 = 70$. The four known numbers sum to $10 + 12 + 16 + 19 = 57$, so the fifth number is $70 - 57 = 13$. Choice C ($14$) mistakes the median of the four known numbers for the missing value.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "easy",
    passage: null,
    question_text:
      "Data set A consists of the values $\\{12, 14, 15, 16, 18\\}$. If the value $45$ is added to Data set A to create Data set B, which of the following statistical measures changes the LEAST from Data set A to Data set B?",
    options: {
      A: "The median",
      B: "The mean",
      C: "The range",
      D: "The standard deviation",
    },
    correct_option: "A",
    explanation:
      "For Data set A, the median is $15$, the mean is $15$, and the range is $18 - 12 = 6$. In Data set B ($\\{12, 14, 15, 16, 18, 45\\}$), the median becomes $\\frac{15 + 16}{2} = 15.5$ (a change of $0.5$), whereas the mean increases to $20$ (a change of $5$), the range jumps to $33$ (a change of $27$), and the standard deviation increases substantially due to the outlier $45$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "medium",
    passage:
      "- **Data Set A:** $2, 2, 4, 4, 6, 6, 8, 8$\n- **Data Set B:** $2, 4, 4, 5, 5, 6, 6, 8$",
    question_text:
      "Two data sets, each consisting of $8$ values, are shown above. Which of the following statements correctly compares Data Set A and Data Set B?",
    options: {
      A: "Data Set A has a greater mean than Data Set B.",
      B: "Data Set A has a greater standard deviation than Data Set B.",
      C: "Data Set B has a greater median than Data Set A.",
      D: "Data Set B has a greater range than Data Set A.",
    },
    correct_option: "B",
    explanation:
      "Both data sets have a sum of $40$ and therefore the same mean ($5$), the same median ($\\frac{4+6}{2} = 5$ and $\\frac{5+5}{2} = 5$), and the same range ($8 - 2 = 6$). However, Data Set A has more values at the extremes ($2$ and $8$) and none at the mean ($5$), whereas Data Set B clusters more tightly near $5$, giving Data Set A a greater standard deviation ($\\sqrt{5} \\approx 2.24$ vs. $\\sqrt{2.75} \\approx 1.66$).",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "medium",
    passage: null,
    question_text:
      "A data set of $9$ distinct positive integers has a mean of $24$ and a standard deviation of $6.5$. If $10$ is added to every value in the data set, what are the mean and standard deviation of the resulting data set?",
    options: {
      A: "Mean: $24$, Standard deviation: $6.5$",
      B: "Mean: $24$, Standard deviation: $16.5$",
      C: "Mean: $34$, Standard deviation: $6.5$",
      D: "Mean: $34$, Standard deviation: $16.5$",
    },
    correct_option: "C",
    explanation:
      "Adding a constant ($10$) to every value shifts the center of the distribution up by $10$, so the new mean is $24 + 10 = 34$. Shifting every value by the same constant does not change the spread between values, so the standard deviation remains $6.5$. Choice D ($16.5$) mistakenly adds $10$ to the standard deviation as well.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "medium",
    passage:
      "| Value | Group X Frequency | Group Y Frequency |\n| :---: | :---: | :---: |\n| $10$ | $2$ | $5$ |\n| $20$ | $4$ | $5$ |\n| $30$ | $6$ | $5$ |\n| $40$ | $8$ | $5$ |",
    question_text:
      "The table shows the frequency distributions of $20$ measurements in Group X and $20$ measurements in Group Y. Which statement correctly compares the means and standard deviations of Group X and Group Y?",
    options: {
      A: "Group X has a greater mean and a greater standard deviation than Group Y.",
      B: "Group Y has a greater mean and a greater standard deviation than Group X.",
      C: "Group X has a lesser mean and a greater standard deviation than Group Y.",
      D: "Group X has a greater mean and a lesser standard deviation than Group Y.",
    },
    correct_option: "D",
    explanation:
      "The mean of Group X is $\\frac{2(10)+4(20)+6(30)+8(40)}{20} = \\frac{600}{20} = 30$, while the symmetric Group Y has mean $\\frac{5(10+20+30+40)}{20} = 25$, so Group X has the greater mean. For spread, Group X has $14$ of its $20$ values at $30$ or $40$ (within $10$ of its mean $30$), giving variance $\\frac{2(400)+4(100)+6(0)+8(100)}{20} = 100$ (SD $= 10$), whereas Group Y is spread uniformly with variance $\\frac{5(225+25+25+225)}{20} = 125$ (SD $\\approx 11.18$). Thus Group X has a greater mean and a lesser standard deviation.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "hard",
    passage: null,
    question_text:
      "Section A of a statistics course has $24$ students and a mean exam score of $82$. Section B has $16$ students and a mean exam score of $92$. What is the mean exam score of all $40$ students in both sections combined?",
    options: {
      A: "$86$",
      B: "$87$",
      C: "$88$",
      D: "$85$",
    },
    correct_option: "A",
    explanation:
      "Compute the total score points across both sections: $24(82) + 16(92) = 1{,}968 + 1{,}472 = 3{,}440$. Dividing by the $40$ total students gives $\\frac{3{,}440}{40} = 86$. Choice B ($87$) is the unweighted average $\\frac{82 + 92}{2}$, and Choice C ($88$) swaps the weights of the two classes.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    difficulty: "hard",
    passage: null,
    question_text:
      "A list of $10$ integers is ordered from least to greatest as follows:\n$$4, 6, 7, 9, x, 12, 15, 16, 18, y$$\nIf the median of the list is $11$ and the mean of the list is $12$, what is the value of $y$?",
    options: {
      A: "$10$",
      B: "$23$",
      C: "$24$",
      D: "$33$",
    },
    correct_option: "B",
    explanation:
      "With $10$ numbers, the median is the mean of the 5th and 6th values: $\\frac{x + 12}{2} = 11 \\implies x + 12 = 22 \\implies x = 10$. Since the mean of all $10$ integers is $12$, their sum is $10 \\times 12 = 120$. Summing the known values gives $4+6+7+9+10+12+15+16+18 = 97$, so $y = 120 - 97 = 23$. Choice A ($10$) is the value of $x$, and Choice D ($33$) forgets to include $x = 10$ in the sum.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "easy",
    passage: null,
    question_text:
      "A scatter plot shows the relationship between weekly study time $x$, in hours, and quiz score $y$, in points, for a group of students. A line of best fit has the equation $\\hat{y} = 6.5x + 52$. Which of the following is the best interpretation of $6.5$ in this context?",
    options: {
      A: "A student who studies $0$ hours is predicted to earn a score of $6.5$ points.",
      B: "For each additional $6.5$ hours of study time, the predicted quiz score increases by $1$ point.",
      C: "For each additional hour of study time, the predicted quiz score increases by $6.5$ points.",
      D: "Every student who studies $1$ more hour than another student scores $6.5$ points higher.",
    },
    correct_option: "C",
    explanation:
      "In the linear model $\\hat{y} = mx + b$, the slope $m = 6.5$ represents the predicted change in $y$ (quiz score in points) for each $1$-unit increase in $x$ (study time in hours). Choice B reverses the units of slope, and Choice D incorrectly treats a line-of-best-fit prediction as an exact deterministic rule for every individual student.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "easy",
    passage: null,
    question_text:
      "The equation $y = -4.2x + 185$ models the predicted remaining battery life $y$, in minutes, of a tablet after $x$ minutes of continuous video playback. What is the best interpretation of $185$ in this equation?",
    options: {
      A: "The battery loses $185$ minutes of life for each minute of video playback.",
      B: "The tablet can play video for $185$ minutes before the battery runs out.",
      C: "The predicted remaining battery life after $1$ minute of playback is $185$ minutes.",
      D: "The predicted remaining battery life before any video playback begins is $185$ minutes.",
    },
    correct_option: "D",
    explanation:
      "When $x = 0$ (no video playback has occurred), $y = -4.2(0) + 185 = 185$. Thus, the $y$-intercept $185$ represents the predicted initial battery life in minutes before playback begins. Choice A confuses the $y$-intercept with the slope ($-4.2$).",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "easy",
    passage: null,
    question_text:
      "A line of best fit for a data set has the equation $y = 3.4x + 12$. One data point in the set is $(5, 31)$. By how much does the actual $y$-value at $x = 5$ exceed the $y$-value predicted by the line of best fit?",
    options: {
      A: "$2$",
      B: "$5$",
      C: "$19$",
      D: "$29$",
    },
    correct_option: "A",
    explanation:
      "Substitute $x = 5$ into the line of best fit to find the predicted value: $y = 3.4(5) + 12 = 17 + 12 = 29$. The actual value is $31$, so the actual $y$-value exceeds the predicted $y$-value by $31 - 29 = 2$. Choice D ($29$) is the predicted value itself, and Choice C ($19$) subtracts $12$ from $31$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "medium",
    passage: null,
    question_text:
      "An exponential curve of best fit models the number of subscribers $S$, in thousands, to an online newsletter $t$ months after its launch as $S = 4.5(1.18)^t$. Which statement is the best interpretation of $1.18$ in this context?",
    options: {
      A: "The predicted number of subscribers increases by $1.18$ thousand each month.",
      B: "The predicted number of subscribers increases by $18\\%$ each month.",
      C: "The predicted number of subscribers increases by $118\\%$ each month.",
      D: "The initial number of subscribers at launch was $1.18$ thousand.",
    },
    correct_option: "B",
    explanation:
      "In the exponential model $S = a(1 + r)^t$, the base $1.18 = 1 + 0.18$ indicates that each month the predicted number of subscribers is multiplied by $1.18$, which corresponds to an $18\\%$ monthly increase. Choice C ($118\\%$) forgets to subtract $1$ from the growth factor $1.18$, and Choice A treats an exponential growth factor as a linear slope.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "medium",
    passage: null,
    question_text:
      "A line of best fit for a scatter plot passes through the points $(4, 23)$ and $(12, 51)$. Which equation represents this line?",
    options: {
      A: "$y = \\frac{2}{7}x + 9$",
      B: "$y = 3.5x + 23$",
      C: "$y = 3.5x + 9$",
      D: "$y = 4.25x + 6$",
    },
    correct_option: "C",
    explanation:
      "First compute the slope: $m = \\frac{51 - 23}{12 - 4} = \\frac{28}{8} = 3.5$. Substitute $(4, 23)$ into $y = 3.5x + b$: $23 = 3.5(4) + b = 14 + b$, so $b = 9$. The equation is $y = 3.5x + 9$. Choice B uses the $y$-coordinate $23$ directly as the $y$-intercept, and Choice A inverts the slope fraction ($\\frac{\\Delta x}{\\Delta y}$).",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "medium",
    passage:
      "| $x$ | $f(x)$ |\n| :---: | :---: |\n| $0$ | $80$ |\n| $1$ | $120$ |\n| $2$ | $180$ |\n| $3$ | $270$ |",
    question_text:
      "The table shows four pairs of values $(x, f(x))$ from an experiment. Which equation defines $f(x)$?",
    options: {
      A: "$f(x) = 40x + 80$",
      B: "$f(x) = 80(0.5)^x$",
      C: "$f(x) = 1.5(80)^x$",
      D: "$f(x) = 80(1.5)^x$",
    },
    correct_option: "D",
    explanation:
      "Check the ratios of consecutive $f(x)$ values: $\\frac{120}{80} = 1.5$, $\\frac{180}{120} = 1.5$, and $\\frac{270}{180} = 1.5$. Since the output multiplies by a constant factor of $1.5$ for each $1$-unit increase in $x$ and $f(0) = 80$, the function is $f(x) = 80(1.5)^x$. Choice A fits only the first two points with a linear difference of $40$, and Choice B uses the percent increase $0.5$ instead of the growth factor $1.5$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "hard",
    passage:
      "| Time $t$ (hours) | Mass $M$ (grams) |\n| :---: | :---: |\n| $0$ | $640$ |\n| $4$ | $480$ |\n| $8$ | $360$ |\n| $12$ | $270$ |",
    question_text:
      "The table gives the remaining mass $M$, in grams, of a chemical sample at $4$-hour intervals. Which equation best models $M$ in terms of $t$?",
    options: {
      A: "$M = 640(0.75)^{t/4}$",
      B: "$M = 640(0.75)^{4t}$",
      C: "$M = 640(0.25)^{t/4}$",
      D: "$M = 640 - 40t$",
    },
    correct_option: "A",
    explanation:
      "Every $4$ hours, the mass is multiplied by $\\frac{480}{640} = 0.75$ (and $\\frac{360}{480} = 0.75$, $\\frac{270}{360} = 0.75$). With an initial mass of $640$ at $t = 0$ and one decay factor of $0.75$ per $4$ hours, the exponent must be $\\frac{t}{4}$, giving $M = 640(0.75)^{t/4}$. Choice B uses $4t$ in the exponent instead of $\\frac{t}{4}$, and Choice C uses the percent decrease $0.25$ instead of the remaining factor $0.75$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    difficulty: "hard",
    passage: null,
    question_text:
      "A line of best fit models a company's annual revenue $R$, in millions of dollars, $t$ years after 2015 by the equation $\\hat{R} = 2.4t + 18.6$. In 2020, the actual revenue was $\\$29.1$ million. If in 2023 the actual revenue exceeded the predicted revenue by the same dollar amount that the 2020 actual revenue fell below the 2020 predicted revenue, what was the actual revenue in 2023, in millions of dollars?",
    options: {
      A: "$36.3$",
      B: "$37.8$",
      C: "$39.3$",
      D: "$41.7$",
    },
    correct_option: "C",
    explanation:
      "In 2020, $t = 2020 - 2015 = 5$, so the predicted revenue is $\\hat{R}(5) = 2.4(5) + 18.6 = 30.6$ million dollars. The actual revenue of $29.1$ million fell below this prediction by $30.6 - 29.1 = 1.5$ million dollars. In 2023 ($t = 8$), the predicted revenue is $\\hat{R}(8) = 2.4(8) + 18.6 = 37.8$ million dollars. Adding $1.5$ million gives an actual 2023 revenue of $37.8 + 1.5 = 39.3$ million dollars. Choice A ($36.3$) subtracts $1.5$ instead of adding it, and Choice B ($37.8$) gives the predicted revenue without the residual.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "easy",
    passage: null,
    question_text:
      "A jar contains $5$ red marbles, $7$ blue marbles, and $8$ green marbles. If one marble is selected at random from the jar, what is the probability that the marble is NOT blue?",
    options: {
      A: "$\\frac{7}{20}$",
      B: "$\\frac{7}{13}$",
      C: "$\\frac{13}{20}$",
      D: "$\\frac{13}{15}$",
    },
    correct_option: "C",
    explanation:
      "There are $5 + 7 + 8 = 20$ marbles in total. The marbles that are not blue are the $5$ red and $8$ green marbles, which total $13$. Thus the probability is $\\frac{13}{20}$. Choice A ($\\frac{7}{20}$) is the probability that the marble IS blue.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "easy",
    passage:
      "| Grade | Cafeteria Lunch | Brought from Home | Total |\n| :--- | :---: | :---: | :---: |\n| **10th Grade** | $45$ | $35$ | $80$ |\n| **11th Grade** | $50$ | $70$ | $120$ |\n| **Total** | $95$ | $105$ | $200$ |",
    question_text:
      "The table summarizes the lunch choices of $200$ high school students in 10th and 11th grades. If one of the $200$ students is selected at random, what is the probability that the student is in 11th grade and eats cafeteria lunch?",
    options: {
      A: "$\\frac{1}{4}$",
      B: "$\\frac{5}{12}$",
      C: "$\\frac{10}{19}$",
      D: "$\\frac{3}{5}$",
    },
    correct_option: "A",
    explanation:
      "Out of all $200$ students, $50$ are both in 11th grade and eat cafeteria lunch, so the probability is $\\frac{50}{200} = \\frac{1}{4}$. Choice B ($\\frac{50}{120} = \\frac{5}{12}$) uses only 11th-grade students as the denominator, and Choice C ($\\frac{50}{95} = \\frac{10}{19}$) uses only cafeteria-lunch students as the denominator.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "easy",
    passage:
      "| Department | Remote | Hybrid | In-Person | Total |\n| :--- | :---: | :---: | :---: | :---: |\n| **Engineering** | $36$ | $24$ | $15$ | $75$ |\n| **Marketing** | $18$ | $32$ | $25$ | $75$ |\n| **Total** | $54$ | $56$ | $40$ | $150$ |",
    question_text:
      "A company surveyed $150$ employees on their preferred work arrangement. If one surveyed employee is selected at random, what is the probability that the employee prefers either a Hybrid or an In-Person arrangement?",
    options: {
      A: "$\\frac{9}{25}$",
      B: "$\\frac{28}{75}$",
      C: "$\\frac{8}{15}$",
      D: "$\\frac{16}{25}$",
    },
    correct_option: "D",
    explanation:
      "There are $56$ employees who prefer Hybrid and $40$ who prefer In-Person, for a total of $56 + 40 = 96$ out of $150$ employees. Simplifying gives $\\frac{96}{150} = \\frac{16}{25}$. Choice A ($\\frac{54}{150} = \\frac{9}{25}$) is the complement probability (preferring Remote), and Choice B ($\\frac{56}{150} = \\frac{28}{75}$) includes only Hybrid.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "medium",
    passage:
      "| Age Group | Print Book | E-book | Total |\n| :--- | :---: | :---: | :---: |\n| **Under 18** | $28$ | $32$ | $60$ |\n| **18 or Older** | $62$ | $38$ | $100$ |\n| **Total** | $90$ | $70$ | $160$ |",
    question_text:
      "The table classifies $160$ library patrons by age group and preferred book format. If a patron who prefers E-books is selected at random, what is the probability that the patron is Under 18?",
    options: {
      A: "$\\frac{1}{5}$",
      B: "$\\frac{16}{35}$",
      C: "$\\frac{8}{15}$",
      D: "$\\frac{7}{16}$",
    },
    correct_option: "B",
    explanation:
      "Because the selection is restricted to patrons who prefer E-books, the denominator is the E-book column total, $70$. Of those $70$ patrons, $32$ are Under 18, so the conditional probability is $\\frac{32}{70} = \\frac{16}{35}$. Choice A ($\\frac{32}{160} = \\frac{1}{5}$) wrongly uses the grand total $160$ as the denominator, and Choice C ($\\frac{32}{60} = \\frac{8}{15}$) conditions on being Under 18 instead of preferring E-books.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "medium",
    passage:
      "| Time of Travel | Bus | Train |\n| :--- | :---: | :---: |\n| **Morning** | $18$ | $27$ |\n| **Afternoon** | $15$ | $15$ |\n| **Evening** | $12$ | $33$ |",
    question_text:
      "The table shows the travel time and transit mode for $120$ commuters. Given that a randomly selected commuter took the train, what is the probability that the commuter traveled in the morning?",
    options: {
      A: "$\\frac{9}{40}$",
      B: "$\\frac{9}{25}$",
      C: "$\\frac{3}{5}$",
      D: "$\\frac{5}{8}$",
    },
    correct_option: "B",
    explanation:
      "First find the total number of commuters who took the train: $27 + 15 + 33 = 75$. Of those $75$ train riders, $27$ traveled in the morning, giving a conditional probability of $\\frac{27}{75} = \\frac{9}{25}$. Choice A ($\\frac{27}{120} = \\frac{9}{40}$) divides by all $120$ commuters instead of only train riders, and Choice C ($\\frac{27}{45} = \\frac{3}{5}$) divides by the $45$ morning commuters.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "medium",
    passage: null,
    question_text:
      "A quality-control inspector tests $80$ randomly selected circuit boards from a production batch of $2{,}400$ boards and finds that $3$ have a soldering defect. Based on this sample, what is the best estimate for the number of boards WITHOUT a soldering defect in the entire batch of $2{,}400$?",
    options: {
      A: "$90$",
      B: "$2{,}310$",
      C: "$2{,}320$",
      D: "$2{,}397$",
    },
    correct_option: "B",
    explanation:
      "In the sample, $80 - 3 = 77$ out of $80$ boards have no defect. Multiplying this proportion by the batch size gives $\\frac{77}{80} \\times 2{,}400 = 77 \\times 30 = 2{,}310$ defect-free boards. Choice A ($90$) is the estimated number of defective boards ($\\frac{3}{80} \\times 2{,}400$), and Choice D ($2{,}397$) subtracts only the $3$ sample defects from $2{,}400$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "hard",
    passage: null,
    question_text:
      "A survey of $200$ adults recorded whether each person drinks coffee regularly and whether each exercises at least $3$ times a week:\n- $110$ adults drink coffee regularly.\n- $95$ adults exercise at least $3$ times a week.\n- $40$ adults neither drink coffee regularly nor exercise at least $3$ times a week.\n\nIf an adult who exercises at least $3$ times a week is selected at random, what is the probability that this adult also drinks coffee regularly?",
    options: {
      A: "$\\frac{9}{19}$",
      B: "$\\frac{9}{40}$",
      C: "$\\frac{9}{22}$",
      D: "$\\frac{1}{19}$",
    },
    correct_option: "A",
    explanation:
      "Out of $200$ adults, $200 - 40 = 160$ either drink coffee regularly or exercise at least $3$ times a week (or both). Using inclusion-exclusion, the number who do both is $110 + 95 - 160 = 45$. Given that the selected adult is one of the $95$ who exercise at least $3$ times a week, the probability that they drink coffee regularly is $\\frac{45}{95} = \\frac{9}{19}$. Choice D ($\\frac{5}{95} = \\frac{1}{19}$) forgets to subtract the $40$ adults in neither category ($110 + 95 - 200 = 5$), and Choice B ($\\frac{45}{200} = \\frac{9}{40}$) uses the grand total denominator.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    difficulty: "hard",
    passage: null,
    question_text:
      "In a certain town, $60\\%$ of registered voters live in the North District and $40\\%$ live in the South District. In the North District, $75\\%$ of voters support a new park bond, whereas in the South District, $35\\%$ of voters support the bond. If a registered voter who supports the park bond is selected at random, what is the probability that the voter lives in the South District?",
    options: {
      A: "$\\frac{7}{50}$",
      B: "$\\frac{14}{59}$",
      C: "$\\frac{7}{20}$",
      D: "$\\frac{14}{45}$",
    },
    correct_option: "B",
    explanation:
      "Assume a representative group of $1{,}000$ voters: $600$ live in the North District (of whom $0.75 \\times 600 = 450$ support the bond) and $400$ live in the South District (of whom $0.35 \\times 400 = 140$ support the bond). In total, $450 + 140 = 590$ voters support the bond. Given that a voter supports the bond, the probability of living in the South District is $\\frac{140}{590} = \\frac{14}{59}$. Choice A ($0.14 = \\frac{7}{50}$) is the unconditional probability of being both in the South District and supporting the bond, and Choice C ($0.35 = \\frac{7}{20}$) reverses the conditional direction.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "easy",
    passage: null,
    question_text:
      "A city council wants to estimate the proportion of all adult residents in the city who support building a new downtown bike lane. Council members survey $300$ people exiting a local bicycle repair shop on a Saturday morning. Why is this sample NOT appropriate for generalizing to all adult residents of the city?",
    options: {
      A: "A sample size of $300$ is always too small to represent a city population.",
      B: "The survey was conducted on a Saturday rather than a weekday.",
      C: "The sample is biased toward people who already ride bicycles and are more likely to support bike lanes.",
      D: "The survey should have included children as well as adults.",
    },
    correct_option: "C",
    explanation:
      "People exiting a bicycle repair shop are much more likely to be cyclists who favor bike infrastructure than a typical adult resident of the city, creating strong selection bias. Choice A is false because a random sample of $300$ can give reliable estimates regardless of total city size, provided it is randomly selected.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "easy",
    passage: null,
    question_text:
      "A random sample of $500$ likely voters found that $54\\%$ support a proposed school budget, with a margin of error of $4.2$ percentage points. Which of the following is the most plausible value for the true percentage of all likely voters who support the budget?",
    options: {
      A: "$45\\%$",
      B: "$48\\%$",
      C: "$56\\%$",
      D: "$60\\%$",
    },
    correct_option: "C",
    explanation:
      "Subtracting and adding the margin of error gives the plausible interval $[54\\% - 4.2\\%,\\; 54\\% + 4.2\\%] = [49.8\\%,\\; 58.2\\%]$. Among the choices, only $56\\%$ lies within this interval. Choices A, B, and D fall outside the margin of error.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "medium",
    passage: null,
    question_text:
      "From a random sample of $400$ students at a university of $12{,}000$ students, $62\\%$ reported using public transit at least once a week, with an associated margin of error of $4.5$ percentage points. Based on this survey, which interval represents the most plausible range for the total number of students at the university who use public transit at least once a week?",
    options: {
      A: "$6{,}900$ to $7{,}980$",
      B: "$6{,}840$ to $8{,}040$",
      C: "$7{,}200$ to $7{,}680$",
      D: "$230$ to $266$",
    },
    correct_option: "A",
    explanation:
      "The plausible percentage range is $62\\% \\pm 4.5\\%$, which is $57.5\\%$ to $66.5\\%$. Applying these percentages to the university population of $12{,}000$ gives $0.575 \\times 12{,}000 = 6{,}900$ and $0.665 \\times 12{,}000 = 7{,}980$. Choice D ($230$ to $266$) mistakenly applies the percentages to the sample size of $400$ instead of the population of $12{,}000$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "medium",
    passage: null,
    question_text:
      "Two independent random samples were drawn from the same large population of households to estimate mean monthly grocery spending at a $95\\%$ confidence level. Sample 1 had a sample size of $250$ and margin of error $E_1$. Sample 2 had a sample size of $1{,}000$ and margin of error $E_2$. Which statement best compares $E_1$ and $E_2$?",
    options: {
      A: "$E_1$ is smaller than $E_2$ because a smaller sample has fewer extreme values.",
      B: "$E_2$ is smaller than $E_1$ because Sample 2 has a larger sample size.",
      C: "$E_1$ and $E_2$ must be equal because both samples come from the same population.",
      D: "$E_2$ is larger than $E_1$ because larger samples introduce greater variability.",
    },
    correct_option: "B",
    explanation:
      "At a fixed confidence level from the same population, margin of error decreases as sample size increases (specifically, margin of error is inversely proportional to $\\sqrt{n}$). Because $1{,}000 > 250$, Sample 2 has a smaller margin of error ($E_2 < E_1$). Choice D confuses sample size with variability.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "medium",
    passage: null,
    question_text:
      "A researcher recruited $200$ adult volunteers from a local community center and randomly assigned $100$ of them to take a daily vitamin D supplement and $100$ to take a placebo for $12$ weeks. The supplement group experienced a statistically significant improvement in sleep quality compared to the placebo group. Which conclusion is best supported by this study?",
    options: {
      A: "Taking a daily vitamin D supplement causes improved sleep quality for all adults worldwide.",
      B: "There is an association between vitamin D and sleep quality, but cause and effect cannot be concluded.",
      C: "Taking a daily vitamin D supplement causes improved sleep quality for adults similar to the volunteers, but the results cannot be generalized to all adults.",
      D: "Because volunteers were recruited from one community center, neither association nor causation can be concluded.",
    },
    correct_option: "C",
    explanation:
      "Random assignment of participants to the supplement and placebo groups establishes a cause-and-effect relationship for adults similar to those in the study. However, because the participants were volunteers from a single community center rather than a random sample of all adults, the findings cannot be generalized to all adults. Choice B misses that random assignment allows causal inference, while Choice A overgeneralizes.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "hard",
    passage: null,
    question_text:
      "In a polling model at a fixed confidence level, the margin of error $M$ is inversely proportional to the square root of the sample size $n$. In a pilot poll of $120$ randomly selected voters, the margin of error was $9.0$ percentage points. Approximately how many voters must be randomly selected to reduce the margin of error to $3.0$ percentage points at the same confidence level?",
    options: {
      A: "$40$",
      B: "$360$",
      C: "$600$",
      D: "$1{,}080$",
    },
    correct_option: "D",
    explanation:
      "Because $M$ is inversely proportional to $\\sqrt{n}$, reducing the margin of error by a factor of $\\frac{9.0}{3.0} = 3$ requires increasing $\\sqrt{n}$ by a factor of $3$, which means multiplying the sample size $n$ by $3^2 = 9$. Thus, $120 \\times 9 = 1{,}080$ voters must be polled. Choice B ($360$) multiplies $120$ by $3$ instead of $3^2$.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "hard",
    passage: null,
    question_text:
      "Separate random samples of residents in City A and City B were surveyed about expanding public parks:\n- **City A:** $52\\%$ in favor, margin of error $3.5$ percentage points\n- **City B:** $48\\%$ in favor, margin of error $3.0$ percentage points\n\nBased on these results, which statement is valid?",
    options: {
      A: "It is plausible that the true percentage of residents in favor in City B is greater than or equal to that in City A.",
      B: "More than $50\\%$ of all residents in City A definitely favor expanding public parks.",
      C: "The true percentage in favor in City A is definitely $4$ percentage points higher than in City B.",
      D: "City B's sample size must be smaller than City A's sample size because its margin of error is smaller.",
    },
    correct_option: "A",
    explanation:
      "The plausible interval for City A is $[48.5\\%,\\; 55.5\\%]$, and the plausible interval for City B is $[45.0\\%,\\; 51.0\\%]$. Because these two intervals overlap from $48.5\\%$ to $51.0\\%$, the true percentage in City B could plausibly equal or exceed that in City A. Choice B is false because $48.5\\%$ (under $50\\%$) is inside City A's plausible interval, and Choice D reverses the relationship between sample size and margin of error.",
  },
  {
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics",
    difficulty: "hard",
    passage: null,
    question_text:
      "A survey of a random sample of households in a county estimated that between $38.4\\%$ and $45.6\\%$ of all households in the county own at least one pet, based on the sample proportion and its margin of error. If there are $45{,}000$ households in the county, how many households in the county would the sample point estimate (without the margin of error) predict own at least one pet?",
    options: {
      A: "$1{,}620$",
      B: "$17{,}280$",
      C: "$18{,}900$",
      D: "$20{,}520$",
    },
    correct_option: "C",
    explanation:
      "The sample point estimate is the midpoint of the plausible interval: $\\frac{38.4\\% + 45.6\\%}{2} = \\frac{84.0\\%}{2} = 42.0\\%$ (with a margin of error of $3.6\\%$). Multiplying $0.42 \\times 45{,}000 = 18{,}900$ households. Choices B ($17{,}280$) and D ($20{,}520$) use the lower and upper endpoints of the interval, while Choice A ($1{,}620$) multiplies by the margin of error ($3.6\\%$).",
  },
];
