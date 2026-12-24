import type { Topic } from '../../../../types/course';
import {
  clairautExamples,
  lagrangeExamples,
  solvableForPExamples,
  solvableForXExamples,
  solvableForYExamples,
} from '../examples/lecture05_06';

export const higherDegreeTopics: Topic[] = [
  {
    id: 'solvable-for-p',
    branchId: 'higher-degree',
    title: 'Equations Solvable for p = y′',
    titleEn: 'Solvable for p',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: solvableForPExamples.length,
    generalFormLatex: '(p - R_1)(p - R_2)\\cdots(p - R_n) = 0',
    previewExampleLatex: "(y')^2 - xy' - 6x^2 = 0",
    shortHint: 'Set p = y′, factor into linear terms, and solve each one',
    algorithm: [
      "Let $p = y' = \\frac{dy}{dx}$.",
      'Factor the equation (or solve it as a quadratic in $p$): $(p - R_1)(p - R_2)\\cdots(p - R_n) = 0$.',
      'Set each factor equal to zero and solve $n$ separate 1st-order equations: $\\phi_i(x, y, c_i) = 0$.',
      'You can combine the general solution into a product with one shared constant $c$: $\\phi_1(x,y,c)\\phi_2(x,y,c)\\cdots\\phi_n(x,y,c) = 0$.',
    ],
    theory: [
      {
        heading: 'What a \"First-Order, Higher-Degree\" Equation Means',
        body: "This entire branch (Lectures 5–6) covers equations where the highest derivative is still the **first** ($y'$), but it is squared, cubed, or buried inside a nonlinear function (such as $(y')^2 - xy' - 6x^2 = 0$ or $y = y' + \\ln y'$). To avoid dragging prime marks everywhere, we introduce the standard shorthand **$p = y' = \\frac{dy}{dx}$**.\n\nGeometrically, this means up to $n$ integral curves with different tangent slopes can pass through a single point $(x, y)$ — one slope for each root $p = R_i(x, y)$!",
      },
      {
        heading: 'How to Solve Equations Solvable for $p$',
        body: 'If a degree-$n$ polynomial in $p$ factors (by grouping, the quadratic formula, or finding a root), a product equals zero if and only if at least one factor equals zero. One intimidating equation breaks apart into $n$ ordinary 1st-order equations!',
        formula: 'p^n + P_1 p^{n-1} + \\dots + P_n = (p - R_1)(p - R_2)\\cdots(p - R_n) = 0',
        bullets: [
          'Each factor $p - R_i(x,y) = 0$ is solved by any familiar method (usually direct integration or separation of variables).',
          'This gives $n$ families of solutions: $\\phi_1(x,y,c_1) = 0,\\; \\dots,\\; \\phi_n(x,y,c_n) = 0$.',
        ],
      },
      {
        heading: 'Why the Product Uses Only One Constant $c$',
        body: 'Students are often surprised on exams: \"I had two equations with constants $c_1$ and $c_2$ — where did the second one go?\" Remember: **the order of the DE is $1$**, so the general solution should have **exactly one** arbitrary constant $c$! Writing $\\phi_1(x,y,c)\\phi_2(x,y,c)\\cdots\\phi_n(x,y,c) = 0$ and letting $c$ range over all real numbers makes each factor vanish in turn, capturing **all** the exact same curves as separate families with $c_1, c_2, \\dots, c_n$.',
        formula: '\\phi_1(x, y, c)\\cdot\\phi_2(x, y, c)\\cdots\\phi_n(x, y, c) = 0',
        callout: {
          kind: 'tip',
          text: "If solving one factor involves dividing by a function of $y$ and loses a solution (e.g., $(y')^2 = 4y$ loses $y = 0$), always check and list that **singular solution** separately!",
        },
      },
    ],
    examples: solvableForPExamples,
  },
  {
    id: 'solvable-for-y',
    branchId: 'higher-degree',
    title: 'Equations Solvable for y',
    titleEn: 'Solvable for y',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: solvableForYExamples.length,
    generalFormLatex: "y = F(x, p),\\quad p = y'",
    previewExampleLatex: "y = y' + \\ln y'",
    shortHint: 'Differentiate with respect to x, replace y′ with p, solve for p and x',
    algorithm: [
      'Isolate $y$ in the form $y = F(x, p)$, where $p = \\frac{dy}{dx}$.',
      'Differentiate both sides **with respect to $x$**: the left side becomes $p$, and the right side involves $x$, $p$, and $\\frac{dp}{dx}$.',
      'Solve the resulting 1st-order DE in $p$ and $x$ to get $\\Psi(x, p, C) = 0$ (or $x = \\varphi(p, C)$).',
      'Either eliminate $p$ between $y = F(x,p)$ and this relation, or leave the answer in **parametric form** $(x(p), y(p))$.',
    ],
    theory: [
      {
        heading: 'When to Use This Method and What the Trick Is',
        body: "Sometimes solving for $p = y'$ is impossible (for example, $y = y' + \\ln y'$ mixes $p$ and $\\ln p$, or $(y')^3 + y' - y = 0$ is a cubic without nice roots). Instead, **$y$** can easily be isolated on the left: $y = F(x, p)$.\n\n**The brilliant trick:** differentiate both sides **with respect to $x$**. On the left, the unknown function $y$ turns into $\\frac{dy}{dx} = p$! The variable $y$ **vanishes completely**, leaving an ordinary 1st-order DE (now linear in $\\frac{dp}{dx}$!) for the pair $(x, p)$.",
        formula: "y = F(x, p) \\xrightarrow{\\;\\frac{d}{dx}\\;} p = \\frac{\\partial F}{\\partial x} + \\frac{\\partial F}{\\partial p}\\frac{dp}{dx}",
      },
      {
        heading: 'How to Read and Write the Answer (Parametric Form)',
        body: 'After solving the new equation, you have a relation between $x$, $p$, and the constant $C$: $\\Psi(x, p, C) = 0$ (often explicit as $x = \\varphi(p, C)$). You then have two options:',
        bullets: [
          '**If $p$ is easy to eliminate** (solve for $p$ in terms of $x$ and plug into $y = F(x, p)$) — write the explicit answer $y = y(x, C)$.',
          '**If $p$ cannot be isolated** (as in $x = \\ln p - \\frac{1}{p} + C$) — leave the answer in **parametric form**, treating $p$ as the curve parameter (just like $t$ in physics):',
        ],
        formula: '\\begin{cases} x = \\varphi(p, C) \\\\ y = F\\bigl(\\varphi(p, C),\\, p\\bigr) \\end{cases}',
        callout: {
          kind: 'warning',
          text: "During the solution, check whether you divided by $p$ or $\\frac{dp}{dx}$: if $\\frac{dp}{dx} = 0$ (i.e., $p = c$) or $p = 0$ satisfies the differentiated equation identically, plug it back into the original $y = F(x, p)$ — a **singular solution** often hides there (like $y = 0$ for $(y')^3 + y' - y = 0$)!",
        },
      },
    ],
    examples: solvableForYExamples,
  },
  {
    id: 'solvable-for-x',
    branchId: 'higher-degree',
    title: 'Equations Solvable for x',
    titleEn: 'Solvable for x',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: solvableForXExamples.length,
    generalFormLatex: 'x = f(y, p),\\quad \\frac{dx}{dy} = \\frac{1}{p}',
    previewExampleLatex: "x = 1 + (y')^2",
    shortHint: 'Differentiate with respect to y, replace dx/dy with 1/p, solve for p and y',
    algorithm: [
      'Isolate $x$ in the form $x = f(y, p)$, where $p = \\frac{dy}{dx}$.',
      'Differentiate both sides **with respect to $y$**: the left side becomes $\\frac{dx}{dy} = \\frac{1}{p}$ (remember to check $p = 0$!).',
      'Solve the resulting 1st-order DE in $p$ and $y$ to get $\\Psi(y, p, C) = 0$.',
      'Eliminate the parameter $p$ between $x = f(y,p)$ and $\\Psi(y,p,C)=0$, or leave the answer in parametric form.',
    ],
    theory: [
      {
        heading: 'The Mirror Idea: Swap the Roles of $x$ and $y$',
        body: 'This method is the exact mirror image of equations solvable for $y$. When $x$ is easy to isolate in terms of $y$ and $p$, differentiate $x = f(y, p)$ **with respect to $y$**. On the left you get $\\frac{dx}{dy}$, which by the inverse-function rule equals $\\frac{1}{dy/dx} = \\frac{1}{p}$! The variable $x$ vanishes completely, leaving a 1st-order DE for $(y, p)$.',
        formula: 'x = f(y, p) \\xrightarrow{\\;\\frac{d}{dy}\\;} \\frac{1}{p} = \\frac{\\partial f}{\\partial y} + \\frac{\\partial f}{\\partial p}\\frac{dp}{dy}',
      },
      {
        heading: 'Handy Special Case: $y$ Is Missing ($x = f(p)$)',
        body: "If only $x$ and $p$ appear and $y$ is absent (e.g., $x = 1 + p^2$ or $e^{p-x} = p^2 - 1$), you can move even faster — differentiate with respect to **$p$** and use $dy = p\\,dx = p\\,f'(p)\\,dp$:",
        formula: "x = f(p), \\qquad y = \\int p\\,f'(p)\\,dp + C",
        callout: {
          kind: 'tip',
          text: 'Compare the two types side by side: when you isolate **$y$**, differentiate **w.r.t. $x$** (left side is $p$); when you isolate **$x$**, differentiate **w.r.t. $y$** (left side is $\\frac{1}{p}$). Always check whether $p = 0$ (a horizontal line $y = \\text{const}$) is a lost solution!',
        },
      },
    ],
    examples: solvableForXExamples,
  },
  {
    id: 'clairaut',
    branchId: 'higher-degree',
    title: "Clairaut's Equation",
    titleEn: "Clairaut's Equation",
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: clairautExamples.length,
    generalFormLatex: 'y = px + f(p)',
    previewExampleLatex: 'y = (x - a)p - p^2',
    shortHint: 'General solution: replace p with c; singular solution: system with x + f′(p) = 0',
    algorithm: [
      "Write the equation in Clairaut form $y = px + f(p)$ (where $p = y'$).",
      'The **general solution** comes instantly by replacing $p \\to c$: $y = cx + f(c)$.',
      "For the **singular solution** (envelope), pair the original equation with $x + f'(p) = 0$.",
      'Eliminate $p$ from this system to obtain the singular solution.',
    ],
    theory: [
      {
        heading: 'The Nicest Equation in the Course (and Why It Solves So Easily)',
        body: "Clairaut's equation is a remarkably neat special case of equations solvable for $y$: $y = px + f(p)$, where $f(p)$ is **any** differentiable function of $p$ alone (no $x$ inside $f$!).\n\nDifferentiate with respect to $x$ using the product rule:",
        formula: "p = \\bigl(p + x\\frac{dp}{dx}\\bigr) + f'(p)\\frac{dp}{dx} \\implies \\bigl(x + f'(p)\\bigr)\\frac{dp}{dx} = 0",
      },
      {
        heading: 'Two Solution Branches and Their Geometric Meaning',
        body: 'Because the product of two factors is zero, we immediately get two completely different kinds of solutions:',
        bullets: [
          '**Branch 1: $\\frac{dp}{dx} = 0 \\implies p = c$ (constant).** Plugging $p = c$ directly into the original equation gives the **general solution** $y = cx + f(c)$. Geometrically, this is an **infinite family of straight lines**!',
          "**Branch 2: $x + f'(p) = 0$.** Together with $y = px + f(p)$, eliminating $p$ gives the **singular solution**. Geometrically, it is the **envelope curve**: every straight line in the general family is tangent to it at exactly one point (a parabola in Example 1, an astroid in Example 2)!",
        ],
        callout: {
          kind: 'warning',
          text: 'Always write the equation strictly as $y = px + f(p)$ (the coefficient of $px$ must be $+1$, not $2$ or $-1$!). If you have $y = 2px + f(p)$, it is **not Clairaut**, it is a **Lagrange equation** — simply replacing $p \\to c$ will fail!',
        },
      },
    ],
    examples: clairautExamples,
  },
  {
    id: 'lagrange',
    branchId: 'higher-degree',
    title: 'Lagrange Equation',
    titleEn: 'Lagrange Equation',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: lagrangeExamples.length,
    generalFormLatex: 'y = x f(p) + g(p)',
    previewExampleLatex: 'y = 2xp + p^2',
    shortHint: 'Generalization of Clairaut: differentiate w.r.t. x → linear DE for x(p)',
    algorithm: [
      'Write the equation in the form $y = xf(p) + g(p)$, where $f(p) \\not\\equiv p$ (otherwise it is Clairaut).',
      "Differentiate with respect to $x$: $p = f(p) + \\bigl(xf'(p) + g'(p)\\bigr)\\frac{dp}{dx}$.",
      "Rewrite it as a **1st-order linear DE for $x(p)$**: $\\bigl(p - f(p)\\bigr)\\frac{dx}{dp} - f'(p)x = g'(p)$.",
      'Solve for $x(p, C)$ and write the answer parametrically together with $y = xf(p) + g(p)$.',
      'Separately check roots $p_0$ of $p - f(p) = 0$: the lines $y = x f(p_0) + g(p_0)$ may be singular solutions.',
    ],
    theory: [
      {
        heading: 'How Lagrange Differs from Clairaut',
        body: "The Lagrange equation directly generalizes Clairaut's equation: $y$ and $x$ still enter linearly, but $x$ is multiplied by an arbitrary function $f(p)$ instead of plain $p$.\n\nWhen we differentiate with respect to $x$, the left side is $p$ while the right side starts with $f(p)$. Since $f(p) \\neq p$, they **no longer cancel**!",
        formula: "p - f(p) = \\bigl(x f'(p) + g'(p)\\bigr)\\frac{dp}{dx}",
      },
      {
        heading: 'Turning It into a Linear DE for $x(p)$ (Derivation)',
        body: "At first glance the equation looks intimidating because $x$ multiplies $f'(p)\\frac{dp}{dx}$. Simply \"flip\" the derivative $\\frac{dp}{dx}$ into $\\frac{dx}{dp}$, and it turns into a standard **1st-order linear DE** for the unknown function $x(p)$!",
        formula: "\\frac{dx}{dp} - \\frac{f'(p)}{p - f(p)}\\,x = \\frac{g'(p)}{p - f(p)}",
        bullets: [
          "It always solves using the standard integrating factor $\\lambda(p) = \\exp\\!\\left(-\\int \\frac{f'(p)}{p - f(p)}\\,dp\\right)$.",
          'Once you have $x = \\varphi(p, C)$, plug it back into the original equation to get the parametric solution $\\bigl(x(p),\\, y(p)\\bigr)$.',
        ],
        callout: {
          kind: 'warning',
          text: 'Dividing by $p - f(p)$ can lose roots $p = p_0$ (where $p_0 = f(p_0)$). Substitute each such $p_0$ back into the original equation: the line $y = x f(p_0) + g(p_0)$ is often a **singular solution** (like $y = 0$ from $p_0 = 0$ in $y = 2xp + p^2$)!',
        },
      },
    ],
    examples: lagrangeExamples,
  },
];
