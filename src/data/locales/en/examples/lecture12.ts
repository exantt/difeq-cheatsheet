import type { WorkedExample } from '../../../../types/course';

export const variationOfParametersExamples: WorkedExample[] = [
  {
    id: 'variation-of-parameters-ex-1',
    source: 'diff eq 26 27 12 .pdf, p. 2',
    problem: 'Find the general solution of the equation:',
    problemMath: "y'' + y = \\frac{1}{\\cos x}",
    steps: [
      {
        title: 'Fundamental set and complementary function',
        math: 'r^2 + 1 = 0 \\implies r = \\pm i \\implies y_1 = \\cos x,\\; y_2 = \\sin x, \\quad y_c = c_1\\cos x + c_2\\sin x',
        explanation: 'Here $a_0(x) = 1$, $F(x) = \\sec x = \\frac{1}{\\cos x}$.',
      },
      {
        title: 'Wronskian',
        math: 'W[\\cos x, \\sin x] = \\begin{vmatrix} \\cos x & \\sin x \\\\ -\\sin x & \\cos x \\end{vmatrix} = \\cos^2 x + \\sin^2 x = 1',
        explanation: 'Very convenient — the denominator $a_0 W$ equals $1$.',
      },
      {
        title: "Compute $v_1'$ and $v_1$",
        math: "v_1' = -\\frac{\\sec x \\cdot \\sin x}{1} = -\\tan x \\implies v_1 = \\int (-\\tan x)\\,dx = \\ln|\\cos x|",
        explanation: 'Reminder: $\\int \\tan x\\,dx = -\\ln|\\cos x|$.',
      },
      {
        title: "Compute $v_2'$ and $v_2$",
        math: "v_2' = \\frac{\\sec x \\cdot \\cos x}{1} = 1 \\implies v_2 = \\int 1\\,dx = x",
        explanation: 'Omit integration constants when finding $v_1, v_2$ — they are already included in $y_c$.',
      },
      {
        title: 'General solution $y = y_c + y_p$',
        math: 'y = c_1\\cos x + c_2\\sin x + \\cos x\\ln|\\cos x| + x\\sin x',
        explanation: 'Substitute $v_1, v_2$ into $y_p = v_1 y_1 + v_2 y_2$.',
      },
    ],
    answerMath: 'y = c_1\\cos x + c_2\\sin x + \\cos x\\ln|\\cos x| + x\\sin x',
  },
  {
    id: 'variation-of-parameters-ex-2',
    source: 'diff eq 26 27 12 .pdf, p. 3',
    problem: 'Find the general solution by variation of parameters:',
    problemMath: "y'' - 2y' + y = \\frac{e^x}{x}",
    steps: [
      {
        title: 'Fundamental set and Wronskian',
        math: '(r - 1)^2 = 0 \\implies y_1 = e^x,\\; y_2 = x e^x, \\quad W = \\begin{vmatrix} e^x & xe^x \\\\ e^x & (x+1)e^x \\end{vmatrix} = e^{2x}',
        explanation: 'Here $a_0 = 1$, $F(x) = e^x / x$.',
      },
      {
        title: "Find $v_1'$ and $v_2'$",
        math: "v_1' = -\\frac{(e^x/x)(xe^x)}{e^{2x}} = -1 \\implies v_1 = -x; \\qquad v_2' = \\frac{(e^x/x)e^x}{e^{2x}} = \\frac{1}{x} \\implies v_2 = \\ln|x|",
        explanation: 'The exponentials cancel completely!',
      },
      {
        title: 'Assemble $y_p$ and the general solution',
        math: 'y_p = -x e^x + x e^x \\ln|x| \\implies y = c_1 e^x + \\tilde{c}_2 x e^x + x e^x \\ln|x|',
        explanation: 'The term $-xe^x$ is absorbed into the arbitrary constant term $c_2 x e^x$.',
      },
    ],
    answerMath: 'y = (c_1 + c_2 x)e^x + x e^x \\ln|x|',
  },
  {
    id: 'variation-of-parameters-ex-3',
    source: 'diff eq 26 27 12 .pdf, p. 4',
    problem:
      'Find the general solution ($x > 0$), given the fundamental set of the homogeneous equation $y_1 = x,\\; y_2 = x^2$:',
    problemMath: "x^2 y'' - 2xy' + 2y = x^{9/2}, \\qquad y_1 = x, \\quad y_2 = x^2",
    steps: [
      {
        title: 'Do not forget $a_0(x) = x^2$ and the Wronskian!',
        math: 'W[x, x^2] = \\begin{vmatrix} x & x^2 \\\\ 1 & 2x \\end{vmatrix} = x^2, \\qquad a_0(x) W = x^2 \\cdot x^2 = x^4',
        explanation: 'A classic trap is forgetting to divide by $a_0(x) = x^2$!',
      },
      {
        title: 'Compute $v_1$ and $v_2$',
        math: "v_1' = -\\frac{x^{9/2}\\cdot x^2}{x^4} = -x^{5/2} \\implies v_1 = -\\frac{2}{7}x^{7/2}; \\qquad v_2' = \\frac{x^{9/2}\\cdot x}{x^4} = x^{3/2} \\implies v_2 = \\frac{2}{5}x^{5/2}",
        explanation: 'Integrate the power functions.',
      },
      {
        title: 'Assemble $y_p$',
        math: 'y_p = \\left(-\\frac{2}{7} + \\frac{2}{5}\\right)x^{9/2} = \\frac{4}{35}x^{9/2}',
        explanation: 'Check: $\\left(\\frac{63}{4} - 9 + 2\\right)\\frac{4}{35} = \\frac{35}{4}\\cdot\\frac{4}{35} = 1$.',
      },
    ],
    answerMath: 'y = c_1 x + c_2 x^2 + \\frac{4}{35}x^{9/2}',
  },
  {
    id: 'variation-of-parameters-ex-4',
    source: 'diff eq 26 27 12 .pdf, p. 5',
    problem: 'Find the general solution by variation of parameters:',
    problemMath: "y'' + 4y' + 4y = e^{-2x} x^{-2}",
    steps: [
      {
        title: 'Fundamental set and Wronskian',
        math: '(r + 2)^2 = 0 \\implies y_1 = e^{-2x},\\; y_2 = xe^{-2x}, \\quad W = e^{-4x}',
        explanation: 'Here $a_0 = 1$, $F(x) = e^{-2x} x^{-2}$.',
      },
      {
        title: 'Compute $v_1$ and $v_2$',
        math: "v_1' = -\\frac{e^{-2x} x^{-2} \\cdot x e^{-2x}}{e^{-4x}} = -\\frac{1}{x} \\implies v_1 = -\\ln|x|; \\qquad v_2' = \\frac{1}{x^2} \\implies v_2 = -\\frac{1}{x}",
        explanation: 'Substitute into $y_p = v_1 y_1 + v_2 y_2$.',
      },
      {
        title: 'Simplify the answer',
        math: 'y_p = -e^{-2x}\\ln|x| - e^{-2x} \\implies y = (c_1 + c_2 x)e^{-2x} - e^{-2x}\\ln|x|',
        explanation: 'The term $-e^{-2x}$ is absorbed into $c_1 e^{-2x}$.',
      },
    ],
    answerMath: 'y = (c_1 + c_2 x)e^{-2x} - e^{-2x}\\ln|x|',
  },
  {
    id: 'variation-of-parameters-ex-5',
    source: 'diff eq 26 27 12 .pdf, p. 6',
    problem: 'Find the general solution by variation of parameters:',
    problemMath: "y'' - 5y' + 6y = x^2 e^{3x}",
    steps: [
      {
        title: 'Fundamental set and Wronskian',
        math: '(r - 2)(r - 3) = 0 \\implies y_1 = e^{2x},\\; y_2 = e^{3x}, \\quad W = e^{5x}',
        explanation: 'Here $a_0 = 1$, $F(x) = x^2 e^{3x}$.',
      },
      {
        title: 'Compute $v_1$ and $v_2$',
        math: "v_1' = -\\frac{x^2 e^{3x} \\cdot e^{3x}}{e^{5x}} = -x^2 e^x \\implies v_1 = -(x^2 - 2x + 2)e^x; \\qquad v_2' = \\frac{x^2 e^{3x} \\cdot e^{2x}}{e^{5x}} = x^2 \\implies v_2 = \\frac{1}{3}x^3",
        explanation: 'Integrate by parts twice to find $v_1$.',
      },
      {
        title: 'Assemble $y_p$ and the general solution',
        math: 'y_p = \\left(\\frac{1}{3}x^3 - x^2 + 2x - 2\\right)e^{3x}',
        explanation: 'The term $-2e^{3x}$ is absorbed into $c_2 e^{3x}$.',
      },
    ],
    answerMath: 'y = c_1 e^{2x} + c_2 e^{3x} + \\left(\\frac{1}{3}x^3 - x^2 + 2x\\right)e^{3x}',
  },
];

