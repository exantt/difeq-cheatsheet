import type { WorkedExample } from '../../../../types/course';

export const solvableForPExamples: WorkedExample[] = [
  {
    id: 'solvable-for-p-ex-1',
    source: 'diff eq 26 27 5-6.pdf, p. 3',
    problem: "Solve the equation (solvable for $p = y'$):",
    problemMath: "(y')^2 - xy' - 6x^2 = 0",
    steps: [
      {
        title: "Substituting $p = y'$ and factoring",
        math: 'p^2 - xp - 6x^2 = 0 \\implies (p - 3x)(p + 2x) = 0',
        explanation: 'Find the roots of the quadratic equation in $p$: $p_1 = 3x$, $p_2 = -2x$.',
      },
      {
        title: 'Solving the first equation ($p = 3x$)',
        math: '\\frac{dy}{dx} = 3x \\implies y = \\frac{3}{2}x^2 + c \\implies y - \\frac{3}{2}x^2 - c = 0',
        explanation: 'Direct integration with respect to $x$.',
      },
      {
        title: 'Solving the second equation ($p = -2x$)',
        math: '\\frac{dy}{dx} = -2x \\implies y = -x^2 + c \\implies y + x^2 - c = 0',
        explanation: 'Direct integration with respect to $x$.',
      },
      {
        title: 'Combining into the general solution',
        math: '\\left(y - \\frac{3}{2}x^2 - c\\right)\\left(y + x^2 - c\\right) = 0',
        explanation: 'Multiply the two resulting solution families together.',
      },
    ],
    answerMath: '\\left(y - \\frac{3}{2}x^2 - c\\right)\\left(y + x^2 - c\\right) = 0',
  },
  {
    id: 'solvable-for-p-ex-2',
    source: 'diff eq 26 27 5-6.pdf, p. 1',
    problem: "Solve the equation ($p = y'$):",
    problemMath: 'p^2 - 5p + 6 = 0',
    steps: [
      {
        title: 'Factoring',
        math: '(p - 2)(p - 3) = 0 \\implies p = 2 \\quad \\text{or} \\quad p = 3',
        explanation: 'Find the roots of the quadratic polynomial.',
      },
      {
        title: 'Integrating each factor',
        math: 'y = 2x + c, \\qquad y = 3x + c',
        explanation: 'Replace the integration constants with a single shared constant $c$ and multiply.',
      },
    ],
    answerMath: '(y - 2x - c)(y - 3x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-3',
    source: 'diff eq 26 27 5-6.pdf, p. 2',
    problem: "Solve the equation ($p = y'$):",
    problemMath: 'p^2 - p - 6 = 0',
    steps: [
      {
        title: 'Factoring',
        math: '(p - 3)(p + 2) = 0 \\implies p = 3 \\quad \\text{or} \\quad p = -2',
        explanation: 'Two linear factors in $p$.',
      },
      {
        title: 'Integrating and combining',
        math: 'y - 3x - c = 0, \\qquad y + 2x - c = 0',
        explanation: 'Write the general solution as a product.',
      },
    ],
    answerMath: '(y - 3x - c)(y + 2x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-4',
    source: 'diff eq 26 27 5-6.pdf, p. 4 (Example)',
    problem: 'Solve the differential equation of degree 3 in the derivative:',
    problemMath: "(y')^3 + y(y')^2 - x^2 y^2 y' - x^2 y^3 = 0",
    steps: [
      {
        title: 'Grouping and factoring',
        math: 'p^2(p + y) - x^2 y^2(p + y) = 0 \\implies (p + y)(p^2 - x^2 y^2) = 0 \\implies (p + y)(p - xy)(p + xy) = 0',
        explanation: 'Factor out common terms and apply the difference-of-squares formula.',
      },
      {
        title: 'Solving the three separable equations',
        math: '\\begin{cases} y\' = -y \\implies y = c e^{-x} \\\\ y\' = xy \\implies y = c e^{x^2/2} \\\\ y\' = -xy \\implies y = c e^{-x^2/2} \\end{cases}',
        explanation: 'The trivial solution $y = 0$ is included in each family at $c = 0$.',
      },
    ],
    answerMath: '(y - c e^{-x})(y - c e^{x^2/2})(y - c e^{-x^2/2}) = 0',
  },
  {
    id: 'solvable-for-p-ex-5',
    source: 'diff eq 26 27 5-6.pdf, p. 4 (Exercise 1)',
    problem: "Solve the exercise ($p = y'$):",
    problemMath: 'p^3 - 2p^2 - p + 2 = 0',
    steps: [
      {
        title: 'Factoring the cubic polynomial',
        math: 'p^2(p - 2) - (p - 2) = 0 \\implies (p - 2)(p^2 - 1) = 0 \\implies (p - 2)(p - 1)(p + 1) = 0',
        explanation: 'We obtain three constant slope values: $p = 2, 1, -1$.',
      },
      {
        title: 'Integrating',
        math: 'y = 2x + c, \\qquad y = x + c, \\qquad y = -x + c',
        explanation: 'Multiply all three linear families together.',
      },
    ],
    answerMath: '(y - 2x - c)(y - x - c)(y + x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-6',
    source: 'diff eq 26 27 5-6.pdf, p. 4 (Exercise 2)',
    problem: "Solve the exercise ($p = y'$, $|x| < |a|$):",
    problemMath: '(a^2 - x^2)p^3 + bx(a^2 - x^2)p^2 - p - bx = 0',
    steps: [
      {
        title: 'Grouping factors',
        math: '(a^2 - x^2)p^2(p + bx) - (p + bx) = 0 \\implies (p + bx)\\bigl[(a^2 - x^2)p^2 - 1\\bigr] = 0',
        explanation: 'Thus $p = -bx$ or $p = \\pm\\frac{1}{\\sqrt{a^2 - x^2}}$.',
      },
      {
        title: 'Integrating each case',
        math: "p = -bx \\implies y = -\\frac{b}{2}x^2 + c; \\qquad p = \\pm\\frac{1}{\\sqrt{a^2 - x^2}} \\implies y = \\pm\\arcsin\\!\\left(\\frac{x}{a}\\right) + c",
        explanation: 'Use the standard integral $\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\arcsin\\frac{x}{a}$ (for $a > 0$).',
      },
    ],
    answerMath:
      '\\left(y + \\frac{b}{2}x^2 - c\\right)\\!\\left(y - \\arcsin\\frac{x}{a} - c\\right)\\!\\left(y + \\arcsin\\frac{x}{a} - c\\right) = 0',
  },
  {
    id: 'solvable-for-p-ex-7',
    source: 'diff eq 26 27 5-6.pdf, p. 8',
    problem: "Solve the equation (already factored in $p = y'$):",
    problemMath: "(y' - 1)\\bigl((y')^2 - 4y\\bigr) = 0",
    steps: [
      {
        title: 'First factor ($p = 1$)',
        math: '\\frac{dy}{dx} = 1 \\implies y = x + c \\implies y - x - c = 0',
        explanation: 'A family of straight lines with slope $1$.',
      },
      {
        title: 'Second factor ($p^2 = 4y$, $y \\ge 0$)',
        math: '\\frac{dy}{dx} = \\pm 2\\sqrt{y} \\implies \\frac{dy}{\\sqrt{y}} = \\pm 2\\,dx \\implies 2\\sqrt{y} = \\pm 2(x + c) \\implies y = (x + c)^2',
        explanation: 'Also, when $y = 0$, the second factor vanishes — this is a singular solution.',
      },
    ],
    answerMath: '\\bigl(y - x - c\\bigr)\\bigl(y - (x + c)^2\\bigr) = 0, \\qquad y = 0 \\text{ (singular)}',
  },
];

