import type { WorkedExample } from '../../../../types/course';

export const linearFirstOrderExamples: WorkedExample[] = [
  {
    id: 'linear-first-order-ex-1',
    source: 'diff eq 26 27 3.pdf, p. 2 (Example 2)',
    problem: 'Find the general solution of the equation ($x \\neq 0$):',
    problemMath: "x\\frac{dy}{dx} + 2y = x^2",
    steps: [
      {
        title: 'Converting to standard form',
        math: "y' + \\frac{2}{x}y = x \\implies p(x) = \\frac{2}{x}, \\quad q(x) = x",
        explanation: 'Divide both sides of the equation by $x$.',
      },
      {
        title: 'Integrating factor',
        math: '\\lambda(x) = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln|x|} = x^2',
        explanation: 'Compute $\\lambda(x)$ using properties of logarithms.',
      },
      {
        title: 'Collapsing the derivative and integrating',
        math: "(x^2 y)' = x^2 \\cdot x = x^3 \\implies x^2 y = \\int x^3\\,dx + C = \\frac{x^4}{4} + C",
        explanation: 'Multiply the standard-form equation by $x^2$ and integrate both sides.',
      },
      {
        title: 'Solving for $y$',
        math: 'y = \\frac{x^2}{4} + \\frac{C}{x^2}',
        explanation: 'Divide both sides by $x^2$ (do not forget to divide the constant $C$ as well!).',
      },
    ],
    answerMath: 'y = \\frac{x^2}{4} + \\frac{C}{x^2}',
  },
  {
    id: 'linear-first-order-ex-2',
    source: 'diff eq 26 27 3.pdf, p. 2 (Example 1)',
    problem: 'Solve the linear differential equation:',
    problemMath: "y' + xy = x",
    steps: [
      {
        title: 'Integrating factor',
        math: '\\lambda(x) = e^{\\int x\\,dx} = e^{x^2 / 2}',
        explanation: 'The equation is already in standard form with $p(x) = x$ and $q(x) = x$.',
      },
      {
        title: 'Integrating',
        math: "\\left(e^{x^2/2} y\\right)' = x e^{x^2/2} \\implies e^{x^2/2} y = \\int x e^{x^2/2}\\,dx + C = e^{x^2/2} + C",
        explanation: 'Use the substitution $u = x^2/2 \\Rightarrow du = x\\,dx$.',
      },
      {
        title: 'Solving for $y$',
        math: 'y = 1 + C e^{-x^2/2}',
        explanation: 'Divide both sides by $e^{x^2/2}$.',
      },
    ],
    answerMath: 'y = 1 + C e^{-x^2/2}',
  },
  {
    id: 'linear-first-order-ex-3',
    source: 'diff eq 26 27 3.pdf, p. 3 (Example 1 — IVP)',
    problem: 'Solve the initial-value problem:',
    problemMath: "xy' + 3y = 2x^5, \\qquad y(2) = 1",
    steps: [
      {
        title: 'Standard form and integrating factor $\\lambda(x)$',
        math: "y' + \\frac{3}{x}y = 2x^4 \\implies \\lambda(x) = e^{\\int \\frac{3}{x}\\,dx} = x^3",
        explanation: 'Divide the equation by $x$ ($x > 0$ near $x = 2$).',
      },
      {
        title: 'Integrating',
        math: "(x^3 y)' = 2x^7 \\implies x^3 y = \\frac{x^8}{4} + C \\implies y = \\frac{x^5}{4} + \\frac{C}{x^3}",
        explanation: 'Multiply by $x^3$, integrate, and divide back by $x^3$.',
      },
      {
        title: 'Finding $C$ from $y(2) = 1$',
        math: '1 = \\frac{2^5}{4} + \\frac{C}{2^3} = 8 + \\frac{C}{8} \\implies C = -56',
        explanation: 'Substitute $x = 2, y = 1$.',
      },
    ],
    answerMath: 'y = \\frac{x^5}{4} - \\frac{56}{x^3}',
    note: 'Check: $y(2) = 8 - 7 = 1$.',
  },
  {
    id: 'linear-first-order-ex-4',
    source: 'diff eq 26 27 3.pdf, p. 3 (Example 2)',
    problem: 'Solve the differential equation ($x \\neq 0$):',
    problemMath: "\\frac{dy}{dx} + \\left(\\frac{2x + 1}{x}\\right)y = e^{-2x}",
    steps: [
      {
        title: 'Integrating factor',
        math: '\\lambda(x) = e^{\\int \\left(2 + \\frac{1}{x}\\right)dx} = e^{2x + \\ln|x|} = x e^{2x}',
        explanation: 'Split $\\frac{2x+1}{x} = 2 + \\frac{1}{x}$ and simplify the exponential.',
      },
      {
        title: 'Integrating',
        math: "(x e^{2x} y)' = x e^{2x} \\cdot e^{-2x} = x \\implies x e^{2x} y = \\frac{x^2}{2} + C",
        explanation: 'The exponentials $e^{2x}$ and $e^{-2x}$ cancel neatly!',
      },
      {
        title: 'Solving for $y$',
        math: 'y = \\left(\\frac{x}{2} + \\frac{C}{x}\\right)e^{-2x}',
        explanation: 'Divide both sides by $x e^{2x}$.',
      },
    ],
    answerMath: 'y = \\left(\\frac{x}{2} + \\frac{C}{x}\\right)e^{-2x}',
  },
  {
    id: 'linear-first-order-ex-5',
    source: 'diff eq 26 27 3.pdf, p. 4',
    problem: 'Solve the equation as a first-order linear DE:',
    problemMath: '(1 + x^2)\\,dy + (2xy - \\tan x)\\,dx = 0',
    steps: [
      {
        title: 'Converting to standard form',
        math: "y' + \\frac{2x}{1 + x^2}y = \\frac{\\tan x}{1 + x^2}",
        explanation: 'Divide by $(1+x^2)dx$ and move $\\frac{\\tan x}{1+x^2}$ to the right-hand side.',
      },
      {
        title: 'Integrating factor and integration',
        math: "\\lambda = e^{\\int \\frac{2x}{1+x^2}\\,dx} = 1 + x^2 \\implies \\bigl((1+x^2)y\\bigr)' = \\tan x",
        explanation: 'Integrate: $(1+x^2)y = -\\ln|\\cos x| + C$.',
      },
    ],
    answerMath: 'y = \\frac{C - \\ln|\\cos x|}{1 + x^2}',
    note: 'This same equation appeared in Lecture 2 as an exact DE — the answer is identical!',
  },
  {
    id: 'linear-first-order-ex-6',
    source: 'diff eq 26 27 3.pdf, p. 5 (Example — IVP)',
    problem: 'Solve the initial-value problem:',
    problemMath: "(1 + x^2)y' + 4xy = (1 + x^2)^{-2}, \\qquad y(0) = 1",
    steps: [
      {
        title: 'Standard form and integrating factor $\\lambda(x)$',
        math: "y' + \\frac{4x}{1+x^2}y = (1+x^2)^{-3} \\implies \\lambda = e^{2\\ln(1+x^2)} = (1 + x^2)^2",
        explanation: 'Divide by $1 + x^2$ and compute $\\lambda(x)$.',
      },
      {
        title: 'Integrating',
        math: "\\bigl((1+x^2)^2 y\\bigr)' = (1+x^2)^{-1} \\implies (1+x^2)^2 y = \\arctan x + C",
        explanation: 'After multiplying by $(1+x^2)^2$, the right-hand side is the standard arctangent integral.',
      },
      {
        title: 'Finding $C$ from $y(0) = 1$',
        math: '1^2 \\cdot 1 = \\arctan 0 + C \\implies C = 1 \\implies y = \\frac{\\arctan x + 1}{(1 + x^2)^2}',
        explanation: 'Substitute $x = 0, y = 1$ and solve for $y$.',
      },
    ],
    answerMath: 'y = \\frac{\\arctan x + 1}{(1 + x^2)^2}',
  },
  {
    id: 'linear-first-order-ex-7',
    source: 'diff eq 26 27 3.pdf, p. 5 (Exercise 1)',
    problem: 'Solve the exercise:',
    problemMath: "y' = \\csc x - y\\cot x",
    steps: [
      {
        title: 'Standard form and integrating factor $\\lambda(x)$',
        math: "y' + (\\cot x)y = \\frac{1}{\\sin x} \\implies \\lambda = e^{\\int \\cot x\\,dx} = e^{\\ln|\\sin x|} = \\sin x",
        explanation: 'Move $y\\cot x$ to the left-hand side and find $\\lambda(x) = \\sin x$.',
      },
      {
        title: 'Integrating',
        math: "(y\\sin x)' = \\sin x \\cdot \\frac{1}{\\sin x} = 1 \\implies y\\sin x = x + C",
        explanation: 'The sine factors cancel, leaving $1$.',
      },
    ],
    answerMath: 'y = \\frac{x + C}{\\sin x}',
  },
  {
    id: 'linear-first-order-ex-8',
    source: 'diff eq 26 27 3.pdf, p. 5 (Exercise 2 — IVP)',
    problem: 'Solve the initial-value problem:',
    problemMath: "y' - 3y = -9x, \\qquad y(2) = 13",
    steps: [
      {
        title: 'Integrating factor',
        math: "\\lambda = e^{-3x} \\implies (e^{-3x} y)' = -9x e^{-3x}",
        explanation: 'Integrate the right-hand side by parts: $\\int (-9x)e^{-3x}\\,dx = 3x e^{-3x} + e^{-3x} + C$.',
      },
      {
        title: 'General solution',
        math: 'y = 3x + 1 + C e^{3x}',
        explanation: 'Multiply both sides by $e^{3x}$.',
      },
      {
        title: 'Applying $y(2) = 13$',
        math: '13 = 3(2) + 1 + C e^6 \\implies C e^6 = 6 \\implies C = 6 e^{-6}',
        explanation: 'Substitute $C$ back into the general solution.',
      },
    ],
    answerMath: 'y = 3x + 1 + 6 e^{3(x - 2)}',
  },
  {
    id: 'linear-first-order-ex-9',
    source: 'diff eq 26 27 3.pdf, p. 5 (Exercise 3)',
    problem: 'Solve the exercise:',
    problemMath: "y' + \\frac{1}{x}y = \\sin x",
    steps: [
      {
        title: 'Integrating factor',
        math: "\\lambda(x) = e^{\\int \\frac{1}{x}\\,dx} = x \\implies (xy)' = x\\sin x",
        explanation: 'The equation is already in standard form.',
      },
      {
        title: 'Integration by parts',
        math: 'xy = \\int x\\sin x\\,dx + C = -x\\cos x + \\sin x + C',
        explanation: 'Choose $u = x$, $dv = \\sin x\\,dx \\Rightarrow v = -\\cos x$.',
      },
    ],
    answerMath: 'y = -\\cos x + \\frac{\\sin x}{x} + \\frac{C}{x}',
  },
];

