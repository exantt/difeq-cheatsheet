import type { Topic } from '../../../../types/course';
import {
  differentialOperatorsExamples,
  higherOrderTheoryExamples,
} from '../examples/lecture07_08';
import { homogeneousConstCoeffExamples } from '../examples/lecture09';
import { undeterminedCoeffExamples } from '../examples/lecture10';
import {
  operatorFactorizationExamples,
  reductionOfOrderExamples,
} from '../examples/lecture11';
import {
  cauchyEulerExamples,
  variationOfParametersExamples,
} from '../examples/lecture12';

export const higherOrderTopics: Topic[] = [
  {
    id: 'higher-order-theory',
    branchId: 'higher-order',
    title: 'Fundamental Set, Wronskian & $y = y_c + y_p$',
    titleEn: 'Basic Theory & Wronskian',
    sourcePdf: 'diff eq 26 27 7.pdf',
    totalLectureExamples: higherOrderTheoryExamples.length,
    generalFormLatex: 'L[y] = F(x),\\quad y = y_c + y_p',
    previewExampleLatex: "y'' + y = x^2",
    shortHint: 'Test linear independence using the Wronskian determinant',
    algorithm: [
      'For an $n$-th order homogeneous linear DE, find $n$ linearly independent solutions $y_1, \\dots, y_n$ — a **fundamental set of solutions (FSS)**.',
      'Check linear independence with the **Wronskian**: if $W(y_1,\\dots,y_n)(x_0) \\neq 0$ at even a single point, the functions are independent.',
      'Form the general solution of the homogeneous equation (the complementary function): $y_c = c_1 y_1 + \\dots + c_n y_n$.',
      'For a nonhomogeneous DE, find any single particular solution $y_p$ (with no arbitrary constants) and add them: $y = y_c + y_p$.',
    ],
    theory: [
      {
        heading: 'The Superposition Principle: Why Solutions Can Be Added',
        body: 'An $n$-th order linear differential equation has the form $a_0(x)y^{(n)} + \\dots + a_n(x)y = F(x)$. When the right-hand side is zero ($F(x) \\equiv 0$), the equation is **homogeneous**.\n\nIts defining superpower is the **superposition principle**: if $y_1$ and $y_2$ both solve the homogeneous equation, then **any** linear combination $c_1 y_1 + c_2 y_2$ (for any constants $c_1, c_2$) also solves it! Geometrically, the solution set forms a vector space.',
        formula: "y_1, \\dots, y_m \\text{ solve } L[y] = 0 \\implies c_1 y_1 + \\dots + c_m y_m \\text{ solves } L[y] = 0",
      },
      {
        heading: 'Linear Independence & Fundamental Sets in Plain Language',
        body: 'To capture **every** solution of an $n$-th order equation, we need exactly **$n$ genuinely distinct** (\"basis\") solutions — none obtainable from the others by scaling or adding. For example, $e^x$ and $3e^x$ are essentially the same function (**linearly dependent**), whereas $\\sin x$ and $\\cos x$ are fundamentally different (**linearly independent**).\n\nFormally, functions $f_1, \\dots, f_n$ are **linearly independent** on $[a, b]$ if $c_1 f_1(x) + \\dots + c_n f_n(x) = 0$ (for all $x \\in [a, b]$) holds **only** when all constants vanish: $c_1 = c_2 = \\dots = c_n = 0$. Such a collection of $n$ independent solutions is called a **fundamental set of solutions (FSS)**.',
      },
      {
        heading: 'The Wronskian Determinant — A Quick Detector',
        body: 'Solving for constants directly every time is tedious. Instead, form an $n\\times n$ matrix: the first row holds the functions, the second holds their first derivatives, the third holds second derivatives, all the way to the $(n-1)$-th derivative. Its determinant is the **Wronskian**:',
        formula:
          "W(f_1, \\dots, f_n)(x) = \\begin{vmatrix} f_1 & f_2 & \\cdots & f_n \\\\ f_1' & f_2' & \\cdots & f_n' \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)} & f_2^{(n-1)} & \\cdots & f_n^{(n-1)} \\end{vmatrix} \\neq 0",
        bullets: [
          'For **solutions of the same** homogeneous linear DE on $[a, b]$, the Wronskian is either **never** zero (independent — an FSS!) or **identically** zero (dependent).',
          'Therefore, checking $W(x_0) \\neq 0$ at a **single** convenient point (such as $x_0 = 0$) is enough!',
          '**Subtle note (Remark 7):** for arbitrary functions that are *not* solutions of a single linear DE, $W \\equiv 0$ does not automatically guarantee linear dependence.',
        ],
      },
      {
        heading: 'Structure of the Nonhomogeneous General Solution: $y = y_c + y_p$',
        body: 'What if $F(x) \\not\\equiv 0$? Suppose we find **any one** particular solution $y_p$ (with no arbitrary constants, so $L[y_p] = F$). Then for **any** other solution $y$, the difference $y - y_p$ gives $L[y - y_p] = L[y] - L[y_p] = F - F = 0$ — meaning $y - y_p$ must equal some solution $y_c$ of the homogeneous equation (the **complementary function**, sometimes written $y_h$)!',
        formula: 'y(x) = \\underbrace{c_1 y_1(x) + \\dots + c_n y_n(x)}_{y_c \\text{ (or } y_h\\text{)}} + \\underbrace{y_p(x)}_{\\text{no constants}}',
        callout: {
          kind: 'warning',
          text: 'On exams, never forget the arbitrary constants $c_1, \\dots, c_n$ in the $y_c$ part! By itself, $y_p$ is just one function; the complete general solution is always $y = y_c + y_p$.',
        },
      },
    ],
    examples: higherOrderTheoryExamples,
  },
  {
    id: 'differential-operators',
    branchId: 'higher-order',
    title: 'Differential Operators',
    titleEn: 'Differential Operators',
    sourcePdf: 'diff eq 26 27 8 .pdf',
    totalLectureExamples: differentialOperatorsExamples.length,
    generalFormLatex: 'L = a_0(x)D^n + \\dots + a_n(x)',
    previewExampleLatex: 'D(xy) = (xD + 1)y \\neq x(Dy)',
    shortHint: 'D = d/dx: constant coefficients commute, variable coefficients do not!',
    algorithm: [
      'Denote the differentiation operator by $Dy = \\frac{dy}{dx}$ and $D^n y = \\frac{d^n y}{dx^n}$.',
      'Write the linear DE as $L[y] = F(x)$, where $L = a_0(x)D^n + \\dots + a_n(x)$.',
      'Operator multiplication $(L_1 L_2)y = L_1(L_2 y)$ means **apply right to left**: first $L_2$, then $L_1$.',
      'When coefficients are **constant**, operators multiply like ordinary polynomials ($L_1 L_2 = L_2 L_1$). When coefficients are **variable**, always expand on a test function $y$!',
    ],
    theory: [
      {
        heading: 'What the Differential Operator $D$ Is, from Scratch',
        body: "Picture not a number or variable, but a **command (machine)** that takes a function as input and outputs its derivative with respect to $x$. We denote this command by capital **$D$**: $Dy$ simply reads \"take the derivative of $y$ with respect to $x$.\"\n\nRepeated application uses a superscript: $D^2 y = D(Dy) = y''$, $D^3 y = D(D^2 y) = y'''$. Remember: in $D^n$, **$n$ is NOT an algebraic power — it is the ORDER of differentiation** (how many times we apply $D$ in a row)!",
        formula: "Dy = \\frac{dy}{dx}, \\qquad D^2 y = \\frac{d^2 y}{dx^2}, \\qquad D^n y = \\frac{d^n y}{dx^n}",
        bullets: [
          'Simple example: $D(e^{-3x}) = -3e^{-3x}$, and $D^2(e^{-3x}) = 9e^{-3x}$.',
          'The operator $D$ is **linear**: it splits over sums and pulls out constants — $D\\{a f(x) + b g(x)\\} = a\\,Df(x) + b\\,Dg(x)$.',
          'A plain number (like $5$) or function $g(x)$ also counts as an \"operator\" — it simply multiplies the input function $y$ by itself: $(5)y = 5y$.',
        ],
      },
      {
        heading: 'Rewriting Any Linear DE Using $L$',
        body: 'Collecting derivatives of different orders with their coefficients gives an **$n$-th order linear differential operator** $L$. A long differential equation shrinks to a single compact line $L[y] = F(x)$:',
        formula: 'L = a_0(x)D^n + a_1(x)D^{n-1} + \\dots + a_{n-1}(x)D + a_n(x), \\qquad L[y] = F(x)',
        bullets: [
          "For example, $y'' - 3y' + 2y = \\sin x$ becomes $(D^2 - 3D + 2)y = \\sin x$.",
          'Two operators $L_1$ and $L_2$ are **equal** ($L_1 = L_2$) if they produce the exact same result on **every** sufficiently smooth function $y(x)$: $L_1 y = L_2 y$.',
        ],
      },
      {
        heading: 'Operations on Operators (Adding and \"Multiplying\")',
        body: 'Remarkably, operators obey almost the same algebra as polynomials — as long as you always remember **they act on a function $y$**!',
        bullets: [
          '**Addition:** $(L_1 + L_2)y = L_1 y + L_2 y$ (apply both and add the outputs).',
          '**Left multiplication by a scalar or function:** $(kL_1)y = k(L_1 y)$ and $[g(x)L_1]y = g(x)(L_1 y)$.',
          '**\"Multiplication\" (composition) of operators:** $(L_1 L_2)y = L_1\\bigl(L_2 y\\bigr)$. This is NOT ordinary multiplication! It means **\"apply the right operator $L_2$ first, then apply the left operator $L_1$ to the result.\"**',
        ],
      },
      {
        heading: 'All 7 Properties of Operator Algebra (from the Lecture)',
        body: 'The first six properties mirror high-school arithmetic; the **seventh is the main trap of the entire section**:',
        table: {
          headers: ['#', 'Property', 'Formula', 'When It Holds'],
          rows: [
            ['1', 'Commutativity of addition', '$L_1 + L_2 = L_2 + L_1$', 'Always'],
            ['2', 'Associativity of addition', '$L_1 + (L_2 + L_3) = (L_1 + L_2) + L_3$', 'Always'],
            ['3', 'Left distributivity (function)', '$g(x)(L_1 + L_2) = g(x)L_1 + g(x)L_2$', 'Always'],
            ['4', 'Left distributivity (scalar)', '$k(L_1 + L_2) = kL_1 + kL_2$', 'Always'],
            ['5', 'Associativity of multiplication', '$L_1(L_2 L_3) = (L_1 L_2)L_3$', 'Always'],
            ['6', 'Distributivity of multiplication', '$L_1(L_2 + L_3) = L_1 L_2 + L_1 L_3$', 'Always'],
            ['7', '**Commutativity of multiplication**', '$L_1 L_2 \\stackrel{?}{=} L_2 L_1$', '**Constant coeff. ONLY!**'],
          ],
        },
      },
      {
        heading: 'Why Variable Coefficients Do NOT Commute (Step-by-Step)',
        body: "When both operators contain only **constants** (e.g., $L_1 = D + 2$ and $L_2 = D - 3$), numbers pass freely through $D$, so the operators multiply like ordinary binomials: $(D+2)(D-3) = (D-3)(D+2) = D^2 - D - 6$.\n\nAs soon as a variable $x$ appears, the **product rule** $(x\\cdot f)' = f + x f'$ kicks in! Watch what happens with $(xD + 1)(xD - 1)y$:",
        formula: "(xD + 1)\\underbrace{(xD - 1)y}_{xy' - y} = x\\,D(xy' - y) + (xy' - y) = x(y' + xy'' - y') + xy' - y = (x^2 D^2 + xD - 1)y",
        callout: {
          kind: 'warning',
          text: 'Never expand $(xD + 1)(xD - 1)$ as a difference of squares $x^2 D^2 - 1$! An extra $+xD$ term appears. Iron rule: whenever $x$ appears inside the parentheses, **always** insert a test function $y$ and expand strictly **from right to left**!',
        },
      },
      {
        heading: 'Where You Will Use This Next',
        body: 'The operator $D$ is not theory for its own sake — it returns three more times as a core problem-solving tool:',
        bullets: [
          '**Operator factorization** (Lecture 11): splits a 2nd-order DE into a chain of two simple 1st-order DEs.',
          '**Cauchy–Euler equation** (Lecture 12): the substitution $xDy = D_t y,\\; x^2D^2y = D_t(D_t - 1)y$ immediately eliminates variable coefficients.',
          '**Systems of linear DEs** (Lecture 13): operator elimination works precisely because constant-coefficient operators commute!',
        ],
      },
    ],
    examples: differentialOperatorsExamples,
  },
  {
    id: 'homogeneous-const-coeff',
    branchId: 'higher-order',
    title: 'Homogeneous Constant-Coefficient DEs',
    titleEn: 'Homogeneous Constant-Coeff',
    sourcePdf: 'diff eq 26 27 9 .pdf',
    totalLectureExamples: homogeneousConstCoeffExamples.length,
    generalFormLatex: 'a_0 y^{(n)} + a_1 y^{(n-1)} + \\dots + a_n y = 0',
    previewExampleLatex: "y'' - 6y' + 13y = 0",
    shortHint: 'Try y = eʳˣ → solve the characteristic polynomial equation',
    algorithm: [
      'Form the **characteristic equation**: replace $y^{(k)}$ with $r^k$ (giving the polynomial $a_0 r^n + \\dots + a_n = 0$).',
      'Find all $n$ roots (counting multiplicity and complex-conjugate pairs).',
      'Write the corresponding building block for each root type into $y_g$ (see the table below).',
      'Sum all blocks with arbitrary constants $c_1, \\dots, c_n$. For an IVP, solve for the constants from the initial conditions.',
    ],
    theory: [
      {
        heading: 'Why $y = e^{rx}$ Turns a DE into Algebra',
        body: "The only function in mathematics that **keeps its exact shape** when differentiated — merely picking up a factor of $r$ — is the exponential $e^{rx}$! Check: $y' = r e^{rx}$, $y'' = r^2 e^{rx}$, $y^{(n)} = r^n e^{rx}$.\n\nSubstituting $y = e^{rx}$ into a constant-coefficient homogeneous DE and factoring out $e^{rx}$ (which is never zero!) immediately turns the DE into an ordinary **algebraic characteristic equation**:",
        formula: '(a_0 r^n + a_1 r^{n-1} + \\dots + a_{n-1} r + a_n)\\,e^{rx} = 0 \\iff a_0 r^n + a_1 r^{n-1} + \\dots + a_n = 0',
      },
      {
        heading: 'All Three Root Types and Where $x$, $\\cos$, and $\\sin$ Come From',
        body: 'The ansatz $y = e^{rx}$ handles distinct real roots effortlessly. What if a root **repeats** (like $(r-1)^2 = 0$) or comes out **complex** ($r = a \\pm ib$)?\n\n• **Repeated root $r$ (multiplicity $k$):** to obtain $k$ linearly independent solutions instead of $k$ copies of $e^{rx}$, multiply by $x, x^2, \\dots, x^{k-1}$ (rigorously proved via reduction of order).\n• **Complex pair $a \\pm ib$:** by **Euler\'s formula**, $e^{(a+ib)x} = e^{ax}(\\cos bx + i\\sin bx)$. Taking the real and imaginary parts gives two real solutions: $e^{ax}\\cos bx$ and $e^{ax}\\sin bx$!',
        table: {
          headers: ['Root Type $r$', 'Contribution to $y_g$'],
          rows: [
            ['Distinct real roots $r_1, \\dots, r_k$', '$c_1 e^{r_1 x} + \\dots + c_k e^{r_k x}$'],
            ['Repeated real root $r$ (multiplicity $k$)', '$(c_1 + c_2 x + \\dots + c_k x^{k-1}) e^{rx}$'],
            ['Simple complex pair $a \\pm ib$', '$e^{ax}(c_1 \\cos bx + c_2 \\sin bx)$'],
            ['Complex pair $a \\pm ib$ (multiplicity $k$)', '$e^{ax}\\bigl[P_{k-1}(x)\\cos bx + Q_{k-1}(x)\\sin bx\\bigr]$'],
          ],
        },
      },
      {
        heading: 'Quick Factoring Tips for 3rd- and Higher-Order Equations',
        body: 'Do not panic over high-degree polynomials — textbook equations usually factor with standard algebra tricks:',
        bullets: [
          "**Factor out $r^m$:** if lower derivatives are missing (like $y''' - y'' - 2y' = 0$), pull out $r$ right away! Remember **$r = 0$** contributes a constant $c_1$ (and multiplicity $k$ gives $c_1 + c_2 x + \\dots + c_k x^{k-1}$).",
          '**Factor by grouping** or use the **biquadratic substitution $t = r^2$** (as in $r^4 + 3r^2 - 4 = (r^2 - 1)(r^2 + 4)$).',
          '**Rational Root Theorem:** test $r = \\pm 1, \\pm 2, \\dots$ (divisors of the constant term) and perform polynomial division.',
        ],
        callout: {
          kind: 'tip',
          text: "Ironclad final check: **count the arbitrary constants $c_i$ in your answer** — the count must exactly equal the order of the DE! And for IVPs with complex roots, remember the shortcut: for $y = e^{ax}(c_1\\cos bx + c_2\\sin bx)$, we always have $y(0) = c_1$ and $y'(0) = ac_1 + bc_2$.",
        },
      },
    ],
    examples: homogeneousConstCoeffExamples,
  },
  {
    id: 'undetermined-coefficients',
    branchId: 'higher-order',
    title: 'Method of Undetermined Coefficients',
    titleEn: 'Undetermined Coefficients',
    sourcePdf: 'diff eq 26 27 10sol .pdf',
    totalLectureExamples: undeterminedCoeffExamples.length,
    generalFormLatex: 'L(D)y = f(x),\\quad y_p = x^r \\cdot Q(x)',
    previewExampleLatex: "y'' - y' - 2y = 2e^{-x}",
    shortHint: 'Choose a trial form y_p from the RHS f(x), accounting for root multiplicity r',
    algorithm: [
      'Solve the homogeneous equation first: find the characteristic roots $\\lambda_i$ and $y_h$.',
      'Inspect the right-hand side $f(x)$ and pick the trial form $y_p$ from the table (4 cases).',
      'Check for **resonance**: is the corresponding test number ($0$, $s$, or $\\alpha + i\\beta$) a root of the characteristic equation? If so, multiply the trial form by $x^r$, where $r$ is its multiplicity!',
      'If $f(x) = f_1(x) + f_2(x)$, use superposition: take $y_p = y_{p1} + y_{p2}$.',
      'Differentiate $y_p$, plug it into the DE, match coefficients of like functions, and write $y_g = y_h + y_p$.',
    ],
    theory: [
      {
        heading: 'Intuition and Limits of the Method',
        body: 'We already know how to find the homogeneous part $y_h$. To finish $y_g = y_h + y_p$, we need one **particular solution** $y_p$. The idea behind the **Method of Undetermined Coefficients** is completely honest: **guess the form of $y_p$ with unknown letter coefficients $A, B, C, \\dots$**, substitute it into the DE, and solve for those letters.\n\nWhy does guessing work? Because differentiating **polynomials, exponentials, sines, and cosines** only reproduces combinations of the same functions! If the RHS contains $\\tan x$, $\\frac{1}{x}$, $\\ln x$, or $\\sec x$, the method **fails** — switch to **Variation of Parameters** (Lecture 12). The coefficients on the left-hand side must also be **constant**.',
      },
      {
        heading: 'Trial Solution Table for $y_p$ (All 4 Lecture Cases)',
        body: 'Match the right-hand side $f(x)$ to one of the four templates, read off its **test number**, and compare it against the characteristic roots ($r$ is the multiplicity of the match; if there is no match, **$r = 0$** and $x^0 = 1$):',
        table: {
          headers: ['Right-Hand Side $f(x)$', 'Test Number', 'Trial Form $y_p$', 'Sample Ansatz ($r=0$)'],
          rows: [
            ['$P_k(x)$ (degree-$k$ polynomial)', '$0$', '$x^r Q_k(x)$', '$3x^2 \\to Ax^2 + Bx + C$'],
            ['$c e^{sx}$', '$s$', '$A x^r e^{sx}$', '$2e^{3x} \\to Ae^{3x}$'],
            ['$P_k(x) e^{sx}$', '$s$', '$x^r Q_k(x) e^{sx}$', '$2xe^{-x} \\to (Ax + B)e^{-x}$'],
            ['$P_k(x) e^{\\alpha x}\\cos/\\sin(\\beta x)$', '$\\alpha + i\\beta$', '$x^r e^{\\alpha x}\\bigl[Q_k\\cos\\beta x + R_k\\sin\\beta x\\bigr]$', '$2\\cos x \\to A\\cos x + B\\sin x$'],
          ],
        },
      },
      {
        heading: 'What \"Resonance\" Is and Why We Multiply by $x^r$',
        body: "Suppose you are solving $y'' - y' - 2y = 2e^{-x}$, where $\\lambda_2 = -1$ is already a characteristic root (so $y_h = C_1 e^{2x} + C_2 e^{-x}$). If you naively try $y_p = A e^{-x}$, plugging it into the left-hand side yields **identically zero** ($0 = 2e^{-x}$, contradiction!), because $e^{-x}$ is already annihilated by the homogeneous operator!\n\nTo push the trial form out of the homogeneous solution space, multiply it by **$x^r$**, where $r$ is the **multiplicity** of the matching root ($x$ for a simple root, $x^2$ for a double root, and so on).",
        callout: {
          kind: 'warning',
          text: 'Even if $f(x)$ contains only **one** trig function (like $2\\cos x$), your trial form must include **both $\\cos$ and $\\sin$** — differentiating $\\cos$ produces $\\sin$! And every **complete polynomial** $Q_k(x)$ must include all lower powers ($Ax^2 + Bx + C$, not just $Ax^2$), with **distinct** coefficient letters for $Q_k$ and $R_k$.',
        },
      },
      {
        heading: 'Superposition for Sums of Several Terms',
        body: 'If the RHS is a sum of different types, $f(x) = f_1(x) + f_2(x)$, do not force a single combined template! Split $y_p = y_{p1} + y_{p2}$ and apply the table to each term **independently** (each term gets its own resonance multiplicity $r_1, r_2$!). For example, combine matching exponentials like $e^x + 2xe^x$ into $(2x + 1)e^x$ (one Case iii term), while keeping different exponentials or polynomials separate.',
      },
    ],
    examples: undeterminedCoeffExamples,
  },
  {
    id: 'operator-factorization',
    branchId: 'higher-order',
    title: 'Operator Factorization',
    titleEn: 'Operator Factorization',
    sourcePdf: 'diff eq 26 27 11 .pdf',
    totalLectureExamples: operatorFactorizationExamples.length,
    generalFormLatex: 'a_0(D - r_1)\\cdots(D - r_n)y = Q(x)',
    previewExampleLatex: '(D - 1)(D + 1)y = 2e^x',
    shortHint: 'Split into a chain of 1st-order linear DEs solved right to left',
    algorithm: [
      'Write the equation in operator form $L(D)y = Q(x)$.',
      'Factor $L(D)$ into 1st-order operators: $L_1 L_2 \\cdots L_n y = Q(x)$ (for variable coefficients, **always verify** by expanding back!).',
      'Introduce auxiliary functions from right to left: $L_n y = u$, then $L_{n-1} u = v$, etc., until you reach $L_1 w = Q(x)$.',
      'Solve the chain of 1st-order linear DEs (via $\\lambda(x)$) in reverse order, keeping the integration constant at **every** step.',
    ],
    theory: [
      {
        heading: 'Intuition: Peeling a DE Like Russian Nesting Dolls',
        body: 'Suppose a 2nd-order equation is written as a product of two 1st-order operators: $L_1(L_2 y) = Q(x)$. Rather than solving directly for $y$, simply **give the inner bracket a name**: $u = L_2 y$.\n\nOne 2nd-order problem splits cleanly into **two elementary 1st-order linear DEs**, which you already know how to solve with an integrating factor $\\lambda(x)$!',
        formula: "(D - r_1)\\underbrace{(D - r_2)y}_{u} = Q(x) \\implies \\begin{cases} u' - r_1 u = Q(x) \\\\ y' - r_2 y = u(x) \\end{cases}",
      },
      {
        heading: 'Constant vs. Variable Coefficients',
        body: "When coefficients are constant, factoring is just factoring a quadratic (e.g., $D^2 - 1 = (D-1)(D+1)$), and the order of factors does not matter. The **real superpower** of this method is that it also works for certain **variable-coefficient** equations (like $xy'' + (x-1)y' - y = x^2$), where characteristic equations fail!",
        bullets: [
          'For variable coefficients, **factor order is critical**: $(xD - 1)(D + 1)$ expands to $xD^2 + (x-1)D - 1$, whereas swapping the two factors gives a completely different operator!',
          '**Mandatory check:** whenever you propose a factorization $L_1 L_2$, expand it **right to left** on a test function $y(x)$ and compare every coefficient against the original DE.',
        ],
      },
      {
        heading: 'The Main Arithmetic Trap at the End',
        body: 'Solving the first equation gives $u(x)$ with constant **$C_1$**. Plugging it into the second equation $L_2 y = u(x)$, finding $\\lambda(x)$, and integrating introduces a second constant **$C_2$**.',
        callout: {
          kind: 'warning',
          text: 'When you isolate $y$ at the very end (dividing by $\\lambda(x)$ or multiplying by $\\lambda^{-1}(x)$), **do not forget to multiply $C_2$ as well**! For example, $e^{-3x}y = f(x) + C_2$ becomes $y = e^{3x}f(x) + C_2 e^{3x}$, NOT $+ C_2$!',
        },
      },
    ],
    examples: operatorFactorizationExamples,
  },
  {
    id: 'reduction-of-order',
    branchId: 'higher-order',
    title: 'Reduction of Order',
    titleEn: 'Reduction of Order',
    sourcePdf: 'diff eq 26 27 11 .pdf',
    totalLectureExamples: reductionOfOrderExamples.length,
    generalFormLatex: "a_0(x)y'' + a_1(x)y' + a_2(x)y = F(x)",
    previewExampleLatex: "x^2 y'' - 4xy' + 4y = 0,\\; y_1=x",
    shortHint: 'Given one homogeneous solution y₁, set y = y₁·v and w = v′',
    algorithm: [
      'Start with a known nonzero solution $y_1 = f(x)$ of the **homogeneous** equation.',
      "Substitute $y = f(x)\\,v(x)$, with $y' = fv' + f'v$ and $y'' = fv'' + 2f'v' + f''v$.",
      'Plug into the original DE: **every undifferentiated $v$ term must cancel out** (built-in self-check!).',
      "Set $w = v'$ ($w' = v''$) to obtain a 1st-order DE for $w(x)$. Solve it.",
      'Integrate $v = \\int w\\,dx$ (keeping the second constant $C_2$!) and write $y = f(x)\\,v$.',
    ],
    theory: [
      {
        heading: 'Intuition: Why We Try $y = y_1(x)\\cdot v(x)$',
        body: 'Suppose we already know one solution $y_1 = f(x)$ to the homogeneous part of a tough **variable-coefficient** 2nd-order linear DE. Multiplying by a constant ($y = C\\,y_1$) produces only *dependent* solutions. Letting the constant \"vary with $x$\" — searching for **$y = f(x)\\cdot v(x)$** (where $v(x)$ is an unknown non-constant function) — works wonders!',
      },
      {
        heading: "Why All $v$ Terms Vanish and How $w = v'$ Lowers the Order",
        body: "Substitute $y = fv$, $y' = fv' + f'v$, and $y'' = fv'' + 2f'v' + f''v$ into $a_0 y'' + a_1 y' + a_2 y = F(x)$ and group by derivatives of $v$: the coefficient of $v$ is $(a_0 f'' + a_1 f' + a_2 f)v = 0$, because $f(x)$ solves the homogeneous equation! That is your built-in sanity check.\n\nWith bare $v$ gone, only $v''$ and $v'$ remain. Putting **$w = v'$** (so $w' = v''$) literally **reduces the order from 2 to 1**:",
        formula: "a_0(x)f(x)\\frac{dw}{dx} + \\bigl[2a_0(x)f'(x) + a_1(x)f(x)\\bigr]w = F(x), \\qquad w = \\frac{dv}{dx}",
        bullets: [
          '**If $F(x) = 0$ (homogeneous DE):** the equation for $w$ is **separable**.',
          '**If $F(x) \\neq 0$ (nonhomogeneous DE):** the equation for $w$ is a standard **1st-order linear DE** (solved with $\\lambda(x)$), and it delivers the full general solution $y = y_c + y_p$ **in one pass**!',
        ],
        callout: {
          kind: 'warning',
          text: 'Two frequent mistakes: (1) at the end, **do not forget to multiply $v(x)$ back by $f(x)$** (we sought $y = fv$, not $v$!); (2) do not drop the second constant $C_2$ when integrating $v = \\int w\\,dx$ — that constant restores the $C_2 f(x)$ term in the general solution.',
        },
      },
    ],
    examples: reductionOfOrderExamples,
  },
  {
    id: 'variation-of-parameters',
    branchId: 'higher-order',
    title: 'Variation of Parameters',
    titleEn: 'Variation of Parameters',
    sourcePdf: 'diff eq 26 27 12 .pdf',
    totalLectureExamples: variationOfParametersExamples.length,
    generalFormLatex: "y_p = v_1 y_1 + v_2 y_2,\\; v_1' = -\\frac{F y_2}{a_0 W}",
    previewExampleLatex: "y'' + y = \\frac{1}{\\cos x}",
    shortHint: 'Universal method for any RHS F(x) using the Wronskian',
    algorithm: [
      'Solve the homogeneous equation: find a fundamental set $\\{y_1, y_2\\}$ and write $y_c = c_1 y_1 + c_2 y_2$.',
      "Carefully note the leading coefficient $a_0(x)$ multiplying $y''$ (or divide the whole equation by $a_0(x)$ first so $a_0 = 1$!).",
      "Compute the Wronskian $W = y_1 y_2' - y_1' y_2$.",
      "Compute $v_1' = -\\frac{F(x)y_2}{a_0(x)W}$ and $v_2' = \\frac{F(x)y_1}{a_0(x)W}$ (watch the **minus sign** on $v_1'$!).",
      'Integrate $v_1$ and $v_2$ (without integration constants) and write $y = y_c + v_1 y_1 + v_2 y_2$.',
    ],
    theory: [
      {
        heading: 'Why This Method Is Indispensable',
        body: 'Undetermined coefficients (Lecture 10) is fast and convenient, yet helpless against right-hand sides like $\\frac{1}{\\cos x}$, $\\tan x$, $\\frac{e^x}{x}$, $e^{-2x}x^{-2}$, or equations with **variable** coefficients.\n\n**Variation of Parameters** is completely universal: once you know two independent homogeneous solutions $y_1, y_2$, it constructs $y_p$ for **any** continuous right-hand side $F(x)$!',
      },
      {
        heading: "Where $v_1'$ and $v_2'$ Come From (Cramer's Rule)",
        body: "The idea mirrors reduction of order: start with $y_c = c_1 y_1 + c_2 y_2$ and \"promote the constants to functions\" — try $y_p = v_1(x) y_1(x) + v_2(x) y_2(x)$. Imposing the convenient constraint $y_1 v_1' + y_2 v_2' = 0$ (so no second derivatives $v_1'', v_2''$ appear in $y_p'$) and plugging into the DE gives a $2\\times 2$ linear system for $v_1', v_2'$:\n\nIts determinant is precisely the **Wronskian** $W[y_1, y_2] = y_1 y_2' - y_1' y_2$. Since $y_1, y_2$ are independent, $W \\neq 0$, and Cramer's rule yields:",
        formula:
          "\\begin{cases} y_1 v_1' + y_2 v_2' = 0 \\\\ y_1' v_1' + y_2' v_2' = \\dfrac{F(x)}{a_0(x)} \\end{cases} \\implies v_1' = -\\frac{F\\,y_2}{a_0\\,W}, \\qquad v_2' = +\\frac{F\\,y_1}{a_0\\,W}",
        bullets: [
          "Integration constants in $v_1 = \\int v_1'\\,dx$ and $v_2 = \\int v_2'\\,dx$ are **omitted** — they are already absorbed into $y_c = c_1 y_1 + c_2 y_2$.",
          'If any term inside $y_p = v_1 y_1 + v_2 y_2$ turns out proportional to $y_1$ or $y_2$ (like $-xe^x$ when $y_2 = xe^x$), you can cleanly absorb it into $c_1$ or $c_2$!',
        ],
        callout: {
          kind: 'warning',
          text: "The two most common exam mistakes: (1) dropping the **minus sign** in $v_1'$ ($v_1'$ gets minus and $y_2$; $v_2'$ gets plus and $y_1$!); (2) forgetting to divide $F(x)$ by the leading coefficient **$a_0(x)$** of $y''$ (as in $x^2 y'' - 2xy' + 2y = x^{9/2}$, where $a_0 = x^2$!).",
        },
      },
    ],
    examples: variationOfParametersExamples,
  },
  {
    id: 'cauchy-euler',
    branchId: 'higher-order',
    title: 'Cauchy–Euler Equation',
    titleEn: 'Cauchy–Euler Equation',
    sourcePdf: 'diff eq 26 27 12 .pdf',
    totalLectureExamples: cauchyEulerExamples.length,
    generalFormLatex: "a_0 x^n y^{(n)} + \\dots + a_{n-1} x y' + a_n y = F(x)",
    previewExampleLatex: "x^2 y'' + xy' - y = x^3",
    shortHint: 'Substitute x = eᵗ: xDy = Dₜy, x²D²y = Dₜ(Dₜ−1)y → constant coefficients',
    algorithm: [
      'Confirm that each derivative $y^{(m)}$ is multiplied by the matching power $x^m$ ($x>0$).',
      'Make the substitution $x = e^t$ (i.e., $t = \\ln x$) and write $D_t = \\frac{d}{dt}$.',
      "Replace each block (**with NO $e^t$ factor on the left!**): $xy' = D_t y$, $x^2 y'' = D_t(D_t-1)y$, $x^3 y''' = D_t(D_t-1)(D_t-2)y$, and substitute $x = e^t$ on the RHS.",
      'Solve the resulting **constant-coefficient** linear DE for $y(t)$.',
      'Substitute back: $t = \\ln x$ and $e^{rt} = x^r$.',
    ],
    theory: [
      {
        heading: 'How to Recognize a Cauchy–Euler Equation',
        body: "The Cauchy–Euler (*equidimensional*) equation is the most famous variable-coefficient DE that **always** reduces to constant coefficients! Spot it immediately by its strict pattern: **every derivative $y^{(m)}$ is multiplied by the matching power $x^m$** (any constant $a_i$ may sit alongside). For example: $x^2 y'' + 5xy' - 4y = x^3$.",
        formula: "a_0 x^n y^{(n)} + a_1 x^{n-1} y^{(n-1)} + \\dots + a_{n-1} x y' + a_n y = F(x)",
      },
      {
        heading: 'Deriving $x = e^t$ (Why There Is NO $e^t$ on the Left!)',
        body: 'Assume $x > 0$ and introduce $t = \\ln x$ (so **$x = e^t$**). Then $\\frac{dt}{dx} = \\frac{1}{x}$. Compute the first derivative by the chain rule:',
        formula: "\\frac{dy}{dx} = \\frac{dy}{dt}\\cdot\\frac{dt}{dx} = \\frac{1}{x}\\frac{dy}{dt} \\implies \\mathbf{x\\frac{dy}{dx} = \\frac{dy}{dt} = D_t y}",
        bullets: [
          'Multiplying by $x$ completely cancels $\\frac{1}{x}$ — **no $e^t$ factor stays on the left**!',
          'Second derivative: $\\frac{d^2y}{dx^2} = \\frac{1}{x}\\frac{d}{dt}\\left(\\frac{1}{x}\\frac{dy}{dt}\\right) = \\frac{1}{x}\\left(-\\frac{1}{x^2}\\frac{dx}{dt}\\frac{dy}{dt} + \\frac{1}{x}\\frac{d^2y}{dt^2}\\right) = \\frac{1}{x^2}\\left(\\frac{d^2y}{dt^2} - \\frac{dy}{dt}\\right)$.',
          "Multiplying by $x^2$ again cancels the denominator completely: $x^2 y'' = (D_t^2 - D_t)y = D_t(D_t - 1)y$!",
        ],
      },
      {
        heading: 'Golden Substitution & Back-Substitution Table',
        body: 'Use this table for any order ($D_t = \\frac{d}{dt}$):',
        table: {
          headers: ['In the Original DE (in $x$)', 'After $x = e^t$ (in $t$)'],
          rows: [
            ["$x\\,y'$", '$D_t y$'],
            ["$x^2\\,y''$", '$D_t(D_t - 1)y = (D_t^2 - D_t)y$'],
            ["$x^3\\,y'''$", '$D_t(D_t - 1)(D_t - 2)y$'],
            ['$x^m\\,y^{(m)}$', '$D_t(D_t - 1)\\cdots(D_t - m + 1)y$'],
            ['Right-hand side $F(x)$', '$F(e^t)$ (e.g., $x^3 \\to e^{3t}$, $\\ln x \\to t$)'],
          ],
        },
        bullets: [
          '**Back-substitution dictionary:** $e^{rt} \\to x^r$; $\\;e^{-rt} \\to x^{-r} = \\frac{1}{x^r}$; $\\;t \\to \\ln x$; $\\;t\\,e^{rt} \\to x^r \\ln x$; $\\;\\cos(bt) \\to \\cos(b\\ln x)$.',
          'If $F(e^t) \\neq 0$, solve the constant-coefficient DE in $t$ using Lecture 10 or Lecture 12.',
        ],
        callout: {
          kind: 'warning',
          text: 'Watch out for two traps: (1) there is **no** $e^t$ multiplier on the left ($xDy = D_t y$, not $e^t D_t y$); (2) the original Lecture 12 slide has a typo $(D - m - 1)$ on its last line — mathematically the correct factor is **$(D_t - m + 1)$**!',
        },
      },
    ],
    examples: cauchyEulerExamples,
  },
];
