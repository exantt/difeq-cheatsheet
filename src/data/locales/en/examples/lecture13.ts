import type { WorkedExample } from '../../../../types/course';

export const systemsNormalMatrixExamples: WorkedExample[] = [
  {
    id: 'systems-normal-ex-1',
    source: 'diff eq 26 27 13sol .pdf, p. 2 (Example 2)',
    problem:
      'Rewrite the 4th-order linear DE as a system of first-order linear DEs (including the initial conditions):',
    problemMath: "y^{(4)} + 3y'' - \\sin(t)y' + 8y = t^2, \\quad y(0)=1,\\; y'(0)=2,\\; y''(0)=3,\\; y'''(0)=4",
    steps: [
      {
        title: 'Introduce state variables',
        math: "u = y, \\quad v = y', \\quad w = y'', \\quad \\theta = y'''",
        explanation: 'The order is $4$, so we introduce exactly $4$ variables (up to the 3rd derivative inclusive).',
      },
      {
        title: 'Relations between variables',
        math: "u' = v, \\quad v' = w, \\quad w' = \\theta, \\quad \\theta' = y^{(4)}",
        explanation: 'Each variable is the derivative of the previous one.',
      },
      {
        title: 'Solve for the highest derivative',
        math: "\\theta' = t^2 - 3w + \\sin(t)v - 8u",
        explanation: 'Substitute $u, v, w$ into the original equation and move everything except $y^{(4)}$ to the right-hand side.',
      },
    ],
    answerMath:
      "\\begin{cases} u'=v,\\; v'=w,\\; w'=\\theta \\\\ \\theta' = t^2 - 3w + \\sin(t)v - 8u \\end{cases}, \\quad u(0)=1,\\; v(0)=2,\\; w(0)=3,\\; \\theta(0)=4",
  },
  {
    id: 'systems-normal-ex-2',
    source: 'diff eq 26 27 13sol .pdf, p. 2 (Example 1)',
    problem: 'Rewrite the 2nd-order linear DE as a first-order system (including the initial conditions):',
    problemMath: "2y'' - 5y' + y = 0, \\qquad y(3) = 6, \\quad y'(3) = -1",
    steps: [
      {
        title: 'Introduce variables $u = y$ and $v = y\'$',
        math: "u' = v, \\qquad v' = y'' = \\frac{5y' - y}{2} = -\\frac{1}{2}u + \\frac{5}{2}v",
        explanation: 'Solve for the highest derivative $y\'\'$ by dividing by $2$.',
      },
      {
        title: 'Translate the initial conditions',
        math: 'u(3) = 6, \\qquad v(3) = -1',
        explanation: 'The initial conditions carry over at the same point $t = 3$.',
      },
    ],
    answerMath:
      "\\begin{cases} u' = v \\\\ v' = -\\frac{1}{2}u + \\frac{5}{2}v \\end{cases}, \\qquad u(3) = 6, \\quad v(3) = -1",
  },
  {
    id: 'systems-normal-ex-3',
    source: 'diff eq 26 27 13sol .pdf, p. 3 (Example 3)',
    problem: 'Convert the system of linear DEs into matrix form:',
    problemMath: "x_1' = 4x_1 + 7x_2, \\qquad x_2' = -2x_1 - 5x_2",
    steps: [
      {
        title: 'Identify the unknown vector and coefficient matrix',
        math: "\\mathbf{x} = \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}, \\qquad A = \\begin{pmatrix} 4 & 7 \\\\ -2 & -5 \\end{pmatrix}",
        explanation: 'The system is homogeneous ($\\mathbf{F}(t) = \\mathbf{0}$), so it is written as $\\mathbf{x}\' = A\\mathbf{x}$.',
      },
    ],
    answerMath:
      "\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} 4 & 7 \\\\ -2 & -5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}",
  },
];

