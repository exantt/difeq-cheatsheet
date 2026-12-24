import type { WorkedExample } from '../../../../types/course';

export const higherOrderTheoryExamples: WorkedExample[] = [
  {
    id: 'higher-order-theory-ex-1',
    source: 'diff eq 26 27 7.pdf, p. 7 (Example 2)',
    problem:
      "Given that $y_p = x^2 - 2$ is a particular solution of $y'' + y = x^2$, and $\\sin x$ and $\\cos x$ are solutions of the homogeneous equation $y'' + y = 0$, find the general solution.",
    problemMath: "y'' + y = x^2",
    steps: [
      {
        title: 'Verify the particular solution $y_p$',
        math: "y_p = x^2 - 2 \\implies y_p'' = 2 \\implies y_p'' + y_p = 2 + (x^2 - 2) = x^2",
        explanation: 'Confirm that $y_p = x^2 - 2$ indeed satisfies the nonhomogeneous equation.',
      },
      {
        title: 'Compute the Wronskian of $\\sin x$ and $\\cos x$',
        math: 'W(\\sin x, \\cos x) = \\begin{vmatrix} \\sin x & \\cos x \\\\ \\cos x & -\\sin x \\end{vmatrix} = -\\sin^2 x - \\cos^2 x = -1 \\neq 0',
        explanation: "The determinant is nonzero everywhere, so $\\{\\sin x, \\cos x\\}$ is a fundamental set of solutions of $y'' + y = 0$.",
      },
      {
        title: 'Assemble the general solution $y = y_h + y_p$',
        math: 'y_h = c_1 \\sin x + c_2 \\cos x \\implies y = c_1 \\sin x + c_2 \\cos x + x^2 - 2',
        explanation: 'Add the general solution of the homogeneous equation to the particular solution.',
      },
    ],
    answerMath: 'y = c_1 \\sin x + c_2 \\cos x + x^2 - 2',
  },
  {
    id: 'higher-order-theory-ex-2',
    source: 'diff eq 26 27 7.pdf, p. 1',
    problem: 'Classify the following two 3rd-order linear differential equations:',
    problemMath:
      '\\frac{d^3 y}{dx^3} + 2x\\frac{d^2 y}{dx^2} + y = \\sin x \\qquad \\text{and} \\qquad \\frac{d^3 y}{dx^3} + 3\\frac{dy}{dx} - 2y = 0',
    steps: [
      {
        title: 'First equation',
        explanation:
          'Highest derivative is 3rd; coefficient of $y\'\'$ is $2x$ (**variable coefficients**); right-hand side is $\\sin x \\not\\equiv 0$ (**nonhomogeneous**).',
      },
      {
        title: 'Second equation',
        explanation:
          'Highest derivative is 3rd; all coefficients are numbers $1, 3, -2$ (**constant coefficients**); right-hand side is $0$ (**homogeneous**).',
      },
    ],
    answerMath:
      '\\text{(1) 3rd-order, linear, var. coeff., nonhomog.;} \\quad \\text{(2) 3rd-order, linear, const. coeff., homog.}',
  },
  {
    id: 'higher-order-theory-ex-3',
    source: 'diff eq 26 27 7.pdf, p. 2 (Example 1)',
    problem: 'Verify that any linear combination of $\\sin x$ and $\\cos x$ solves the equation:',
    problemMath: "y'' + y = 0, \\qquad y = c_1 \\sin x + c_2 \\cos x",
    steps: [
      {
        title: 'Differentiate twice',
        math: "y' = c_1 \\cos x - c_2 \\sin x, \\qquad y'' = -c_1 \\sin x - c_2 \\cos x = -y",
        explanation: 'Each of $\\sin x$ and $\\cos x$ solves the homogeneous equation.',
      },
      {
        title: 'Superposition principle (Theorem 2)',
        math: "y'' + y = (-c_1 \\sin x - c_2 \\cos x) + (c_1 \\sin x + c_2 \\cos x) = 0",
        explanation: 'Any linear combination of solutions of a homogeneous linear DE is also a solution.',
      },
    ],
    answerMath: 'y = c_1 \\sin x + c_2 \\cos x \\text{ is a solution for all } c_1, c_2',
  },
  {
    id: 'higher-order-theory-ex-4',
    source: 'diff eq 26 27 7.pdf, p. 2 (Examples 2 and 3)',
    problem: 'Show that the following two sets of functions are linearly dependent:',
    problemMath: '\\{x,\\; 2x\\} \\text{ on } [0, 1] \\qquad \\text{and} \\qquad \\{\\sin x,\\; 3\\sin x,\\; -\\sin x\\} \\text{ on } [-1, 2]',
    steps: [
      {
        title: 'Set $\\{x, 2x\\}$',
        math: 'c_1 x + c_2(2x) = 0 \\quad \\text{for } c_1 = 2,\\; c_2 = -1',
        explanation: 'There exist nonzero constants yielding identically zero, so the functions are linearly dependent.',
      },
      {
        title: 'Set $\\{\\sin x, 3\\sin x, -\\sin x\\}$',
        math: 'c_1 \\sin x + c_2(3\\sin x) + c_3(-\\sin x) = 0 \\quad \\text{for } c_1 = 1,\\; c_2 = 1,\\; c_3 = 4',
        explanation: 'Check: $1 + 3 - 4 = 0$. Nonzero coefficients exist, so the set is linearly dependent.',
      },
    ],
    answerMath: '\\text{Both sets are linearly dependent}',
  },
  {
    id: 'higher-order-theory-ex-5',
    source: 'diff eq 26 27 7.pdf, p. 3',
    problem: 'Determine the linear independence of the sets $\\{1, x, x^2\\}$ and $\\{e^x, -2e^x\\}$:',
    problemMath: 'c_1 + c_2 x + c_3 x^2 = 0 \\qquad \\text{and} \\qquad c_1 e^x + c_2(-2e^x) = 0',
    steps: [
      {
        title: 'Power functions $\\{1, x, x^2\\}$',
        math: 'c_1 + c_2 x + c_3 x^2 \\equiv 0 \\implies c_1 = c_2 = c_3 = 0',
        explanation: 'A nonzero polynomial of degree $\\le 2$ has at most two roots, so an identically zero polynomial must have all zero coefficients — the functions are **linearly independent**.',
      },
      {
        title: 'Exponentials $\\{e^x, -2e^x\\}$',
        math: '2\\cdot e^x + 1\\cdot (-2e^x) = 0 \\qquad (c_1 = 2,\\; c_2 = 1)',
        explanation: 'Nonzero constants exist — the functions are **linearly dependent**.',
      },
    ],
    answerMath: '\\{1, x, x^2\\} \\text{ — independent}; \\qquad \\{e^x, -2e^x\\} \\text{ — dependent}',
  },
  {
    id: 'higher-order-theory-ex-6',
    source: 'diff eq 26 27 7.pdf, p. 4 (Examples 1 and 2)',
    problem: 'Write the general solution from the given fundamental set of solutions for two homogeneous equations:',
    problemMath: "y'' + y = 0 \\quad (\\sin x, \\cos x) \\qquad \\text{and} \\qquad y''' - 2y'' - y' + 2y = 0 \\quad (e^x, e^{-x}, e^{2x})",
    steps: [
      {
        title: '2nd-order equation',
        math: 'y = c_1 \\sin x + c_2 \\cos x',
        explanation: 'The fundamental set consists of $2$ linearly independent solutions on $(-\\infty, \\infty)$.',
      },
      {
        title: '3rd-order equation',
        math: 'y = c_1 e^x + c_2 e^{-x} + c_3 e^{2x}',
        explanation: 'The fundamental set consists of $3$ linearly independent solutions $\\{e^x, e^{-x}, e^{2x}\\}$.',
      },
    ],
    answerMath: 'y_1 = c_1\\sin x + c_2\\cos x, \\qquad y_2 = c_1 e^x + c_2 e^{-x} + c_3 e^{2x}',
  },
  {
    id: 'higher-order-theory-ex-7',
    source: 'diff eq 26 27 7.pdf, p. 5',
    problem: 'Compute the Wronskian of the solutions $e^x, e^{2x}, e^{3x}$ and write the general solution of:',
    problemMath: "y''' - 6y'' + 11y' - 6y = 0",
    steps: [
      {
        title: 'Set up the $3\\times 3$ Wronskian determinant',
        math: 'W(e^x, e^{2x}, e^{3x}) = \\begin{vmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{vmatrix} = e^{6x}\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{vmatrix}',
        explanation: 'Factor $e^x$, $e^{2x}$, $e^{3x}$ out of the columns to obtain a Vandermonde determinant.',
      },
      {
        title: 'Evaluate the determinant',
        math: 'W = e^{6x}(2 - 1)(3 - 1)(3 - 2) = 2e^{6x} \\neq 0',
        explanation: 'Since $W \\neq 0$ everywhere, $\\{e^x, e^{2x}, e^{3x}\\}$ forms a fundamental set of solutions.',
      },
    ],
    answerMath: 'W = 2e^{6x} \\neq 0, \\qquad y = c_1 e^x + c_2 e^{2x} + c_3 e^{3x}',
  },
  {
    id: 'higher-order-theory-ex-8',
    source: 'diff eq 26 27 7.pdf, p. 6',
    problem: 'Prove using the Wronskian that $y_1 = e^{2x}$ and $y_2 = e^{-2x}$ form a fundamental set of solutions of:',
    problemMath: "y'' - 4y = 0",
    steps: [
      {
        title: 'Compute the Wronskian',
        math: 'W(e^{2x}, e^{-2x}) = \\begin{vmatrix} e^{2x} & e^{-2x} \\\\ 2e^{2x} & -2e^{-2x} \\end{vmatrix} = -2 - 2 = -4 \\neq 0',
        explanation: 'The functions are linearly independent on $(-\\infty, \\infty)$, so they form a fundamental set of solutions.',
      },
    ],
    answerMath: 'W = -4 \\neq 0, \\qquad y = C_1 e^{2x} + C_2 e^{-2x}',
  },
  {
    id: 'higher-order-theory-ex-9',
    source: 'diff eq 26 27 7.pdf, p. 7 (Example 1)',
    problem: 'Write out the complementary function $y_c$ for the nonhomogeneous equation:',
    problemMath: "y'' - y = \\cos x",
    steps: [
      {
        title: 'Associated homogeneous equation',
        math: "y'' - y = 0 \\implies y_1 = e^x, \\quad y_2 = e^{-x}",
        explanation: 'Note that the lecture text has a typo $y\'\'+y=0$; for $y\'\'-y=\\cos x$, the correct homogeneous equation is $y\'\'-y=0$.',
      },
      {
        title: 'Complementary function $y_c$',
        math: 'W(e^x, e^{-x}) = -2 \\neq 0 \\implies y_c = c_1 e^x + c_2 e^{-x}',
        explanation: 'Add the particular solution $y_p = -\\frac{1}{2}\\cos x$ to $y_c$ to get $y = c_1 e^x + c_2 e^{-x} - \\frac{1}{2}\\cos x$.',
      },
    ],
    answerMath: 'y_c = c_1 e^x + c_2 e^{-x}',
  },
];

