import type { WorkedExample } from '../../../../types/course';

export const separableExamples: WorkedExample[] = [
  {
    id: 'separable-ex-1',
    source: 'diff eq 26 27 2.pdf, p. 1',
    problem: 'Solve the differential equation:',
    problemMath: "y' = x(1 + y^2)",
    steps: [
      {
        title: "Rewriting $y'$ and separating variables",
        math: '\\frac{dy}{dx} = x(1 + y^2) \\implies \\frac{dy}{1 + y^2} = x\\,dx',
        explanation:
          'The factor $1 + y^2$ is strictly positive for every real $y$, so dividing by it is safe and no solutions are lost.',
      },
      {
        title: 'Integrating both sides',
        math: '\\int \\frac{dy}{1 + y^2} = \\int x\\,dx \\implies \\arctan y = \\frac{x^2}{2} + C',
        explanation:
          'The left-hand side is the standard arctangent integral; the right-hand side is a power function.',
      },
      {
        title: 'Solving for $y$',
        math: 'y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)',
        explanation:
          'Apply the tangent function to both sides (on the domain where $-\\frac{\\pi}{2} < \\frac{x^2}{2}+C < \\frac{\\pi}{2}$).',
      },
    ],
    answerMath: 'y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)',
  },
  {
    id: 'separable-ex-2',
    source: 'diff eq 26 27 2.pdf, p. 2 (Problem)',
    problem: 'Find all solutions of the equation:',
    problemMath: "y' = 2xy^2",
    steps: [
      {
        title: 'Checking for a singular solution',
        math: 'y^2 = 0 \\implies y = 0',
        explanation:
          'Before dividing by $y^2$, check $y \\equiv 0$: substitution yields $0 = 2x\\cdot 0 = 0$, so $y = 0$ is a solution.',
      },
      {
        title: 'Separating variables ($y \\neq 0$) and integrating',
        math: '\\frac{dy}{y^2} = 2x\\,dx \\implies -\\frac{1}{y} = x^2 + C \\implies y = -\\frac{1}{x^2 + C}',
        explanation: 'Integrate both sides and solve for $y$.',
      },
    ],
    answerMath: 'y = -\\frac{1}{x^2 + C}, \\qquad y = 0',
    note: 'The solution $y = 0$ cannot be recovered from the main formula for any finite $C$ — it is a lost (singular) solution.',
  },
  {
    id: 'separable-ex-3',
    source: 'diff eq 26 27 2.pdf, p. 2 (Example)',
    problem: 'Solve the differential equation:',
    problemMath: '(x - 4)y^4\\,dx - x^3(y^2 - 3)\\,dy = 0',
    steps: [
      {
        title: 'Separating variables',
        math: '\\frac{x - 4}{x^3}\\,dx = \\frac{y^2 - 3}{y^4}\\,dy \\qquad (x \\neq 0,\\; y \\neq 0)',
        explanation: 'Divide by $x^3 y^4$. Note the constant solution $y = 0$ (and $x = 0$) separately.',
      },
      {
        title: 'Dividing term by term and integrating',
        math: '\\int \\left(x^{-2} - 4x^{-3}\\right)dx = \\int \\left(y^{-2} - 3y^{-4}\\right)dy',
        explanation: 'Split the fractions into simple power terms.',
      },
      {
        title: 'Evaluating the integrals',
        math: '-\\frac{1}{x} + \\frac{2}{x^2} = -\\frac{1}{y} + \\frac{1}{y^3} + C',
        explanation: 'Collect all terms involving $x$ and $y$ on one side.',
      },
    ],
    answerMath: '-\\frac{1}{x} + \\frac{2}{x^2} + \\frac{1}{y} - \\frac{1}{y^3} = C \\quad (\\text{and } y = 0)',
  },
  {
    id: 'separable-ex-4',
    source: 'diff eq 26 27 2.pdf, p. 3 (Example 1)',
    problem: 'Solve the differential equation:',
    problemMath: '(1 + y^2)\\,dx + (1 + x^2)\\,dy = 0',
    steps: [
      {
        title: 'Separating variables',
        math: '\\frac{dx}{1 + x^2} + \\frac{dy}{1 + y^2} = 0',
        explanation: 'Divide both sides by $(1 + x^2)(1 + y^2) > 0$ — no solutions are lost.',
      },
      {
        title: 'Integrating',
        math: '\\arctan x + \\arctan y = C',
        explanation: 'Optionally, take $\\tan$ of both sides to get $\\frac{x + y}{1 - xy} = \\tilde{C}$.',
      },
    ],
    answerMath: '\\arctan x + \\arctan y = C \\quad \\left(\\text{or } \\frac{x + y}{1 - xy} = c\\right)',
  },
  {
    id: 'separable-ex-5',
    source: 'diff eq 26 27 2.pdf, p. 3 (Example 2)',
    problem: 'Solve the differential equation ($x \\neq 3$):',
    problemMath: "y' = -\\frac{y}{x - 3} \\quad (x \\neq 3)",
    steps: [
      {
        title: 'Separating variables',
        math: '\\frac{dy}{y} = -\\frac{dx}{x - 3} \\quad (y \\neq 0)',
        explanation: 'Check $y = 0$: it is a solution (absorbed into the answer when $C = 0$).',
      },
      {
        title: 'Integrating and exponentiating',
        math: '\\ln|y| = -\\ln|x - 3| + C_1 \\implies \\ln|y(x - 3)| = C_1 \\implies y = \\frac{C}{x - 3}',
        explanation: 'Combine the logarithms and redefine $C = \\pm e^{C_1}$, allowing $C = 0$.',
      },
    ],
    answerMath: 'y = \\frac{C}{x - 3}',
  },
  {
    id: 'separable-ex-6',
    source: 'diff eq 26 27 2.pdf, p. 4 (Example 1)',
    problem: 'Solve the differential equation:',
    problemMath: '\\frac{dy}{dx} = (x - 2)^2(y - 3)',
    steps: [
      {
        title: 'Separating variables',
        math: '\\frac{dy}{y - 3} = (x - 2)^2\\,dx \\quad (y \\neq 3)',
        explanation: 'The special case $y = 3$ satisfies the DE and will be included later at $C = 0$.',
      },
      {
        title: 'Integrating and solving for $y$',
        math: '\\ln|y - 3| = \\frac{(x - 2)^3}{3} + C_1 \\implies y = 3 + C e^{(x - 2)^3 / 3}',
        explanation: 'Exponentiate and set $C = \\pm e^{C_1}$ (including $C = 0$ for $y = 3$).',
      },
    ],
    answerMath: 'y = 3 + C e^{(x - 2)^3 / 3}',
  },
  {
    id: 'separable-ex-7',
    source: 'diff eq 26 27 2.pdf, p. 4 (Example 2 — IVP)',
    problem: 'Solve the initial-value problem:',
    problemMath: '\\cos x\\, e^{\\sin x - \\cos y}\\,dx - \\sin y\\,dy = 0, \\qquad y(0) = 0',
    steps: [
      {
        title: 'Separating variables using the exponential law',
        math: '\\cos x\\, e^{\\sin x}\\,dx = \\sin y\\, e^{\\cos y}\\,dy',
        explanation: 'Write $e^{\\sin x - \\cos y} = e^{\\sin x} e^{-\\cos y}$ and multiply through by $e^{\\cos y}$.',
      },
      {
        title: 'Integrating with substitutions $u = \\sin x$ and $v = \\cos y$',
        math: '\\int e^{\\sin x}\\cos x\\,dx = \\int e^{\\cos y}\\sin y\\,dy \\implies e^{\\sin x} = -e^{\\cos y} + C',
        explanation: 'Since $d(\\sin x) = \\cos x\\,dx$ and $d(\\cos y) = -\\sin y\\,dy$, we get $e^{\\sin x} + e^{\\cos y} = C$.',
      },
      {
        title: 'Finding $C$ from $y(0) = 0$',
        math: 'e^{\\sin 0} + e^{\\cos 0} = C \\implies e^0 + e^1 = C \\implies C = 1 + e',
        explanation: 'Substitute $x = 0, y = 0$ and write the particular solution.',
      },
    ],
    answerMath: 'e^{\\sin x} + e^{\\cos y} = 1 + e',
    note: 'Check by differentiating: $e^{\\sin x}\\cos x\\,dx - e^{\\cos y}\\sin y\\,dy = 0 \\iff \\cos x\\,e^{\\sin x - \\cos y}\\,dx - \\sin y\\,dy = 0$.',
  },
  {
    id: 'separable-ex-8',
    source: 'diff eq 26 27 2.pdf, p. 5 (Example 1 and Exercise 2)',
    problem: 'Solve the differential equation:',
    problemMath: '(1 + x)\\,dy - y\\,dx = 0',
    steps: [
      {
        title: 'Separating variables',
        math: '\\frac{dy}{y} = \\frac{dx}{1 + x} \\quad (x \\neq -1,\\; y \\neq 0)',
        explanation: 'Move $y\\,dx$ to the right-hand side and divide by $y(1+x)$. The solution $y = 0$ is included at $C = 0$.',
      },
      {
        title: 'Integrating and exponentiating',
        math: '\\ln|y| = \\ln|1 + x| + C_1 \\implies y = C(1 + x)',
        explanation: 'Set $C = \\pm e^{C_1}$ (including $C = 0$).',
      },
    ],
    answerMath: 'y = C(1 + x)',
  },
  {
    id: 'separable-ex-9',
    source: 'diff eq 26 27 2.pdf, p. 5 (Example 2 — IVP)',
    problem: 'Solve the initial-value problem:',
    problemMath: '\\frac{dy}{dx} = -\\frac{x}{y}, \\qquad y(4) = -3',
    steps: [
      {
        title: 'Separating variables and integrating',
        math: 'y\\,dy = -x\\,dx \\implies \\frac{y^2}{2} = -\\frac{x^2}{2} + C_1 \\implies x^2 + y^2 = C',
        explanation: 'We obtain a family of circles centered at the origin.',
      },
      {
        title: 'Applying $y(4) = -3$ and choosing the branch sign',
        math: '4^2 + (-3)^2 = C \\implies C = 25 \\implies y = -\\sqrt{25 - x^2}',
        explanation: 'Since $y(4) = -3 < 0$, choose the lower semicircle (minus sign before the square root) on the interval $(-5, 5)$.',
      },
    ],
    answerMath: 'y = -\\sqrt{25 - x^2} \\quad (-5 < x < 5)',
  },
  {
    id: 'separable-ex-10',
    source: 'diff eq 26 27 2.pdf, p. 5 (Exercise 1)',
    problem: 'Solve the exercise:',
    problemMath: "y' = \\frac{1}{2}x(1 - y^2)",
    steps: [
      {
        title: 'Checking constant solutions and separating variables',
        math: '\\frac{dy}{1 - y^2} = \\frac{x}{2}\\,dx \\qquad (y \\neq \\pm 1)',
        explanation: 'At $y = 1$ and $y = -1$, both sides equal $0$ — these are constant solutions.',
      },
      {
        title: 'Partial fractions and integration',
        math: '\\frac{1}{2}\\int \\left(\\frac{1}{1+y} + \\frac{1}{1-y}\\right)dy = \\frac{x^2}{4} + C_1 \\implies \\ln\\left|\\frac{1+y}{1-y}\\right| = \\frac{x^2}{2} + C',
        explanation: 'Multiply both sides by $2$ and combine the logarithms ($C = 2C_1$).',
      },
      {
        title: 'Explicit form (via exponential)',
        math: '\\frac{1+y}{1-y} = K e^{x^2/2} \\implies y = \\frac{K e^{x^2/2} - 1}{K e^{x^2/2} + 1}',
        explanation: 'When $K = 0$ we get $y = -1$; also list $y = 1$ separately.',
      },
    ],
    answerMath: '\\ln\\left|\\frac{1+y}{1-y}\\right| = \\frac{x^2}{2} + C, \\quad y = \\pm 1',
  },
];