export const systemsEliminationExamples: WorkedExample[] = [
  {
    id: 'systems-elimination-ex-1',
    source: 'diff eq 26 27 13sol .pdf, p. 5',
    problem: 'Solve the system by the method of elimination:',
    problemMath: '\\begin{cases} \\dfrac{dx}{dt} = y \\\\[6pt] \\dfrac{dy}{dt} = x \\end{cases}',
    steps: [
      {
        title: 'Operator form',
        math: '\\begin{cases} Dx - y = 0 \\\\ x - Dy = 0 \\end{cases}',
        explanation: 'Move all unknowns to the left-hand side and introduce the operator $D = \\frac{d}{dt}$.',
      },
      {
        title: 'Eliminate $y$',
        math: 'D(Dx - y) - (x - Dy) = 0 \\implies (D^2 - 1)x = 0',
        explanation: 'Apply $D$ to the first equation and subtract the second — the $Dy$ terms cancel.',
      },
      {
        title: 'Find $x(t)$',
        math: '\\lambda^2 - 1 = 0 \\implies \\lambda = \\pm 1 \\implies x(t) = c_1 e^t + c_2 e^{-t}',
        explanation: 'The operator order is $2$, so the solution has exactly two constants $c_1, c_2$.',
      },
      {
        title: 'Find $y(t)$',
        math: 'y(t) = \\frac{dx}{dt} = c_1 e^t - c_2 e^{-t}',
        explanation: 'Substitute $x(t)$ into the first equation — no integration is needed, so no extra constants appear.',
      },
    ],
    answerMath: 'x(t) = c_1 e^t + c_2 e^{-t}, \\qquad y(t) = c_1 e^t - c_2 e^{-t}',
  },
  {
    id: 'systems-elimination-ex-2',
    source: 'diff eq 26 27 13sol .pdf, p. 6',
    problem: 'Solve the system by the method of elimination:',
    problemMath: "\\begin{cases} x' = 5x + 2y \\\\ y' = -x + 3y \\end{cases}",
    steps: [
      {
        title: 'Operator form and eliminate $y$',
        math: '\\begin{cases} (D - 5)x - 2y = 0 \\\\ x + (D - 3)y = 0 \\end{cases} \\implies \\bigl[(D-5)(D-3) + 2\\bigr]x = 0',
        explanation: 'Expand the product: $(D^2 - 8D + 17)x = 0$.',
      },
      {
        title: 'Solve for $x(t)$',
        math: '\\lambda^2 - 8\\lambda + 17 = 0 \\implies \\lambda = 4 \\pm i \\implies x(t) = e^{4t}(c_1 \\cos t + c_2 \\sin t)',
        explanation: 'Complex roots with $a = 4, b = 1$.',
      },
      {
        title: 'Solve algebraically for $y(t)$ from the 1st equation',
        math: "2y = x' - 5x = e^{4t}\\bigl[(c_2 - c_1)\\cos t - (c_1 + c_2)\\sin t\\bigr]",
        explanation: 'Divide by $2$ (no extra constants arise).',
      },
    ],
    answerMath:
      'x(t) = e^{4t}(c_1\\cos t + c_2\\sin t), \\qquad y(t) = \\frac{1}{2}e^{4t}\\bigl[(c_2 - c_1)\\cos t - (c_1 + c_2)\\sin t\\bigr]',
  },
  {
    id: 'systems-elimination-ex-3',
    source: 'diff eq 26 27 13sol .pdf, p. 7 (IVP)',
    problem: 'Solve the initial value problem for the system:',
    problemMath: "\\begin{cases} x' = 4x + 6y \\\\ y' = -3x - 5y \\end{cases}, \\qquad x(0) = 1, \\quad y(0) = 0",
    steps: [
      {
        title: 'Eliminate $y$',
        math: '\\bigl[(D - 4)(D + 5) + 18\\bigr]x = 0 \\implies (D^2 + D - 2)x = 0 \\implies (D - 1)(D + 2)x = 0',
        explanation: 'Hence $x(t) = c_1 e^t + c_2 e^{-2t}$.',
      },
      {
        title: 'Find $y(t)$ from the 1st equation',
        math: "6y = x' - 4x = -3c_1 e^t - 6c_2 e^{-2t} \\implies y(t) = -\\frac{c_1}{2}e^t - c_2 e^{-2t}",
        explanation: 'Substitute $x$ and $x\'$, then divide by $6$.',
      },
      {
        title: 'Apply initial conditions $x(0)=1,\\; y(0)=0$',
        math: '\\begin{cases} c_1 + c_2 = 1 \\\\ -\\frac{c_1}{2} - c_2 = 0 \\end{cases} \\implies c_1 = 2, \\quad c_2 = -1',
        explanation: 'Add the two equations: $\\frac{c_1}{2} = 1 \\implies c_1 = 2, c_2 = -1$.',
      },
    ],
    answerMath: 'x(t) = 2e^t - e^{-2t}, \\qquad y(t) = -e^t + e^{-2t}',
  },
  {
    id: 'systems-elimination-ex-4',
    source: 'diff eq 26 27 13sol .pdf, p. 8 (IVP)',
    problem: 'Solve the initial value problem for the system:',
    problemMath: "\\begin{cases} x' = 4x - 3y \\\\ y' = 6x - 7y \\end{cases}, \\qquad x(0) = 2, \\quad y(0) = -1",
    steps: [
      {
        title: 'Eliminate $y$',
        math: '\\bigl[(D - 4)(D + 7) + 18\\bigr]x = 0 \\implies (D^2 + 3D - 10)x = 0 \\implies (D - 2)(D + 5)x = 0',
        explanation: 'We get $x(t) = c_1 e^{2t} + c_2 e^{-5t}$.',
      },
      {
        title: 'Find $y(t)$ from the 1st equation',
        math: "3y = 4x - x' = 2c_1 e^{2t} + 9c_2 e^{-5t} \\implies y(t) = \\frac{2}{3}c_1 e^{2t} + 3c_2 e^{-5t}",
        explanation: 'Divide by $3$.',
      },
      {
        title: 'Apply initial conditions',
        math: '\\begin{cases} c_1 + c_2 = 2 \\\\ \\frac{2}{3}c_1 + 3c_2 = -1 \\end{cases} \\implies c_1 = 3, \\quad c_2 = -1',
        explanation: 'Check: $x(0) = 3 - 1 = 2$, $y(0) = 2 - 3 = -1$.',
      },
    ],
    answerMath: 'x(t) = 3e^{2t} - e^{-5t}, \\qquad y(t) = 2e^{2t} - 3e^{-5t}',
  },
  {
    id: 'systems-elimination-ex-5',
    source: 'diff eq 26 27 13sol .pdf, p. 9 (2nd-order system)',
    problem: 'Solve the system of 2nd-order differential equations:',
    problemMath: '\\begin{cases} (D^2 + 3)x - y = 0 \\\\ -2x + (D^2 + 2)y = 0 \\end{cases}',
    steps: [
      {
        title: 'Eliminate $x$',
        math: '2\\bigl[(D^2+3)x - y\\bigr] + (D^2+3)\\bigl[-2x + (D^2+2)y\\bigr] = 0 \\implies (D^4 + 5D^2 + 4)y = 0',
        explanation: 'The 4th-order operator factors: $(\\lambda^2 + 4)(\\lambda^2 + 1) = 0 \\implies \\lambda = \\pm 2i, \\pm i$.',
      },
      {
        title: 'General solution for $y(t)$',
        math: 'y(t) = c_1 \\cos 2t + c_2 \\sin 2t + c_3 \\cos t + c_4 \\sin t',
        explanation: 'Four independent constants (the order of the system determinant is $4$).',
      },
      {
        title: 'Find $x(t)$ from the second equation ($2x = y\'\' + 2y$)',
        math: "y'' = -4c_1\\cos 2t - 4c_2\\sin 2t - c_3\\cos t - c_4\\sin t \\implies 2x = -2c_1\\cos 2t - 2c_2\\sin 2t + c_3\\cos t + c_4\\sin t",
        explanation: 'Divide by $2$ and write the final answer.',
      },
    ],
    answerMath:
      'y(t) = c_1\\cos 2t + c_2\\sin 2t + c_3\\cos t + c_4\\sin t, \\quad x(t) = -c_1\\cos 2t - c_2\\sin 2t + \\frac{c_3}{2}\\cos t + \\frac{c_4}{2}\\sin t',
  },
  {
    id: 'systems-elimination-ex-6',
    source: 'diff eq 26 27 13sol .pdf, p. 10 (nonhomogeneous system)',
    problem: 'Solve the nonhomogeneous system by the method of elimination:',
    problemMath: "\\begin{cases} 2x' - 2y' - 3x = t \\\\ 2x' + 2y' + 3x + 8y = 2 \\end{cases}",
    steps: [
      {
        title: 'Add the equations to express $y$ directly',
        math: "4x' + 8y = t + 2 \\implies y = \\frac{t + 2 - 4x'}{8} = \\frac{1}{8}t + \\frac{1}{4} - \\frac{1}{2}x'",
        explanation: 'The terms $2y\'$ and $3x$ cancel immediately upon addition!',
      },
      {
        title: 'Substitute $y\' = \\frac{1}{8} - \\frac{1}{2}x\'\'$ into the first equation',
        math: "2x' - 2\\left(\\frac{1}{8} - \\frac{1}{2}x''\\right) - 3x = t \\implies x'' + 2x' - 3x = t + \\frac{1}{4}",
        explanation: 'We obtain an ordinary 2nd-order nonhomogeneous DE with constant coefficients!',
      },
      {
        title: 'Solve for $x(t)$',
        math: '\\lambda^2 + 2\\lambda - 3 = 0 \\implies x_h = c_1 e^t + c_2 e^{-3t}, \\qquad x_p = -\\frac{1}{3}t - \\frac{11}{36}',
        explanation: 'Check $x_p = At + B$: $2A - 3(At + B) = t + \\frac{1}{4} \\implies A = -\\frac{1}{3}$, $-\\frac{2}{3} - 3B = \\frac{1}{4} \\implies B = -\\frac{11}{36}$.',
      },
      {
        title: 'Compute $y(t) = \\frac{1}{8}t + \\frac{1}{4} - \\frac{1}{2}x\'$',
        math: "x' = c_1 e^t - 3c_2 e^{-3t} - \\frac{1}{3} \\implies y(t) = -\\frac{1}{2}c_1 e^t + \\frac{3}{2}c_2 e^{-3t} + \\frac{1}{8}t + \\frac{5}{12}",
        explanation: 'Check the constant term: $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$.',
      },
    ],
    answerMath:
      'x(t) = c_1 e^t + c_2 e^{-3t} - \\frac{1}{3}t - \\frac{11}{36}, \\qquad y(t) = -\\frac{1}{2}c_1 e^t + \\frac{3}{2}c_2 e^{-3t} + \\frac{1}{8}t + \\frac{5}{12}',
  },
];
