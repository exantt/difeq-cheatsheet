import type { WorkedExample } from '../../../../types/course';

export const bernoulliExamples: WorkedExample[] = [
  {
    id: 'bernoulli-ex-1',
    source: 'diff eq 26 27 4.pdf, p. 1',
    problem: 'Solve the Bernoulli differential equation:',
    problemMath: '\\frac{dy}{dx} + y = xy^3',
    steps: [
      {
        title: 'Dividing by $y^3$ and substituting',
        math: "y^{-3}y' + y^{-2} = x, \\qquad z = y^{1-3} = y^{-2}, \\quad z' = -2y^{-3}y'",
        explanation:
          'Here $n = 3$. Note that $y = 0$ is a separate solution. Divide by $y^3$ and introduce $z = y^{-2}$.',
      },
      {
        title: 'Linear equation in $z$',
        math: "-\\frac{1}{2}z' + z = x \\implies z' - 2z = -2x",
        explanation: "Multiply the equation by $-2$ to bring it to the standard form $z' + p(x)z = q(x)$.",
      },
      {
        title: 'Integrating factor and integration',
        math: "\\lambda = e^{\\int -2\\,dx} = e^{-2x} \\implies (z e^{-2x})' = -2x e^{-2x}",
        explanation: 'Integrate the right-hand side by parts: $\\int (-2x)e^{-2x}\\,dx = xe^{-2x} + \\frac{1}{2}e^{-2x} + C$.',
      },
      {
        title: 'Solving for $z$ and back-substituting',
        math: 'z e^{-2x} = \\left(x + \\frac{1}{2}\\right)e^{-2x} + C \\implies y^{-2} = x + \\frac{1}{2} + Ce^{2x}',
        explanation: 'Multiply both sides by $e^{2x}$ and substitute $z = y^{-2}$.',
      },
    ],
    answerMath: '\\frac{1}{y^2} = x + \\frac{1}{2} + Ce^{2x}, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-2',
    source: 'diff eq 26 27 4.pdf, p. 2 (Example 1)',
    problem: 'Solve the Bernoulli equation:',
    problemMath: "3y^2 y' + y^3 = e^{-x}",
    steps: [
      {
        title: 'Direct substitution $z = y^3$',
        math: "z = y^3 \\implies z' = 3y^2 y' \\implies z' + z = e^{-x}",
        explanation: "Here we do not even need to divide by $y^2$ — $3y^2 y'$ is already the derivative of $y^3$!",
      },
      {
        title: 'Integrating factor and integration',
        math: "\\lambda = e^x \\implies (e^x z)' = 1 \\implies e^x z = x + C",
        explanation: 'Multiply by $e^x$: the right-hand side becomes $e^x e^{-x} = 1$.',
      },
      {
        title: 'Back-substitution',
        math: 'y^3 = (x + C)e^{-x}',
        explanation: 'Divide by $e^x$ and substitute back $z = y^3$.',
      },
    ],
    answerMath: 'y^3 = (x + C)e^{-x}',
  },
  {
    id: 'bernoulli-ex-3',
    source: 'diff eq 26 27 4.pdf, p. 2 (Example 2)',
    problem: 'Solve the Bernoulli equation:',
    problemMath: "x\\frac{dy}{dx} + y = -2x^6 y^4",
    steps: [
      {
        title: 'Dividing by $xy^4$ and substituting $z = y^{-3}$',
        math: "y^{-4}y' + \\frac{1}{x}y^{-3} = -2x^5, \\qquad z = y^{-3}, \\quad z' = -3y^{-4}y'",
        explanation: "Note the trivial solution $y = 0$ separately. Multiply by $-3$: $z' - \\frac{3}{x}z = 6x^5$.",
      },
      {
        title: 'Integrating factor $\\lambda(x)$',
        math: "\\lambda = e^{\\int -\\frac{3}{x}\\,dx} = x^{-3} \\implies (x^{-3} z)' = 6x^2 \\implies x^{-3} z = 2x^3 + C",
        explanation: 'Multiply the equation by $x^{-3}$ and integrate.',
      },
      {
        title: 'Back-substitution',
        math: 'z = 2x^6 + C x^3 \\implies \\frac{1}{y^3} = 2x^6 + C x^3',
        explanation: 'Return to $y$.',
      },
    ],
    answerMath: '\\frac{1}{y^3} = 2x^6 + C x^3, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-4',
    source: 'diff eq 26 27 4.pdf, p. 3 (Example)',
    problem: 'Solve the Bernoulli equation ($a \\in \\mathbb{R}$):',
    problemMath: "(1 - x^2)y' - xy = axy^2 \\quad (a \\in \\mathbb{R})",
    steps: [
      {
        title: 'Dividing by $(1 - x^2)y^2$ and substituting $z = y^{-1}$',
        math: "y^{-2}y' - \\frac{x}{1 - x^2}y^{-1} = \\frac{ax}{1 - x^2}, \\qquad z = \\frac{1}{y}, \\quad z' = -y^{-2}y'",
        explanation: "Note $y = 0$. We obtain the linear DE: $z' + \\frac{x}{1 - x^2}z = -\\frac{ax}{1 - x^2}$.",
      },
      {
        title: 'Integrating factor $\\lambda(x)$',
        math: "\\lambda = e^{\\int \\frac{x}{1-x^2}\\,dx} = e^{-\\frac{1}{2}\\ln|1-x^2|} = \\frac{1}{\\sqrt{|1 - x^2|}}",
        explanation: "The equation collapses to $(\\lambda z)' = -\\frac{ax}{(1-x^2)\\sqrt{|1-x^2|}}$.",
      },
      {
        title: 'Integrating (most convenient for $|x| < 1$)',
        math: "\\left(\\frac{z}{\\sqrt{1-x^2}}\\right)' = \\frac{-ax}{(1-x^2)^{3/2}} \\implies \\frac{z}{\\sqrt{1-x^2}} = -\\frac{a}{\\sqrt{1-x^2}} + C",
        explanation: 'Check: $\\frac{d}{dx}\\left(-a(1-x^2)^{-1/2}\\right) = -ax(1-x^2)^{-3/2}$. Multiply by $\\sqrt{1-x^2}$.',
      },
    ],
    answerMath: '\\frac{1}{y} = -a + C\\sqrt{1 - x^2}, \\qquad y = 0 \\quad (|x| < 1)',
    note: 'Similarly, for $|x| > 1$ we obtain $\\frac{1}{y} = -a + C\\sqrt{x^2 - 1}$.',
  },
  {
    id: 'bernoulli-ex-5',
    source: 'diff eq 26 27 4.pdf, p. 3 (Exercise 1)',
    problem: 'Solve the exercise:',
    problemMath: "xy' = 2(y - \\sqrt{xy})",
    steps: [
      {
        title: 'Writing in Bernoulli form ($x > 0, y \\ge 0$)',
        math: "y' - \\frac{2}{x}y = -\\frac{2}{\\sqrt{x}}y^{1/2}",
        explanation: 'Here $n = \\frac{1}{2}$. The trivial solution $y = 0$ also satisfies the equation.',
      },
      {
        title: 'Substitution $z = y^{1 - 1/2} = \\sqrt{y}$',
        math: "z' = \\frac{1}{2}y^{-1/2}y' \\implies z' - \\frac{1}{x}z = -\\frac{1}{\\sqrt{x}}",
        explanation: 'Multiply both sides by $\\frac{1}{2}y^{-1/2}$.',
      },
      {
        title: 'Integrating factor and integration',
        math: "\\lambda = \\frac{1}{x} \\implies \\left(\\frac{z}{x}\\right)' = -x^{-3/2} \\implies \\frac{z}{x} = 2x^{-1/2} + C",
        explanation: 'Multiply by $x$ and substitute back $z = \\sqrt{y}$.',
      },
    ],
    answerMath: '\\sqrt{y} = 2\\sqrt{x} + C x, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-6',
    source: 'diff eq 26 27 4.pdf, p. 3 (Exercise 2)',
    problem: 'Solve the exercise (Bernoulli equation in $x(y)$):',
    problemMath: '2y\\,dx + x(x^2 \\ln y - 1)\\,dy = 0',
    steps: [
      {
        title: 'Rewriting in terms of $\\frac{dx}{dy}$',
        math: '2y\\frac{dx}{dy} - x = -x^3 \\ln y \\implies \\frac{dx}{dy} - \\frac{1}{2y}x = -\\frac{\\ln y}{2y}x^3',
        explanation: 'This is a Bernoulli equation for $x(y)$ with $n = 3$! ($x = 0$ is also a solution.)',
      },
      {
        title: 'Substitution $z = x^{-2}$',
        math: "z' = -2x^{-3}\\frac{dx}{dy} \\implies \\frac{dz}{dy} + \\frac{1}{y}z = \\frac{\\ln y}{y}",
        explanation: 'Multiply by $-2x^{-3}$ to obtain a linear DE for $z(y)$.',
      },
      {
        title: 'Integrating factor $\\lambda(y) = y$',
        math: "(yz)' = \\ln y \\implies yz = y\\ln y - y + C \\implies \\frac{1}{x^2} = \\ln y - 1 + \\frac{C}{y}",
        explanation: 'Recall: $\\int \\ln y\\,dy = y\\ln y - y$.',
      },
    ],
    answerMath: '\\frac{1}{x^2} = \\ln y - 1 + \\frac{C}{y}, \\qquad x = 0',
  },
];

