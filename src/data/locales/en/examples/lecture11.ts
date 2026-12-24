import type { WorkedExample } from '../../../../types/course';

export const operatorFactorizationExamples: WorkedExample[] = [
  {
    id: 'operator-factorization-ex-1',
    source: 'diff eq 26 27 11 .pdf, p. 2',
    problem: 'Solve by operator factorization:',
    problemMath: "y'' - y = 2e^x",
    steps: [
      {
        title: 'Factorization and substitution',
        math: '(D^2 - 1)y = 2e^x \\implies (D - 1)(D + 1)y = 2e^x, \\qquad u = (D + 1)y',
        explanation: 'We get a chain of two 1st-order DEs: first solve $(D - 1)u = 2e^x$.',
      },
      {
        title: "Solve the first equation ($u' - u = 2e^x$)",
        math: "\\lambda = e^{-x} \\implies (e^{-x} u)' = 2 \\implies e^{-x} u = 2x + C_1 \\implies u = (2x + C_1)e^x",
        explanation: 'We find $u(x)$ with the first arbitrary constant $C_1$.',
      },
      {
        title: "Second equation ($y' + y = u$)",
        math: "y' + y = (2x + C_1)e^x, \\quad \\lambda = e^x \\implies (e^x y)' = (2x + C_1)e^{2x}",
        explanation: 'The integrating factor is $e^x$.',
      },
      {
        title: 'Integrate by parts and solve for $y$',
        math: 'e^x y = (2x + C_1)\\frac{e^{2x}}{2} - \\frac{e^{2x}}{2} + C_2 \\implies y = \\left(\\frac{C_1 - 1}{2}\\right)e^x + C_2 e^{-x} + xe^x',
        explanation: 'Multiply through by $e^{-x}$ and relabel the constant $c_1 = \\frac{C_1 - 1}{2}$.',
      },
    ],
    answerMath: 'y = c_1 e^x + C_2 e^{-x} + x e^x',
  },
  {
    id: 'operator-factorization-ex-2',
    source: 'diff eq 26 27 11 .pdf, p. 3',
    problem: 'Find the general solution by operator factorization:',
    problemMath: "y'' + y' - 6y = 1 - 6x",
    steps: [
      {
        title: 'Factorization and substitution $u = (D + 3)y$',
        math: '(D^2 + D - 6)y = (D - 2)(D + 3)y = 1 - 6x \\implies (D - 2)u = 1 - 6x',
        explanation: 'Constant coefficients let us factor the operator like a quadratic polynomial.',
      },
      {
        title: "First equation ($u' - 2u = 1 - 6x$)",
        math: "\\lambda = e^{-2x} \\implies (e^{-2x} u)' = (1 - 6x)e^{-2x} \\implies u = 3x + 1 + C_1 e^{2x}",
        explanation: 'Check: $u\' - 2u = 3 - 2(3x + 1) = 1 - 6x$.',
      },
      {
        title: "Second equation ($y' + 3y = 3x + 1 + C_1 e^{2x}$)",
        math: "\\lambda = e^{3x} \\implies (e^{3x} y)' = (3x + 1)e^{3x} + C_1 e^{5x}",
        explanation: 'Integrate: $e^{3x} y = x e^{3x} + \\frac{C_1}{5} e^{5x} + c_2$ (check: $(xe^{3x})\' = (3x+1)e^{3x}$!).',
      },
    ],
    answerMath: 'y = c_1 e^{2x} + c_2 e^{-3x} + x',
    note: 'Here we set $c_1 = C_1/5$. Check: $0 + 1 - 6x = 1 - 6x$.',
  },
  {
    id: 'operator-factorization-ex-3',
    source: 'diff eq 26 27 11 .pdf, p. 4',
    problem: 'Solve the variable-coefficient equation by operator factorization:',
    problemMath: "xy'' + (x - 1)y' - y = x^2",
    steps: [
      {
        title: 'Operator factorization (always verify!)',
        math: '(xD - 1)(D + 1)y = (xD - 1)(y\' + y) = x(y\'\' + y\') - (y\' + y) = xy\'\' + (x - 1)y\' - y',
        explanation: 'The operator factors exactly! Set $u = (D + 1)y$.',
      },
      {
        title: "First equation ($xu' - u = x^2$)",
        math: "u' - \\frac{1}{x}u = x \\implies \\left(\\frac{u}{x}\\right)' = 1 \\implies u = x^2 + C_1 x",
        explanation: 'Divide by $x$ ($x \\neq 0$); the integrating factor is $\\lambda = \\frac{1}{x}$.',
      },
      {
        title: "Second equation ($y' + y = x^2 + C_1 x$)",
        math: "\\lambda = e^x \\implies (e^x y)' = (x^2 + C_1 x)e^x",
        explanation: 'Integrate by parts: $e^x y = (x^2 - 2x + 2)e^x + C_1(x - 1)e^x + c_1$.',
      },
    ],
    answerMath: 'y = c_1 e^{-x} + C_1(x - 1) + x^2 - 2x + 2',
  },
  {
    id: 'operator-factorization-ex-4',
    source: 'diff eq 26 27 11 .pdf, p. 5',
    problem: 'Solve the homogeneous variable-coefficient equation:',
    problemMath: "(x + 1)y'' + (x - 1)y' - 2y = 0",
    steps: [
      {
        title: 'Operator factorization',
        math: '\\bigl[(x + 1)D - 2\\bigr](D + 1)y = (x+1)(y\'\' + y\') - 2(y\' + y) = (x+1)y\'\' + (x-1)y\' - 2y',
        explanation: 'Expanding confirms the factorization matches identically! Set $u = (D + 1)y$.',
      },
      {
        title: "First equation: $(x+1)u' - 2u = 0$",
        math: '\\frac{du}{u} = \\frac{2\\,dx}{x + 1} \\implies \\ln|u| = 2\\ln|x + 1| + C \\implies u = C_1(x + 1)^2',
        explanation: 'Separate variables and solve for $u(x)$.',
      },
      {
        title: "Second equation: $y' + y = C_1(x^2 + 2x + 1)$",
        math: "\\lambda = e^x \\implies (e^x y)' = C_1(x^2 + 2x + 1)e^x \\implies e^x y = C_1(x^2 + 1)e^x + c_2",
        explanation: 'Check: $\\bigl[(x^2 + 1)e^x\\bigr]\' = (x^2 + 2x + 1)e^x$. Divide by $e^x$.',
      },
    ],
    answerMath: 'y = c_1(x^2 + 1) + c_2 e^{-x}',
  },
  {
    id: 'operator-factorization-ex-5',
    source: 'diff eq 26 27 11 .pdf, p. 6',
    problem: 'Solve the homogeneous variable-coefficient equation:',
    problemMath: "xy'' - (1 + 3x)y' + 3y = 0",
    steps: [
      {
        title: 'Operator factorization',
        math: "(xD - 1)(D - 3)y = x(y'' - 3y') - (y' - 3y) = xy'' - (1 + 3x)y' + 3y",
        explanation: 'Set $u = (D - 3)y$.',
      },
      {
        title: "First equation: $xu' - u = 0$",
        math: '\\frac{du}{u} = \\frac{dx}{x} \\implies u = C_1 x',
        explanation: 'Found $u(x)$.',
      },
      {
        title: "Second equation: $y' - 3y = C_1 x$",
        math: "\\lambda = e^{-3x} \\implies (e^{-3x} y)' = C_1 x e^{-3x} \\implies e^{-3x} y = -\\frac{C_1}{9}(3x + 1)e^{-3x} + C_2",
        explanation: 'Multiply every term by $e^{3x}$ (including the constant $C_2$!) and set $c_1 = -C_1/9$.',
      },
    ],
    answerMath: 'y = c_1(3x + 1) + C_2 e^{3x}',
  },
  {
    id: 'operator-factorization-ex-6',
    source: 'diff eq 26 27 11 .pdf, p. 7',
    problem: 'Solve by operator factorization:',
    problemMath: "y'' - y = 2\\cos x",
    steps: [
      {
        title: 'Factorization and substitution $u = (D + 1)y$',
        math: '(D - 1)(D + 1)y = 2\\cos x \\implies u\' - u = 2\\cos x',
        explanation: 'Integrating factor $\\lambda = e^{-x}$: $(e^{-x}u)\' = 2e^{-x}\\cos x$.',
      },
      {
        title: 'Find $u(x)$',
        math: 'u = \\sin x - \\cos x + C_1 e^x',
        explanation: 'Check: $u\' - u = (\\cos x + \\sin x) - (\\sin x - \\cos x) = 2\\cos x$!',
      },
      {
        title: "Second equation: $y' + y = \\sin x - \\cos x + C_1 e^x$",
        math: "\\lambda = e^x \\implies (e^x y)' = e^x(\\sin x - \\cos x) + C_1 e^{2x} \\implies e^x y = -e^x\\cos x + \\frac{C_1}{2}e^{2x} + C_2",
        explanation: 'Check: $(-e^x\\cos x)\' = e^x(\\sin x - \\cos x)$! Multiply through by $e^{-x}$.',
      },
    ],
    answerMath: 'y = c_1 e^x + C_2 e^{-x} - \\cos x',
  },
];

