import type { WorkedExample } from '../../../../types/course';

export const classificationExamples: WorkedExample[] = [
  {
    id: 'classification-ex-1',
    source: 'diff eq 26 27 1.pdf, p. 3 and 6',
    problem:
      'Part A: determine the order and degree of the equation. Part B: for the equation with the squared derivative, identify the general, particular, and singular solutions.',
    problemMath:
      "(y'')^{2/3} = 1 + y' \\qquad \\text{and} \\qquad \\left(\\frac{dy}{dx}\\right)^2 - 4y = 0",
    steps: [
      {
        title: 'Determining the order and degree (Part A)',
        math: "(y'')^2 = (1 + y')^3",
        explanation:
          "Cube both sides of $(y'')^{2/3} = 1 + y'$ to clear the fractional exponent. The equation is now polynomial in the derivatives. The highest derivative is $y''$ (order $2$), and its exponent is $2$ (degree $2$).",
      },
      {
        title: 'Verifying the general and particular solutions (Part B)',
        math: "f(x) = (x+c)^2 \\implies f'(x) = 2(x+c) \\implies 4(x+c)^2 - 4(x+c)^2 = 0",
        explanation:
          'The equation is first-order, and the function $f(x) = (x+c)^2$ contains one arbitrary constant $c$, so it is the general solution. Substituting $c = 1$ or $c = 2$ yields the particular solutions $f_1(x) = (x+1)^2$ and $f_2(x) = (x+2)^2$.',
      },
      {
        title: 'Finding the singular solution (Part B)',
        math: "g(x) \\equiv 0 \\implies g'(x) = 0 \\implies 0^2 - 4 \\cdot 0 = 0",
        explanation:
          'The identically zero function satisfies the equation, yet no finite value of $c$ makes $(x+c)^2$ equal to $0$ for all $x$. Hence, $y = 0$ is a singular solution.',
      },
    ],
    answerMath:
      "\\text{A: order } 2,\\text{ degree } 2; \\quad \\text{B: } y=(x+c)^2\\text{ (general)},\\; y=0\\text{ (singular)}",
  },
  {
    id: 'classification-ex-2',
    source: 'diff eq 26 27 1.pdf, p. 3',
    problem: 'Determine the order and degree of the following equations:',
    problemMath:
      "(y''')^3 = (1 + y')^{5/2}; \\quad \\sin(y') + y = 0; \\quad \\ln(y') + y = 0; \\quad \\cos(y'') + y' = 0",
    steps: [
      {
        title: "First equation: $(y''')^3 = (1 + y')^{5/2}$",
        math: "(y''')^6 = (1 + y')^5",
        explanation:
          "Square both sides to eliminate the fractional exponent $5/2$. The highest derivative is $y'''$ (order $3$), and its exponent becomes $6$ (degree $6$).",
      },
      {
        title: 'Equations with transcendental functions of derivatives',
        math: "\\sin(y') + y = 0, \\quad \\ln(y') + y = 0, \\quad \\cos(y'') + y' = 0",
        explanation:
          "These equations cannot be written as a finite polynomial in the derivatives ($y'$ or $y''$ appears inside $\\sin$, $\\ln$, or $\\cos$). Therefore, the **degree is undefined**, while the **order** is determined as usual: $1$, $1$, and $2$, respectively.",
      },
    ],
    answerMath:
      '\\text{(1) ord. } 3,\\text{ deg. } 6; \\quad \\text{(2) ord. } 1,\\text{ deg. —}; \\quad \\text{(3) ord. } 1,\\text{ deg. —}; \\quad \\text{(4) ord. } 2,\\text{ deg. —}',
  },
  {
    id: 'classification-ex-3',
    source: 'diff eq 26 27 1.pdf, p. 5',
    problem: 'Perform a full classification of the four differential equations (order, degree, linearity, coefficients, homogeneity):',
    problemMath:
      "\\text{(1) } y''+5y'+6y=0; \\quad \\text{(2) } y^{(4)}+x^3y'''-xe^xy=\\sin x; \\quad \\text{(3) } y''+2y'-y^2=0; \\quad \\text{(4) } (y^{(4)})^2+x^3(y''')^3-xe^xy=\\sin x",
    steps: [
      {
        title: 'Analysis of equations (1) and (2)',
        explanation:
          "In **(1)** $y'' + 5y' + 6y = 0$, all coefficients are constant, $y$ and its derivatives appear linearly, and the right-hand side is $0$. In **(2)**, the coefficients $x^3$ and $-xe^x$ depend on $x$, and the right-hand side is $\\sin x \\neq 0$, but all derivatives and $y$ appear to the first power.",
      },
      {
        title: 'Analysis of equations (3) and (4)',
        explanation:
          'In **(3)**, there is a nonlinear term $-y^2$, so the equation is nonlinear. In **(4)**, the highest derivative $y^{(4)}$ is squared: the degree is $2$, and the equation is nonlinear (constant/variable coefficients and homogeneity are ordinarily discussed only for linear DEs).',
      },
    ],
    answerMath:
      '\\text{(1) 2nd ord., 1st deg., lin., const. coeff., hom.; (2) 4th, 1st, lin., var., nonhom.; (3) 2nd, 1st, nonlin.; (4) 4th, 2nd, nonlin.}',
  },
  {
    id: 'classification-ex-4',
    source: 'diff eq 26 27 1.pdf, p. 5',
    problem: 'Find the general solution and give examples of particular solutions of the equation:',
    problemMath: "y' = 3x^2",
    steps: [
      {
        title: 'Direct integration',
        math: 'y = \\int 3x^2\\,dx = x^3 + c',
        explanation:
          'This is a first-order equation, so its general solution contains exactly one arbitrary constant $c$.',
      },
      {
        title: 'Particular solutions',
        math: 'c = 0 \\Rightarrow y_1 = x^3, \\qquad c = 1 \\Rightarrow y_2 = x^3 + 1, \\qquad c = -5 \\Rightarrow y_3 = x^3 - 5',
        explanation:
          'Assigning specific numerical values to the constant $c$ produces individual particular solutions.',
      },
    ],
    answerMath: 'y_{\\text{gen}} = x^3 + c, \\qquad y_{\\text{part}} = x^3,\\; x^3 + 1,\\; x^3 - 5,\\; \\dots',
  },
  {
    id: 'classification-ex-5',
    source: 'diff eq 26 27 1.pdf, p. 6',
    problem: 'Verify that the function $y = c_1 \\sin 2x + c_2 \\cos 2x$ is a solution of the equation:',
    problemMath: "y'' + 4y = 0",
    steps: [
      {
        title: 'Computing the first and second derivatives',
        math: "y' = 2c_1 \\cos 2x - 2c_2 \\sin 2x, \\qquad y'' = -4c_1 \\sin 2x - 4c_2 \\cos 2x",
        explanation: 'Differentiate $y(x)$ twice with respect to $x$ (by the chain rule, a factor of $2$ comes out, then $4$).',
      },
      {
        title: 'Substituting into the left-hand side',
        math: "y'' + 4y = (-4c_1 \\sin 2x - 4c_2 \\cos 2x) + 4(c_1 \\sin 2x + c_2 \\cos 2x) = 0",
        explanation: 'We obtain identically zero for all $c_1, c_2 \\in \\mathbb{R}$.',
      },
    ],
    answerMath: 'y = c_1 \\sin 2x + c_2 \\cos 2x \\text{ is a solution (2 constants, general solution)}',
  },
  {
    id: 'classification-ex-6',
    source: 'diff eq 26 27 1.pdf, p. 7 (Example 1)',
    problem: 'Show that the function $y(t) = e^{2t} - \\frac{3}{2}$ is a solution of the equation:',
    problemMath: "\\frac{dy}{dt} = 2y + 3",
    steps: [
      {
        title: 'Evaluating the left-hand side',
        math: "\\frac{dy}{dt} = \\frac{d}{dt}\\!\\left(e^{2t} - \\frac{3}{2}\\right) = 2e^{2t}",
        explanation: 'Differentiate $y(t)$ with respect to $t$.',
      },
      {
        title: 'Evaluating the right-hand side and comparing',
        math: "2y + 3 = 2\\!\\left(e^{2t} - \\frac{3}{2}\\right) + 3 = 2e^{2t} - 3 + 3 = 2e^{2t}",
        explanation: 'The left- and right-hand sides are identically equal for all $t \\in \\mathbb{R}$.',
      },
    ],
    answerMath: '\\text{LHS} = 2e^{2t} = \\text{RHS} \\implies y(t) = e^{2t} - \\frac{3}{2} \\text{ is a particular solution}',
  },
  {
    id: 'classification-ex-7',
    source: 'diff eq 26 27 1.pdf, p. 7 (Example 2)',
    problem: 'Verify that $f(x) = (x^3 + c)e^{-3x}$ is a solution of the equation (for any $c$):',
    problemMath: "y' + 3y = 3x^2 e^{-3x}",
    steps: [
      {
        title: "Computing the derivative $f'(x)$",
        math: "f'(x) = 3x^2 e^{-3x} - 3(x^3 + c)e^{-3x}",
        explanation: 'Apply the product rule to $(x^3 + c)\\cdot e^{-3x}$.',
      },
      {
        title: 'Substituting into the left-hand side',
        math: "f'(x) + 3f(x) = \\bigl[3x^2 e^{-3x} - 3(x^3 + c)e^{-3x}\\bigr] + 3(x^3 + c)e^{-3x} = 3x^2 e^{-3x}",
        explanation: 'The terms containing $(x^3+c)e^{-3x}$ cancel out, leaving exactly the right-hand side of the equation.',
      },
    ],
    answerMath: 'f(x) = (x^3 + c)e^{-3x} \\text{ is the general solution for any } c \\in \\mathbb{R}',
  },
  {
    id: 'classification-ex-8',
    source: 'diff eq 26 27 1.pdf, p. 8',
    problem: 'Verify that the function $y = e^x + 1$ is a solution of the equation:',
    problemMath: "y'' - y' = 0",
    steps: [
      {
        title: 'Finding the derivatives',
        math: "y' = e^x, \\qquad y'' = e^x",
        explanation: 'The constant $1$ vanishes upon differentiation, and the derivative of $e^x$ is $e^x$ itself.',
      },
      {
        title: 'Substituting into the equation',
        math: "y'' - y' = e^x - e^x = 0",
        explanation: 'We obtain the identity $0 = 0$ for all $x \\in \\mathbb{R}$.',
      },
    ],
    answerMath: 'y = e^x + 1 \\text{ is a particular solution (general: } y = c_1 e^x + c_2 \\text{)}',
  },
];