export const exactExamples: WorkedExample[] = [
  {
    id: 'exact-ex-1',
    source: 'diff eq 26 27 2.pdf, p. 9',
    problem: 'Solve the differential equation:',
    problemMath: '(3x^2 + 4xy)\\,dx + (2x^2 + 2y)\\,dy = 0',
    steps: [
      {
        title: 'Checking exactness',
        math: 'M_y = \\frac{\\partial}{\\partial y}(3x^2 + 4xy) = 4x, \\quad N_x = \\frac{\\partial}{\\partial x}(2x^2 + 2y) = 4x',
        explanation: 'We have $M_y = N_x = 4x$, so the equation is exact.',
      },
      {
        title: 'Integrating $M$ with respect to $x$',
        math: 'F(x,y) = \\int (3x^2 + 4xy)\\,dx + g(y) = x^3 + 2x^2y + g(y)',
        explanation:
          'Treat $y$ as a constant and add an arbitrary function $g(y)$ instead of a constant.',
      },
      {
        title: 'Finding $g(y)$ via $F_y = N$',
        math: "F_y = 2x^2 + g'(y) = 2x^2 + 2y \\implies g'(y) = 2y \\implies g(y) = y^2",
        explanation:
          "The $2x^2$ terms cancel, leaving $g'(y) = 2y$, so $g(y) = y^2$ (the constant of integration is absorbed into $C$).",
      },
    ],
    answerMath: 'x^3 + 2x^2y + y^2 = C',
  },
  {
    id: 'exact-ex-2',
    source: 'diff eq 26 27 2.pdf, p. 7',
    problem: 'Show that the equation is **not** exact on any open rectangle:',
    problemMath: '3x^2 y\\,dx + 4x^3\\,dy = 0',
    steps: [
      {
        title: 'Computing the partial derivatives $M_y$ and $N_x$',
        math: 'M_y = \\frac{\\partial}{\\partial y}(3x^2 y) = 3x^2, \\qquad N_x = \\frac{\\partial}{\\partial x}(4x^3) = 12x^2',
        explanation: 'Identify $M = 3x^2 y$ and $N = 4x^3$ and cross-differentiate.',
      },
      {
        title: 'Comparing',
        math: 'M_y = 3x^2 \\neq 12x^2 = N_x \\quad (\\text{for } x \\neq 0)',
        explanation:
          'Every open rectangle contains points with $x \\neq 0$, where the exactness condition $M_y = N_x$ fails.',
      },
    ],
    answerMath: 'M_y = 3x^2 \\neq 12x^2 = N_x \\implies \\text{the equation is not exact}',
    note: 'Notice that this equation is easily solved by separation of variables: $\\frac{3}{x}dx + \\frac{4}{y}dy = 0 \\implies x^3 y^4 = C$.',
  },
  {
    id: 'exact-ex-3',
    source: 'diff eq 26 27 2.pdf, p. 10',
    problem: 'Solve the differential equation:',
    problemMath: '(3x^2 y + 2xy)\\,dx + (x^3 + x^2 + 2y)\\,dy = 0',
    steps: [
      {
        title: 'Checking exactness',
        math: 'M_y = 3x^2 + 2x, \\qquad N_x = 3x^2 + 2x',
        explanation: 'The condition $M_y = N_x$ holds everywhere on $\\mathbb{R}^2$.',
      },
      {
        title: 'Integrating $M$ with respect to $x$',
        math: 'F(x,y) = \\int (3x^2 y + 2xy)\\,dx + g(y) = x^3 y + x^2 y + g(y)',
        explanation: 'Integrate with respect to $x$ holding $y$ fixed.',
      },
      {
        title: 'Finding $g(y)$',
        math: "F_y = x^3 + x^2 + g'(y) = x^3 + x^2 + 2y \\implies g'(y) = 2y \\implies g(y) = y^2",
        explanation: 'All terms involving $x$ cancel out.',
      },
    ],
    answerMath: 'x^3 y + x^2 y + y^2 = C',
  },
  {
    id: 'exact-ex-4',
    source: 'diff eq 26 27 2.pdf, p. 11 (Example 1)',
    problem: 'Solve the differential equation:',
    problemMath: '(2xy + 3y^3)\\,dx + (x^2 + 9xy^2)\\,dy = 0',
    steps: [
      {
        title: 'Checking exactness',
        math: 'M_y = 2x + 9y^2, \\qquad N_x = 2x + 9y^2',
        explanation: 'The partial derivatives match — the equation is exact.',
      },
      {
        title: 'Recovering the potential $F(x,y)$',
        math: 'F(x,y) = \\int (2xy + 3y^3)\\,dx + g(y) = x^2 y + 3xy^3 + g(y)',
        explanation: "Differentiate with respect to $y$: $F_y = x^2 + 9xy^2 + g'(y) = N(x,y) \\implies g'(y) = 0$.",
      },
    ],
    answerMath: 'x^2 y + 3xy^3 = C',
  },
  {
    id: 'exact-ex-5',
    source: 'diff eq 26 27 2.pdf, p. 11 (Example 2) and p. 13',
    problem: 'Solve the differential equation:',
    problemMath: '(1 + x^2)\\,dy + (2xy - \\tan x)\\,dx = 0',
    steps: [
      {
        title: 'Checking exactness (watch the order of $dx$ and $dy$!)',
        math: 'M = 2xy - \\tan x,\\; N = 1 + x^2 \\implies M_y = 2x = N_x',
        explanation: 'Be careful not to swap $M$ (with $dx$) and $N$ (with $dy$). The equation is exact.',
      },
      {
        title: 'Integrating $N$ with respect to $y$',
        math: 'F(x,y) = \\int (1 + x^2)\\,dy + h(x) = y(1 + x^2) + h(x)',
        explanation: 'Here it is simpler to integrate $N$ with respect to $y$ first.',
      },
      {
        title: 'Finding $h(x)$ from $F_x = M$',
        math: "F_x = 2xy + h'(x) = 2xy - \\tan x \\implies h'(x) = -\\tan x \\implies h(x) = \\ln|\\cos x|",
        explanation: 'Recall: $\\int (-\\tan x)\\,dx = \\int \\frac{-\\sin x}{\\cos x}\\,dx = \\ln|\\cos x|$.',
      },
    ],
    answerMath: 'y(1 + x^2) + \\ln|\\cos x| = C',
  },
  {
    id: 'exact-ex-6',
    source: 'diff eq 26 27 2.pdf, p. 12',
    problem: 'Solve the differential equation:',
    problemMath: '(e^x \\sin y - 2y\\sin x)\\,dx + (e^x \\cos y + 2\\cos x)\\,dy = 0',
    steps: [
      {
        title: 'Checking exactness',
        math: 'M_y = e^x \\cos y - 2\\sin x, \\qquad N_x = e^x \\cos y - 2\\sin x',
        explanation: 'We have $M_y = N_x$, so the equation is exact.',
      },
      {
        title: 'Integrating $M$ with respect to $x$',
        math: 'F(x,y) = \\int (e^x \\sin y - 2y\\sin x)\\,dx + g(y) = e^x \\sin y + 2y\\cos x + g(y)',
        explanation: 'The integral of $-\\sin x$ is $+\\cos x$.',
      },
      {
        title: 'Finding $g(y)$',
        math: "F_y = e^x \\cos y + 2\\cos x + g'(y) = N(x,y) \\implies g'(y) = 0",
        explanation: 'There are no extra terms depending solely on $y$.',
      },
    ],
    answerMath: 'e^x \\sin y + 2y\\cos x = C',
  },
];

