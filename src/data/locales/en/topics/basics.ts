import type { Topic } from '../../../../types/course';
import { classificationExamples, familyOfCurvesExamples } from '../examples/lecture01';

export const basicsTopics: Topic[] = [
  {
    id: 'classification',
    branchId: 'basics',
    title: 'Classification of DEs & Types of Solutions',
    titleEn: 'Classification & Solutions',
    sourcePdf: 'diff eq 26 27 1.pdf',
    totalLectureExamples: classificationExamples.length,
    generalFormLatex: "F(x, y, y', \\dots, y^{(n)}) = 0",
    previewExampleLatex: "(y'')^{2/3} = 1 + y'",
    shortHint: 'Type (ODE/PDE), order, degree, linearity, and singular solutions',
    algorithm: [
      'Check the number of independent variables: one means an ordinary DE (**ODE**); two or more (partial derivatives) means a **PDE**.',
      'Find the **order** — the order of the highest derivative appearing in the equation.',
      'If the equation can be written as a polynomial in all derivatives (clearing radicals and fractional exponents), the **degree** is the exponent of the highest-order derivative.',
      "Check **linearity**: $y, y', \\dots, y^{(n)}$ appear only to the first power, are not multiplied together, and do not sit inside nonlinear functions ($\\sin y, e^{y'}$, etc.).",
      'Identify the coefficients (constant or variable) and **homogeneity** ($b(x) \\equiv 0$ is homogeneous; otherwise nonhomogeneous).',
    ],
    theory: [
      {
        heading: 'What a Differential Equation Is, from Scratch',
        body: "An ordinary algebraic equation (such as $x^2 - 4 = 0$) asks for a **number** $x$. A differential equation asks for a **function** $y(x)$, given a relationship between the function itself, its independent variable $x$, and its rates of change — the derivatives $y', y'', \\dots, y^{(n)}$.\n\nThe simplest example: $y' = 2x$ literally asks \"which function has derivative $2x$?\" The answer is not a single number or even a single function, but an entire family $y(x) = x^2 + C$, where $C$ is any arbitrary constant.",
        formula: "F\\!\\left(x,\\, y,\\, \\frac{dy}{dx},\\, \\dots,\\, \\frac{d^n y}{dx^n}\\right) = 0",
        bullets: [
          '**ODE (*Ordinary Differential Equation*):** the unknown function $y$ depends on only **one** independent variable $x$. This entire course focuses on ODEs.',
          '**PDE (*Partial Differential Equation*):** the unknown function $u(x, t)$ depends on **multiple** variables, so partial derivatives $\\frac{\\partial u}{\\partial x}, \\frac{\\partial u}{\\partial t}$ appear (for example, the heat equation or the wave equation).',
        ],
      },
      {
        heading: 'Order and Degree — Do Not Confuse Them',
        body: "Beginners often mix up these two terms. The **order** is simply the number of the highest derivative in the equation. For example, in $y'' + (y')^5 = 0$, the highest derivative is the second ($y''$), so the order is **$2$**, not $5$.\n\nThe **degree** is the exponent (square, cube, etc.) on the **highest-order** derivative, but only **after** clearing radicals, fractions with derivatives in the denominator, and fractional powers — that is, once the equation is written as a polynomial in $y', y'', \\dots$",
        table: {
          headers: ['Equation', 'Order', 'Degree', 'Why'],
          rows: [
            ["$y'' + (y')^5 + y = 0$", '$2$', '$1$', "The highest derivative $y''$ is raised to the 1st power; the power 5 belongs to the lower derivative $y'$."],
            ["$(y'')^{2/3} = 1 + y'$", '$2$', '$2$', "Cube both sides: $(y'')^2 = (1 + y')^3$. Now the exponent on $y''$ is $2$."],
            ["$\\sin(y') + y = 0$", '$1$', 'undefined', "The derivative $y'$ sits inside the transcendental function $\\sin$ — no polynomial form exists."],
            ["$y''' + e^{y'} = x$", '$3$', 'undefined', "Although $y'''$ is to the 1st power, the equation is not polynomial in $y'$ because of $e^{y'}$."],
          ],
        },
        callout: {
          kind: 'warning',
          text: "Even if the highest-order derivative appears cleanly, if a **lower-order** derivative sits inside $\\sin$, $\\cos$, $\\ln$, or $e^{(\\cdot)}$, the degree of the entire equation is **undefined**. The order, however, is always defined.",
        },
      },
      {
        heading: 'Linearity, Coefficients, and Homogeneity',
        body: 'Linear equations are the centerpiece of the course because they have a clean, general theory. An $n$-th order linear DE must strictly fit the template below: the unknown function $y$ and all of its derivatives appear **only to the first power**, are **never multiplied by one another**, and **never appear inside nonlinear functions**.',
        formula: "a_0(x)\\frac{d^n y}{dx^n} + a_1(x)\\frac{d^{n-1}y}{dx^{n-1}} + \\dots + a_{n-1}(x)\\frac{dy}{dx} + a_n(x)y = b(x), \\qquad a_0(x) \\not\\equiv 0",
        bullets: [
          '**The coefficients $a_0(x), \\dots, a_n(x)$** can be arbitrarily complicated functions of $x$ (such as $\\sin x$, $x^3 e^x$, $\\ln x$) — that does **not** break linearity! If all $a_i$ are simply numbers, the DE has **constant coefficients**; otherwise it has **variable coefficients**.',
          "**What breaks linearity:** terms like $y^2$, $(y')^3$, $y \\cdot y'$, $\\sin y$, $e^y$, $\\sqrt{y}$, $\\frac{1}{y}$.",
          '**Homogeneity:** for a linear DE, look strictly at the \"free\" right-hand side $b(x)$ (the term with no $y$ or its derivatives). If $b(x) \\equiv 0$, the equation is **homogeneous**; otherwise it is **nonhomogeneous**.',
        ],
      },
      {
        heading: 'Three Types of Solutions and How to Check Them',
        body: 'When we integrate an $n$-th order equation, each integration introduces one arbitrary constant. Therefore, the \"complete\" solution contains exactly $n$ independent constants. Geometrically, this is not a single curve, but an entire family of curves filling the plane.',
        table: {
          headers: ['Solution Type', 'Number of Constants', 'Meaning & Geometric Role'],
          rows: [
            ['**General solution**', '$n$ independent constants $c_1, \\dots, c_n$', 'Describes the main family of curves (e.g., $y = (x+c)^2$ — all parabolas tangent to the $x$-axis).'],
            ['**Particular solution**', '$0$ (constants fixed)', 'One specific curve from the family, e.g. for $c = 2$: $y = (x+2)^2$.'],
            ['**Singular solution**', '$0$ (not in the general family)', "An envelope or \"lost\" curve that satisfies the DE but **cannot** be obtained for any finite $c$ (for $(y')^2 - 4y = 0$, this is the line $y = 0$)."],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'On an exam, verifying an answer takes 20 seconds: take your candidate function, differentiate it the required number of times, substitute into both sides of the original DE, and check that the left and right sides match identically.',
        },
      },
    ],
    examples: classificationExamples,
  },
  {
    id: 'family-of-curves',
    branchId: 'basics',
    title: 'DE of a Family of Curves, IVP & BVP',
    titleEn: 'Family of Curves, IVP & BVP',
    sourcePdf: 'diff eq 26 27 1.pdf',
    totalLectureExamples: familyOfCurvesExamples.length,
    generalFormLatex: "H(x,y,c)=0 \\Rightarrow F(x,y,y')=0",
    previewExampleLatex: 'y = cx^2',
    shortHint: 'Eliminate parameters by differentiation; initial- and boundary-value problems',
    algorithm: [
      'Count the number of independent arbitrary constants $n$ in the family equation $H(x,y,c_1,\\dots,c_n)=0$.',
      'Differentiate the equation implicitly with respect to $x$ exactly $n$ times to obtain a system of $n+1$ equations.',
      'Eliminate all parameters $c_1, \\dots, c_n$ from this system — the result is an $n$-th order DE.',
      'For **IVPs** (conditions at a single point $x_0$) and **BVPs** (conditions at different points), find the general solution first, then apply the conditions to solve for the constants.',
    ],
    theory: [
      {
        heading: 'Why Build a DE from a Family of Curves?',
        body: 'Usually we move \"forward\": given a differential equation, we find a family of solutions containing constants $c_1, \\dots, c_n$. Here we go **in reverse**: given a geometric family of curves (such as all parabolas $y = cx^2$ or all circles centered at the origin $x^2 + y^2 = r^2$), we want a single differential equation satisfied by **every** curve in the family regardless of the parameter value.',
        formula: "H(x,y,c) = 0 \\xrightarrow{\\;\\frac{d}{dx}\\;} H_x(x,y,c) + H_y(x,y,c)\\,y' = 0",
        bullets: [
          'With **1 parameter** ($c$), differentiate **1 time**: you get $2$ equations (the original and its derivative) and eliminate $c$ — giving a **1st-order** DE.',
          'With **2 parameters** ($c_1, c_2$), differentiate **2 times**: you get $3$ equations and eliminate both constants — giving a **2nd-order** DE.',
          'Sometimes the parameter stands alone as an additive constant (as in $3x^2 - y^2 = c$), so it vanishes immediately on the very first differentiation!',
        ],
      },
      {
        heading: 'Watch Out for \"Independent\" Constants',
        body: "Be careful when counting $n$: check whether two constants can be merged into one. For example, $y = c_1 e^{x + c_2} = (c_1 e^{c_2}) e^x = C e^x$ is actually a **one-parameter** family, because $c_1$ and $c_2$ only ever appear in the single combination $C = c_1 e^{c_2}$. So its DE is 1st-order ($y' - y = 0$), not 2nd-order!",
        callout: {
          kind: 'warning',
          text: 'The final differential equation must contain **no** parameter $c$ whatsoever. If one remains, solve for it from the original equation and substitute it into the differentiated equation.',
        },
      },
      {
        heading: 'Direct Integration $y^{(n)} = f(x)$',
        body: 'The simplest class of differential equations occurs when the right-hand side depends only on $x$ and $y$ does not appear. No special substitutions are needed: just integrate with respect to $x$ exactly $n$ times in a row, remembering to add a new arbitrary constant **at every step**.',
        formula: "y'' = f(x) \\implies y' = \\int f(x)\\,dx + C_1 \\implies y = \\iint f(x)\\,dx\\,dx + C_1 x + C_2",
        callout: {
          kind: 'tip',
          text: 'A classic mistake is tacking all constants onto the very end as $+C_1 + C_2$ instead of $+C_1 x + C_2$. Always add the constant immediately after each integration!',
        },
      },
      {
        heading: 'Initial-Value Problems (IVP) & Boundary-Value Problems (BVP)',
        body: 'A general solution carries arbitrary constants $c_1, \\dots, c_n$, but real problems in physics and engineering require picking out **one** trajectory. Extra side conditions are added to the DE to pin down the constants.',
        table: {
          headers: ['Problem Type', 'Where Conditions Are Given', '2nd-Order Example', 'Intuition'],
          rows: [
            ['**IVP** (*Initial-Value Problem*)', 'All conditions at a **single** point $x_0$', "$y(0) = 1,\\; y'(0) = -3$", 'We know the launch: initial position and velocity at $t=0$.'],
            ['**BVP** (*Boundary-Value Problem*)', 'Conditions at **two or more** points', '$y(0) = 0,\\; y(\\pi) = 2$', 'We know the endpoints: where a string or beam is pinned at the left and right edges.'],
          ],
        },
        callout: {
          kind: 'tip',
          text: "For well-behaved linear equations, an IVP usually has a unique solution. A BVP, however, may have no solution at all or infinitely many solutions (e.g., $y''+y=0$ with $y(0)=0, y(\\pi)=0$ has solution $y = c_2\\sin x$ for any $c_2$).",
        },
      },
    ],
    examples: familyOfCurvesExamples,
  },
];