export const homogeneousExamples: WorkedExample[] = [
  {
    id: 'homogeneous-ex-1',
    source: 'diff eq 26 27 3.pdf, p. 9',
    problem: 'Solve the differential equation:',
    problemMath: "y' = e^{y/x} + \\frac{y}{x}",
    steps: [
      {
        title: 'Substitution $y = vx$',
        math: "v + x\\frac{dv}{dx} = e^v + v",
        explanation:
          "The right-hand side depends only on $y/x$, so the equation is homogeneous. Substitute $y = vx$ and $y' = v + xv'$.",
      },
      {
        title: 'Separating variables',
        math: "x\\frac{dv}{dx} = e^v \\implies e^{-v}\\,dv = \\frac{dx}{x}",
        explanation: 'The $v$ terms on both sides cancel out, and the variables separate.',
      },
      {
        title: 'Integrating',
        math: '\\int e^{-v}\\,dv = \\int \\frac{dx}{x} \\implies -e^{-v} = \\ln|x| + C_1 \\implies e^{-v} + \\ln|x| = C',
        explanation: 'Integrate both sides and collect terms on one side (with $C = -C_1$).',
      },
      {
        title: 'Back-substituting $v = y/x$',
        math: 'e^{-y/x} + \\ln|x| = C',
        explanation: 'Return to the original variables $x$ and $y$.',
      },
    ],
    answerMath: 'e^{-y/x} + \\ln|x| = C',
  },
  {
    id: 'homogeneous-ex-2',
    source: 'diff eq 26 27 3.pdf, p. 6',
    problem: 'Check the homogeneity of the functions and determine their degree:',
    problemMath: "f_1(x,y) = x^2 - 2xy, \\qquad f_2(x,y) = \\frac{2x + y}{x - 2y}",
    steps: [
      {
        title: 'First function',
        math: "f_1(\\lambda x, \\lambda y) = (\\lambda x)^2 - 2(\\lambda x)(\\lambda y) = \\lambda^2(x^2 - 2xy) = \\lambda^2 f_1(x,y)",
        explanation: 'A factor of $\\lambda^2$ pulls out — the function is homogeneous of **degree 2**.',
      },
      {
        title: 'Second function',
        math: "f_2(\\lambda x, \\lambda y) = \\frac{\\lambda(2x + y)}{\\lambda(x - 2y)} = \\lambda^0 f_2(x,y) = f_2(x,y)",
        explanation: 'The factor $\\lambda$ cancels completely — the function is homogeneous of **degree 0**.',
      },
    ],
    answerMath: 'f_1 \\text{ — degree } 2; \\qquad f_2 \\text{ — degree } 0',
  },
  {
    id: 'homogeneous-ex-3',
    source: 'diff eq 26 27 3.pdf, p. 7',
    problem: 'Solve the homogeneous equation:',
    problemMath: 'x\\,dy = \\left(y + x e^{-y/x}\\right)dx',
    steps: [
      {
        title: 'Substitution $y = vx$',
        math: "y' = \\frac{y}{x} + e^{-y/x} \\implies v + x\\frac{dv}{dx} = v + e^{-v}",
        explanation: 'Divide by $x\\,dx$ ($x \\neq 0$) and substitute $y = vx$.',
      },
      {
        title: 'Separating variables and integrating',
        math: "x\\frac{dv}{dx} = e^{-v} \\implies e^v\\,dv = \\frac{dx}{x} \\implies e^v = \\ln|x| + C",
        explanation: 'Cancel $v$ and integrate.',
      },
    ],
    answerMath: 'e^{y/x} = \\ln|x| + C',
  },
  {
    id: 'homogeneous-ex-4',
    source: 'diff eq 26 27 3.pdf, p. 8',
    problem: 'Show that the equation is homogeneous and solve it:',
    problemMath: 'x\\cos\\!\\left(\\frac{y}{x}\\right)\\frac{dy}{dx} = y\\cos\\!\\left(\\frac{y}{x}\\right) + x',
    steps: [
      {
        title: 'Verifying homogeneity',
        math: "\\frac{dy}{dx} = \\frac{y}{x} + \\frac{1}{\\cos(y/x)} = g\\!\\left(\\frac{y}{x}\\right)",
        explanation: 'The right-hand side depends only on the ratio $y/x$, so the equation is homogeneous.',
      },
      {
        title: 'Substitution $y = vx$ and separating variables',
        math: "v + x\\frac{dv}{dx} = v + \\frac{1}{\\cos v} \\implies \\cos v\\,dv = \\frac{dx}{x}",
        explanation: 'The $v$ terms cancel, and the variables separate easily.',
      },
      {
        title: 'Integrating and back-substituting',
        math: '\\sin v = \\ln|x| + C \\implies \\sin\\!\\left(\\frac{y}{x}\\right) = \\ln|x| + C',
        explanation: 'Return to $v = y/x$.',
      },
    ],
    answerMath: '\\sin\\!\\left(\\frac{y}{x}\\right) = \\ln|x| + C',
  },
  {
    id: 'homogeneous-ex-5',
    source: 'diff eq 26 27 3.pdf, p. 10',
    problem: 'Solve the homogeneous equation:',
    problemMath: '\\left(-x\\cot\\!\\left(\\frac{y}{x}\\right) + 2y\\right)dx - 2x\\,dy = 0',
    steps: [
      {
        title: 'Substitution $y = vx$',
        math: '(-\\cot v + 2v)\\,dx - 2(v\\,dx + x\\,dv) = 0 \\implies -\\cot v\\,dx - 2x\\,dv = 0',
        explanation: 'Divide by $x$ ($x \\neq 0$) and substitute $y = vx$, $dy = v\\,dx + x\\,dv$. The $2v\\,dx$ terms cancel.',
      },
      {
        title: 'Separating variables and integrating',
        math: '2\\tan v\\,dv = -\\frac{dx}{x} \\implies -2\\ln|\\cos v| = -\\ln|x| + C_1 \\implies \\ln\\!\\left(\\cos^2 v\\right) = \\ln|x| - C_1',
        explanation: 'Recall: $\\int \\tan v\\,dv = -\\ln|\\cos v|$.',
      },
      {
        title: 'Exponentiating and back-substituting',
        math: '\\cos^2\\!\\left(\\frac{y}{x}\\right) = C x \\qquad (\\cos(y/x)=0 \\text{ is also a solution})',
        explanation: 'Set $C = \\pm e^{-C_1}$ (including $C = 0$).',
      },
    ],
    answerMath: '\\cos^2\\!\\left(\\frac{y}{x}\\right) = C x',
  },
  {
    id: 'homogeneous-ex-6',
    source: 'diff eq 26 27 3.pdf, p. 11',
    problem: 'Solve the homogeneous equation:',
    problemMath: "x^2 y' = y^2 + xy - x^2",
    steps: [
      {
        title: 'Substitution $y = vx$',
        math: "v + x\\frac{dv}{dx} = v^2 + v - 1 \\implies x\\frac{dv}{dx} = v^2 - 1",
        explanation: 'Divide the equation by $x^2$ ($x \\neq 0$) and substitute $y/x = v$. Special lines: $v = \\pm 1 \\Rightarrow y = \\pm x$.',
      },
      {
        title: 'Partial fractions and integration',
        math: '\\frac{dv}{v^2 - 1} = \\frac{dx}{x} \\implies \\frac{1}{2}\\ln\\left|\\frac{v - 1}{v + 1}\\right| = \\ln|x| + C_1',
        explanation: 'Multiply both sides by $2$ and exponentiate: $\\frac{v - 1}{v + 1} = C x^2$.',
      },
      {
        title: 'Back-substituting $v = y/x$',
        math: '\\frac{y - x}{y + x} = C x^2',
        explanation: 'Multiply numerator and denominator of the fraction by $x$.',
      },
    ],
    answerMath: '\\frac{y - x}{y + x} = C x^2, \\qquad y = \\pm x',
  },
  {
    id: 'homogeneous-ex-7',
    source: 'diff eq 26 27 3.pdf, p. 12',
    problem: 'Solve the homogeneous equation:',
    problemMath: '2x^3 y\\,dx + (x^4 + y^4)\\,dy = 0',
    steps: [
      {
        title: 'Choosing the convenient substitution $x = uy$',
        math: '2u^3 y^4 (u\\,dy + y\\,du) + (u^4 + 1)y^4\\,dy = 0',
        explanation: 'Both expressions are homogeneous of degree $4$. Since the $dx$ term has only one summand, $x = uy$ ($dx = u\\,dy + y\\,du$) is noticeably simpler!',
      },
      {
        title: 'Separating variables',
        math: '2u^3 y\\,du + (3u^4 + 1)\\,dy = 0 \\implies \\frac{2u^3}{3u^4 + 1}\\,du = -\\frac{dy}{y}',
        explanation: 'Cancel $y^4$ and group the $dy$ terms: $2u^4 + u^4 + 1 = 3u^4 + 1$.',
      },
      {
        title: 'Integrating via $w = 3u^4 + 1$',
        math: '\\frac{1}{6}\\ln|3u^4 + 1| = -\\ln|y| + C_1 \\implies (3u^4 + 1)y^6 = C',
        explanation: 'Multiply by $6$, exponentiate, and substitute $u = x/y$: $(3x^4/y^4 + 1)y^6 = 3x^4 y^2 + y^6$.',
      },
    ],
    answerMath: '3x^4 y^2 + y^6 = C',
    note: 'Check by differentiating: $(12x^3 y^2)dx + (6x^4 y + 6y^5)dy = 6y[2x^3 y\\,dx + (x^4 + y^4)dy] = 0$.',
  },
];