export const cauchyEulerExamples: WorkedExample[] = [
  {
    id: 'cauchy-euler-ex-1',
    source: 'diff eq 26 27 12 .pdf, p. 10',
    problem: 'Solve the Cauchy–Euler equation for $x > 0$:',
    problemMath: "x^2 y'' + xy' - y = x^3",
    steps: [
      {
        title: 'Substitution $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t - 1\\bigr]y = e^{3t} \\implies (D_t^2 - 1)y = e^{3t}',
        explanation: 'Expand $D_t^2 - D_t + D_t - 1 = D_t^2 - 1$, yielding $\\frac{d^2y}{dt^2} - y = e^{3t}$.',
      },
      {
        title: 'Homogeneous part $y_h(t)$',
        math: 'r^2 - 1 = 0 \\implies r = \\pm 1 \\implies y_h(t) = c_1 e^t + c_2 e^{-t}',
        explanation: 'The roots of the characteristic equation are real and distinct.',
      },
      {
        title: 'Particular solution $y_p(t)$',
        math: 'y_p(t) = A e^{3t} \\implies (9 - 1)A e^{3t} = e^{3t} \\implies A = \\frac{1}{8} \\implies y_p(t) = \\frac{1}{8}e^{3t}',
        explanation: 'Since $s = 3$ is not a root ($r = \\pm 1$), there is no resonance.',
      },
      {
        title: 'Back-substitute $e^t = x$',
        math: 'y(t) = c_1 e^t + c_2 e^{-t} + \\frac{1}{8}e^{3t} \\implies y(x) = c_1 x + \\frac{c_2}{x} + \\frac{1}{8}x^3',
        explanation: 'Replace $e^t$ with $x$, $e^{-t}$ with $x^{-1}$, and $e^{3t}$ with $x^3$.',
      },
    ],
    answerMath: 'y(x) = c_1 x + \\frac{c_2}{x} + \\frac{1}{8}x^3',
  },
  {
    id: 'cauchy-euler-ex-2',
    source: 'diff eq 26 27 12 .pdf, p. 8 (Example 1)',
    problem: 'Solve the homogeneous Cauchy–Euler equation ($x > 0$):',
    problemMath: "x^2 y'' + xy' - 4y = 0",
    steps: [
      {
        title: 'Substitution $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t - 4\\bigr]y = 0 \\implies (D_t^2 - 4)y = 0',
        explanation: 'The characteristic equation is $r^2 - 4 = 0 \\implies r = \\pm 2$.',
      },
      {
        title: 'Back-substitute $e^t = x$',
        math: 'y(t) = c_1 e^{2t} + c_2 e^{-2t} \\implies y(x) = c_1 x^2 + \\frac{c_2}{x^2}',
        explanation: 'Substitute $e^{2t} = x^2$ and $e^{-2t} = x^{-2}$.',
      },
    ],
    answerMath: 'y(x) = c_1 x^2 + \\frac{c_2}{x^2}',
  },
  {
    id: 'cauchy-euler-ex-3',
    source: 'diff eq 26 27 12 .pdf, p. 8 (Example 2)',
    problem: 'Solve the homogeneous Cauchy–Euler equation ($x > 0$):',
    problemMath: "x^2 y'' + xy' + y = 0",
    steps: [
      {
        title: 'Substitution $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t + 1\\bigr]y = 0 \\implies (D_t^2 + 1)y = 0',
        explanation: 'Complex roots $r = \\pm i$ give $y(t) = c_1\\cos t + c_2\\sin t$.',
      },
      {
        title: 'Back-substitute $t = \\ln x$',
        math: 'y(x) = c_1 \\cos(\\ln x) + c_2 \\sin(\\ln x)',
        explanation: 'Remember to substitute $t = \\ln x$ inside the trigonometric functions!',
      },
    ],
    answerMath: 'y(x) = c_1 \\cos(\\ln x) + c_2 \\sin(\\ln x)',
  },
  {
    id: 'cauchy-euler-ex-4',
    source: 'diff eq 26 27 12 .pdf, p. 9',
    problem: 'Solve the nonhomogeneous Cauchy–Euler equation ($x > 0$):',
    problemMath: "x^2 y'' + xy' = x + x^2",
    steps: [
      {
        title: 'Substitution $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t\\bigr]y = e^t + e^{2t} \\implies \\frac{d^2 y}{dt^2} = e^t + e^{2t}',
        explanation: 'The $D_t$ terms cancel, leaving simple direct integration with respect to $t$!',
      },
      {
        title: 'Integrate twice with respect to $t$',
        math: "\\frac{dy}{dt} = e^t + \\frac{1}{2}e^{2t} + c_2 \\implies y(t) = e^t + \\frac{1}{4}e^{2t} + c_2 t + c_1",
        explanation: 'Convert back using $x = e^t$ and $t = \\ln x$.',
      },
    ],
    answerMath: 'y(x) = c_1 + c_2 \\ln x + x + \\frac{1}{4}x^2',
    note: 'Check: $x^2(\\frac{1}{2}) + x(1 + \\frac{1}{2}x) = x + x^2$.',
  },
];
