import type { WorkedExample } from '../../../../types/course';

export const undeterminedCoeffExamples: WorkedExample[] = [
  {
    id: 'undetermined-coeff-ex-1',
    source: 'diff eq 26 27 10sol .pdf, p. 6 (Example 2)',
    problem: 'Find the general solution (resonance case $r = 1$):',
    problemMath: "y'' - y' - 2y = 2e^{-x}",
    steps: [
      {
        title: 'Homogeneous equation and $y_h$',
        math: '\\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = -1',
        explanation: 'Thus $y_h(x) = C_1 e^{2x} + C_2 e^{-x}$.',
      },
      {
        title: 'Choose the form of $y_p$ (check resonance!)',
        math: 's = -1 \\text{ matches } \\lambda_2 \\text{ (multiplicity } r = 1) \\implies y_p = A x e^{-x}',
        explanation: 'Trying simply $Ae^{-x}$ gives zero on the left-hand side, so we multiply by $x^1$.',
      },
      {
        title: 'Derivatives and substitution',
        math: "y_p' = A(1 - x)e^{-x}, \\qquad y_p'' = A(x - 2)e^{-x}",
        explanation:
          'Substitute into the DE: $A(x-2)e^{-x} - A(1-x)e^{-x} - 2Axe^{-x} = 2e^{-x}$. The $xe^{-x}$ terms cancel: $-3Ae^{-x} = 2e^{-x}$.',
      },
      {
        title: 'Find $A$ and the general solution',
        math: 'A = -\\frac{2}{3} \\implies y_p = -\\frac{2}{3}xe^{-x}',
        explanation: 'Add $y_h$ and $y_p$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-x} - \\frac{2}{3}xe^{-x}',
  },
  {
    id: 'undetermined-coeff-ex-2',
    source: 'diff eq 26 27 10sol .pdf, p. 2–3 (Case i)',
    problem: 'Find the general solution (polynomial right-hand side):',
    problemMath: "y'' + 2y' - 3y = 3x^2 - x + 5",
    steps: [
      {
        title: 'Homogeneous equation and $y_h$',
        math: '\\lambda^2 + 2\\lambda - 3 = (\\lambda + 3)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{-3x} + C_2 e^x',
        explanation: 'The value $0$ is not a root ($r = 0$).',
      },
      {
        title: 'Trial solution and derivatives',
        math: "y_p = Ax^2 + Bx + C, \\quad y_p' = 2Ax + B, \\quad y_p'' = 2A",
        explanation: 'Substitute into the DE: $2A + 2(2Ax + B) - 3(Ax^2 + Bx + C) = 3x^2 - x + 5$.',
      },
      {
        title: 'Equate coefficients',
        math: '\\begin{cases} x^2:\\; -3A = 3 \\implies A = -1 \\\\ x:\\; 4A - 3B = -1 \\implies B = -1 \\\\ 1:\\; 2A + 2B - 3C = 5 \\implies C = -3 \\end{cases}',
        explanation: 'Hence $y_p = -x^2 - x - 3$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{-3x} + C_2 e^x - x^2 - x - 3',
  },
  {
    id: 'undetermined-coeff-ex-3',
    source: 'diff eq 26 27 10sol .pdf, p. 4 (Example 1 — Case i with resonance)',
    problem: 'Find the general solution:',
    problemMath: "y''' + 2y'' = 4x + 6",
    steps: [
      {
        title: 'Homogeneous equation',
        math: '\\lambda^3 + 2\\lambda^2 = \\lambda^2(\\lambda + 2) = 0 \\implies \\lambda_{1,2} = 0,\\; \\lambda_3 = -2',
        explanation: 'Thus $y_h = c_1 + c_2 x + c_3 e^{-2x}$. The root $0$ has multiplicity $r = 2$!',
      },
      {
        title: 'Trial solution and substitution',
        math: "y_p = x^2(Ax + B) = Ax^3 + Bx^2 \\implies y_p'' = 6Ax + 2B, \\quad y_p''' = 6A",
        explanation: 'Substitute: $6A + 2(6Ax + 2B) = 12Ax + (6A + 4B) = 4x + 6$.',
      },
      {
        title: 'Find $A$ and $B$',
        math: '12A = 4 \\implies A = \\frac{1}{3}; \\qquad 6\\cdot\\frac{1}{3} + 4B = 6 \\implies B = 1',
        explanation: 'We get $y_p = x^2\\left(\\frac{1}{3}x + 1\\right)$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 e^{-2x} + x^2\\left(\\frac{x}{3} + 1\\right)',
  },
  {
    id: 'undetermined-coeff-ex-4',
    source: 'diff eq 26 27 10sol .pdf, p. 4 (Example 2 — Case i)',
    problem: 'Find the general solution:',
    problemMath: "y'' + 3y' + 4y = (3x + 2)e^{0\\cdot x}",
    steps: [
      {
        title: 'Homogeneous equation',
        math: '\\lambda^2 + 3\\lambda + 4 = 0 \\implies \\lambda_{1,2} = -\\frac{3}{2} \\pm \\frac{\\sqrt{7}}{2}i',
        explanation: 'We get $y_h = e^{-3x/2}\\left(C_1\\cos\\frac{\\sqrt{7}}{2}x + C_2\\sin\\frac{\\sqrt{7}}{2}x\\right)$. The value $0$ is not a root ($r=0$).',
      },
      {
        title: 'Find $y_p = Ax + B$',
        math: "y_p' = A,\\; y_p'' = 0 \\implies 3A + 4(Ax + B) = 3x + 2",
        explanation: 'From this, $4A = 3 \\implies A = \\frac{3}{4}$, and $3\\cdot\\frac{3}{4} + 4B = 2 \\implies 4B = -\\frac{1}{4} \\implies B = -\\frac{1}{16}$.',
      },
    ],
    answerMath:
      'y_g = e^{-3x/2}\\left(C_1 \\cos\\frac{\\sqrt{7}}{2}x + C_2 \\sin\\frac{\\sqrt{7}}{2}x\\right) + \\frac{3}{4}x - \\frac{1}{16}',
  },
  {
    id: 'undetermined-coeff-ex-5',
    source: 'diff eq 26 27 10sol .pdf, p. 6 (Example 1 — Case ii)',
    problem: 'Find the general solution:',
    problemMath: "y'' - 4y = 2e^{3x}",
    steps: [
      {
        title: 'Homogeneous equation',
        math: '\\lambda^2 - 4 = 0 \\implies \\lambda_{1,2} = \\pm 2 \\implies y_h = C_1 e^{2x} + C_2 e^{-2x}',
        explanation: 'The value $s = 3$ is not a root ($r = 0$).',
      },
      {
        title: 'Trial solution $y_p = Ae^{3x}$',
        math: '(9A - 4A)e^{3x} = 2e^{3x} \\implies 5A = 2 \\implies A = \\frac{2}{5}',
        explanation: 'Substitute $y_p\'\' = 9Ae^{3x}$ to find $y_p = \\frac{2}{5}e^{3x}$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-2x} + \\frac{2}{5}e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-6',
    source: 'diff eq 26 27 10sol .pdf, p. 7 (Example 1 — Case ii)',
    problem: 'Find the general solution:',
    problemMath: "y'' - y' - 2y = e^{3x}",
    steps: [
      {
        title: 'Homogeneous equation',
        math: '\\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies y_h = C_1 e^{2x} + C_2 e^{-x}',
        explanation: 'The value $s = 3$ is not a root ($r = 0$).',
      },
      {
        title: 'Trial solution $y_p = Ae^{3x}$',
        math: '(9 - 3 - 2)A e^{3x} = e^{3x} \\implies 4A = 1 \\implies A = \\frac{1}{4}',
        explanation: 'Hence $y_p = \\frac{1}{4}e^{3x}$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-x} + \\frac{1}{4}e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-7',
    source: 'diff eq 26 27 10sol .pdf, p. 7 (Example 2 — Case ii)',
    problem: 'Solve the differential equation (independent variable $t$):',
    problemMath: "y'' - 6y' + 25y = 64e^{-t}",
    steps: [
      {
        title: 'Homogeneous equation',
        math: '\\lambda^2 - 6\\lambda + 25 = 0 \\implies \\lambda = 3 \\pm 4i \\implies y_h = e^{3t}(C_1 \\cos 4t + C_2 \\sin 4t)',
        explanation: 'The value $s = -1$ is not a root ($r = 0$).',
      },
      {
        title: 'Trial solution $y_p = Ae^{-t}$',
        math: '(1 + 6 + 25)A e^{-t} = 64e^{-t} \\implies 32A = 64 \\implies A = 2',
        explanation: 'Hence $y_p = 2e^{-t}$.',
      },
    ],
    answerMath: 'y_g = e^{3t}(C_1 \\cos 4t + C_2 \\sin 4t) + 2e^{-t}',
  },
  {
    id: 'undetermined-coeff-ex-8',
    source: 'diff eq 26 27 10sol .pdf, p. 8–9 (Case iii)',
    problem: 'Solve the 3rd-order equation:',
    problemMath: "y''' - 6y'' + 11y' - 6y = 2xe^{-x}",
    steps: [
      {
        title: 'Homogeneous equation',
        math: '\\lambda^3 - 6\\lambda^2 + 11\\lambda - 6 = (\\lambda - 1)(\\lambda - 2)(\\lambda - 3) = 0',
        explanation: 'We get $y_h = C_1 e^x + C_2 e^{2x} + C_3 e^{3x}$. The value $s = -1$ is not a root ($r = 0$).',
      },
      {
        title: 'Trial solution $y_p = (Ax + B)e^{-x}$ and derivatives',
        math: "y_p' = (-Ax + A - B)e^{-x}, \\; y_p'' = (Ax - 2A + B)e^{-x}, \\; y_p''' = (-Ax + 3A - B)e^{-x}",
        explanation: 'Substitute into the left-hand side and collect coefficients of $xe^{-x}$ and $e^{-x}$.',
      },
      {
        title: 'System for $A$ and $B$',
        math: '-24A = 2 \\implies A = -\\frac{1}{12}; \\qquad 26A - 24B = 0 \\implies B = \\frac{26}{24}\\left(-\\frac{1}{12}\\right) = -\\frac{13}{144}',
        explanation: 'Check coefficient of $x$: $(-1 - 6 - 11 - 6)A = -24A = 2$. Check constant term: $(3 + 12 + 11)A + (-1-6-11-6)B = 26A - 24B = 0$.',
      },
    ],
    answerMath: 'y_g = C_1 e^x + C_2 e^{2x} + C_3 e^{3x} + \\left(-\\frac{x}{12} - \\frac{13}{144}\\right)e^{-x}',
  },
  {
    id: 'undetermined-coeff-ex-9',
    source: 'diff eq 26 27 10sol .pdf, p. 10 (Case iv)',
    problem: 'Find the general solution:',
    problemMath: "y'' + y' - 2y = 2\\cos x",
    steps: [
      {
        title: 'Homogeneous equation and resonance check',
        math: '\\lambda^2 + \\lambda - 2 = (\\lambda + 2)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{-2x} + C_2 e^x',
        explanation: 'Here $\\alpha \\pm i\\beta = \\pm i$ is not a root ($r = 0$). Try $y_p = A\\cos x + B\\sin x$.',
      },
      {
        title: 'Substitute and find $A, B$',
        math: '\\begin{cases} \\cos x:\\; -3A + B = 2 \\\\ \\sin x:\\; -A - 3B = 0 \\end{cases} \\implies A = -\\frac{3}{5}, \\quad B = \\frac{1}{5}',
        explanation: 'Always include both terms — $\\cos x$ and $\\sin x$!',
      },
    ],
    answerMath: 'y_g = C_1 e^{-2x} + C_2 e^x - \\frac{3}{5}\\cos x + \\frac{1}{5}\\sin x',
  },
  {
    id: 'undetermined-coeff-ex-10',
    source: 'diff eq 26 27 10sol .pdf, p. 11 (Case iv with resonance)',
    problem: 'Find the general solution:',
    problemMath: "y'' + 4y = 3\\sin 2x",
    steps: [
      {
        title: 'Homogeneous equation and resonance $r = 1$',
        math: '\\lambda^2 + 4 = 0 \\implies \\lambda_{1,2} = \\pm 2i \\implies y_h = C_1 \\cos 2x + C_2 \\sin 2x',
        explanation: 'Since $\\alpha + i\\beta = 2i$ is a simple root ($r = 1$), try $y_p = x(A\\cos 2x + B\\sin 2x)$.',
      },
      {
        title: 'Derivatives and substitution',
        math: "y_p' = (A\\cos 2x + B\\sin 2x) + x(-2A\\sin 2x + 2B\\cos 2x), \\quad y_p'' + 4y_p = -4A\\sin 2x + 4B\\cos 2x",
        explanation: 'All terms containing $x$ cancel out! Equate to $3\\sin 2x$.',
      },
      {
        title: 'Find $A$ and $B$',
        math: '-4A = 3 \\implies A = -\\frac{3}{4}, \\qquad 4B = 0 \\implies B = 0',
        explanation: 'We obtain $y_p = -\\frac{3}{4}x\\cos 2x$.',
      },
    ],
    answerMath: 'y_g = C_1 \\cos 2x + C_2 \\sin 2x - \\frac{3}{4}x\\cos 2x',
  },
  {
    id: 'undetermined-coeff-ex-11',
    source: 'diff eq 26 27 10sol .pdf, p. 12 (Example 1 — Case iv with resonance)',
    problem: 'Find the general solution:',
    problemMath: "y'' + 6y' + 13y = e^{-3x}\\cos 2x",
    steps: [
      {
        title: 'Homogeneous equation and resonance',
        math: '\\lambda^2 + 6\\lambda + 13 = 0 \\implies \\lambda_{1,2} = -3 \\pm 2i \\implies y_h = e^{-3x}(C_1\\cos 2x + C_2\\sin 2x)',
        explanation: 'Matches $\\alpha \\pm i\\beta = -3 \\pm 2i$ (multiplicity $r = 1$). Try $y_p = x e^{-3x}(A\\cos 2x + B\\sin 2x)$.',
      },
      {
        title: 'Simplify via the shift $L[e^{-3x}u] = e^{-3x}(u\'\' + 4u)$',
        math: "u = x(A\\cos 2x + B\\sin 2x) \\implies u'' + 4u = -4A\\sin 2x + 4B\\cos 2x",
        explanation: 'Equate to $\\cos 2x$: $A = 0$, $4B = 1 \\implies B = \\frac{1}{4}$.',
      },
    ],
    answerMath: 'y_g = e^{-3x}(C_1 \\cos 2x + C_2 \\sin 2x) + \\frac{1}{4}x e^{-3x}\\sin 2x',
  },
  {
    id: 'undetermined-coeff-ex-12',
    source: 'diff eq 26 27 10sol .pdf, p. 12 (3 examples on setting up the ansatz yₚ)',
    problem: 'Write the proper form of the trial particular solution $y_p$ (without solving for the coefficients) for three right-hand sides of the same equation $y\'\' + 6y\' + 13y = f(x)$:',
    problemMath:
      '\\text{(a) } x^2 e^{-3x}\\cos 2x; \\qquad \\text{(b) } (-x^2 + 5x)e^{-3x}\\cos 2x; \\qquad \\text{(c) } x^2 e^{-2x}\\sin x',
    steps: [
      {
        title: 'Roots of the homogeneous equation',
        math: '\\lambda_{1,2} = -3 \\pm 2i',
        explanation: 'Compare $\\alpha + i\\beta$ of each right-hand side against $-3 \\pm 2i$.',
      },
      {
        title: 'Parts (a) and (b): resonance $r = 1$, polynomial degree $k = 2$',
        math: 'y_p = x e^{-3x}\\bigl[(Ax^2 + Bx + C)\\cos 2x + (Dx^2 + Ex + F)\\sin 2x\\bigr]',
        explanation: 'Both functions have $\\alpha + i\\beta = -3 + 2i$ (multiplicity $r = 1$) and a degree-2 polynomial, so the ansatz form is identical! *(The handwritten note on the slide for (a) has a typo in the degree: $(Ax+B)$ instead of a quadratic polynomial.)*',
      },
      {
        title: 'Part (c): no resonance ($r = 0$), degree $k = 2$',
        math: 'y_p = e^{-2x}\\bigl[(Ax^2 + Bx + C)\\cos x + (Dx^2 + Ex + F)\\sin x\\bigr]',
        explanation: 'The value $-2 + i$ does not match $-3 \\pm 2i$, so the factor is $x^0 = 1$.',
      },
    ],
    answerMath:
      '\\text{(a),(b): } x e^{-3x}(Q_2\\cos 2x + R_2\\sin 2x); \\qquad \\text{(c): } e^{-2x}(Q_2\\cos x + R_2\\sin x)',
  },
  {
    id: 'undetermined-coeff-ex-13',
    source: 'diff eq 26 27 10sol .pdf, p. 13 (superposition)',
    problem: 'Find the general solution (superposition principle):',
    problemMath: "y'' - 3y' + 2y = 3e^{-x} - 10\\cos 3x",
    steps: [
      {
        title: 'Homogeneous equation and choice of $y_p$',
        math: '\\lambda^2 - 3\\lambda + 2 = (\\lambda - 2)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{2x} + C_2 e^x',
        explanation: 'Neither $-1$ nor $\\pm 3i$ is a root ($r = 0$ for both parts). Try $y_p = Ae^{-x} + B\\cos 3x + C\\sin 3x$.',
      },
      {
        title: 'Substitute and group terms',
        math: '6A e^{-x} + (-7B - 9C)\\cos 3x + (9B - 7C)\\sin 3x = 3e^{-x} - 10\\cos 3x',
        explanation: 'Solve independently for $e^{-x}$ and for the pair $\\cos 3x, \\sin 3x$.',
      },
      {
        title: 'Find $A, B, C$',
        math: 'A = \\frac{1}{2}, \\qquad \\begin{cases} -7B - 9C = -10 \\\\ 9B - 7C = 0 \\end{cases} \\implies B = \\frac{7}{13}, \\quad C = \\frac{9}{13}',
        explanation: 'Add $y_h$ and $y_p$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^x + \\frac{1}{2}e^{-x} + \\frac{7}{13}\\cos 3x + \\frac{9}{13}\\sin 3x',
  },
  {
    id: 'undetermined-coeff-ex-14',
    source: 'diff eq 26 27 10sol .pdf, p. 14 (superposition)',
    problem: 'Find the general solution of the 3rd-order equation:',
    problemMath: "y''' + y'' = 3e^x + 4x^2",
    steps: [
      {
        title: 'Homogeneous equation and choice of $y_p$',
        math: '\\lambda^3 + \\lambda^2 = \\lambda^2(\\lambda + 1) = 0 \\implies y_h = C_1 + C_2 x + C_3 e^{-x}',
        explanation: 'For $3e^x$: $s=1$ is not a root ($r=0$). For $4x^2$: $s=0$ is a double root ($r=2$)! So $y_p = Ae^x + x^2(Bx^2 + Cx + D)$.',
      },
      {
        title: 'Part $y_{p1} = Ae^x$',
        math: '(1 + 1)A e^x = 3e^x \\implies A = \\frac{3}{2} \\implies y_{p1} = \\frac{3}{2}e^x',
        explanation: 'Substitute $Ae^x$ into $y\'\'\' + y\'\' = 3e^x$.',
      },
      {
        title: 'Part $y_{p2} = Bx^4 + Cx^3 + Dx^2$',
        math: 'y_{p2}\'\'\' + y_{p2}\'\' = 12B x^2 + (24B + 6C)x + (6C + 2D) = 4x^2',
        explanation: 'From this, $B = \\frac{1}{3}$, $24\\cdot\\frac{1}{3} + 6C = 0 \\implies C = -\\frac{4}{3}$, $6(-\\frac{4}{3}) + 2D = 0 \\implies D = 4$.',
      },
    ],
    answerMath:
      'y_g = C_1 + C_2 x + C_3 e^{-x} + \\frac{3}{2}e^x + \\frac{1}{3}x^4 - \\frac{4}{3}x^3 + 4x^2',
  },
  {
    id: 'undetermined-coeff-ex-15',
    source: 'diff eq 26 27 10sol .pdf, p. 15 (double resonance r = 2)',
    problem: 'Find the general solution of the equation:',
    problemMath: "y'' - 6y' + 9y = e^{3x}",
    steps: [
      {
        title: 'Homogeneous equation and resonance $r = 2$',
        math: '(\\lambda - 3)^2 = 0 \\implies \\lambda_{1,2} = 3 \\implies y_h = (C_1 + C_2 x)e^{3x}',
        explanation: 'The value $s = 3$ is a **double** root ($r = 2$), so try $y_p = A x^2 e^{3x}$.',
      },
      {
        title: 'Substitution',
        math: "y_p' = A(2x + 3x^2)e^{3x}, \\quad y_p'' = A(2 + 12x + 9x^2)e^{3x} \\implies y_p'' - 6y_p' + 9y_p = 2A e^{3x}",
        explanation: 'All terms with $x$ and $x^2$ cancel: $2A = 1 \\implies A = \\frac{1}{2}$.',
      },
    ],
    answerMath: 'y_g = (C_1 + C_2 x)e^{3x} + \\frac{1}{2}x^2 e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-16',
    source: 'diff eq 26 27 10sol .pdf, p. 16 (setting up the ansatz)',
    problem: 'Write the form of the trial particular solution $y_p$ for the equation:',
    problemMath: '\\frac{d^2 y}{dx^2} - 3\\frac{dy}{dx} + 2y = 2x^2 + e^x + 2xe^x + 4e^{3x}',
    steps: [
      {
        title: 'Roots of the characteristic equation',
        math: '\\lambda^2 - 3\\lambda + 2 = (\\lambda - 2)(\\lambda - 1) = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = 1',
        explanation: 'Combine $e^x + 2xe^x = (2x + 1)e^x$ into a single Case (iii) block!',
      },
      {
        title: 'Ansatz for each of the three terms',
        math: 'y_p = x^0(Ax^2 + Bx + C) + x^1(Dx + E)e^x + x^0 F e^{3x}',
        explanation: 'For $2x^2$: $0$ is not a root ($r=0$). For $(2x+1)e^x$: $s=1$ is a simple root ($r=1$). For $4e^{3x}$: $s=3$ is not a root ($r=0$).',
      },
    ],
    answerMath: 'y_p(x) = (Ax^2 + Bx + C) + x(Dx + E)e^x + Fe^{3x}',
  },
];