export const reductionOfOrderExamples: WorkedExample[] = [
  {
    id: 'reduction-of-order-ex-1',
    source: 'diff eq 26 27 11 .pdf, p. 8',
    problem:
      'Given that $y_1 = x$ is a solution of the equation below, find the general solution by reduction of order:',
    problemMath: "x^2 y'' - 4xy' + 4y = 0, \\qquad y_1 = x",
    steps: [
      {
        title: 'Substitution $y = xv$ and derivatives',
        math: "y = xv, \\qquad y' = xv' + v, \\qquad y'' = xv'' + 2v'",
        explanation: 'Differentiate the product $xv$ twice.',
      },
      {
        title: 'Substitute into the equation',
        math: "x^2(xv'' + 2v') - 4x(xv' + v) + 4xv = 0 \\implies x^3 v'' - 2x^2 v' = 0",
        explanation:
          "The terms containing $v$ ($-4xv + 4xv$) cancel — check passed! Divide by $x^2$ (for $x \\neq 0$): $xv'' - 2v' = 0$.",
      },
      {
        title: "Substitute $w = v'$ and solve the 1st-order DE",
        math: 'x\\frac{dw}{dx} = 2w \\implies \\frac{dw}{w} = \\frac{2}{x}\\,dx \\implies \\ln|w| = 2\\ln|x| + C \\implies w = C_1 x^2',
        explanation: 'Separate variables and solve for $w$.',
      },
      {
        title: "Integrate $v' = w$ and substitute back for $y$",
        math: 'v = \\int C_1 x^2\\,dx + C_2 = c_1 x^3 + c_2 \\implies y = xv = c_1 x^4 + c_2 x',
        explanation: 'Relabel $c_1 = C_1/3$, $c_2 = C_2$, and multiply $v$ by $x$.',
      },
    ],
    answerMath: 'y = c_1 x^4 + c_2 x',
  },
  {
    id: 'reduction-of-order-ex-2',
    source: 'diff eq 26 27 11 .pdf, p. 9',
    problem:
      'Given that $y_1 = e^x$ is a solution of the homogeneous part, find the general solution:',
    problemMath: "xy'' + 2(1 - x)y' + (x - 2)y = 2e^x, \\qquad y_1 = e^x",
    steps: [
      {
        title: 'Substitute $y = e^x v$ and cancel $v$',
        math: "x(v'' + 2v' + v) + 2(1 - x)(v' + v) + (x - 2)v = 2",
        explanation: 'Divide through by $e^x$. Coefficient of $v$: $x + 2 - 2x + x - 2 = 0$! Coefficient of $v\'$: $2x + 2 - 2x = 2$. This leaves $xv\'\' + 2v\' = 2$.',
      },
      {
        title: "Linear DE for $w = v'$",
        math: "w' + \\frac{2}{x}w = \\frac{2}{x} \\implies (x^2 w)' = 2x \\implies x^2 w = x^2 + C_1 \\implies w = 1 + \\frac{C_1}{x^2}",
        explanation: 'The integrating factor is $\\lambda(x) = x^2$.',
      },
      {
        title: 'Integrate $v\' = w$ and return to $y = e^x v$',
        math: 'v = x - \\frac{C_1}{x} + C_2 \\implies y = x e^x + c_1 \\frac{e^x}{x} + C_2 e^x',
        explanation: 'Relabel $c_1 = -C_1$.',
      },
    ],
    answerMath: 'y = c_1 \\frac{e^x}{x} + C_2 e^x + x e^x',
  },
  {
    id: 'reduction-of-order-ex-3',
    source: 'diff eq 26 27 11 .pdf, p. 10',
    problem: 'Given that $y_1 = e^x$ is a solution of the equation, find the general solution:',
    problemMath: "xy'' - (x + 2)y' + 2y = 0, \\qquad y_1 = e^x",
    steps: [
      {
        title: 'Substitute $y = e^x v$ and divide by $e^x$',
        math: "x(v'' + 2v' + v) - (x + 2)(v' + v) + 2v = 0 \\implies xv'' + (x - 2)v' = 0",
        explanation: 'The terms with $v$ vanish: $x - x - 2 + 2 = 0$.',
      },
      {
        title: "Substitute $w = v'$ and separate variables",
        math: '\\frac{dw}{w} = \\left(\\frac{2}{x} - 1\\right)dx \\implies \\ln|w| = 2\\ln|x| - x + C \\implies w = C_1 x^2 e^{-x}',
        explanation: 'Integrate to find $w(x)$.',
      },
      {
        title: 'Integrate by parts and return to $y$',
        math: 'v = \\int C_1 x^2 e^{-x}\\,dx + C_2 = -C_1(x^2 + 2x + 2)e^{-x} + C_2',
        explanation: 'Multiply $v$ by $e^x$: the exponential in the first term cancels! Relabel $c_1 = -C_1$.',
      },
    ],
    answerMath: 'y = c_1(x^2 + 2x + 2) + C_2 e^x',
  },
  {
    id: 'reduction-of-order-ex-4',
    source: 'diff eq 26 27 11 .pdf, p. 11',
    problem: 'Given that $y_1 = x$ is a solution of the homogeneous part, find the general solution ($x > 0$):',
    problemMath: "x^2 y'' - xy' + y = x, \\qquad y_1 = x",
    steps: [
      {
        title: 'Substitute $y = xv$',
        math: "x^2(xv'' + 2v') - x(xv' + v) + xv = x \\implies x^3 v'' + x^2 v' = x",
        explanation: 'The $v$ terms cancel. Divide by $x^2$: $xw\' + w = \\frac{1}{x}$.',
      },
      {
        title: "Integrate for $w = v'$",
        math: "(xw)' = \\frac{1}{x} \\implies xw = \\ln x + C_1 \\implies w = \\frac{\\ln x + C_1}{x}",
        explanation: 'The left-hand side is immediately the derivative $(xw)\'$!',
      },
      {
        title: 'Integrate $v\' = w$ and return to $y$',
        math: 'v = \\frac{1}{2}(\\ln x)^2 + C_1 \\ln x + C_2 \\implies y = C_1 x\\ln x + C_2 x + \\frac{1}{2}x(\\ln x)^2',
        explanation: 'Use the substitution $t = \\ln x \\Rightarrow dt = dx/x$.',
      },
    ],
    answerMath: 'y = C_2 x + C_1 x\\ln x + \\frac{1}{2}x(\\ln x)^2',
  },
  {
    id: 'reduction-of-order-ex-5',
    source: 'diff eq 26 27 11 .pdf, p. 12',
    problem: 'Given that $y_1 = x^2$ is a solution of the homogeneous part, find the general solution:',
    problemMath: "x^2 y'' + xy' - 4y = -6x - 4, \\qquad y_1 = x^2",
    steps: [
      {
        title: 'Substitute $y = x^2 v$',
        math: "y' = x^2 v' + 2xv, \\quad y'' = x^2 v'' + 4xv' + 2v \\implies x^4 v'' + 5x^3 v' = -6x - 4",
        explanation: 'The $v$ terms ($2 + 2 - 4 = 0$) cancel! Divide by $x^4$: $w\' + \\frac{5}{x}w = -6x^{-3} - 4x^{-4}$.',
      },
      {
        title: 'Integrating factor $\\lambda(x) = x^5$',
        math: "(x^5 w)' = -6x^2 - 4x \\implies x^5 w = -2x^3 - 2x^2 + C_1 \\implies w = -2x^{-2} - 2x^{-3} + C_1 x^{-5}",
        explanation: 'We found $w = v\'$.',
      },
      {
        title: 'Integrate $v\' = w$ and multiply by $x^2$',
        math: 'v = 2x^{-1} + x^{-2} - \\frac{C_1}{4}x^{-4} + C_2 \\implies y = x^2 v = C_2 x^2 + \\frac{c_1}{x^2} + 2x + 1',
        explanation: 'Set $c_1 = -C_1/4$. Check the particular solution: $x(2) - 4(2x + 1) = -6x - 4$!',
      },
    ],
    answerMath: 'y = C_2 x^2 + \\frac{c_1}{x^2} + 2x + 1',
  },
];