export const riccatiExamples: WorkedExample[] = [
  {
    id: 'riccati-ex-1',
    source: 'diff eq 26 27 4.pdf, p. 5',
    problem: 'Solve the Riccati equation, given the particular solution $y_1 = \\frac{2}{x}$:',
    problemMath: "y' + y^2 + \\frac{1}{x}y - \\frac{4}{x^2} = 0, \\qquad y_1 = \\frac{2}{x}",
    steps: [
      {
        title: 'Substitution and derivative',
        math: "y = \\frac{2}{x} + \\frac{1}{u}, \\qquad y' = -\\frac{2}{x^2} - \\frac{u'}{u^2}",
        explanation: 'Substitute the expressions for $y$ and its derivative into the equation.',
      },
      {
        title: 'Substituting and canceling terms without $u$',
        math: "\\left(-\\frac{2}{x^2} - \\frac{u'}{u^2}\\right) + \\left(\\frac{4}{x^2} + \\frac{4}{xu} + \\frac{1}{u^2}\\right) + \\left(\\frac{2}{x^2} + \\frac{1}{xu}\\right) - \\frac{4}{x^2} = 0",
        explanation:
          "Check the $x^{-2}$ terms: $-2 + 4 + 2 - 4 = 0$ — they cancel! What remains is $-\\frac{u'}{u^2} + \\frac{5}{xu} + \\frac{1}{u^2} = 0$.",
      },
      {
        title: 'Reducing to a linear DE in $u$',
        math: "u' - \\frac{5}{x}u = 1",
        explanation: 'Multiply both sides of the equation by $-u^2$.',
      },
      {
        title: 'Solving the linear equation',
        math: "\\lambda = e^{\\int -\\frac{5}{x}\\,dx} = x^{-5} \\implies (x^{-5}u)' = x^{-5} \\implies x^{-5}u = -\\frac{x^{-4}}{4} + C",
        explanation: 'Hence $u = Cx^5 - \\frac{x}{4} = \\frac{C_1 x^5 - x}{4}$ (where $C_1 = 4C$).',
      },
      {
        title: 'Back-substitution',
        math: 'y = \\frac{2}{x} + \\frac{1}{u} = \\frac{2}{x} + \\frac{4}{C_1 x^5 - x}',
        explanation: 'Substitute the found $u(x)$ back into $y = y_1 + \\frac{1}{u}$.',
      },
    ],
    answerMath: 'y = \\frac{2}{x} + \\frac{4}{C_1 x^5 - x}',
  },
  {
    id: 'riccati-ex-2',
    source: 'diff eq 26 27 4.pdf, p. 4',
    problem: 'Solve the Riccati equation, given the particular solution $y_1 = 1$:',
    problemMath: "\\frac{dy}{dx} = (1 - x)y^2 + (2x - 1)y - x, \\qquad y_1 = 1",
    steps: [
      {
        title: 'Substitution $y = 1 + \\frac{1}{u}$',
        math: "y' = -\\frac{u'}{u^2}, \\qquad -\\frac{u'}{u^2} = (1-x)\\!\\left(1 + \\frac{2}{u} + \\frac{1}{u^2}\\right) + (2x-1)\\!\\left(1 + \\frac{1}{u}\\right) - x",
        explanation: 'The terms free of $u$ cancel: $(1-x) + (2x-1) - x = 0$!',
      },
      {
        title: 'Reducing to a linear DE for $u$',
        math: "-\\frac{u'}{u^2} = \\frac{1}{u} + \\frac{1 - x}{u^2} \\implies u' + u = x - 1",
        explanation: 'Multiply both sides by $-u^2$ (coefficient of $1/u$: $2 - 2x + 2x - 1 = 1$).',
      },
      {
        title: 'Solving the linear DE',
        math: "\\lambda = e^x \\implies (e^x u)' = (x - 1)e^x \\implies e^x u = (x - 2)e^x + C \\implies u = x - 2 + Ce^{-x}",
        explanation: 'Integrated by parts: $\\int (x-1)e^x\\,dx = (x-1)e^x - e^x = (x-2)e^x$.',
      },
    ],
    answerMath: 'y = 1 + \\frac{1}{x - 2 + C e^{-x}}',
  },
  {
    id: 'riccati-ex-3',
    source: 'diff eq 26 27 4.pdf, p. 6 (Example)',
    problem: 'Solve the Riccati equation, given the particular solution $y_1 = x$:',
    problemMath: "y' + 2xy = 1 + x^2 + y^2, \\qquad y_1 = x",
    steps: [
      {
        title: 'Substitution $y = x + \\frac{1}{u}$',
        math: "\\left(1 - \\frac{u'}{u^2}\\right) + 2x\\!\\left(x + \\frac{1}{u}\\right) = 1 + x^2 + \\left(x^2 + \\frac{2x}{u} + \\frac{1}{u^2}\\right)",
        explanation: 'All terms without $u$ ($1 + 2x^2 = 1 + 2x^2$) and even the $\\frac{2x}{u}$ terms cancel out!',
      },
      {
        title: 'Equation for $u$',
        math: "-\\frac{u'}{u^2} = \\frac{1}{u^2} \\implies u' = -1 \\implies u = C - x",
        explanation: 'Multiply by $-u^2$ and integrate directly.',
      },
    ],
    answerMath: 'y = x + \\frac{1}{C - x}',
  },
  {
    id: 'riccati-ex-4',
    source: 'diff eq 26 27 4.pdf, p. 6 (Exercise 1)',
    problem: 'Solve the exercise (spot a simple particular solution $y_1$):',
    problemMath: "xy' - y^2 + (2x + 1)y = x^2 + 2x",
    steps: [
      {
        title: 'Finding the particular solution $y_1 = x$',
        math: 'x(1) - x^2 + (2x + 1)x = x - x^2 + 2x^2 + x = x^2 + 2x',
        explanation: 'The linear function $y_1 = x$ works perfectly!',
      },
      {
        title: 'Substitution $y = x + \\frac{1}{u}$',
        math: "x\\!\\left(1 - \\frac{u'}{u^2}\\right) - \\left(x^2 + \\frac{2x}{u} + \\frac{1}{u^2}\\right) + (2x+1)\\!\\left(x + \\frac{1}{u}\\right) = x^2 + 2x",
        explanation: "After simplification we get $-\\frac{xu'}{u^2} + \\frac{1}{u} - \\frac{1}{u^2} = 0$, hence $xu' - u = -1$.",
      },
      {
        title: 'Solving the linear DE for $u$',
        math: "u' - \\frac{1}{x}u = -\\frac{1}{x} \\implies \\left(\\frac{u}{x}\\right)' = -\\frac{1}{x^2} \\implies \\frac{u}{x} = \\frac{1}{x} + C \\implies u = 1 + Cx",
        explanation: 'The integrating factor is $\\lambda = \\frac{1}{x}$. Substitute back into $y = x + \\frac{1}{u}$.',
      },
    ],
    answerMath: 'y = x + \\frac{1}{1 + Cx}',
  },
  {
    id: 'riccati-ex-5',
    source: 'diff eq 26 27 4.pdf, p. 6 (Exercise 2)',
    problem: 'Solve the exercise (find a particular solution $y_1$):',
    problemMath: "e^{-x}\\frac{dy}{dx} + y^2 - 2ye^x = 1 - e^{2x}",
    steps: [
      {
        title: 'Finding the particular solution $y_1 = e^x$',
        math: 'e^{-x}(e^x) + e^{2x} - 2e^{2x} = 1 - e^{2x}',
        explanation: 'The function $y_1 = e^x$ satisfies the equation.',
      },
      {
        title: 'Substitution $y = e^x + \\frac{1}{u}$',
        math: "e^{-x}\\!\\left(e^x - \\frac{u'}{u^2}\\right) + \\left(e^{2x} + \\frac{2e^x}{u} + \\frac{1}{u^2}\\right) - 2e^x\\!\\left(e^x + \\frac{1}{u}\\right) = 1 - e^{2x}",
        explanation: "Both the terms free of $u$ and the $\\frac{2e^x}{u}$ terms cancel! We are left with $-\\frac{e^{-x}u'}{u^2} + \\frac{1}{u^2} = 0$.",
      },
      {
        title: 'Integrating for $u$',
        math: "u' = e^x \\implies u = e^x + C",
        explanation: 'Substitute $u(x)$ into $y = e^x + \\frac{1}{u}$.',
      },
    ],
    answerMath: 'y = e^x + \\frac{1}{e^x + C}',
  },
];