export const differentialOperatorsExamples: WorkedExample[] = [
  {
    id: 'differential-operators-ex-1',
    source: 'diff eq 26 27 8 .pdf, p. 7 (Property vii)',
    problem:
      'Compare the product of operators with variable coefficients ($L_1 = D,\\; L_2 = x$) and with constant coefficients ($L_1 = D + 2,\\; L_2 = D - 3$).',
    problemMath: 'L_1 L_2 \\stackrel{?}{=} L_2 L_1',
    steps: [
      {
        title: 'Variable coefficients: $L_1 L_2$',
        math: "(L_1 L_2)y = D(xy) = xy' + y = (xD + 1)y \\implies L_1 L_2 = xD + 1",
        explanation: 'First multiply $y$ by $x$, then differentiate using the product rule.',
      },
      {
        title: 'Variable coefficients: $L_2 L_1$',
        math: "(L_2 L_1)y = x(Dy) = xy' = (xD)y \\implies L_2 L_1 = xD",
        explanation: 'First differentiate $y$, then multiply by $x$. Clearly $xD + 1 \\neq xD$!',
      },
      {
        title: 'Constant coefficients',
        math: '(D+2)(D-3) = D^2 - D - 6 = (D-3)(D+2)',
        explanation:
          'For constant-coefficient operators, the order does not matter — they commute just like polynomials.',
      },
    ],
    answerMath: 'D\\cdot x = xD + 1 \\neq xD = x\\cdot D, \\qquad (D+2)(D-3) = (D-3)(D+2)',
  },
  {
    id: 'differential-operators-ex-2',
    source: 'diff eq 26 27 8 .pdf, p. 1',
    problem: 'Apply the differentiation operator $D = \\frac{d}{dx}$ to three functions:',
    problemMath: 'D(e^{-3x}), \\qquad D(6x^5 - 4x), \\qquad D(\\tan 3x)',
    steps: [
      {
        title: 'Compute the derivatives',
        math: 'D(e^{-3x}) = -3e^{-3x}, \\quad D(6x^5 - 4x) = 30x^4 - 4, \\quad D(\\tan 3x) = 3\\sec^2(3x)',
        explanation: 'The notation $Df$ stands for the ordinary first derivative $f\'(x)$ with respect to $x$.',
      },
    ],
    answerMath: '-3e^{-3x}; \\quad 30x^4 - 4; \\quad 3\\sec^2(3x)',
  },
  {
    id: 'differential-operators-ex-3',
    source: 'diff eq 26 27 8 .pdf, p. 2 (Example 1)',
    problem: 'Apply the operator $L = D^2 + 2D - 4$ to the function $y = e^{2x}$:',
    problemMath: '(D^2 + 2D - 4)e^{2x}',
    steps: [
      {
        title: 'Compute the derivatives',
        math: 'D(e^{2x}) = 2e^{2x}, \\qquad D^2(e^{2x}) = 4e^{2x}',
        explanation: 'Each application of $D$ to $e^{2x}$ multiplies it by $2$.',
      },
      {
        title: 'Combine terms',
        math: '(D^2 + 2D - 4)e^{2x} = 4e^{2x} + 2(2e^{2x}) - 4e^{2x} = 4e^{2x}',
        explanation: 'Collect coefficients: $4 + 4 - 4 = 4$.',
      },
    ],
    answerMath: '4e^{2x}',
  },
  {
    id: 'differential-operators-ex-4',
    source: 'diff eq 26 27 8 .pdf, p. 2 (Example 2)',
    problem: 'Apply the operator $L = D^2 - 3D + 2$ to the function $y = \\sin x$:',
    problemMath: '(D^2 - 3D + 2)\\sin x',
    steps: [
      {
        title: 'Compute the derivatives',
        math: 'D(\\sin x) = \\cos x, \\qquad D^2(\\sin x) = -\\sin x',
        explanation: 'Substitute the derivatives into the operator expression.',
      },
      {
        title: 'Simplify',
        math: '-\\sin x - 3\\cos x + 2\\sin x = \\sin x - 3\\cos x',
        explanation: 'Combine like terms containing $\\sin x$.',
      },
    ],
    answerMath: '\\sin x - 3\\cos x',
  },
  {
    id: 'differential-operators-ex-5',
    source: 'diff eq 26 27 8 .pdf, p. 3 (Example 1)',
    problem: 'Find the product of the constant-coefficient operators $L_1 = D + 1$ and $L_2 = D - 1$:',
    problemMath: '(L_1 L_2)y = L_1(L_2 y)',
    steps: [
      {
        title: 'Apply sequentially from right to left',
        math: "(D + 1)\\bigl[(D - 1)y\\bigr] = (D + 1)(y' - y) = (y'' - y') + (y' - y) = y'' - y = (D^2 - 1)y",
        explanation: 'Because the coefficients are constant, this matches ordinary polynomial expansion $(D+1)(D-1) = D^2 - 1$.',
      },
    ],
    answerMath: 'L_1 L_2 = D^2 - 1',
  },
  {
    id: 'differential-operators-ex-6',
    source: 'diff eq 26 27 8 .pdf, p. 3 (Example 2)',
    problem: 'Find the product of the variable-coefficient operators $L_1 = xD + 1$ and $L_2 = xD - 1$:',
    problemMath: '(xD + 1)(xD - 1)y',
    steps: [
      {
        title: 'Apply the inner operator $L_2$',
        math: "(L_2)y = (xD - 1)y = xy' - y",
        explanation: 'Expand the parentheses on a test function $y(x)$.',
      },
      {
        title: 'Apply the outer operator $L_1 = xD + 1$',
        math: "xD(xy' - y) + (xy' - y) = x(y' + xy'' - y') + xy' - y = x^2 y'' + xy' - y",
        explanation: 'Make sure to use the product rule when differentiating $xy\'$! The terms $y\'$ and $-y\'$ cancel, leaving $x^2D^2 + xD - 1$.',
      },
    ],
    answerMath: '(xD + 1)(xD - 1) = x^2 D^2 + xD - 1',
    note: 'Do not confuse this with $x^2 D^2 - 1$ — the extra $+xD$ appears because $D$ and $x$ do not commute!',
  },
  {
    id: 'differential-operators-ex-7',
    source: 'diff eq 26 27 8 .pdf, p. 4',
    problem: 'For $L_1 = D$ and $L_2 = xD$, find $L_1 L_2$ and $L_2 L_1$ and check commutativity:',
    problemMath: 'L_1 = D, \\qquad L_2 = xD',
    steps: [
      {
        title: 'Product $L_1 L_2$',
        math: "(L_1 L_2)y = D(xy') = y' + xy'' = (xD^2 + D)y \\implies L_1 L_2 = xD^2 + D",
        explanation: 'Differentiating $xy\'$ produces an additional $y\'$ term.',
      },
      {
        title: 'Product $L_2 L_1$',
        math: "(L_2 L_1)y = xD(y') = xy'' = (xD^2)y \\implies L_2 L_1 = xD^2",
        explanation: 'The two orders yield different operators.',
      },
    ],
    answerMath: 'L_1 L_2 = xD^2 + D \\neq xD^2 = L_2 L_1 \\quad (\\text{noncommutative})',
  },
  {
    id: 'differential-operators-ex-8',
    source: 'diff eq 26 27 8 .pdf, p. 5 (Properties i and ii)',
    problem: 'Verify commutativity and associativity of operator addition:',
    problemMath: '\\text{(i) } L_1 = D^2 + 2D,\\; L_2 = 3D - 1; \\qquad \\text{(ii) } L_1 = D^2,\\; L_2 = 2D,\\; L_3 = 4',
    steps: [
      {
        title: 'Property (i): commutativity of addition',
        math: 'L_1 + L_2 = (D^2 + 2D) + (3D - 1) = D^2 + 5D - 1 = (3D - 1) + (D^2 + 2D) = L_2 + L_1',
        explanation: 'Both orders give the same operator.',
      },
      {
        title: 'Property (ii): associativity of addition',
        math: 'D^2 + (2D + 4) = D^2 + 2D + 4 = (D^2 + 2D) + 4',
        explanation: 'Parentheses placement in addition does not affect the result.',
      },
    ],
    answerMath: 'L_1 + L_2 = D^2 + 5D - 1; \\qquad L_1 + L_2 + L_3 = D^2 + 2D + 4',
  },
  {
    id: 'differential-operators-ex-9',
    source: 'diff eq 26 27 8 .pdf, p. 6 (Properties iii, iv, v)',
    problem: 'Verify distributivity (iii, iv) and associativity of multiplication (v):',
    problemMath:
      '\\text{(iii) } x(D+2); \\qquad \\text{(iv) } 3(D^2 - D); \\qquad \\text{(v) } D\\bigl((D+1)(D-2)\\bigr)',
    steps: [
      {
        title: 'Property (iii): left multiplication by a function $g(x) = x$',
        math: "[x(D + 2)]y = x(y' + 2y) = xy' + 2xy = (xD + 2x)y",
        explanation: 'Distributivity when multiplying on the **left** by a function always holds.',
      },
      {
        title: 'Property (iv): multiplication by a constant $k = 3$',
        math: '3(D^2 - D) = 3D^2 - 3D',
        explanation: 'A constant distributes freely over all terms.',
      },
      {
        title: 'Property (v): associativity of multiplication',
        math: 'D\\bigl((D+1)(D-2)\\bigr) = D(D^2 - D - 2) = D^3 - D^2 - 2D = (D^2 + D)(D - 2) = \\bigl(D(D+1)\\bigr)(D-2)',
        explanation: 'Grouping with parentheses does not change the operator (as long as the order of factors is preserved!).',
      },
    ],
    answerMath: 'xD + 2x; \\qquad 3D^2 - 3D; \\qquad D^3 - D^2 - 2D',
  },
  {
    id: 'differential-operators-ex-10',
    source: 'diff eq 26 27 8 .pdf, p. 7 (Property vi)',
    problem: 'Verify distributivity of multiplication over addition for $L_1 = D,\\; L_2 = D^2,\\; L_3 = 3x$:',
    problemMath: 'L_1(L_2 + L_3)y \\stackrel{?}{=} (L_1 L_2 + L_1 L_3)y',
    steps: [
      {
        title: 'Left-hand side: $D(D^2 + 3x)y$',
        math: "D(y'' + 3xy) = y''' + 3y + 3xy' = (D^3 + 3xD + 3)y",
        explanation: 'Apply the product rule to $D(3xy) = 3y + 3xy\'$.',
      },
      {
        title: 'Right-hand side: $(L_1 L_2 + L_1 L_3)y$',
        math: "(D^3)y + D(3xy) = y''' + (3xy' + 3y) = (D^3 + 3xD + 3)y",
        explanation: 'The left- and right-hand sides are identically equal.',
      },
    ],
    answerMath: 'L_1(L_2 + L_3) = L_1 L_2 + L_1 L_3 = D^3 + 3xD + 3',
  },
];