export const familyOfCurvesExamples: WorkedExample[] = [
  {
    id: 'family-of-curves-ex-1',
    source: 'diff eq 26 27 1.pdf, p. 12',
    problem: 'Find the differential equation of the family of parabolas:',
    problemMath: 'y = cx^2',
    steps: [
      {
        title: 'Differentiating with respect to $x$',
        math: "y' = 2cx",
        explanation:
          'The family has one parameter $c$, so we differentiate once and expect a first-order DE.',
      },
      {
        title: 'Solving for the parameter $c$',
        math: 'c = \\frac{y}{x^2} \\quad (x \\neq 0)',
        explanation: 'Express $c$ from the original equation of the family of curves.',
      },
      {
        title: 'Eliminating $c$',
        math: "y' = 2\\left(\\frac{y}{x^2}\\right)x = \\frac{2y}{x} \\implies xy' - 2y = 0",
        explanation:
          'Substitute $c$ into the differentiated equation and multiply both sides by $x$ to obtain a compact form.',
      },
    ],
    answerMath: "xy' - 2y = 0",
    note: "Check: substituting $y = cx^2$ and $y' = 2cx$ gives $x(2cx) - 2(cx^2) = 0$.",
  },
  {
    id: 'family-of-curves-ex-2',
    source: 'diff eq 26 27 1.pdf, p. 9 (Example 1)',
    problem: 'Find the general solution of the equation by direct integration:',
    problemMath: "y' = x",
    steps: [
      {
        title: 'Integrating with respect to $x$',
        math: 'y = \\int x\\,dx = \\frac{x^2}{2} + C',
        explanation: "An equation of the form $y' = F(x)$ is solved by a single indefinite integral.",
      },
    ],
    answerMath: 'y = \\frac{x^2}{2} + C',
  },
  {
    id: 'family-of-curves-ex-3',
    source: 'diff eq 26 27 1.pdf, p. 9 (Example 2)',
    problem: 'Find the general solution of the second-order equation:',
    problemMath: "y'' = \\sin x",
    steps: [
      {
        title: 'First integration',
        math: "y' = \\int \\sin x\\,dx = -\\cos x + C_1",
        explanation: "Integrate $y''$ once, adding the first constant $C_1$.",
      },
      {
        title: 'Second integration',
        math: 'y = \\int (-\\cos x + C_1)\\,dx = -\\sin x + C_1 x + C_2',
        explanation: 'Integrate once more, adding the second constant $C_2$.',
      },
    ],
    answerMath: 'y = -\\sin x + C_1 x + C_2',
    note: "Check: $y' = -\\cos x + C_1$, $y'' = \\sin x$.",
  },
  {
    id: 'family-of-curves-ex-4',
    source: 'diff eq 26 27 1.pdf, p. 10',
    problem: 'Determine which problem is an initial-value problem (IVP) and which is a boundary-value problem (BVP):',
    problemMath:
      "\\text{(1) } y'' + 2y' = e^x,\\; y(\\pi)=1,\\; y'(\\pi)=2; \\qquad \\text{(2) } y'' + 2y' = e^x,\\; y(0)=1,\\; y(1)=1",
    steps: [
      {
        title: 'Checking the points where the conditions are specified',
        explanation:
          "In **(1)**, both conditions ($y$ and $y'$) are given at a **single** point $x_0 = \\pi$ — this is an **IVP** (*Initial-Value Problem*). In **(2)**, values of $y$ are given at **two different** points ($x = 0$ and $x = 1$) — this is a **BVP** (*Boundary-Value Problem*).",
      },
    ],
    answerMath: '\\text{(1) IVP (initial-value problem)}, \\qquad \\text{(2) BVP (boundary-value problem)}',
  },
  {
    id: 'family-of-curves-ex-5',
    source: 'diff eq 26 27 1.pdf, p. 11',
    problem: 'Solve the initial-value problem (find the particular solution):',
    problemMath: "y' = x^3, \\qquad y(1) = 2",
    steps: [
      {
        title: 'General solution',
        math: 'y = \\int x^3\\,dx = \\frac{x^4}{4} + C',
        explanation: 'Integrate the right-hand side with respect to $x$.',
      },
      {
        title: 'Applying the initial condition $y(1) = 2$',
        math: '\\frac{1^4}{4} + C = 2 \\implies C = 2 - \\frac{1}{4} = \\frac{7}{4}',
        explanation: 'Substitute $x = 1, y = 2$ and solve for the constant $C$.',
      },
    ],
    answerMath: 'y = \\frac{x^4}{4} + \\frac{7}{4}',
  },
  {
    id: 'family-of-curves-ex-6',
    source: 'diff eq 26 27 1.pdf, p. 13 (Example 1)',
    problem: 'Find the differential equation of the family of hyperbolas:',
    problemMath: '3x^2 - y^2 = c',
    steps: [
      {
        title: 'Implicit differentiation with respect to $x$',
        math: "6x - 2yy' = 0 \\implies 3x - yy' = 0",
        explanation:
          'The constant $c$ stands alone on the right-hand side and vanishes immediately upon differentiation! Divide both sides by $2$.',
      },
    ],
    answerMath: "yy' - 3x = 0",
  },
  {
    id: 'family-of-curves-ex-7',
    source: 'diff eq 26 27 1.pdf, p. 13 (Example 2)',
    problem: 'Find the differential equation of the two-parameter family of curves:',
    problemMath: 'y = Ae^x + Be^{-x}',
    steps: [
      {
        title: 'First differentiation',
        math: "y' = Ae^x - Be^{-x}",
        explanation: 'The family has two independent parameters $A$ and $B$, so we differentiate twice.',
      },
      {
        title: 'Second differentiation and eliminating $A, B$',
        math: "y'' = Ae^x + Be^{-x} = y \\implies y'' - y = 0",
        explanation: "The right-hand side of $y''$ coincides exactly with the original function $y$.",
      },
    ],
    answerMath: "y'' - y = 0",
  },
  {
    id: 'family-of-curves-ex-8',
    source: 'diff eq 26 27 1.pdf, p. 14',
    problem: 'Find the differential equation of the two-parameter family of curves:',
    problemMath: 'y = c_1 \\sin x + c_2 \\cos x',
    steps: [
      {
        title: 'First and second differentiations',
        math: "y' = c_1 \\cos x - c_2 \\sin x, \\qquad y'' = -c_1 \\sin x - c_2 \\cos x",
        explanation: 'Two parameters $c_1, c_2$ require differentiating twice with respect to $x$.',
      },
      {
        title: 'Eliminating $c_1$ and $c_2$',
        math: "y'' = -(c_1 \\sin x + c_2 \\cos x) = -y \\implies y'' + y = 0",
        explanation: 'Factor out the minus sign and substitute the original expression for $y$.',
      },
    ],
    answerMath: "y'' + y = 0",
  },
];