export const solvableForYExamples: WorkedExample[] = [
  {
    id: 'solvable-for-y-ex-1',
    source: 'diff eq 26 27 5-6.pdf, p. 6',
    problem: 'Solve the differential equation:',
    problemMath: "y = y' + \\ln y' \\quad (y' > 0)",
    steps: [
      {
        title: "Writing with $p = y'$ and differentiating with respect to $x$",
        math: 'y = p + \\ln p \\implies p = \\frac{dp}{dx} + \\frac{1}{p}\\frac{dp}{dx} = \\left(1 + \\frac{1}{p}\\right)\\frac{dp}{dx}',
        explanation: 'On the left, $\\frac{dy}{dx} = p$; on the right, differentiate with respect to $x$ by the chain rule.',
      },
      {
        title: 'Separating variables $x$ and $p$',
        math: 'dx = \\left(\\frac{1}{p} + \\frac{1}{p^2}\\right)dp',
        explanation: 'Divide both sides by $p > 0$ and multiply by $dx$.',
      },
      {
        title: 'Integrating with respect to $p$',
        math: 'x = \\ln p - \\frac{1}{p} + C',
        explanation: 'We obtain an explicit expression for $x$ in terms of the parameter $p$.',
      },
      {
        title: 'Parametric solution',
        math: '\\begin{cases} x = \\ln p - \\frac{1}{p} + C \\\\ y = p + \\ln p \\end{cases} \\quad (p > 0)',
        explanation: 'Since $p$ cannot be solved for in terms of $x$ using elementary functions, we leave the answer in parametric form.',
      },
    ],
    answerMath: '\\begin{cases} x = \\ln p - \\frac{1}{p} + C \\\\ y = p + \\ln p \\end{cases} \\; (p > 0)',
  },
  {
    id: 'solvable-for-y-ex-2',
    source: 'diff eq 26 27 5-6.pdf, p. 5',
    problem: 'Solve the equation (solvable for $y$):',
    problemMath: "(y')^3 + y' - y = 0",
    steps: [
      {
        title: 'Solving for $y$ and differentiating with respect to $x$',
        math: 'y = p^3 + p \\implies p = (3p^2 + 1)\\frac{dp}{dx}',
        explanation: 'At $p = 0$ we obtain the constant (singular) solution $y = 0$.',
      },
      {
        title: 'Separating variables and integrating',
        math: 'dx = \\left(3p + \\frac{1}{p}\\right)dp \\implies x = \\frac{3}{2}p^2 + \\ln|p| + C',
        explanation: 'Divide by $p \\neq 0$ and integrate with respect to $p$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = \\frac{3}{2}p^2 + \\ln|p| + C \\\\ y = p^3 + p \\end{cases} \\; (p \\neq 0), \\qquad y = 0',
  },
  {
    id: 'solvable-for-y-ex-3',
    source: 'diff eq 26 27 5-6.pdf, p. 7',
    problem: 'Solve the differential equation:',
    problemMath: "y = x^2 y' + 1",
    steps: [
      {
        title: 'Method 1 — differentiating with respect to $x$ ($y = x^2 p + 1$)',
        math: "p = 2xp + x^2\\frac{dp}{dx} \\implies \\frac{dp}{p} = \\frac{1 - 2x}{x^2}\\,dx = \\left(\\frac{1}{x^2} - \\frac{2}{x}\\right)dx",
        explanation: 'At $p = 0$ we get $y = 1$. For $p \\neq 0$, integrate: $\\ln|p| = -\\frac{1}{x} - 2\\ln|x| + C_1 \\implies p = \\frac{C}{x^2} e^{-1/x}$.',
      },
      {
        title: 'Substituting $p$ back into $y = x^2 p + 1$',
        math: 'y = x^2 \\cdot \\frac{C}{x^2} e^{-1/x} + 1 = 1 + C e^{-1/x}',
        explanation: 'The case $y = 1$ is included when $C = 0$.',
      },
    ],
    answerMath: 'y = 1 + C e^{-1/x}',
    note: 'Quick check: this equation is also solved directly by separating variables: $\\frac{dy}{y - 1} = \\frac{dx}{x^2}$.',
  },
];

export const solvableForXExamples: WorkedExample[] = [
  {
    id: 'solvable-for-x-ex-1',
    source: 'diff eq 26 27 5-6.pdf, p. 11',
    problem: 'Solve the differential equation:',
    problemMath: 'x = 1 + p^2, \\qquad p = \\frac{dy}{dx}',
    steps: [
      {
        title: 'Differentiating with respect to $y$',
        math: '\\frac{dx}{dy} = 2p\\frac{dp}{dy} \\implies \\frac{1}{p} = 2p\\frac{dp}{dy}',
        explanation: 'Replace $\\frac{dx}{dy}$ by $\\frac{1}{p}$.',
      },
      {
        title: 'Separating variables and integrating',
        math: 'dy = 2p^2\\,dp \\implies y = \\frac{2}{3}p^3 + C',
        explanation: 'Multiply both sides by $p\\,dy$ and integrate.',
      },
      {
        title: 'Eliminating the parameter $p$',
        math: 'p^2 = x - 1 \\implies (y - C)^2 = \\frac{4}{9}p^6 = \\frac{4}{9}(x - 1)^3',
        explanation:
          "Square $y - C = \\frac{2}{3}p^3$ and substitute $p^2 = x - 1$.",
      },
    ],
    answerMath: '(y - C)^2 = \\frac{4}{9}(x - 1)^3',
  },
  {
    id: 'solvable-for-x-ex-2',
    source: 'diff eq 26 27 5-6.pdf, p. 9',
    problem: 'Solve the equation (solvable for $x$):',
    problemMath: 'y = 2px + y^2 p^3',
    steps: [
      {
        title: 'Solving for $x$ and differentiating with respect to $y$',
        math: 'x = \\frac{y}{2p} - \\frac{y^2 p^2}{2} \\implies \\frac{1}{p} = \\frac{1}{2p} - \\frac{y}{2p^2}\\frac{dp}{dy} - yp^2 - y^2 p\\frac{dp}{dy}',
        explanation: 'Collect terms: $\\frac{1}{2p} + yp^2 + \\left(\\frac{y}{2p^2} + y^2 p\\right)\\frac{dp}{dy} = 0$.',
      },
      {
        title: 'Factoring out the common factor',
        math: '\\left(\\frac{1}{2p} + yp^2\\right)\\!\\left(1 + \\frac{y}{p}\\frac{dp}{dy}\\right) = 0',
        explanation: 'Spot the nice common factor $\\left(\\frac{1}{2p} + yp^2\\right)$!',
      },
      {
        title: 'General solution ($p + y\\,dp/dy = 0$)',
        math: '\\frac{dp}{p} + \\frac{dy}{y} = 0 \\implies py = c \\implies p = \\frac{c}{y}',
        explanation: 'Substitute $p = c/y$ into the original equation: $y = 2\\frac{c}{y}x + y^2\\frac{c^3}{y^3} \\implies y^2 = 2cx + c^3$.',
      },
      {
        title: 'Singular solution (first factor $= 0$)',
        math: 'yp^3 = -\\frac{1}{2} \\implies 2x = \\frac{y}{p} - y^2 p^2 = \\frac{3y}{2p} \\implies \\frac{27}{4}y^2 = -8x^3',
        explanation: 'Eliminate $p$ from $yp^3 = -1/2$ and $y = 2px - x \\implies y = \\frac{4}{3}px$? Let us check: $y = 2px + y^2 p^3 = 2px - \\frac{1}{2}y \\implies \\frac{3}{2}y = 2px \\implies p = \\frac{3y}{4x}$; substituting into $yp^3 = -\\frac{1}{2}$ gives $y\\cdot\\frac{27y^3}{64x^3} = -\\frac{1}{2} \\implies 27y^4 + 32x^3 = 0$! Verified.',
      },
    ],
    answerMath: 'y^2 = 2cx + c^3 \\text{ (general)}, \\qquad 27y^4 + 32x^3 = 0 \\text{ (singular)}',
  },
  {
    id: 'solvable-for-x-ex-3',
    source: 'diff eq 26 27 5-6.pdf, p. 10',
    problem: 'Solve the differential equation ($|p| > 1$):',
    problemMath: 'e^{p - x} = p^2 - 1',
    steps: [
      {
        title: 'Expressing $x$ in terms of $p$',
        math: 'p - x = \\ln(p^2 - 1) \\implies x = p - \\ln(p^2 - 1)',
        explanation: 'Take the natural logarithm of both sides and solve for $x$.',
      },
      {
        title: 'Differentiating with respect to $p$ and using $dy = p\\,dx$',
        math: '\\frac{dx}{dp} = 1 - \\frac{2p}{p^2 - 1} \\implies dy = p\\left(1 - \\frac{2p}{p^2 - 1}\\right)dp = \\left(p - 2 - \\frac{2}{p^2 - 1}\\right)dp',
        explanation: 'The equation does not contain $y$, so we find $y(p)$ by direct integration!',
      },
      {
        title: 'Integrating with respect to $p$',
        math: 'y = \\frac{p^2}{2} - 2p - \\ln\\left|\\frac{p - 1}{p + 1}\\right| + C',
        explanation: 'Recall: $\\int \\frac{2}{p^2 - 1}\\,dp = \\int\\left(\\frac{1}{p-1} - \\frac{1}{p+1}\\right)dp = \\ln\\left|\\frac{p-1}{p+1}\\right|$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = p - \\ln(p^2 - 1) \\\\ y = \\frac{p^2}{2} - 2p - \\ln\\left|\\frac{p-1}{p+1}\\right| + C \\end{cases} \\; (|p| > 1)',
  },
];

export const clairautExamples: WorkedExample[] = [
  {
    id: 'clairaut-ex-1',
    source: 'diff eq 26 27 5-6.pdf, p. 12 (Problem 1)',
    problem: "Find the general and singular solutions of Clairaut's equation:",
    problemMath: 'y = (x - a)p - p^2',
    steps: [
      {
        title: 'Differentiating with respect to $x$',
        math: 'p = p + (x - a - 2p)\\frac{dp}{dx} \\implies (x - a - 2p)\\frac{dp}{dx} = 0',
        explanation: 'Expand and rewrite as a product of two factors.',
      },
      {
        title: 'General solution ($dp/dx = 0$)',
        math: 'p = c \\implies y = (x - a)c - c^2',
        explanation: 'Substitute an arbitrary constant $c$ for $p$ in the original equation.',
      },
      {
        title: 'Singular solution ($x - a - 2p = 0$)',
        math: 'p = \\frac{x - a}{2} \\implies y = (x - a)\\frac{x-a}{2} - \\left(\\frac{x-a}{2}\\right)^2 = \\frac{(x - a)^2}{4}',
        explanation: 'Solve for $p$ from the second factor and substitute into the original equation. This is the parabolic envelope of the family of lines.',
      },
    ],
    answerMath: 'y = (x - a)c - c^2 \\text{ (general)}, \\qquad y = \\frac{(x - a)^2}{4} \\text{ (singular)}',
  },
  {
    id: 'clairaut-ex-2',
    source: 'diff eq 26 27 5-6.pdf, p. 12 (Problem 2)',
    problem: "Find the general and singular solutions of Clairaut's equation:",
    problemMath: 'y = px + \\frac{ap}{(1 + p^2)^{1/2}}',
    steps: [
      {
        title: 'General solution',
        math: 'p = c \\implies y = cx + \\frac{ac}{\\sqrt{1 + c^2}}',
        explanation: 'The equation has Clairaut form $y = px + f(p)$ with $f(p) = \\frac{ap}{\\sqrt{1+p^2}}$, so immediately replace $p$ by $c$.',
      },
      {
        title: "Singular solution condition $x + f'(p) = 0$",
        math: "f'(p) = \\frac{a}{(1 + p^2)^{3/2}} \\implies x = -\\frac{a}{(1 + p^2)^{3/2}}",
        explanation: 'Substitute $x$ back into the original equation to find $y$:',
      },
      {
        title: 'Computing $y$ and eliminating $p$ (astroid)',
        math: 'y = \\frac{-ap}{(1+p^2)^{3/2}} + \\frac{ap(1+p^2)}{(1+p^2)^{3/2}} = \\frac{ap^3}{(1 + p^2)^{3/2}}',
        explanation: 'Raise $x$ and $y$ to the power $2/3$ and add: $x^{2/3} + y^{2/3} = a^{2/3}\\frac{1 + p^2}{1 + p^2} = a^{2/3}$!',
      },
    ],
    answerMath:
      'y = cx + \\frac{ac}{\\sqrt{1 + c^2}} \\text{ (general)}, \\qquad x^{2/3} + y^{2/3} = a^{2/3} \\text{ (singular)}',
  },
];

export const lagrangeExamples: WorkedExample[] = [
  {
    id: 'lagrange-ex-1',
    source: 'Illustrative example for the formula in diff eq 26 27 5-6.pdf, p. 12',
    problem: "Solve Lagrange's equation:",
    problemMath: 'y = 2xp + p^2',
    steps: [
      {
        title: 'Differentiating with respect to $x$',
        math: 'p = 2p + (2x + 2p)\\frac{dp}{dx} \\implies -p = (2x + 2p)\\frac{dp}{dx}',
        explanation: 'Here $f(p) = 2p$ and $g(p) = p^2$. The singular root $p - 2p = 0 \\implies p = 0$ gives the line $y = 0$.',
      },
      {
        title: 'Reducing to a linear DE for $x(p)$',
        math: '\\frac{dx}{dp} + \\frac{2}{p}x = -2',
        explanation: 'Divide by $-p\\frac{dp}{dx}$ (for $p \\neq 0$) and move the $x$ term to the left-hand side.',
      },
      {
        title: 'Integrating factor $\\lambda(p)$',
        math: "\\lambda(p) = e^{\\int \\frac{2}{p}\\,dp} = p^2 \\implies (p^2 x)' = -2p^2 \\implies p^2 x = -\\frac{2}{3}p^3 + C",
        explanation: 'Multiply by $p^2$ and integrate with respect to $p$.',
      },
      {
        title: 'Expressions for $x(p)$ and $y(p)$',
        math: 'x = -\\frac{2}{3}p + \\frac{C}{p^2}, \\qquad y = 2p\\left(-\\frac{2}{3}p + \\frac{C}{p^2}\\right) + p^2 = -\\frac{1}{3}p^2 + \\frac{2C}{p}',
        explanation: 'Substitute the found $x(p)$ into the original equation $y = 2xp + p^2$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = -\\frac{2}{3}p + \\frac{C}{p^2} \\\\ y = -\\frac{1}{3}p^2 + \\frac{2C}{p} \\end{cases} \\quad \\text{and } y = 0',
  },
];