export const integratingFactorExamples: WorkedExample[] = [
  {
    id: 'integrating-factor-ex-1',
    source: 'diff eq 26 27 2.pdf, p. 15–16',
    problem: 'Find an integrating factor and solve the equation:',
    problemMath: '(x^2 + y^2 + x)\\,dx + xy\\,dy = 0',
    steps: [
      {
        title: 'Checking exactness',
        math: 'M_y = 2y, \\quad N_x = y \\implies M_y \\neq N_x',
        explanation: 'The equation is not exact, so we look for an integrating factor.',
      },
      {
        title: 'Finding $\\lambda(x)$',
        math: '\\frac{M_y - N_x}{N} = \\frac{2y - y}{xy} = \\frac{1}{x} \\implies \\lambda(x) = e^{\\int \\frac{1}{x}\\,dx} = e^{\\ln|x|} = x',
        explanation: 'The ratio depends only on $x$, so we take the integrating factor $\\lambda(x) = x$.',
      },
      {
        title: 'Multiplying through and checking',
        math: '(x^3 + xy^2 + x^2)\\,dx + x^2y\\,dy = 0',
        explanation:
          'Check: $(\\lambda M)_y = 2xy$ and $(\\lambda N)_x = 2xy$ — the equation is now exact!',
      },
      {
        title: 'Recovering the potential $F(x,y)$',
        math: 'F(x,y) = \\int (x^3 + xy^2 + x^2)\\,dx + g(y) = \\frac{x^4}{4} + \\frac{x^2y^2}{2} + \\frac{x^3}{3} + g(y)',
        explanation:
          "Differentiate with respect to $y$: $F_y = x^2y + g'(y) = x^2y \\implies g'(y) = 0 \\implies g(y) = \\text{const}$.",
      },
    ],
    answerMath: '\\frac{x^4}{4} + \\frac{x^3}{3} + \\frac{x^2y^2}{2} = C',
  },
  {
    id: 'integrating-factor-ex-2',
    source: 'diff eq 26 27 2.pdf, p. 14',
    problem: 'Show that $\\lambda = xy^2$ is an integrating factor for the equation ($y \\neq 0$), and solve it:',
    problemMath: '(2y - 6x)\\,dx + (3x - 4x^2 y^{-1})\\,dy = 0',
    steps: [
      {
        title: 'Multiplying by $\\lambda = xy^2$',
        math: '(2xy^3 - 6x^2 y^2)\\,dx + (3x^2 y^2 - 4x^3 y)\\,dy = 0',
        explanation: 'Notice that the original equation is not exact: $M_y = 2 \\neq 3 - 8xy^{-1} = N_x$.',
      },
      {
        title: 'Checking exactness of the new equation',
        math: '(\\lambda M)_y = 6xy^2 - 12x^2 y, \\qquad (\\lambda N)_x = 6xy^2 - 12x^2 y',
        explanation: 'The derivatives match — $\\lambda = xy^2$ is indeed an integrating factor.',
      },
      {
        title: 'Finding the potential $F(x,y)$',
        math: 'F(x,y) = \\int (2xy^3 - 6x^2 y^2)\\,dx + g(y) = x^2 y^3 - 2x^3 y^2 + g(y)',
        explanation: "Check with respect to $y$: $F_y = 3x^2 y^2 - 4x^3 y + g'(y) = \\lambda N \\implies g'(y) = 0$.",
      },
    ],
    answerMath: 'x^2 y^3 - 2x^3 y^2 = C',
  },
  {
    id: 'integrating-factor-ex-3',
    source: 'diff eq 26 27 2.pdf, p. 15 (Örnek 2)',
    problem: 'Find an integrating factor and solve the equation:',
    problemMath: '(2x - 3)y\\,dx + (y^2 - x^2 + 3x)\\,dy = 0',
    steps: [
      {
        title: 'Finding $\\lambda(y)$',
        math: 'M_y = 2x - 3, \\quad N_x = -2x + 3 \\implies \\frac{M_y - N_x}{-M} = \\frac{2(2x - 3)}{-(2x - 3)y} = -\\frac{2}{y}',
        explanation: 'The ratio depends only on $y$, so $\\lambda(y) = e^{\\int -\\frac{2}{y}\\,dy} = y^{-2}$.',
      },
      {
        title: 'Multiplying by $y^{-2}$ and checking',
        math: '\\frac{2x - 3}{y}\\,dx + \\left(1 + \\frac{-x^2 + 3x}{y^2}\\right)dy = 0',
        explanation: 'Check exactness: $(\\lambda M)_y = -\\frac{2x-3}{y^2} = (\\lambda N)_x$.',
      },
      {
        title: 'Recovering the potential',
        math: 'F(x,y) = \\int \\frac{2x - 3}{y}\\,dx + g(y) = \\frac{x^2 - 3x}{y} + g(y)',
        explanation: "From $F_y = -\\frac{x^2-3x}{y^2} + g'(y) = 1 + \\frac{-x^2+3x}{y^2}$, we find $g'(y) = 1 \\implies g(y) = y$.",
      },
    ],
    answerMath: '\\frac{x^2 - 3x}{y} + y = C',
  },
  {
    id: 'integrating-factor-ex-4',
    source: 'diff eq 26 27 2.pdf, p. 17 and p. 20 (Exercise 2)',
    problem: 'Find an integrating factor and solve the equation:',
    problemMath: '(2xy^3 - 2x^3 y^3 - 4xy^2 + 2x)\\,dx + (3x^2 y^2 + 4y)\\,dy = 0',
    steps: [
      {
        title: 'Checking exactness and computing $\\lambda(x)$',
        math: 'M_y = 6xy^2 - 6x^3 y^2 - 8xy, \\qquad N_x = 6xy^2',
        explanation: 'Compute the difference: $M_y - N_x = -6x^3 y^2 - 8xy = -2x(3x^2 y^2 + 4y) = -2xN$.',
      },
      {
        title: 'Integrating factor',
        math: '\\frac{M_y - N_x}{N} = -2x \\implies \\lambda(x) = e^{\\int -2x\\,dx} = e^{-x^2}',
        explanation: 'The factor depends only on $x$.',
      },
      {
        title: 'Integrating $(\\lambda N)$ with respect to $y$',
        math: 'F(x,y) = \\int e^{-x^2}(3x^2 y^2 + 4y)\\,dy + h(x) = e^{-x^2}(x^2 y^3 + 2y^2) + h(x)',
        explanation: 'It is much simpler to integrate with respect to $y$ here!',
      },
      {
        title: 'Finding $h(x)$ from $F_x = \\lambda M$',
        math: "F_x = e^{-x^2}(2xy^3 - 2x^3 y^3 - 4xy^2) + h'(x) = \\lambda M \\implies h'(x) = 2x e^{-x^2} \\implies h(x) = -e^{-x^2}",
        explanation: 'Substitute $h(x) = -e^{-x^2}$ into $F(x,y) = C$.',
      },
    ],
    answerMath: 'e^{-x^2}(x^2 y^3 + 2y^2 - 1) = C',
  },
  {
    id: 'integrating-factor-ex-5',
    source: 'diff eq 26 27 2.pdf, p. 18',
    problem: 'Find an integrating factor and solve the equation:',
    problemMath: '2xy^3\\,dx + (3x^2 y^2 + x^2 y^3 + 1)\\,dy = 0',
    steps: [
      {
        title: 'Computing $\\lambda(y)$',
        math: 'M_y = 6xy^2, \\quad N_x = 6xy^2 + 2xy^3 \\implies \\frac{M_y - N_x}{-M} = \\frac{-2xy^3}{-2xy^3} = 1',
        explanation: 'The ratio is the constant $1$ (a function of $y$ alone), so $\\lambda(y) = e^{\\int 1\\,dy} = e^y$.',
      },
      {
        title: 'Integrating $(\\lambda M)$ with respect to $x$',
        math: 'F(x,y) = \\int 2xy^3 e^y\\,dx + g(y) = x^2 y^3 e^y + g(y)',
        explanation: 'The equation $e^y(2xy^3)dx + e^y(3x^2y^2 + x^2y^3 + 1)dy = 0$ is exact.',
      },
      {
        title: 'Finding $g(y)$ from $F_y = \\lambda N$',
        math: "F_y = e^y(3x^2 y^2 + x^2 y^3) + g'(y) = e^y(3x^2 y^2 + x^2 y^3 + 1) \\implies g'(y) = e^y \\implies g(y) = e^y",
        explanation: 'We get $g(y) = e^y$ and assemble $F(x,y) = C$.',
      },
    ],
    answerMath: 'e^y(x^2 y^3 + 1) = C',
  },
  {
    id: 'integrating-factor-ex-6',
    source: 'diff eq 26 27 2.pdf, p. 19 (Örnek) and p. 20 (Exercise 1)',
    problem: 'Solve the differential equation:',
    problemMath: '(2xy^2 - 3y^3)\\,dx + (7 - 3xy^2)\\,dy = 0',
    steps: [
      {
        title: 'Computing $\\lambda(y)$',
        math: 'M_y = 4xy - 9y^2, \\quad N_x = -3y^2 \\implies M_y - N_x = 4xy - 6y^2 = 2y(2x - 3y)',
        explanation: 'Divide by $-M = -y^2(2x - 3y)$: $\\frac{M_y - N_x}{-M} = -\\frac{2}{y} \\implies \\lambda(y) = y^{-2}$.',
      },
      {
        title: 'Multiplying by $y^{-2}$',
        math: '(2x - 3y)\\,dx + \\left(\\frac{7}{y^2} - 3x\\right)dy = 0',
        explanation: 'Check: $(\\lambda M)_y = -3 = (\\lambda N)_x$ — exact!',
      },
      {
        title: 'Recovering the potential',
        math: 'F(x,y) = \\int (2x - 3y)\\,dx + g(y) = x^2 - 3xy + g(y)',
        explanation: "From $F_y = -3x + g'(y) = \\frac{7}{y^2} - 3x$, we obtain $g'(y) = \\frac{7}{y^2} \\implies g(y) = -\\frac{7}{y}$.",
      },
    ],
    answerMath: 'x^2 - 3xy - \\frac{7}{y} = C',
  },
];
