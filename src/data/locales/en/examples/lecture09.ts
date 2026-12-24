import type { WorkedExample } from '../../../../types/course';

export const homogeneousConstCoeffExamples: WorkedExample[] = [
  {
    id: 'hom-const-coeff-ex-1',
    source: 'diff eq 26 27 9 .pdf, p. 5 (Example 11 — IVP)',
    problem: 'Solve the initial value problem (IVP):',
    problemMath: "y'' - 6y' + 13y = 0, \\quad y(0) = 0, \\quad y'(0) = 10",
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^2 - 6r + 13 = 0 \\implies r = \\frac{6 \\pm \\sqrt{36 - 52}}{2} = 3 \\pm 2i',
        explanation: 'We obtain complex conjugate roots with $a = 3$ and $b = 2$.',
      },
      {
        title: 'General solution',
        math: 'y(x) = e^{3x}(c_1 \\cos 2x + c_2 \\sin 2x)',
        explanation: 'Write the solution using the formula for a complex conjugate pair.',
      },
      {
        title: 'First initial condition $y(0) = 0$',
        math: 'y(0) = e^0(c_1 \\cdot 1 + c_2 \\cdot 0) = c_1 = 0 \\implies y(x) = c_2 e^{3x}\\sin 2x',
        explanation: 'The constant $c_1$ vanishes.',
      },
      {
        title: "Second initial condition $y'(0) = 10$",
        math: "y'(x) = c_2 e^{3x}(3\\sin 2x + 2\\cos 2x) \\implies y'(0) = 2c_2 = 10 \\implies c_2 = 5",
        explanation: 'Differentiate $y(x)$ using the product rule and substitute $x = 0$.',
      },
    ],
    answerMath: 'y(x) = 5e^{3x}\\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-2',
    source: 'diff eq 26 27 9 .pdf, p. 1 (Example 1)',
    problem: 'Find the general solution of the equation:',
    problemMath: "y'' - 3y' - 4y = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^2 - 3r - 4 = (r - 4)(r + 1) = 0 \\implies r_1 = 4,\\; r_2 = -1',
        explanation: 'Two distinct real roots (Case 1).',
      },
    ],
    answerMath: 'y_g = c_1 e^{4x} + c_2 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-3',
    source: 'diff eq 26 27 9 .pdf, p. 2 (Example 2)',
    problem: 'Find the general solution of the equation:',
    problemMath: "y'' + 2y' = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^2 + 2r = r(r + 2) = 0 \\implies r_1 = 0,\\; r_2 = -2',
        explanation: 'Do not forget the root $r = 0$, which contributes the term $c_1 e^{0\\cdot x} = c_1$!',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 e^{-2x}',
  },
  {
    id: 'hom-const-coeff-ex-4',
    source: 'diff eq 26 27 9 .pdf, p. 2 (Example 3)',
    problem: 'Find the general solution of the 3rd-order equation:',
    problemMath: '\\frac{d^3 y}{dx^3} - \\frac{d^2 y}{dx^2} - 2\\frac{dy}{dx} = 0',
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^3 - r^2 - 2r = r(r^2 - r - 2) = r(r - 2)(r + 1) = 0',
        explanation: 'Three distinct real roots: $r_1 = 0$, $r_2 = 2$, $r_3 = -1$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 e^{2x} + c_3 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-5',
    source: 'diff eq 26 27 9 .pdf, p. 2 (Example 4)',
    problem: 'Find the general solution of the equation:',
    problemMath: "2y'' - 7y' + 3y = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: '2r^2 - 7r + 3 = (2r - 1)(r - 3) = 0 \\implies r_1 = \\frac{1}{2},\\; r_2 = 3',
        explanation: 'Two distinct real roots.',
      },
    ],
    answerMath: 'y_g = c_1 e^{x/2} + c_2 e^{3x}',
  },
  {
    id: 'hom-const-coeff-ex-6',
    source: 'diff eq 26 27 9 .pdf, p. 3 (Example 5)',
    problem: 'Find the general solution of the equation:',
    problemMath: "y'' - 8y' + 16y = 0",
    steps: [
      {
        title: 'Characteristic equation (Case 2 — repeated root)',
        math: 'r^2 - 8r + 16 = (r - 4)^2 = 0 \\implies r_1 = r_2 = 4',
        explanation: 'The root $r = 4$ has multiplicity $k = 2$, so we multiply the second constant by $x$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^{4x}',
  },
  {
    id: 'hom-const-coeff-ex-7',
    source: 'diff eq 26 27 9 .pdf, p. 3 (Example 6)',
    problem: 'Find the general solution of the equation:',
    problemMath: "9y'' - 12y' + 4y = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: '9r^2 - 12r + 4 = (3r - 2)^2 = 0 \\implies r_1 = r_2 = \\frac{2}{3}',
        explanation: 'Double root $r = 2/3$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^{2x/3}',
  },
  {
    id: 'hom-const-coeff-ex-8',
    source: 'diff eq 26 27 9 .pdf, p. 3 (Example 7 — IVP)',
    problem: 'Solve the initial value problem:',
    problemMath: "y'' + 2y' + y = 0, \\qquad y(0) = 5, \\quad y'(0) = -3",
    steps: [
      {
        title: 'Characteristic equation and general solution',
        math: 'r^2 + 2r + 1 = (r + 1)^2 = 0 \\implies r_{1,2} = -1 \\implies y(x) = (c_1 + c_2 x)e^{-x}',
        explanation: 'Repeated real root $r = -1$.',
      },
      {
        title: 'Apply initial conditions',
        math: "y(0) = c_1 = 5; \\qquad y'(x) = (c_2 - c_1 - c_2 x)e^{-x} \\implies y'(0) = c_2 - c_1 = -3 \\implies c_2 = 2",
        explanation: 'We find $c_1 = 5$ and $c_2 = 2$.',
      },
    ],
    answerMath: 'y(x) = (5 + 2x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-9',
    source: 'diff eq 26 27 9 .pdf, p. 4 (Example 8)',
    problem: 'Find the general solution of the 4th-order equation:',
    problemMath: '\\frac{d^4 y}{dx^4} - 5\\frac{d^3 y}{dx^3} + 6\\frac{d^2 y}{dx^2} + 4\\frac{dy}{dx} - 8y = 0',
    steps: [
      {
        title: 'Factor the characteristic polynomial',
        math: 'r^4 - 5r^3 + 6r^2 + 4r - 8 = (r - 2)^3(r + 1) = 0',
        explanation: 'Check $r = -1$: $1 + 5 + 6 - 4 - 8 = 0$. Dividing out $(r + 1)$ gives $r^3 - 6r^2 + 12r - 8 = (r - 2)^3$. Roots: $r = 2$ (multiplicity $3$) and $r = -1$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x + c_3 x^2)e^{2x} + c_4 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-10',
    source: 'diff eq 26 27 9 .pdf, p. 4 (Example 9)',
    problem: 'Write the general solution of the DE with the given characteristic equation:',
    problemMath: '(r - 1)^2\\left(r + \\frac{1}{2}\\right)^2 = 0',
    steps: [
      {
        title: 'Read off the roots and multiplicities',
        math: 'r_{1,2} = 1 \\; (k = 2), \\qquad r_{3,4} = -\\frac{1}{2} \\; (k = 2)',
        explanation: 'Two pairs of repeated real roots.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^x + (c_3 + c_4 x)e^{-x/2}',
  },
  {
    id: 'hom-const-coeff-ex-11',
    source: 'diff eq 26 27 9 .pdf, p. 5 (Example 10)',
    problem: 'Find the general solution of the equation:',
    problemMath: "y'' - 4y' + 5y = 0",
    steps: [
      {
        title: 'Characteristic equation (Case 3 — complex roots)',
        math: 'r^2 - 4r + 5 = 0 \\implies r = \\frac{4 \\pm \\sqrt{16 - 20}}{2} = 2 \\pm i',
        explanation: 'Complex pair with $a = 2, b = 1$.',
      },
    ],
    answerMath: 'y_g = e^{2x}(c_1 \\cos x + c_2 \\sin x)',
  },
  {
    id: 'hom-const-coeff-ex-12',
    source: 'diff eq 26 27 9 .pdf, p. 6 (Example 12 — IVP)',
    problem: 'Solve the initial value problem:',
    problemMath: '\\frac{d^2 y}{dx^2} - 6\\frac{dy}{dx} + 25y = 0, \\qquad y(0) = -3, \\quad y\'(0) = -1',
    steps: [
      {
        title: 'Characteristic equation and general solution',
        math: 'r^2 - 6r + 25 = 0 \\implies r = 3 \\pm 4i \\implies y(x) = e^{3x}(c_1 \\cos 4x + c_2 \\sin 4x)',
        explanation: 'Here $a = 3, b = 4$.',
      },
      {
        title: 'Apply initial conditions',
        math: "y(0) = c_1 = -3; \\qquad y'(0) = 3c_1 + 4c_2 = -1 \\implies -9 + 4c_2 = -1 \\implies c_2 = 2",
        explanation: 'Handy shortcut: for $y = e^{ax}(c_1\\cos bx + c_2\\sin bx)$, we always have $y(0) = c_1$ and $y\'(0) = ac_1 + bc_2$.',
      },
    ],
    answerMath: 'y(x) = e^{3x}(-3\\cos 4x + 2\\sin 4x)',
  },
  {
    id: 'hom-const-coeff-ex-13',
    source: 'diff eq 26 27 9 .pdf, p. 6 (Example 13)',
    problem: 'Find the general solution of the equation:',
    problemMath: "y''' - y = 0",
    steps: [
      {
        title: 'Factor the difference of cubes',
        math: 'r^3 - 1 = (r - 1)(r^2 + r + 1) = 0 \\implies r_1 = 1, \\quad r_{2,3} = -\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i',
        explanation: 'One real root and one complex conjugate pair.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + e^{-x/2}\\left(c_2 \\cos\\frac{\\sqrt{3}}{2}x + c_3 \\sin\\frac{\\sqrt{3}}{2}x\\right)',
  },
  {
    id: 'hom-const-coeff-ex-14',
    source: 'diff eq 26 27 9 .pdf, p. 7 (Example 14)',
    problem: 'Write the general solution from the characteristic equation:',
    problemMath: '(r - 2)(r + 1)^2(r^2 + 4) = 0',
    steps: [
      {
        title: 'All 5 roots',
        math: 'r_1 = 2, \\quad r_{2,3} = -1 \\; (k=2), \\quad r_{4,5} = \\pm 2i',
        explanation: 'Collect the contribution from each factor (5th-order equation — 5 constants).',
      },
    ],
    answerMath: 'y_g = c_1 e^{2x} + (c_2 + c_3 x)e^{-x} + c_4 \\cos 2x + c_5 \\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-15',
    source: 'diff eq 26 27 9 .pdf, p. 7 (Example 15)',
    problem: 'Find the general solution of the 5th-order equation:',
    problemMath: '9y^{(5)} - 6y^{(4)} + y\'\'\' = 0',
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^3(9r^2 - 6r + 1) = r^3(3r - 1)^2 = 0 \\implies r = 0 \\;(k=3), \\quad r = \\frac{1}{3} \\;(k=2)',
        explanation: 'The triple root $0$ gives the polynomial $c_1 + c_2 x + c_3 x^2$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 x^2 + (c_4 + c_5 x)e^{x/3}',
  },
  {
    id: 'hom-const-coeff-ex-16',
    source: 'diff eq 26 27 9 .pdf, p. 7 (Example 16)',
    problem: 'Find the general solution of the 4th-order equation:',
    problemMath: 'y^{(4)} + 3y\'\' - 4y = 0',
    steps: [
      {
        title: 'Biquadratic characteristic equation',
        math: 'r^4 + 3r^2 - 4 = (r^2 - 1)(r^2 + 4) = 0 \\implies r = \\pm 1, \\quad r = \\pm 2i',
        explanation: 'Two real roots and one purely imaginary pair.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 e^{-x} + c_3 \\cos 2x + c_4 \\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-17',
    source: 'diff eq 26 27 9 .pdf, p. 8 (Example 1)',
    problem: 'Solve the homogeneous equation:',
    problemMath: "y''' - 3y'' + 3y' - y = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^3 - 3r^2 + 3r - 1 = (r - 1)^3 = 0 \\implies r_{1,2,3} = 1 \\;(k = 3)',
        explanation: 'Recognize the cube of a difference $(r - 1)^3$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x + c_3 x^2)e^x',
  },
  {
    id: 'hom-const-coeff-ex-18',
    source: 'diff eq 26 27 9 .pdf, p. 8 (Example 2)',
    problem: 'Solve the homogeneous equation:',
    problemMath: "y''' - y'' + y' - y = 0",
    steps: [
      {
        title: 'Factor the characteristic equation by grouping',
        math: 'r^2(r - 1) + (r - 1) = (r - 1)(r^2 + 1) = 0 \\implies r = 1, \\quad r = \\pm i',
        explanation: 'One real root $1$ and complex roots $\\pm i$.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 \\cos x + c_3 \\sin x',
  },
  {
    id: 'hom-const-coeff-ex-19',
    source: 'diff eq 26 27 9 .pdf, p. 9 (Example 1)',
    problem: 'Solve the 5th-order homogeneous equation:',
    problemMath: "y^{(5)} - y''' - 4y' = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r(r^4 - r^2 - 4) = 0 \\implies r_1 = 0, \\quad r^2 = \\frac{1 \\pm \\sqrt{17}}{2}',
        explanation: 'One value $r^2 > 0$ gives a real pair $\\pm\\alpha$; the other $r^2 < 0$ gives a purely imaginary pair $\\pm i\\beta$.',
      },
      {
        title: 'Define $\\alpha$ and $\\beta$',
        math: '\\alpha = \\sqrt{\\frac{\\sqrt{17} + 1}{2}}, \\qquad \\beta = \\sqrt{\\frac{\\sqrt{17} - 1}{2}}',
        explanation: 'Write the general solution with 5 constants.',
      },
    ],
    answerMath:
      'y_g = c_1 + c_2 e^{\\alpha x} + c_3 e^{-\\alpha x} + c_4 \\cos(\\beta x) + c_5 \\sin(\\beta x), \\quad \\alpha,\\beta = \\sqrt{\\frac{\\sqrt{17}\\pm 1}{2}}',
  },
  {
    id: 'hom-const-coeff-ex-20',
    source: 'diff eq 26 27 9 .pdf, p. 9 (Example 2)',
    problem: 'Solve the 4th-order homogeneous equation:',
    problemMath: "y^{(4)} - 2y'' + y = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: '(r^2 - 1)^2 = (r - 1)^2(r + 1)^2 = 0 \\implies r_{1,2} = 1, \\quad r_{3,4} = -1',
        explanation: 'Two repeated real roots.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^x + (c_3 + c_4 x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-21',
    source: 'diff eq 26 27 9 .pdf, p. 9 (Example 3)',
    problem: 'Solve the 4th-order homogeneous equation:',
    problemMath: 'y^{(4)} - y = 0',
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^4 - 1 = (r^2 - 1)(r^2 + 1) = 0 \\implies r = \\pm 1, \\quad r = \\pm i',
        explanation: 'The classic four fourth roots of unity.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 e^{-x} + c_3 \\cos x + c_4 \\sin x',
  },
  {
    id: 'hom-const-coeff-ex-22',
    source: 'diff eq 26 27 9 .pdf, p. 10 (Example 1)',
    problem: 'Solve the 6th-order homogeneous equation:',
    problemMath: "y^{(6)} + 8y^{(4)} + 16y'' = 0",
    steps: [
      {
        title: 'Characteristic equation',
        math: 'r^2(r^4 + 8r^2 + 16) = r^2(r^2 + 4)^2 = 0',
        explanation: 'Root $r = 0$ of multiplicity $2$ and complex conjugate pair $r = \\pm 2i$ of multiplicity $2$.',
      },
    ],
    answerMath:
      'y_g = c_1 + c_2 x + (c_3 + c_4 x)\\cos 2x + (c_5 + c_6 x)\\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-23',
    source: 'diff eq 26 27 9 .pdf, p. 10 (Example 2)',
    problem: 'Solve the 5th-order equation:',
    problemMath: 'y^{(5)} = 0',
    steps: [
      {
        title: 'Fivefold root $r = 0$',
        math: 'r^5 = 0 \\implies r_{1,2,3,4,5} = 0 \\;(k = 5)',
        explanation: 'Direct fivefold integration gives the same result.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 x^2 + c_4 x^3 + c_5 x^4',
  },
  {
    id: 'hom-const-coeff-ex-24',
    source: 'diff eq 26 27 9 .pdf, p. 10 (Example 3)',
    problem: 'Solve the 5th-order homogeneous equation:',
    problemMath: "y^{(5)} + 5y^{(4)} - 2y''' - 10y'' + y' + 5y = 0",
    steps: [
      {
        title: 'Factor by grouping in pairs',
        math: 'r^4(r + 5) - 2r^2(r + 5) + (r + 5) = (r + 5)(r^4 - 2r^2 + 1) = (r + 5)(r - 1)^2(r + 1)^2 = 0',
        explanation: 'Roots: $r = -5$ (simple), $r = 1$ (multiplicity $2$), $r = -1$ (multiplicity $2$).',
      },
    ],
    answerMath: 'y_g = c_1 e^{-5x} + (c_2 + c_3 x)e^x + (c_4 + c_5 x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-25',
    source: 'diff eq 26 27 9 .pdf, p. 11 (IVP)',
    problem: 'Solve the 4th-order initial value problem:',
    problemMath:
      "y^{(4)} - 3y''' + 3y'' - y' = 0, \\quad y(0)=0,\\; y'(0)=0,\\; y''(0)=1,\\; y'''(0)=1",
    steps: [
      {
        title: 'Characteristic equation and general solution',
        math: 'r(r - 1)^3 = 0 \\implies y(x) = c_1 + (c_2 + c_3 x + c_4 x^2)e^x',
        explanation: 'Root $r = 0$ is simple; $r = 1$ has multiplicity $3$.',
      },
      {
        title: 'Evaluate derivatives at $x = 0$',
        math: "\\begin{cases} y(0) = c_1 + c_2 = 0 \\\\ y'(0) = c_2 + c_3 = 0 \\\\ y''(0) = c_2 + 2c_3 + 2c_4 = 1 \\\\ y'''(0) = c_2 + 3c_3 + 6c_4 = 1 \\end{cases}",
        explanation: 'Subtract the 3rd equation from the 4th: $c_3 + 4c_4 = 0 \\Rightarrow c_3 = -4c_4$. From the 2nd: $c_2 = -c_3 = 4c_4$.',
      },
      {
        title: 'Solve the system for the constants',
        math: '4c_4 - 8c_4 + 2c_4 = -2c_4 = 1 \\implies c_4 = -\\frac{1}{2},\\; c_3 = 2,\\; c_2 = -2,\\; c_1 = 2',
        explanation: 'Check: $y(0)=0$, $y\'(0)=0$, $y\'\'(0)=1$, $y\'\'\'(0)=1$ — all 4 conditions hold!',
      },
    ],
    answerMath: 'y(x) = 2 + \\left(-2 + 2x - \\frac{1}{2}x^2\\right)e^x',
  },
];
