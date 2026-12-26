import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "easy",
    passage: null,
    question_text:
      "The function $f$ is defined by $f(x) = 2x^2 - 5x + 3$. What is the value of $f(-3)$?",
    options: {
      A: "$0$",
      B: "$6$",
      C: "$30$",
      D: "$36$",
    },
    correct_option: "D",
    explanation:
      "Substitute $x = -3$ into the function: $f(-3) = 2(-3)^2 - 5(-3) + 3 = 2(9) + 15 + 3 = 18 + 15 + 3 = 36$. Choice B ($6$) results from a sign error when multiplying $-5(-3)$ as $-15$ ($18 - 15 + 3$).",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "easy",
    passage: null,
    question_text:
      "The quadratic function $g$ is defined by $g(x) = 3(x - 4)^2 - 7$. What is the minimum value of $g(x)$?",
    options: {
      A: "$-7$",
      B: "$-4$",
      C: "$4$",
      D: "$41$",
    },
    correct_option: "A",
    explanation:
      "The function is in vertex form $g(x) = a(x - h)^2 + k$ with $a = 3 > 0$, $h = 4$, and $k = -7$. Because $a > 0$, the parabola opens upward and attains its minimum value at the vertex $(4, -7)$, so the minimum value is $-7$. Choice C ($4$) gives the $x$-coordinate at which the minimum occurs rather than the minimum value itself.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "easy",
    passage: null,
    question_text:
      "A population of algae in a pond is modeled by $P(t) = 500(1.2)^t$, where $t$ is the number of days since the start of observation. What is the predicted algae population after $2$ days?",
    options: {
      A: "$600$",
      B: "$700$",
      C: "$720$",
      D: "$1{,}200$",
    },
    correct_option: "C",
    explanation:
      "Substitute $t = 2$ into $P(t)$: $P(2) = 500(1.2)^2 = 500(1.44) = 720$. Choice B ($700$) mistakenly computes $500(1 + 2 \\times 0.2) = 500(1.4)$ linearly, and Choice D ($1{,}200$) multiplies $500(1.2)$ by $2$ instead of squaring $1.2$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "easy",
    passage: null,
    question_text:
      "The function $f$ is defined by $f(x) = x^2 + 3$. If $g(x) = f(x) - 7$, what is the $y$-intercept of the graph of $y = g(x)$ in the $xy$-plane?",
    options: {
      A: "$(0, -7)$",
      B: "$(0, -4)$",
      C: "$(0, 3)$",
      D: "$(0, 10)$",
    },
    correct_option: "B",
    explanation:
      "Substituting $f(x) = x^2 + 3$ gives $g(x) = x^2 + 3 - 7 = x^2 - 4$. Setting $x = 0$ yields $g(0) = -4$, so the $y$-intercept is $(0, -4)$. Choice A ($(0, -7)$) overlooks the $+3$ term in $f(x)$, and Choice D ($(0, 10)$) adds $7$ instead of subtracting it.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "easy",
    passage: null,
    question_text:
      "The function $h$ is defined by $h(x) = (x - 6)(x + 2)$. What is the sum of the $x$-coordinates of the $x$-intercepts of the graph of $y = h(x)$?",
    options: {
      A: "$-12$",
      B: "$-4$",
      C: "$4$",
      D: "$8$",
    },
    correct_option: "C",
    explanation:
      "Setting $h(x) = 0$ gives $x - 6 = 0$ or $x + 2 = 0$, so the $x$-intercepts occur at $x = 6$ and $x = -2$. Their sum is $6 + (-2) = 4$. Choice B ($-4$) reverses the signs of the zeros ($-6 + 2$), and Choice A ($-12$) computes the product of the zeros instead of their sum.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage: null,
    question_text:
      "The estimated value of a rare coin triples every $6$ years. In 2020 ($t = 0$), the coin was valued at $\\$400$. Which equation models the coin's value $V(t)$, in dollars, $t$ years after 2020?",
    options: {
      A: "$V(t) = 400(3)^{6t}$",
      B: "$V(t) = 400(3)^{t/6}$",
      C: "$V(t) = 400(1 + 3)^{t/6}$",
      D: "$V(t) = 400(1.5)^t$",
    },
    correct_option: "B",
    explanation:
      "Because the value triples (multiplies by $3$) each time $t$ increases by $6$ years, the exponent on $3$ must equal $1$ when $t = 6$, which gives $\\frac{t}{6}$. With an initial value of $400$ at $t = 0$, $V(t) = 400(3)^{t/6}$. Choice A ($400(3)^{6t}$) multiplies by $6$ in the exponent, and Choice D ($400(1.5)^t$) divides $3$ by $2$ instead of using a fractional exponent.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage: null,
    question_text:
      "A radioactive sample loses $12\\%$ of its mass every $5$ days. If the initial mass of the sample is $200$ grams, which function models the remaining mass $M(t)$, in grams, after $t$ days?",
    options: {
      A: "$M(t) = 200(0.12)^{t/5}$",
      B: "$M(t) = 200(0.88)^{5t}$",
      C: "$M(t) = 200(0.88)^{t/5}$",
      D: "$M(t) = 200(1.12)^{t/5}$",
    },
    correct_option: "C",
    explanation:
      "Losing $12\\%$ every $5$ days means $100\\% - 12\\% = 88\\%$ ($0.88$) of the mass remains after each $5$-day period. The number of $5$-day periods in $t$ days is $\\frac{t}{5}$, giving $M(t) = 200(0.88)^{t/5}$. Choice A ($0.12$) uses the amount lost instead of the amount remaining, and Choice B ($5t$) misplaces the $5$ in the exponent.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage: null,
    question_text:
      "In the $xy$-plane, the graph of the quadratic function $y = f(x)$ has its vertex at $(3, -5)$. If $g(x) = f(x + 2) + 4$, what are the coordinates of the vertex of the graph of $y = g(x)$?",
    options: {
      A: "$(1, -1)$",
      B: "$(1, -9)$",
      C: "$(5, -1)$",
      D: "$(5, -9)$",
    },
    correct_option: "A",
    explanation:
      "Replacing $x$ with $x + 2$ shifts the graph $2$ units to the left, changing the $x$-coordinate of the vertex from $3$ to $3 - 2 = 1$. Adding $4$ shifts the graph $4$ units up, changing the $y$-coordinate from $-5$ to $-5 + 4 = -1$. Thus, the vertex of $g$ is $(1, -1)$. Choice C ($(5, -1)$) mistakenly shifts right by $2$ because of the $+2$ inside the parentheses.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage: null,
    question_text:
      "For the quadratic function $f(x) = -2x^2 + 12x + c$, where $c$ is a constant, $f(1) = 15$. What is the maximum value of $f(x)$?",
    options: {
      A: "$3$",
      B: "$5$",
      C: "$18$",
      D: "$23$",
    },
    correct_option: "D",
    explanation:
      "First find $c$ using $f(1) = 15$: $-2(1)^2 + 12(1) + c = 15 \\implies 10 + c = 15 \\implies c = 5$. The vertex occurs at $x = -\\frac{b}{2a} = -\\frac{12}{2(-2)} = 3$. Evaluating $f(3)$ gives $-2(3)^2 + 12(3) + 5 = -18 + 36 + 5 = 23$. Choice A ($3$) is the $x$-coordinate of the vertex, and Choice C ($18$) omits the constant $c = 5$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage: null,
    question_text:
      "The function $f$ is defined by $f(x) = 3(2)^x - 5$. What is the $y$-intercept of the graph of $y = f(x)$ in the $xy$-plane?",
    options: {
      A: "$(0, -5)$",
      B: "$(0, -2)$",
      C: "$(0, 1)$",
      D: "$(0, 3)$",
    },
    correct_option: "B",
    explanation:
      "To find the $y$-intercept, evaluate $f(0)$: $f(0) = 3(2)^0 - 5 = 3(1) - 5 = -2$, so the $y$-intercept is $(0, -2)$. Choice A ($(0, -5)$) mistakes the horizontal asymptote $y = -5$ for the $y$-intercept, and Choice D ($(0, 3)$) overlooks the $-5$ shift.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage: null,
    question_text:
      "In the $xy$-plane, a parabola has its vertex at $(2, -8)$ and passes through the point $(5, 10)$. What is the $y$-intercept of this parabola?",
    options: {
      A: "$(0, -8)$",
      B: "$(0, -4)$",
      C: "$(0, 0)$",
      D: "$(0, 8)$",
    },
    correct_option: "C",
    explanation:
      "Using vertex form $y = a(x - 2)^2 - 8$, substitute $(5, 10)$: $10 = a(5 - 2)^2 - 8 \\implies 18 = 9a \\implies a = 2$. Setting $x = 0$ gives $y = 2(0 - 2)^2 - 8 = 8 - 8 = 0$, so the $y$-intercept is $(0, 0)$. Choice D ($(0, 8)$) forgets to subtract $8$ after evaluating $2(-2)^2$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "medium",
    passage:
      "| $x$ | $f(x)$ |\n| :---: | :---: |\n| $-1$ | $7$ |\n| $1$ | $7$ |\n| $2$ | $13$ |\n| $3$ | $23$ |",
    question_text:
      "The table shows four values of the quadratic function $f$. What is the value of $f(0)$?",
    options: {
      A: "$4$",
      B: "$5$",
      C: "$6$",
      D: "$7$",
    },
    correct_option: "B",
    explanation:
      "Because $f(-1) = f(1) = 7$, the axis of symmetry is halfway between $x = -1$ and $x = 1$, at $x = 0$. Thus $f(x) = ax^2 + c$. Substituting $(1, 7)$ and $(2, 13)$ yields $a + c = 7$ and $4a + c = 13$. Subtracting gives $3a = 6 \\implies a = 2$, so $c = 5$ (and $f(3) = 2(9) + 5 = 23$ confirms it). Therefore, $f(0) = 5$. Choice D ($7$) assumes the function is constant between $x = -1$ and $x = 1$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "hard",
    passage: null,
    question_text:
      "The population $P$, in thousands, of a town $t$ years after 2010 is modeled by $P(t) = 18(1.04)^{2t}$. According to this model, by what percent does the town's population increase every $1$ year?",
    options: {
      A: "$2.00\\%$",
      B: "$4.00\\%$",
      C: "$8.00\\%$",
      D: "$8.16\\%$",
    },
    correct_option: "D",
    explanation:
      "Rewrite the exponential term as $(1.04)^{2t} = ((1.04)^2)^t = (1.0816)^t$. Each $1$-year increase in $t$ multiplies the population by $1.0816 = 1 + 0.0816$, which is an $8.16\\%$ annual increase. Choice C ($8.00\\%$) is the common error of multiplying $4\\%$ by $2$ instead of squaring $1.04$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "hard",
    passage: null,
    question_text:
      "The function $f$ is defined by $f(x) = a(x - 3)(x + 5)$, where $a$ is a positive constant. If the function $g$ is defined by $g(x) = f(x - 4)$, what are the $x$-intercepts of the graph of $y = g(x)$ in the $xy$-plane?",
    options: {
      A: "$(-9, 0)$ and $(-1, 0)$",
      B: "$(-5, 0)$ and $(3, 0)$",
      C: "$(-1, 0)$ and $(7, 0)$",
      D: "$(1, 0)$ and $(9, 0)$",
    },
    correct_option: "C",
    explanation:
      "The $x$-intercepts of $f$ are at $x = 3$ and $x = -5$. Because $g(x) = f(x - 4)$ shifts the graph of $f$ horizontally $4$ units to the right, each $x$-intercept increases by $4$: $-5 + 4 = -1$ and $3 + 4 = 7$ (equivalently, $g(x) = a(x - 7)(x + 1)$). Choice A shifts $4$ units to the left instead of to the right.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "hard",
    passage: null,
    question_text:
      "The quadratic function $f$ is defined by $f(x) = x^2 - 8x + k$, where $k$ is a constant. If the minimum value of $f(x)$ is $5$, what is the value of $f(7)$?",
    options: {
      A: "$5$",
      B: "$12$",
      C: "$14$",
      D: "$21$",
    },
    correct_option: "C",
    explanation:
      "The minimum of $f(x) = x^2 - 8x + k$ occurs at $x = -\\frac{-8}{2(1)} = 4$. Since $f(4) = 5$, we have $4^2 - 8(4) + k = 5 \\implies 16 - 32 + k = 5 \\implies k = 21$. Evaluating at $x = 7$ gives $f(7) = 7^2 - 8(7) + 21 = 49 - 56 + 21 = 14$. Choice D ($21$) is the value of $k$ rather than $f(7)$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "hard",
    passage: null,
    question_text:
      "For an exponential function $f(x) = a \\cdot b^x$, where $a$ and $b$ are positive constants, $f(2) = 12$ and $f(5) = 324$. What is the value of $f(1)$?",
    options: {
      A: "$\\frac{4}{3}$",
      B: "$3$",
      C: "$4$",
      D: "$6$",
    },
    correct_option: "C",
    explanation:
      "Divide $f(5)$ by $f(2)$: $\\frac{a b^5}{a b^2} = b^3 = \\frac{324}{12} = 27$, so $b = 3$. Since $f(2) = f(1) \\cdot b$, we have $12 = f(1) \\cdot 3$, which gives $f(1) = 4$. Choice A ($\\frac{4}{3}$) finds $f(0) = a$ instead of $f(1)$, and Choice B ($3$) is the growth base $b$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    difficulty: "hard",
    passage: null,
    question_text:
      "The function $f$ is defined by $f(x) = 2(x + 3)^2 - 10$. For what value of $x$ does the function $g(x) = f(x - 5) + 6$ reach its minimum value?",
    options: {
      A: "$-8$",
      B: "$-4$",
      C: "$2$",
      D: "$8$",
    },
    correct_option: "C",
    explanation:
      "The vertex of $f$ is at $x = -3$. Since $g(x) = f(x - 5) + 6$ shifts the graph $5$ units right and $6$ units up, the minimum of $g$ occurs at $x = -3 + 5 = 2$ (algebraically, $g(x) = 2(x - 2)^2 - 4$). Choice B ($-4$) is the minimum $y$-value of $g$ instead of the $x$-value where it occurs, and Choice A ($-8$) shifts $5$ units left.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "easy",
    passage: null,
    question_text: "What is the positive solution to the equation $x^2 - 5x - 14 = 0$?",
    options: {
      A: "$2$",
      B: "$5$",
      C: "$7$",
      D: "$14$",
    },
    correct_option: "C",
    explanation:
      "Factor the quadratic: $(x - 7)(x + 2) = 0$, which yields $x = 7$ or $x = -2$. The positive solution is $7$. Choice A ($2$) reverses the sign of the negative root $x = -2$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "easy",
    passage: null,
    question_text: "If $\\sqrt{2x + 7} = 5$, what is the value of $x$?",
    options: {
      A: "$-1$",
      B: "$9$",
      C: "$16$",
      D: "$18$",
    },
    correct_option: "B",
    explanation:
      "Square both sides of the equation: $2x + 7 = 25$. Subtract $7$ to get $2x = 18$, so $x = 9$. Checking gives $\\sqrt{2(9) + 7} = \\sqrt{25} = 5$. Choice A ($-1$) forgets to square $5$ ($2x + 7 = 5$), and Choice D ($18$) forgets to divide by $2$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "easy",
    passage: null,
    question_text: "If $\\frac{12}{x - 3} = 4$, what is the value of $x$?",
    options: {
      A: "$0$",
      B: "$3$",
      C: "$6$",
      D: "$15$",
    },
    correct_option: "C",
    explanation:
      "Multiply both sides by $(x - 3)$: $12 = 4(x - 3)$. Dividing by $4$ gives $3 = x - 3$, so $x = 6$. Choice B ($3$) finds $x - 3 = 3$ and stops before adding $3$ (note $x = 3$ would also make the denominator zero).",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "easy",
    passage: null,
    question_text: "If $3^{2x - 1} = 27$, what is the value of $x$?",
    options: {
      A: "$1$",
      B: "$2$",
      C: "$4$",
      D: "$5$",
    },
    correct_option: "B",
    explanation:
      "Write $27$ as $3^3$: $3^{2x - 1} = 3^3$. Equating exponents gives $2x - 1 = 3 \\implies 2x = 4 \\implies x = 2$. Choice C ($4$) stops at $2x = 4$ without dividing by $2$, and Choice D ($5$) solves $2x - 1 = 9$ using $\\frac{27}{3} = 9$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "easy",
    passage: null,
    question_text:
      "What is the sum of all solutions to the equation $(x - 4)^2 = 49$?",
    options: {
      A: "$3$",
      B: "$7$",
      C: "$8$",
      D: "$11$",
    },
    correct_option: "C",
    explanation:
      "Taking the square root of both sides gives $x - 4 = \\pm 7$, so $x = 4 + 7 = 11$ or $x = 4 - 7 = -3$. Their sum is $11 + (-3) = 8$. Choice D ($11$) considers only the positive square root $x - 4 = 7$ and misses $x = -3$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text:
      "The equation $4x^2 - kx + 9 = 0$, where $k$ is a positive constant, has exactly one real solution. What is the value of $k$?",
    options: {
      A: "$6$",
      B: "$12$",
      C: "$36$",
      D: "$144$",
    },
    correct_option: "B",
    explanation:
      "A quadratic equation $ax^2 + bx + c = 0$ has exactly one real solution when its discriminant $b^2 - 4ac = 0$. Here, $(-k)^2 - 4(4)(9) = k^2 - 144 = 0$, so $k^2 = 144$. Because $k > 0$, $k = 12$. Choice D ($144$) forgets to take the square root, and Choice A ($6$) omits the factor of $4$ in $4ac$ ($\\sqrt{4 \\cdot 9} = 6$).",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text:
      "What is the sum of the solutions to the equation $5x^2 + 20x - 8 = 0$?",
    options: {
      A: "$-20$",
      B: "$-4$",
      C: "$-\\frac{8}{5}$",
      D: "$4$",
    },
    correct_option: "B",
    explanation:
      "Since the discriminant $20^2 - 4(5)(-8) = 560 > 0$, the equation has two distinct real solutions. For $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a} = -\\frac{20}{5} = -4$. Choice D ($4$) omits the negative sign, Choice A ($-20$) forgets to divide by $a = 5$, and Choice C ($-\\frac{8}{5}$) computes the product $\\frac{c}{a}$ instead of the sum.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text:
      "What are all real solutions to the equation $\\sqrt{x + 12} = x$?",
    options: {
      A: "$-3$ only",
      B: "$4$ only",
      C: "$-3$ and $4$",
      D: "There are no real solutions.",
    },
    correct_option: "B",
    explanation:
      "Squaring both sides gives $x + 12 = x^2 \\implies x^2 - x - 12 = 0 \\implies (x - 4)(x + 3) = 0$, yielding candidate values $x = 4$ and $x = -3$. Checking in the original equation: $\\sqrt{4 + 12} = 4$ is true, whereas $\\sqrt{-3 + 12} = 3 \\ne -3$, so $x = -3$ is extraneous. Thus $4$ is the only solution. Choice C fails to check for extraneous roots.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text:
      "In the $xy$-plane, the graphs of $y = x^2 - 3x + 7$ and $y = x + 3$ intersect at one point $(x, y)$. What is the value of $y$?",
    options: {
      A: "$2$",
      B: "$3$",
      C: "$5$",
      D: "$7$",
    },
    correct_option: "C",
    explanation:
      "Set the two expressions for $y$ equal: $x^2 - 3x + 7 = x + 3 \\implies x^2 - 4x + 4 = 0 \\implies (x - 2)^2 = 0$, so $x = 2$. Substituting $x = 2$ into $y = x + 3$ gives $y = 2 + 3 = 5$. Choice A ($2$) gives the $x$-coordinate of the intersection point instead of the $y$-coordinate.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text:
      "If $\\frac{3}{x - 2} + \\frac{5}{x + 2} = \\frac{20}{x^2 - 4}$, what is the value of $x$?",
    options: {
      A: "$-2$",
      B: "$2$",
      C: "$3$",
      D: "$5$",
    },
    correct_option: "C",
    explanation:
      "Note that $x^2 - 4 = (x - 2)(x + 2)$, so $x \\ne \\pm 2$. Multiply every term by $(x - 2)(x + 2)$: $3(x + 2) + 5(x - 2) = 20 \\implies 3x + 6 + 5x - 10 = 20 \\implies 8x - 4 = 20 \\implies 8x = 24 \\implies x = 3$. Checking $x = 3$: $\\frac{3}{1} + \\frac{5}{5} = 4 = \\frac{20}{5}$. Choice A ($-2$) and Choice B ($2$) are excluded because they make denominators zero.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text: "If $8^{x + 1} = 4^{2x - 3}$, what is the value of $x$?",
    options: {
      A: "$-3$",
      B: "$4$",
      C: "$9$",
      D: "$12$",
    },
    correct_option: "C",
    explanation:
      "Rewrite both bases as powers of $2$: $(2^3)^{x + 1} = (2^2)^{2x - 3}$, which simplifies to $2^{3x + 3} = 2^{4x - 6}$. Equating the exponents gives $3x + 3 = 4x - 6 \\implies x = 9$. Choice B ($4$) equates the original exponents $x + 1 = 2x - 3$ without converting $8$ and $4$ to the same base.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "medium",
    passage: null,
    question_text:
      "What is the sum of the positive solutions to the equation $x^4 - 13x^2 + 36 = 0$?",
    options: {
      A: "$0$",
      B: "$5$",
      C: "$13$",
      D: "$36$",
    },
    correct_option: "B",
    explanation:
      "Treat the equation as a quadratic in $x^2$: $(x^2 - 9)(x^2 - 4) = 0$. Thus $x^2 = 9$ or $x^2 = 4$, giving solutions $x = -3, -2, 2, 3$. The positive solutions are $2$ and $3$, whose sum is $2 + 3 = 5$. Choice A ($0$) sums all four solutions, and Choice C ($13$) sums the values of $x^2$ ($9 + 4$).",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "hard",
    passage: null,
    question_text:
      "The equation $2x^2 - 8x + k = 0$, where $k$ is a constant, has no real solutions. What is the smallest possible integer value of $k$?",
    options: {
      A: "$7$",
      B: "$8$",
      C: "$9$",
      D: "$16$",
    },
    correct_option: "C",
    explanation:
      "A quadratic has no real solutions when its discriminant $b^2 - 4ac < 0$. Here, $(-8)^2 - 4(2)(k) < 0 \\implies 64 - 8k < 0 \\implies 8k > 64 \\implies k > 8$. The smallest integer strictly greater than $8$ is $9$. Choice B ($8$) makes the discriminant equal to $0$, which gives one real solution rather than none.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "hard",
    passage: null,
    question_text:
      "In the $xy$-plane, the line $y = 4x + k$ intersects the parabola $y = x^2 - 2x + 11$ at exactly one point, where $k$ is a constant. What is the value of $k$?",
    options: {
      A: "$-2$",
      B: "$2$",
      C: "$9$",
      D: "$11$",
    },
    correct_option: "B",
    explanation:
      "Set the equations equal to find intersection points: $x^2 - 2x + 11 = 4x + k \\implies x^2 - 6x + (11 - k) = 0$. For exactly one intersection point, the discriminant must be $0$: $(-6)^2 - 4(1)(11 - k) = 0 \\implies 36 - 44 + 4k = 0 \\implies 4k = 8 \\implies k = 2$. Choice D ($11$) comes from setting $11 - k = 0$ instead of using the discriminant.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "hard",
    passage: null,
    question_text:
      "What is the sum of all real solutions to the equation $\\sqrt{3x + 13} - x = 3$?",
    options: {
      A: "$-4$",
      B: "$-3$",
      C: "$1$",
      D: "$4$",
    },
    correct_option: "C",
    explanation:
      "Isolate the radical to get $\\sqrt{3x + 13} = x + 3$, then square both sides: $3x + 13 = x^2 + 6x + 9 \\implies x^2 + 3x - 4 = 0 \\implies (x + 4)(x - 1) = 0$. Test both candidates in the original equation: for $x = 1$, $\\sqrt{16} - 1 = 4 - 1 = 3$ (valid); for $x = -4$, $\\sqrt{1} - (-4) = 1 + 4 = 5 \\ne 3$ (extraneous). Since $x = 1$ is the only solution, the sum is $1$. Choice B ($-3$) adds the extraneous root $-4$ to $1$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "hard",
    passage: null,
    question_text:
      "What are all real solutions to the equation $\\frac{x}{x - 3} + \\frac{6}{x + 3} = \\frac{18}{x^2 - 9}$?",
    options: {
      A: "$-12$ only",
      B: "$3$ only",
      C: "$-12$ and $3$",
      D: "There are no real solutions.",
    },
    correct_option: "A",
    explanation:
      "Multiply every term by $x^2 - 9 = (x - 3)(x + 3)$ (requiring $x \\ne 3, -3$): $x(x + 3) + 6(x - 3) = 18 \\implies x^2 + 9x - 18 = 18 \\implies x^2 + 9x - 36 = 0 \\implies (x + 12)(x - 3) = 0$. Although $x = 3$ arises from factoring, it makes $x - 3$ and $x^2 - 9$ zero in the original equation and is therefore extraneous. Checking $x = -12$ confirms $\\frac{-12}{-15} + \\frac{6}{-9} = \\frac{4}{5} - \\frac{2}{3} = \\frac{2}{15} = \\frac{18}{135}$. Choice C includes the extraneous root $3$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations",
    difficulty: "hard",
    passage: null,
    question_text:
      "In the quadratic equation $2x^2 + bx + c = 0$, $b$ and $c$ are constants. If the solutions to the equation are $x = 3 + \\sqrt{5}$ and $x = 3 - \\sqrt{5}$, what is the value of $b + c$?",
    options: {
      A: "$-4$",
      B: "$-2$",
      C: "$4$",
      D: "$20$",
    },
    correct_option: "A",
    explanation:
      "The sum of the solutions is $(3 + \\sqrt{5}) + (3 - \\sqrt{5}) = 6$, which equals $-\\frac{b}{2}$, so $b = -12$. The product of the solutions is $(3 + \\sqrt{5})(3 - \\sqrt{5}) = 9 - 5 = 4$, which equals $\\frac{c}{2}$, so $c = 8$. Thus $b + c = -12 + 8 = -4$. Choice B ($-2$) forgets to multiply by the leading coefficient $2$ ($-6 + 4$), and Choice D ($20$) reverses the sign of $b$ ($12 + 8$).",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "easy",
    passage: null,
    question_text:
      "Which expression is equivalent to $(3x^2 - 4x + 7) - (x^2 + 5x - 2)$?",
    options: {
      A: "$2x^2 + x + 5$",
      B: "$2x^2 - 9x + 5$",
      C: "$2x^2 - 9x + 9$",
      D: "$4x^2 + x + 5$",
    },
    correct_option: "C",
    explanation:
      "Distribute the negative sign across the second polynomial: $3x^2 - 4x + 7 - x^2 - 5x + 2$. Combining like terms gives $(3 - 1)x^2 + (-4 - 5)x + (7 + 2) = 2x^2 - 9x + 9$. Choice B ($2x^2 - 9x + 5$) forgets to negate the $-2$ constant term.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "easy",
    passage: null,
    question_text: "Which expression is equivalent to $16x^2 - 49y^2$?",
    options: {
      A: "$(4x - 7y)^2$",
      B: "$(4x - 7y)(4x + 7y)$",
      C: "$(8x - 7y)(8x + 7y)$",
      D: "$(16x - 49y)(16x + 49y)$",
    },
    correct_option: "B",
    explanation:
      "Recognize a difference of squares $a^2 - b^2 = (a - b)(a + b)$ with $a = 4x$ and $b = 7y$, which factors as $(4x - 7y)(4x + 7y)$. Choice A ($(4x - 7y)^2$) expands to $16x^2 - 56xy + 49y^2$, and Choice C divides $16$ by $2$ instead of taking its square root.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "easy",
    passage: null,
    question_text:
      "Which expression is equivalent to $(2x^3 y^2)^3$ for all real numbers $x$ and $y$?",
    options: {
      A: "$2x^9 y^6$",
      B: "$6x^6 y^5$",
      C: "$8x^6 y^5$",
      D: "$8x^9 y^6$",
    },
    correct_option: "D",
    explanation:
      "Apply the power-of-a-product and power-of-a-power rules: $2^3 \\cdot (x^3)^3 \\cdot (y^2)^3 = 8x^{3\\cdot 3}y^{2\\cdot 3} = 8x^9 y^6$. Choice A ($2x^9 y^6$) fails to cube the numerical coefficient $2$, and Choice C ($8x^6 y^5$) adds the exponents instead of multiplying them.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "easy",
    passage: null,
    question_text: "Which expression is equivalent to $(2x - 5)(3x + 4)$?",
    options: {
      A: "$6x^2 - 20$",
      B: "$6x^2 - 7x - 20$",
      C: "$6x^2 + 7x - 20$",
      D: "$6x^2 - 23x - 20$",
    },
    correct_option: "B",
    explanation:
      "Expand using the distributive property: $(2x)(3x) + (2x)(4) - 5(3x) - 5(4) = 6x^2 + 8x - 15x - 20 = 6x^2 - 7x - 20$. Choice A ($6x^2 - 20$) omits the middle linear terms, and Choice C ($6x^2 + 7x - 20$) makes a sign error when combining $8x - 15x$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "easy",
    passage: null,
    question_text: "Which expression is equivalent to $3x^2 - 12x - 36$?",
    options: {
      A: "$3(x - 6)(x + 2)$",
      B: "$3(x + 6)(x - 2)$",
      C: "$3(x - 4)(x + 3)$",
      D: "$(3x - 6)(x + 6)$",
    },
    correct_option: "A",
    explanation:
      "Factor out the greatest common factor of $3$: $3(x^2 - 4x - 12)$. Next find two numbers that multiply to $-12$ and add to $-4$, which are $-6$ and $2$, giving $3(x - 6)(x + 2)$. Choice B reverses the signs of $6$ and $2$, yielding $+12x$ instead of $-12x$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "medium",
    passage: null,
    question_text:
      "For $x > 0$, which expression is equivalent to $\\frac{\\sqrt[3]{x^2} \\cdot x^{1/2}}{x^{-1/6}}$?",
    options: {
      A: "$x^{1/6}$",
      B: "$x$",
      C: "$x^{7/6}$",
      D: "$x^{4/3}$",
    },
    correct_option: "D",
    explanation:
      "Rewrite $\\sqrt[3]{x^2}$ as $x^{2/3}$. Using exponent laws, combine the exponents: $\\frac{2}{3} + \\frac{1}{2} - (-\\frac{1}{6}) = \\frac{4}{6} + \\frac{3}{6} + \\frac{1}{6} = \\frac{8}{6} = \\frac{4}{3}$, giving $x^{4/3}$. Choice B ($x$) subtracts $\\frac{1}{6}$ instead of adding it when moving $x^{-1/6}$ from the denominator.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "medium",
    passage: null,
    question_text:
      "For $x \\ne 3$, which expression is equivalent to $\\frac{2x^2 - 5x - 1}{x - 3}$?",
    options: {
      A: "$2x + 1$",
      B: "$2x + 1 + \\frac{2}{x - 3}$",
      C: "$2x + 1 - \\frac{4}{x - 3}$",
      D: "$2x - 11 + \\frac{32}{x - 3}$",
    },
    correct_option: "B",
    explanation:
      "Use polynomial long division (or rewrite the numerator): $2x(x - 3) = 2x^2 - 6x$, leaving $(2x^2 - 5x - 1) - (2x^2 - 6x) = x - 1$. Next, $1(x - 3) = x - 3$, leaving a remainder of $(x - 1) - (x - 3) = 2$. Thus the quotient is $2x + 1 + \\frac{2}{x - 3}$. Choice C ($-\\frac{4}{x - 3}$) comes from subtracting $-1 - 3 = -4$ instead of $-1 - (-3) = 2$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "medium",
    passage: null,
    question_text:
      "Which expression is equivalent to $x^3 + 3x^2 - 4x - 12$?",
    options: {
      A: "$(x - 2)(x + 2)(x + 3)$",
      B: "$(x - 4)(x + 1)(x + 3)$",
      C: "$(x - 2)^2(x + 3)$",
      D: "$(x^2 + 4)(x - 3)$",
    },
    correct_option: "A",
    explanation:
      "Factor by grouping: $x^2(x + 3) - 4(x + 3) = (x^2 - 4)(x + 3)$. Then factor the difference of squares $x^2 - 4 = (x - 2)(x + 2)$, giving $(x - 2)(x + 2)(x + 3)$. Choice C uses $(x - 2)^2$, which has a constant term of $(-2)^2(3) = 12$ instead of $-12$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "medium",
    passage: null,
    question_text:
      "For $x > 2$, which expression is equivalent to $\\frac{3}{x - 2} - \\frac{2}{x + 1}$?",
    options: {
      A: "$\\frac{1}{(x - 2)(x + 1)}$",
      B: "$\\frac{x - 1}{(x - 2)(x + 1)}$",
      C: "$\\frac{x + 7}{(x - 2)(x + 1)}$",
      D: "$\\frac{x + 7}{2x - 1}$",
    },
    correct_option: "C",
    explanation:
      "Obtain the common denominator $(x - 2)(x + 1)$: $\\frac{3(x + 1) - 2(x - 2)}{(x - 2)(x + 1)} = \\frac{3x + 3 - 2x + 4}{(x - 2)(x + 1)} = \\frac{x + 7}{(x - 2)(x + 1)}$. Choice B ($x - 1$ in the numerator) comes from writing $-2(x - 2)$ as $-2x - 4$ instead of $-2x + 4$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "medium",
    passage: null,
    question_text:
      "Which expression is equivalent to $2x^2 - 12x + 23$?",
    options: {
      A: "$2(x - 3)^2 + 5$",
      B: "$2(x - 3)^2 + 14$",
      C: "$2(x - 3)^2 + 41$",
      D: "$2(x - 6)^2 + 5$",
    },
    correct_option: "A",
    explanation:
      "Complete the square by factoring $2$ out of the $x$-terms: $2(x^2 - 6x) + 23 = 2(x^2 - 6x + 9 - 9) + 23 = 2(x - 3)^2 - 18 + 23 = 2(x - 3)^2 + 5$. Choice B ($+14$) subtracts $9$ instead of $2 \\times 9 = 18$ from $23$, and Choice D fails to divide $-12x$ by $2$ before completing the square.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "medium",
    passage: null,
    question_text:
      "If $(ax + 3)(2x - b) = 8x^2 - 14x - 15$ for all real values of $x$, where $a$ and $b$ are constants, what is the value of $a + b$?",
    options: {
      A: "$-1$",
      B: "$9$",
      C: "$14$",
      D: "$20$",
    },
    correct_option: "B",
    explanation:
      "Expand the left side: $2a x^2 + (6 - ab)x - 3b$. Matching coefficients with $8x^2 - 14x - 15$ gives $2a = 8 \\implies a = 4$ and $-3b = -15 \\implies b = 5$. Checking the middle term: $6 - (4)(5) = 6 - 20 = -14$, which matches. Therefore, $a + b = 4 + 5 = 9$. Choice A ($-1$) comes from a sign error $b = -5$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "hard",
    passage: null,
    question_text:
      "The polynomial $p(x) = x^3 - 4x^2 + kx + 12$, where $k$ is a constant, is divisible by $(x - 3)$. What is the remainder when $p(x)$ is divided by $(x + 2)$?",
    options: {
      A: "$-14$",
      B: "$-10$",
      C: "$-1$",
      D: "$2$",
    },
    correct_option: "B",
    explanation:
      "By the Factor Theorem, divisibility by $(x - 3)$ means $p(3) = 0$: $3^3 - 4(3)^2 + 3k + 12 = 0 \\implies 27 - 36 + 3k + 12 = 0 \\implies 3 + 3k = 0 \\implies k = -1$. Thus $p(x) = x^3 - 4x^2 - x + 12$. By the Remainder Theorem, the remainder when divided by $(x + 2)$ is $p(-2) = (-2)^3 - 4(-2)^2 - (-2) + 12 = -8 - 16 + 2 + 12 = -10$. Choice C ($-1$) gives the value of $k$, and Choice D ($2$) evaluates $p(2)$ instead of $p(-2)$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "hard",
    passage: null,
    question_text:
      "Which expression is equivalent to $27^{2x - 1} \\cdot 9^{1 - 3x}$ for all real values of $x$?",
    options: {
      A: "$\\frac{1}{3}$",
      B: "$3$",
      C: "$3^x$",
      D: "$3^{12x - 5}$",
    },
    correct_option: "A",
    explanation:
      "Express both factors with base $3$: $(3^3)^{2x - 1} \\cdot (3^2)^{1 - 3x} = 3^{6x - 3} \\cdot 3^{2 - 6x}$. Adding the exponents gives $3^{(6x - 3) + (2 - 6x)} = 3^{-1} = \\frac{1}{3}$. Choice B ($3$) swaps the signs of the exponents, and Choice D adds the exponents with wrong signs on $6x$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "hard",
    passage: null,
    question_text:
      "If $x$ and $y$ are nonzero numbers such that $x + y = 7$ and $xy = 9$, what is the value of $\\frac{1}{x^2} + \\frac{1}{y^2}$?",
    options: {
      A: "$\\frac{31}{81}$",
      B: "$\\frac{40}{81}$",
      C: "$\\frac{49}{81}$",
      D: "$\\frac{7}{9}$",
    },
    correct_option: "A",
    explanation:
      "Combine the fractions over a common denominator: $\\frac{1}{x^2} + \\frac{1}{y^2} = \\frac{x^2 + y^2}{x^2 y^2}$. Using the identity $x^2 + y^2 = (x + y)^2 - 2xy$, we obtain $\\frac{7^2 - 2(9)}{9^2} = \\frac{49 - 18}{81} = \\frac{31}{81}$. Choice C ($\\frac{49}{81}$) uses the false identity $x^2 + y^2 = (x + y)^2$, and Choice D ($\\frac{7}{9}$) computes $\\frac{1}{x} + \\frac{1}{y}$ instead.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "hard",
    passage: null,
    question_text:
      "For $x > 4$, which expression is equivalent to $\\frac{\\frac{1}{x - 4} - \\frac{1}{x + 4}}{\\frac{4}{x^2 - 16}}$?",
    options: {
      A: "$0$",
      B: "$2$",
      C: "$2x$",
      D: "$\\frac{2}{x^2 - 16}$",
    },
    correct_option: "B",
    explanation:
      "Combine the numerator over the common denominator $(x - 4)(x + 4) = x^2 - 16$: $\\frac{(x + 4) - (x - 4)}{x^2 - 16} = \\frac{8}{x^2 - 16}$. Dividing by $\\frac{4}{x^2 - 16}$ is equivalent to multiplying by $\\frac{x^2 - 16}{4}$: $\\frac{8}{x^2 - 16} \\cdot \\frac{x^2 - 16}{4} = \\frac{8}{4} = 2$. Choice A ($0$) results from distributing the subtraction incorrectly as $x + 4 - x - 4$.",
  },
  {
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    difficulty: "hard",
    passage: null,
    question_text:
      "When the polynomial $2x^3 + ax^2 - 5x + b$, where $a$ and $b$ are constants, is divided by $(x - 2)$, the remainder is $10$. When it is divided by $(x + 1)$, the remainder is $-8$. What is the value of $b$?",
    options: {
      A: "$-16$",
      B: "$-11$",
      C: "$5$",
      D: "$16$",
    },
    correct_option: "A",
    explanation:
      "Let $P(x) = 2x^3 + ax^2 - 5x + b$. By the Remainder Theorem, $P(2) = 10$ gives $2(8) + 4a - 10 + b = 10 \\implies 4a + b = 4$, and $P(-1) = -8$ gives $2(-1) + a + 5 + b = -8 \\implies a + b = -11$. Subtracting the second equation from the first gives $3a = 15 \\implies a = 5$. Substituting $a = 5$ into $a + b = -11$ yields $b = -16$. Choice B ($-11$) gives $a + b$, and Choice C ($5$) gives $a$.",
  },
];