export const reducibleHomogeneousExamples: WorkedExample[] = [
  {
    id: 'reducible-homogeneous-ex-1',
    source: 'diff eq 26 27 3.pdf, p. 14',
    problem: 'Solve the differential equation:',
    problemMath: '\\frac{dy}{dx} = \\frac{2x + y}{4x + 2y - 1}',
    steps: [
      {
        title: 'Identifying the case',
        math: '\\Delta = 2 \\cdot 2 - 4 \\cdot 1 = 0',
        explanation:
          'The coefficients are proportional ($4x + 2y = 2(2x+y)$) — this is the parallel-lines case.',
      },
      {
        title: 'Substitution $z = 2x + y$',
        math: '\\frac{dz}{dx} = 2 + \\frac{dy}{dx} \\implies \\frac{dy}{dx} = \\frac{dz}{dx} - 2',
        explanation: "Introduce a new function $z(x)$ and express the derivative $y'$.",
      },
      {
        title: 'Separating variables',
        math: '\\frac{dz}{dx} - 2 = \\frac{z}{2z - 1} \\implies \\frac{dz}{dx} = \\frac{5z - 2}{2z - 1} \\implies \\frac{2z - 1}{5z - 2}\\,dz = dx',
        explanation: 'Combine the right-hand side over a common denominator and separate $z$ from $x$.',
      },
      {
        title: 'Integrating',
        math: '\\frac{2z-1}{5z-2} = \\frac{2}{5} - \\frac{1}{5(5z-2)} \\implies \\frac{2}{5}z - \\frac{1}{25}\\ln|5z-2| = x + C',
        explanation: 'Perform polynomial long division and integrate both terms.',
      },
      {
        title: 'Back-substituting $z = 2x + y$ and simplifying',
        math: '10(2x+y) - \\ln|10x+5y-2| = 25x + 25C \\implies 10y - 5x - \\ln|10x+5y-2| = C_1',
        explanation: 'Multiply both sides by $25$, substitute $z = 2x+y$, and let $C_1 = 25C$.',
      },
    ],
    answerMath: '10y - 5x - \\ln|10x + 5y - 2| = C_1',
  },
  {
    id: 'reducible-homogeneous-ex-2',
    source: 'diff eq 26 27 3.pdf, p. 13',
    problem: 'Solve the equation (parallel-lines case):',
    problemMath: '(2x + 3y + 1)\\,dx + (4x + 6y + 1)\\,dy = 0',
    steps: [
      {
        title: 'Identifying the case and substituting $z = 2x + 3y$',
        math: '\\Delta = 2\\cdot 6 - 4\\cdot 3 = 0, \\qquad dz = 2\\,dx + 3\\,dy \\implies dy = \\frac{dz - 2\\,dx}{3}',
        explanation: 'Spot the proportionality: $4x + 6y = 2(2x + 3y) = 2z$.',
      },
      {
        title: 'Substituting and separating variables',
        math: '3(z + 1)\\,dx + (2z + 1)(dz - 2\\,dx) = 0 \\implies (-z + 1)\\,dx + (2z + 1)\\,dz = 0',
        explanation: 'Combine like terms with $dx$: $3z + 3 - 4z - 2 = 1 - z$. Thus $\\frac{2z + 1}{z - 1}\\,dz = dx$.',
      },
      {
        title: 'Integrating',
        math: '\\int \\left(2 + \\frac{3}{z - 1}\\right)dz = \\int dx \\implies 2z + 3\\ln|z - 1| = x + C',
        explanation: 'Rewrite $\\frac{2z+1}{z-1} = 2 + \\frac{3}{z-1}$ and integrate.',
      },
      {
        title: 'Back-substituting $z = 2x + 3y$',
        math: '2(2x + 3y) + 3\\ln|2x + 3y - 1| = x + C \\implies 3x + 6y + 3\\ln|2x + 3y - 1| = C',
        explanation: 'Divide by $3$ and set $C_1 = C/3$.',
      },
    ],
    answerMath: 'x + 2y + \\ln|2x + 3y - 1| = C_1',
    note: 'Check: $dx + 2dy + \\frac{2dx + 3dy}{2x+3y-1} = \\frac{(2x+3y+1)dx + (4x+6y+1)dy}{2x+3y-1} = 0$.',
  },
  {
    id: 'reducible-homogeneous-ex-3',
    source: 'diff eq 26 27 3.pdf, p. 15',
    problem: 'Solve the equation (intersecting-lines case):',
    problemMath: '(x - 2y + 1)\\,dx + (4x - 3y - 6)\\,dy = 0',
    steps: [
      {
        title: 'Finding the intersection point $(h, k)$',
        math: '\\begin{cases} h - 2k + 1 = 0 \\\\ 4h - 3k - 6 = 0 \\end{cases} \\implies h = 3, \\quad k = 2',
        explanation: 'The shift $x = X + 3$, $y = Y + 2$ ($dx = dX$, $dy = dY$) eliminates the constant terms: $(X - 2Y)dX + (4X - 3Y)dY = 0$.',
      },
      {
        title: 'Homogeneous substitution $Y = vX$',
        math: '(1 - 2v)\\,dX + (4 - 3v)(v\\,dX + X\\,dv) = 0 \\implies (1 + 2v - 3v^2)\\,dX + X(4 - 3v)\\,dv = 0',
        explanation: 'Rearrange to $\\frac{3v - 4}{3v^2 - 2v - 1}\\,dv = \\frac{dX}{X}$.',
      },
      {
        title: 'Partial fraction decomposition',
        math: '3v^2 - 2v - 1 = (3v + 1)(v - 1) \\implies \\frac{3v - 4}{(3v+1)(v-1)} = \\frac{15/4}{3v + 1} - \\frac{1/4}{v - 1}',
        explanation: 'Check: $\\frac{15(v-1) - (3v+1)}{4} = \\frac{12v - 16}{4} = 3v - 4$. Correct!',
      },
      {
        title: 'Integrating and back-substituting',
        math: '\\frac{5}{4}\\ln|3v + 1| - \\frac{1}{4}\\ln|v - 1| = \\ln|X| + C_1 \\implies \\frac{(3Y + X)^5}{Y - X} = C',
        explanation: 'Multiply by $4$, exponentiate (the power of $X$ cancels: $X^{4-5+1} = X^0$), and substitute $X = x - 3$, $Y = y - 2$: $3Y + X = x + 3y - 9$, $Y - X = y - x + 1$.',
      },
    ],
    answerMath: '(x + 3y - 9)^5 = C(y - x + 1)',
    note: 'Root check: for $v=1$, $Y-X=0 \\Rightarrow y=x-1$ also satisfies the original DE.',
  },
  {
    id: 'reducible-homogeneous-ex-4',
    source: 'diff eq 26 27 3.pdf, p. 16',
    problem: 'Solve the equation (intersecting-lines case):',
    problemMath: "y' = \\frac{2x - y + 9}{x - 3y + 2}",
    steps: [
      {
        title: 'Finding the intersection point $(h, k)$',
        math: '\\begin{cases} 2h - k + 9 = 0 \\\\ h - 3k + 2 = 0 \\end{cases} \\implies h = -5, \\quad k = -1',
        explanation: 'Shift coordinates via $X = x + 5$, $Y = y + 1$ to obtain the homogeneous DE $\\frac{dY}{dX} = \\frac{2X - Y}{X - 3Y}$.',
      },
      {
        title: 'Substitution $Y = vX$',
        math: "v + X\\frac{dv}{dX} = \\frac{2 - v}{1 - 3v} \\implies X\\frac{dv}{dX} = \\frac{3v^2 - 2v + 2}{1 - 3v}",
        explanation: 'Separate variables: $\\frac{3v - 1}{3v^2 - 2v + 2}\\,dv = -\\frac{dX}{X}$.',
      },
      {
        title: 'Integrating',
        math: '\\frac{1}{2}\\int \\frac{6v - 2}{3v^2 - 2v + 2}\\,dv = -\\ln|X| + C_1 \\implies \\frac{1}{2}\\ln(3v^2 - 2v + 2) + \\ln|X| = C_1',
        explanation: 'The numerator $6v - 2$ is the exact derivative of the denominator $3v^2 - 2v + 2$! Multiply by $2$ and exponentiate.',
      },
      {
        title: 'Back-substituting $v = Y/X$',
        math: '3Y^2 - 2XY + 2X^2 = C \\implies 3(y+1)^2 - 2(x+5)(y+1) + 2(x+5)^2 = C',
        explanation: 'Distribute the factor $X^2$ inside the parentheses.',
      },
    ],
    answerMath: '3(y + 1)^2 - 2(x + 5)(y + 1) + 2(x + 5)^2 = C',
  },
  {
    id: 'reducible-homogeneous-ex-5',
    source: 'diff eq 26 27 3.pdf, p. 17 (Exercise 1)',
    problem: 'Solve the exercise:',
    problemMath: '(x - y + 3)\\,dx + (2x + 4y - 1)\\,dy = 0',
    steps: [
      {
        title: 'Shifting the origin',
        math: '\\begin{cases} h - k + 3 = 0 \\\\ 2h + 4k - 1 = 0 \\end{cases} \\implies h = -\\frac{11}{6}, \\quad k = \\frac{7}{6}',
        explanation: 'Introduce $X = x + \\frac{11}{6}$, $Y = y - \\frac{7}{6}$. We obtain $(X - Y)dX + (2X + 4Y)dY = 0$.',
      },
      {
        title: 'Substitution $Y = vX$ and separating variables',
        math: '(1 - v + 2v + 4v^2)\\,dX + X(2 + 4v)\\,dv = 0 \\implies \\frac{4v + 2}{4v^2 + v + 1}\\,dv = -\\frac{dX}{X}',
        explanation: 'Isolate the derivative of the denominator $8v + 1$ in the numerator: $4v + 2 = \\frac{1}{2}(8v + 1) + \\frac{3}{2}$.',
      },
      {
        title: 'Integrating',
        math: '\\frac{1}{2}\\ln(4v^2 + v + 1) + \\frac{3}{2}\\int \\frac{dv}{(2v + \\frac{1}{4})^2 + \\frac{15}{16}} = -\\ln|X| + C',
        explanation: 'The second integral evaluates to $\\frac{3}{2}\\cdot\\frac{1}{2}\\cdot\\frac{4}{\\sqrt{15}}\\arctan\\frac{8v+1}{\\sqrt{15}} = \\frac{3}{\\sqrt{15}}\\arctan\\frac{8v+1}{\\sqrt{15}}$.',
      },
    ],
    answerMath:
      '\\ln(4Y^2 + XY + X^2) + \\frac{6}{\\sqrt{15}}\\arctan\\!\\left(\\frac{8Y + X}{\\sqrt{15}\\,X}\\right) = C_1, \\quad X = x+\\frac{11}{6},\\; Y = y-\\frac{7}{6}',
  },
  {
    id: 'reducible-homogeneous-ex-6',
    source: 'diff eq 26 27 3.pdf, p. 17 (Exercise 2)',
    problem: 'Solve the exercise:',
    problemMath: "y' = \\frac{x - y + 1}{x + y + 3}",
    steps: [
      {
        title: 'Shifting the origin',
        math: '\\begin{cases} h - k + 1 = 0 \\\\ h + k + 3 = 0 \\end{cases} \\implies h = -2, \\quad k = -1',
        explanation: 'Introduce $X = x + 2$, $Y = y + 1$. We obtain $(X - Y)dX - (X + Y)dY = 0$.',
      },
      {
        title: 'The equation is immediately exact!',
        math: 'M_Y = -1 = N_X \\implies X\\,dX - (Y\\,dX + X\\,dY) - Y\\,dY = 0',
        explanation: 'After the shift we do not even need $Y = vX$: notice that $d\\left(\\frac{X^2}{2} - XY - \\frac{Y^2}{2}\\right) = 0$!',
      },
      {
        title: 'Back-substitution',
        math: 'X^2 - 2XY - Y^2 = C \\implies (x + 2)^2 - 2(x + 2)(y + 1) - (y + 1)^2 = C',
        explanation: 'Multiply by $2$ and return to the original variables $x, y$.',
      },
    ],
    answerMath: '(x + 2)^2 - 2(x + 2)(y + 1) - (y + 1)^2 = C',
  },
];