export const applicationsExamples: WorkedExample[] = [
  {
    id: 'applications-ex-1',
    source: 'diff eq 26 27 4.pdf, p. 9 (Example 1)',
    problem:
      'A body at temperature $80^\\circ F$ is placed at $t = 0$ in a medium with constant temperature $50^\\circ F$. After $5$ minutes, its temperature drops to $70^\\circ F$. Find: (a) the temperature after $10$ minutes; (b) the time when the temperature reaches $60^\\circ F$.',
    problemMath: '\\frac{dT}{dt} = -k(T - 50), \\quad T(0)=80, \\quad T(5)=70',
    steps: [
      {
        title: 'General solution of the cooling law',
        math: '\\frac{dT}{T - 50} = -k\\,dt \\implies T(t) = 50 + C e^{-kt}',
        explanation: 'Separate variables and integrate. Here $T_m = 50^\\circ F$.',
      },
      {
        title: 'Finding $C$ from the initial condition $T(0) = 80$',
        math: '80 = 50 + C e^0 \\implies C = 30 \\implies T(t) = 50 + 30 e^{-kt}',
        explanation: 'Substitute $t = 0$ to get $C = 30$.',
      },
      {
        title: 'Finding $e^{-5k}$ and $k$ from $T(5) = 70$',
        math: '70 = 50 + 30 e^{-5k} \\implies e^{-5k} = \\frac{2}{3} \\implies k = \\frac{1}{5}\\ln\\frac{3}{2}',
        explanation: 'From the second condition, immediately isolate the exact value $e^{-5k} = \\frac{2}{3}$.',
      },
      {
        title: 'Answer to part (a): $T(10)$',
        math: 'T(10) = 50 + 30\\left(e^{-5k}\\right)^2 = 50 + 30\\cdot\\frac{4}{9} = 50 + \\frac{40}{3} = 63.\\overline{3}^\\circ F',
        explanation: 'Use $(e^{-5k})^2 = e^{-10k}$ without losing precision to rounding.',
      },
      {
        title: 'Answer to part (b): time when $T = 60^\\circ F$',
        math: '60 = 50 + 30 e^{-kt} \\implies e^{-kt} = \\frac{1}{3} \\implies t = \\frac{\\ln 3}{k} = 5\\frac{\\ln 3}{\\ln(3/2)} \\approx 13.55\\text{ min}',
        explanation: 'Take the natural logarithm of both sides and substitute $k$.',
      },
    ],
    answerMath:
      '\\text{(a) } T(10) = \\frac{190}{3}^\\circ F \\approx 63.3^\\circ F, \\qquad \\text{(b) } t = 5\\frac{\\ln 3}{\\ln(3/2)} \\approx 13.55\\text{ min}',
  },
  {
    id: 'applications-ex-2',
    source: 'diff eq 26 27 4.pdf, p. 10 (Example 2)',
    problem:
      'A cup of coffee has an initial temperature of $150^\\circ F$. After $1$ minute, its temperature is $135^\\circ F$. The room temperature is $70^\\circ F$. Find: (a) the temperature of the coffee after $t$ minutes; (b) how many minutes it takes to cool to $75^\\circ F$.',
    problemMath: '\\frac{dT}{dt} = -k(T - 70), \\quad T(0)=150, \\quad T(1)=135',
    steps: [
      {
        title: 'Model and constant $C$',
        math: 'T(t) = 70 + C e^{-kt}, \\qquad T(0) = 150 \\implies C = 80',
        explanation: 'Here $T_m = 70^\\circ F$, so $T(t) = 70 + 80 e^{-kt}$.',
      },
      {
        title: 'Finding $e^{-k}$ from $T(1) = 135$',
        math: '135 = 70 + 80 e^{-k} \\implies e^{-k} = \\frac{65}{80} = \\frac{13}{16} \\implies k = \\ln\\frac{16}{13} \\approx 0.2076',
        explanation: 'This directly gives the exact formula for part (a).',
      },
      {
        title: 'Time to cool to $75^\\circ F$ (part b)',
        math: '75 = 70 + 80\\left(\\frac{13}{16}\\right)^t \\implies \\left(\\frac{13}{16}\\right)^t = \\frac{1}{16} \\implies t = \\frac{\\ln 16}{\\ln(16/13)} \\approx 13.35\\text{ min}',
        explanation: 'Take the logarithm of both sides.',
      },
    ],
    answerMath:
      '\\text{(a) } T(t) = 70 + 80\\left(\\frac{13}{16}\\right)^t, \\qquad \\text{(b) } t = \\frac{\\ln 16}{\\ln(16/13)} \\approx 13.35\\text{ min}',
  },
  {
    id: 'applications-ex-3',
    source: 'diff eq 26 27 4.pdf, p. 11 (Growth & Decay — Example 1)',
    problem:
      'A bacterial culture grows at a rate proportional to its current size. After $1$ hour there are $1000$ bacteria, and after $4$ hours there are $3000$. Find: (a) the number of bacteria at time $t$; (b) the initial count at $t = 0$.',
    problemMath: '\\frac{dN}{dt} = kN, \\quad N(1) = 1000, \\quad N(4) = 3000',
    steps: [
      {
        title: 'General solution',
        math: 'N(t) = N_0 e^{kt}',
        explanation: 'Write the equations for $t = 1$ and $t = 4$: $N_0 e^k = 1000$ and $N_0 e^{4k} = 3000$.',
      },
      {
        title: 'Dividing the equations to find $k$',
        math: '\\frac{N_0 e^{4k}}{N_0 e^k} = e^{3k} = 3 \\implies e^k = 3^{1/3}, \\quad k = \\frac{\\ln 3}{3} \\approx 0.3662',
        explanation: 'It is convenient to write $e^{kt} = 3^{t/3}$.',
      },
      {
        title: 'Finding $N_0$ and the formula for $N(t)$',
        math: 'N_0 \\cdot 3^{1/3} = 1000 \\implies N_0 = \\frac{1000}{\\sqrt[3]{3}} \\approx 693',
        explanation: 'Substitute $N_0$ into $N(t) = N_0 \\cdot 3^{t/3}$.',
      },
    ],
    answerMath:
      '\\text{(a) } N(t) = 1000\\cdot 3^{(t-1)/3} \\approx 693\\, e^{0.3662 t}, \\qquad \\text{(b) } N_0 = \\frac{1000}{\\sqrt[3]{3}} \\approx 693',
  },
  {
    id: 'applications-ex-4',
    source: 'diff eq 26 27 4.pdf, p. 12 (Growth & Decay — Example 2)',
    problem:
      'A country’s population grows proportionally to its size. In $2$ years it doubled, and after $3$ years it reached $20\\,000$ people. Estimate the initial population.',
    problemMath: '\\frac{dN}{dt} = kN, \\quad N(2) = 2N_0, \\quad N(3) = 20\\,000',
    steps: [
      {
        title: 'Finding $e^k$ from the doubling condition',
        math: 'N_0 e^{2k} = 2N_0 \\implies e^{2k} = 2 \\implies e^k = \\sqrt{2} = 2^{1/2}',
        explanation: 'Divide through by $N_0 > 0$. This gives $N(t) = N_0 \\cdot 2^{t/2}$.',
      },
      {
        title: 'Finding $N_0$ from $N(3) = 20\\,000$',
        math: 'N_0 \\cdot 2^{3/2} = 20\\,000 \\implies N_0 = \\frac{20\\,000}{2\\sqrt{2}} = 5000\\sqrt{2} \\approx 7071',
        explanation: 'Solve for $N_0$ and evaluate numerically.',
      },
    ],
    answerMath: 'N_0 = 5000\\sqrt{2} \\approx 7071 \\text{ people}',
  },
];
