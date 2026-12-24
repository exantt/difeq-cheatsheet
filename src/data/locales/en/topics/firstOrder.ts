import type { Topic } from '../../../../types/course';
import {
  exactExamples,
  integratingFactorExamples,
  separableExamples,
} from '../examples/lecture02';
import {
  homogeneousExamples,
  linearFirstOrderExamples,
  reducibleHomogeneousExamples,
} from '../examples/lecture03';
import {
  applicationsExamples,
  bernoulliExamples,
  riccatiExamples,
} from '../examples/lecture04';

export const firstOrderTopics: Topic[] = [
  {
    id: 'separable',
    branchId: 'first-order',
    title: 'Separable Equations',
    titleEn: 'Separable Equations',
    sourcePdf: 'diff eq 26 27 2.pdf',
    totalLectureExamples: separableExamples.length,
    generalFormLatex: '\\frac{dy}{dx} = g(x)h(y)',
    previewExampleLatex: "y' = x(1 + y^2)",
    shortHint: 'Move all y and dy left, all x and dx right — then integrate',
    algorithm: [
      "Write the derivative as $y' = \\frac{dy}{dx}$ and verify that the right-hand side factors as $g(x)h(y)$ (or has the form $F(x)dx + G(y)dy = 0$).",
      'Separate the variables: move every factor with $y$ to $dy$ and every factor with $x$ to $dx$: $\\frac{dy}{h(y)} = g(x)\\,dx$.',
      'Whenever you divide by $h(y)$, check its zeros $h(y)=0$ separately — they may be lost (singular or constant) solutions.',
      'Integrate both sides and add a single constant of integration $C$.',
      'Solve explicitly for $y$ if possible (if an initial condition is given, substitute it to find $C$).',
    ],
    theory: [
      {
        heading: 'The Idea in Plain Language',
        body: '**Separable equations** are the foundation of all 1st-order DEs. Almost every other method (homogeneous, reducible, parts of higher-degree DEs) aims to use a clever substitution to convert a harder equation into a **separable** one.\n\nThe core idea is simple: if the right-hand side factors into a function of **$x$ only** times a function of **$y$ only**, we can move the two variables to opposite sides of the equals sign — the $y$-world (with $dy$) on the left, the $x$-world (with $dx$) on the right. Then both sides become ordinary Calculus I integrals.',
        formula: "\\frac{dy}{dx} = g(x)h(y) \\implies \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C",
      },
      {
        heading: 'Why We Can Treat $\\frac{dy}{dx}$ Like a Fraction',
        body: "Formally $dy$ and $dx$ are not numbers, yet the chain rule guarantees that \"moving $dx$ to the right\" is completely rigorous! If $H(y)$ is an antiderivative of $\\frac{1}{h(y)}$ (so $H'(y) = \\frac{1}{h(y)}$), then:",
        formula: "\\frac{1}{h(y)}\\frac{dy}{dx} = g(x) \\iff \\frac{d}{dx}\\bigl[H(y(x))\\bigr] = g(x) \\iff H(y) = \\int g(x)\\,dx + C",
        bullets: [
          'An equation of the form $M_1(x)N_1(y)\\,dx + M_2(x)N_2(y)\\,dy = 0$ is also separable: divide both sides by $N_1(y)M_2(x)$ to get $\\frac{M_1(x)}{M_2(x)}\\,dx + \\frac{N_2(y)}{N_1(y)}\\,dy = 0$.',
          'You only need to write the constant of integration $C$ **once** (say, on the right): two constants $C_1$ and $C_2$ always collapse into a single $C = C_2 - C_1$.',
        ],
      },
      {
        heading: 'How to Spot It on an Exam (and Not Confuse It with Linear)',
        body: "The quickest test: **can you factor $x$ and $y$ into separate multiplicative pieces**? For instance, $y' = e^{x+y} = e^x \\cdot e^y$ separates! On the other hand, $y' = x + y$ or $y' = \\sin(x+y)$ does **not** separate (you cannot factor $x$ and $y$ out of a sum or a sine).",
        table: {
          headers: ['Equation', 'Separable?', 'Note'],
          rows: [
            ["$y' = x^2(1 + y^2)$", 'Yes', 'Already a product $g(x)h(y)$.'],
            ["$y' = e^{x - 2y}$", 'Yes', 'Rewrite as $e^x \\cdot e^{-2y}$.'],
            ["$y' = x + y$", 'No', 'A sum — solve as a 1st-order linear DE.'],
            ["$y' = \\frac{x^2 + y^2}{xy}$", 'No', 'Terms do not factor — this is a homogeneous DE ($y=vx$).'],
          ],
        },
      },
      {
        heading: 'Lost Solutions, the Constant $C$, and IVPs',
        body: "When we divide by $h(y)$, we implicitly assume $h(y) \\neq 0$. Yet any number $y_0$ with $h(y_0) = 0$ turns both sides into $0 = 0$: the derivative of the constant function $y(x) \\equiv y_0$ is zero, and $g(x)h(y_0) = 0$. Always list these \"equilibrium\" solutions and check whether they are already included in the general formula for some value of $C$.",
        callout: {
          kind: 'warning',
          text: "Classic exam trap: in $y' = 2xy^2$, dividing by $y^2$ loses the solution $y = 0$, which cannot be recovered from $y = -\\frac{1}{x^2 + C}$ for any finite $C$. Also, in IVPs involving a square root (like $x^2 + y^2 = C$ with $y(4) = -3$), choose the **sign** of the branch carefully: negative $y(4)$ forces $y = -\\sqrt{25 - x^2}$!",
        },
      },
    ],
    examples: separableExamples,
  },
  {
    id: 'exact',
    branchId: 'first-order',
    title: 'Exact Equations',
    titleEn: 'Exact Equations',
    sourcePdf: 'diff eq 26 27 2.pdf',
    totalLectureExamples: exactExamples.length,
    generalFormLatex: 'M\\,dx + N\\,dy = 0,\\; M_y = N_x',
    previewExampleLatex: '(3x^2+4xy)dx + (2x^2+2y)dy = 0',
    shortHint: 'Verify ∂M/∂y = ∂N/∂x, then recover the potential F(x,y) = C',
    algorithm: [
      'Write the equation in the form $M(x,y)\\,dx + N(x,y)\\,dy = 0$ (watch the signs carefully, especially if there is a minus sign before $dy$!).',
      'Check exactness: compute $M_y = \\frac{\\partial M}{\\partial y}$ and $N_x = \\frac{\\partial N}{\\partial x}$. They must be equal.',
      'Integrate $M$ with respect to $x$ (treating $y$ as a constant): $F(x,y) = \\int M(x,y)\\,dx + g(y)$.',
      "Differentiate $F(x,y)$ with respect to $y$, set it equal to $N(x,y)$, solve for $g'(y)$, and integrate to find $g(y)$.",
      'Write the general solution implicitly as $F(x,y) = C$.',
    ],
    theory: [
      {
        heading: 'Intuition: Where \"Total Differential\" Comes From',
        body: 'Picture a topographic map with elevation function $F(x, y)$. When you take a tiny step $(dx, dy)$, the change in elevation (the total differential) is $dF = \\frac{\\partial F}{\\partial x}\\,dx + \\frac{\\partial F}{\\partial y}\\,dy$.\n\nIf our equation $M(x,y)\\,dx + N(x,y)\\,dy = 0$ happens to be $dF = 0$, then we are moving strictly **along a level curve** (where elevation stays constant): $F(x, y) = C$! Solving the DE reduces to recovering the potential function $F(x, y)$ from its two partial derivatives $F_x = M$ and $F_y = N$.',
        formula: 'dF(x,y) = F_x\\,dx + F_y\\,dy = M\\,dx + N\\,dy = 0 \\implies F(x,y) = C',
      },
      {
        heading: 'Why the Exactness Test Is Specifically $M_y = N_x$',
        body: "By Clairaut's (Schwarz's) theorem on mixed partial derivatives, for any smooth function $F(x,y)$ the order of differentiation does not matter: $F_{xy} = F_{yx}$. Since $M = F_x$ and $N = F_y$, we have $M_y = F_{xy}$ and $N_x = F_{yx}$. Therefore $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$ is the exact test for the existence of a potential $F(x,y)$!",
        formula: '\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x} \\quad \\text{(exactness condition on a rectangle } D\\text{)}',
      },
      {
        heading: 'Which Side to Integrate First — $M$ or $N$?',
        body: 'Both routes produce the exact same answer, so always pick whichever integral is easier!',
        bullets: [
          '**Start from $M$:** integrate $M$ with respect to $x$ (holding $y$ constant) and add an \"unknown tail\" $g(y)$: $F = \\int M\\,dx + g(y)$. Then set $F_y = N$ and solve for $g(y)$.',
          '**Start from $N$:** if $N$ looks much simpler (like $(1+x^2)\\,dy$ in Example 5), integrate $N$ with respect to $y$ first and add $h(x)$: $F = \\int N\\,dy + h(x)$. Then set $F_x = M$ and solve for $h(x)$.',
          'Why add $g(y)$ instead of a plain number $C$? Because the $x$-derivative of **any** function of $y$ alone is zero — terms like $y^2$ or $\\sin y$ are \"invisible\" when integrating with respect to $x$.',
        ],
      },
      {
        heading: 'Common Mistakes & Built-In Self-Check',
        body: "The exact-equation method comes with a built-in safeguard against arithmetic errors: when you compute $g'(y) = N(x,y) - \\frac{\\partial}{\\partial y}\\int M\\,dx$, **every single term containing $x$ must cancel out**.",
        callout: {
          kind: 'warning',
          text: 'Watch out for two traps: (1) always check which expression multiplies $dx$ (that is $M$) and which multiplies $dy$ (that is $N$) — exams often swap their order; (2) if there is a **minus** between the parentheses, absorb it into $N$: $M\\,dx - N_0\\,dy = 0 \\implies N = -N_0$!',
        },
      },
    ],
    examples: exactExamples,
  },
  {
    id: 'integrating-factor',
    branchId: 'first-order',
    title: 'Integrating Factor',
    titleEn: 'Integrating Factor',
    sourcePdf: 'diff eq 26 27 2.pdf',
    totalLectureExamples: integratingFactorExamples.length,
    generalFormLatex: '\\lambda(x) = e^{\\int \\frac{M_y - N_x}{N}\\,dx}',
    previewExampleLatex: '(x^2+y^2+x)dx + xy\\,dy = 0',
    shortHint: 'Multiply a non-exact DE by λ(x) or λ(y) to make it exact',
    algorithm: [
      'Compute $M_y$ and $N_x$. If they are unequal, the equation is not exact — look for an integrating factor $\\lambda$.',
      'Compute $\\frac{M_y - N_x}{N}$. If it depends **only on $x$**, then $\\lambda(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right)$.',
      'Otherwise compute $\\frac{M_y - N_x}{-M} = \\frac{N_x - M_y}{M}$. If it depends **only on $y$**, then $\\lambda(y) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{-M}\\,dy\\right)$.',
      'Multiply the **entire** original equation by $\\lambda$ and verify that $(\\lambda M)_y = (\\lambda N)_x$.',
      'Solve the resulting exact equation to find $F(x,y) = C$.',
    ],
    theory: [
      {
        heading: 'What an Integrating Factor Is and Why We Need It',
        body: 'Suppose you check $M_y$ and $N_x$ and they **do not match** — perhaps the equation lost a common factor like $x$, $y^{-2}$, or $e^y$ that was once canceled out. An **integrating factor** $\\lambda(x,y) \\neq 0$ restores that \"missing\" factor: after multiplying the whole equation by $\\lambda$, exactness holds!',
        formula: '(\\lambda M)_y = (\\lambda N)_x',
      },
      {
        heading: 'Where Both Formulas Come From (Quick Derivation)',
        body: 'Expand $(\\lambda M)_y = (\\lambda N)_x$ using the product rule: $\\lambda_y M + \\lambda M_y = \\lambda_x N + \\lambda N_x$.\n\nIf we assume $\\lambda$ depends **only on $x$**, then $\\lambda_y = 0$, leaving a simple separable ODE for $\\lambda(x)$:',
        formula: "\\lambda M_y = \\lambda' N + \\lambda N_x \\implies \\frac{\\lambda'}{\\lambda} = \\frac{M_y - N_x}{N} \\implies \\lambda(x) = e^{\\int \\frac{M_y - N_x}{N}\\,dx}",
        bullets: [
          "Similarly, if $\\lambda$ depends **only on $y$** (so $\\lambda_x = 0$), we get $\\frac{\\lambda'}{\\lambda} = \\frac{N_x - M_y}{M} = \\frac{M_y - N_x}{-M}$.",
          'Knowing the derivation pays off: if you forget a sign on an exam, you can re-derive it from $(\\lambda M)_y = (\\lambda N)_x$ in 10 seconds!',
        ],
      },
      {
        heading: 'Summary Table of the Two Standard Cases',
        body: 'In practice, always test the first fraction; if $y$ does not cancel out, immediately test the second.',
        table: {
          headers: ['Fraction to Test', 'What Must Remain', 'Integrating Factor Formula'],
          rows: [
            ['$\\dfrac{M_y - N_x}{N}$', '**Only $x$** (or a constant)', '$\\lambda(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right)$'],
            ['$\\dfrac{M_y - N_x}{-M} = \\dfrac{N_x - M_y}{M}$', '**Only $y$** (or a constant)', '$\\lambda(y) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{-M}\\,dy\\right)$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'It is easy to flip the sign in the denominator! Remember the fixed pair: divide the numerator $M_y - N_x$ by either **$+N$** (to get $\\lambda(x)$) or **$-M$** (to get $\\lambda(y)$). After multiplying, **always** verify $(\\lambda M)_y = (\\lambda N)_x$ to guarantee your factor is error-free.',
        },
      },
    ],
    examples: integratingFactorExamples,
  },
  {
    id: 'linear-first-order',
    branchId: 'first-order',
    title: 'First-Order Linear DEs',
    titleEn: 'First-Order Linear DEs',
    sourcePdf: 'diff eq 26 27 3.pdf',
    totalLectureExamples: linearFirstOrderExamples.length,
    generalFormLatex: "y' + p(x)y = q(x)",
    previewExampleLatex: "xy' + 2y = x^2",
    shortHint: 'Rewrite as y′ + p(x)y = q(x), multiply by λ = e^{∫p dx}',
    algorithm: [
      "Put the equation in standard form $y' + p(x)y = q(x)$ (if a function multiplies $y'$, **divide** the entire equation by it!).",
      'Compute the integrating factor $\\lambda(x) = e^{\\int p(x)\\,dx}$ (omit the constant of integration).',
      "Multiply both sides by $\\lambda(x)$: the left-hand side automatically collapses to the product derivative $(\\lambda(x)\\,y)'$.",
      'Integrate both sides: $\\lambda(x)\\,y = \\int \\lambda(x)q(x)\\,dx + C$.',
      'Divide by $\\lambda(x)$ to isolate $y(x)$.',
    ],
    theory: [
      {
        heading: 'How to Recognize a First-Order Linear DE',
        body: "The 1st-order linear equation is the workhorse of the whole course: Bernoulli, Riccati, Lagrange, and operator-factorization chains all reduce to it. Its signature feature: $y'$ and $y$ appear strictly to the **first power**, are never multiplied together, and never sit inside sines or logarithms. Meanwhile $p(x)$ and $q(x)$ can be any functions of $x$.",
        formula: "y' + p(x)y = q(x)",
        bullets: [
          "Examples of **linear** DEs: $y' + xy = x$, $xy' + 2y = x^2$, $(1+x^2)y' + 4xy = (1+x^2)^{-2}$.",
          "If a coefficient $a(x) \\neq 1$ multiplies $y'$, **always divide** the entire equation (both $y$ and the RHS!) by $a(x)$ first.",
        ],
      },
      {
        heading: 'Why the Integrating Factor $\\lambda(x) = e^{\\int p(x)\\,dx}$ Works',
        body: "What gets in our way is the sum $y' + p(x)y$ on the left. Recall the product rule: $(\\lambda y)' = \\lambda y' + \\lambda' y$. Multiplying our equation by an unknown function $\\lambda(x)$ gives $\\lambda y' + (\\lambda p)y = \\lambda q$.\n\nMatching the coefficients of $y$, we want $\\lambda' = \\lambda p$. That is the simplest separable equation: $\\frac{\\lambda'}{\\lambda} = p(x) \\implies \\ln|\\lambda| = \\int p(x)\\,dx \\implies \\lambda(x) = e^{\\int p(x)\\,dx}$! So the left-hand side **always** collapses cleanly to $(\\lambda y)'$:",
        formula: "\\frac{d}{dx}\\bigl[\\lambda(x)\\,y\\bigr] = \\lambda(x)q(x) \\implies y(x) = \\frac{1}{\\lambda(x)}\\left(\\int \\lambda(x)q(x)\\,dx + C\\right)",
      },
      {
        heading: 'Logarithm Tricks and Major Pitfalls',
        body: "Problems very often feature $p(x) = \\frac{k}{x}$ or $p(x) = \\frac{f'(x)}{f(x)}$. When computing $\\lambda(x)$, always **simplify the exponential of the logarithm** before integrating the right-hand side:",
        bullets: [
          '$e^{k\\ln|x|} = e^{\\ln|x|^k} = |x|^k$ (the absolute value can usually be dropped based on the sign of $x$ on the interval, e.g., $x^k$ for $x>0$).',
          '$e^{-\\ln x} = \\frac{1}{x}$, not $-x$! Move the minus sign inside the exponent first: $\\ln(x^{-1})$.',
          'Do **not** include $+C$ in $\\int p(x)\\,dx$ — it would only add a constant factor $e^C$ that immediately cancels from both sides.',
        ],
        callout: {
          kind: 'warning',
          text: "Two of the costliest exam mistakes: (1) forgetting to divide by the coefficient of $y'$ before reading off $p(x)$; (2) dividing only the integral by $\\lambda(x)$ at the end and **forgetting to divide the constant $C$**! Correct: $y = \\frac{1}{\\lambda}\\int\\lambda q\\,dx + \\frac{C}{\\lambda}$.",
        },
      },
    ],
    examples: linearFirstOrderExamples,
  },
  {
    id: 'homogeneous',
    branchId: 'first-order',
    title: 'Homogeneous Equations',
    titleEn: 'Homogeneous Equations',
    sourcePdf: 'diff eq 26 27 3.pdf',
    totalLectureExamples: homogeneousExamples.length,
    generalFormLatex: "\\frac{dy}{dx} = g\\!\\left(\\frac{y}{x}\\right)",
    previewExampleLatex: "y' = e^{y/x} + \\frac{y}{x}",
    shortHint: 'Substitute y = vx (or y/x = v) to reduce to a separable equation',
    algorithm: [
      "Check homogeneity: either $M(\\lambda x, \\lambda y) = \\lambda^k M(x,y)$ and $N(\\lambda x, \\lambda y) = \\lambda^k N(x,y)$ with the **same** degree $k$, or $y'$ depends only on the ratio $y/x$.",
      'Make the substitution $y = vx$, where $v = v(x)$ is a new unknown function.',
      'Replace the derivative using the product rule: $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$ (or $dy = v\\,dx + x\\,dv$).',
      'The equation reduces to a **separable** DE in $v$ and $x$. Solve it.',
      'Substitute back $v = \\frac{y}{x}$.',
    ],
    theory: [
      {
        heading: 'Watch Out: Two Different Meanings of \"Homogeneous\"!',
        body: 'In differential equations, the word *homogeneous* is used in **two completely different senses** — do not mix them up:\n\n1. For **1st-order DEs** (this topic): the equation is invariant under scaling $(x,y) \\mapsto (\\lambda x, \\lambda y)$, meaning every term has the same \"total degree\".\n2. For **linear DEs** (higher-order equations): the right-hand side is identically zero ($b(x) \\equiv 0$).',
        formula: 'f(\\lambda x, \\lambda y) = \\lambda^k f(x, y)',
      },
      {
        heading: 'Two Fast Ways to Spot a Homogeneous 1st-Order DE',
        body: 'Use whichever test jumps out fastest:',
        bullets: [
          '**Ratio test:** $x$ and $y$ appear only inside the ratio $\\frac{y}{x}$ (or $\\frac{x}{y}$) — e.g., $\\sin(y/x)$, $e^{y/x}$, $\\cot(y/x)$.',
          '**Total-degree test:** in $M(x,y)dx + N(x,y)dy = 0$, add the exponents of $x$ and $y$ in **every** term (e.g., $x^2 y$ has total degree $2+1=3$, $x^3$ has $3$, $y^3$ has $3$). If every term shares the same degree $k$, the equation is homogeneous! A standalone constant like $+1$ has degree $0$ and breaks homogeneity (making it \"reducible to homogeneous\").',
        ],
      },
      {
        heading: 'Why $y = vx$ Always Separates the Variables',
        body: "Setting $y = vx$ (with $v$ a function of $x$) turns the ratio $\\frac{y}{x}$ into $v$, and by the product rule $y' = v + x v'$. Substituting into $y' = g(y/x)$ immediately yields a separable equation:",
        formula: "v + x\\frac{dv}{dx} = g(v) \\implies x\\frac{dv}{dx} = g(v) - v \\implies \\frac{dv}{g(v) - v} = \\frac{dx}{x}",
        callout: {
          kind: 'tip',
          text: 'In differential form $M\\,dx + N\\,dy = 0$, substitute $y = vx$ and $dy = v\\,dx + x\\,dv$ directly — the common factor $x^k$ cancels immediately. And if the coefficient of $dx$ is much shorter than the coefficient of $dy$ (as in $2x^3y\\,dx + (x^4+y^4)dy = 0$), use the mirror substitution **$x = uy$**, **$dx = u\\,dy + y\\,du$** — the integral becomes far simpler!',
        },
      },
      {
        heading: 'Do Not Lose the Singular Rays $y = v_0 x$',
        body: 'Just like with ordinary separable equations, dividing by $g(v) - v$ can lose constant roots $v = v_0$ (where $g(v_0) = v_0$). After substituting back, they become lines through the origin, $y = v_0 x$ — always remember to check them!',
      },
    ],
    examples: homogeneousExamples,
  },
  {
    id: 'reducible-homogeneous',
    branchId: 'first-order',
    title: 'Reducible to Homogeneous',
    titleEn: 'Reducible to Homogeneous',
    sourcePdf: 'diff eq 26 27 3.pdf',
    totalLectureExamples: reducibleHomogeneousExamples.length,
    generalFormLatex: "y' = \\frac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}",
    previewExampleLatex: "y' = \\frac{2x+y}{4x+2y-1}",
    shortHint: 'Intersecting lines → shift (h,k); parallel lines → z = a₁x + b₁y',
    algorithm: [
      'Compute the determinant $\\Delta = a_1 b_2 - a_2 b_1$ (check whether the lines $a_1x+b_1y+c_1=0$ and $a_2x+b_2y+c_2=0$ intersect).',
      '**Case 1 ($\\Delta \\neq 0$, intersecting lines):** solve the system for the intersection point $(h,k)$. Shift coordinates $x = X + h,\\; y = Y + k$ — the constants vanish and the DE becomes homogeneous.',
      "**Case 2 ($\\Delta = 0$, parallel lines):** the linear parts are proportional! Set $z = a_1x + b_1y$, express $y'$ in terms of $z'$, and the equation becomes separable.",
      'Solve the resulting simpler equation and substitute back.',
    ],
    theory: [
      {
        heading: 'The Problem and the Geometric Idea',
        body: 'Look at the fraction $\\frac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}$: without the constant terms $c_1$ and $c_2$, the equation would be perfectly **homogeneous** (every term degree 1)! Only those two constants get in the way.\n\nSetting the numerator and denominator equal to zero defines **two straight lines** in the $xy$-plane. The trick depends completely on whether those two lines intersect.',
        table: {
          headers: ['Relative Position of Lines', 'Criterion', 'Substitution', 'Reduces To'],
          rows: [
            ['Intersect at $(h,k)$', '$\\Delta = a_1b_2 - a_2b_1 \\neq 0$', '$x = X + h,\\; y = Y + k$', '**Homogeneous** DE (then $Y = vX$)'],
            ['Parallel (or coincident)', '$\\Delta = a_1b_2 - a_2b_1 = 0$', '$z = a_1x + b_1y$', 'Directly **separable**'],
          ],
        },
      },
      {
        heading: 'How Case 1 Works (Intersecting Lines)',
        body: "If the lines intersect at $(h, k)$, we simply **translate the origin** to that point: $x = X + h$, $y = Y + k$. Because $h$ and $k$ are constants, the differentials do not change ($dx = dX$, $dy = dY$, $y' = \\frac{dY}{dX}$).\n\nSince $(h, k)$ satisfies $a_1 h + b_1 k + c_1 = 0$ and $a_2 h + b_2 k + c_2 = 0$, both constant terms **vanish**:",
        formula: "\\frac{dY}{dX} = \\frac{a_1 X + b_1 Y}{a_2 X + b_2 Y}",
        callout: {
          kind: 'tip',
          text: 'Bonus check for sharp eyes: right after shifting, spend one second checking exactness ($M_Y \\stackrel{?}{=} N_X$). For example, in Exercise 6 the shifted equation is already exact, so you can skip the lengthy $Y = vX$ substitution altogether!',
        },
      },
      {
        heading: 'How Case 2 Works (Parallel Lines)',
        body: "When $\\Delta = 0$, the lines do not intersect — there is nowhere to shift the origin. That is even better! Because the determinant is zero, the linear part of the denominator is simply a scalar multiple of the numerator: $a_2x + b_2y = m(a_1x + b_1y)$. Putting $z = a_1x + b_1y$ replaces both bulky expressions with $z$ and $mz$, and $z' = a_1 + b_1 y'$ depends only on $y'$ — the variable $x$ disappears completely!",
        callout: {
          kind: 'warning',
          text: 'Watch the signs when substituting back: if $x = X + h$, then **$X = x - h$** (not $x + h$!).',
        },
      },
    ],
    examples: reducibleHomogeneousExamples,
  },
  {
    id: 'bernoulli',
    branchId: 'first-order',
    title: 'Bernoulli Equation',
    titleEn: 'Bernoulli Equation',
    sourcePdf: 'diff eq 26 27 4.pdf',
    totalLectureExamples: bernoulliExamples.length,
    generalFormLatex: "y' + P(x)y = Q(x)y^n",
    previewExampleLatex: "y' + y = xy^3",
    shortHint: 'Divide by yⁿ and set z = y¹⁻ⁿ to obtain a linear DE',
    algorithm: [
      'Check the exponent $n$: if $n = 0$ the equation is already **linear**; if $n = 1$ it is **separable**.',
      'For $n \\neq 0, 1$, divide both sides by $y^n$ (if $n > 0$, check the trivial solution $y = 0$ separately).',
      "Substitute $z = y^{1-n}$, so that $z' = (1-n)y^{-n}y'$.",
      "Plug in the substitution to get the linear DE $z' + (1-n)P(x)z = (1-n)Q(x)$.",
      'Solve it with the integrating factor $\\lambda(x)$ and substitute back $z = y^{1-n}$.',
    ],
    theory: [
      {
        heading: 'How to Recognize a Bernoulli Equation',
        body: "A Bernoulli equation is almost a 1st-order linear DE, except the right-hand side $Q(x)$ is \"spoiled\" by a factor of $y^n$ (where $n$ can be any real number: $2, 3, -1, \\frac{1}{2}$, etc.). Disguised forms also appear: a function of $x$ or $y$ may sit in front of $y'$ (like $3y^2 y' + y^3 = e^{-x}$), or the equation may be Bernoulli in the **function $x(y)$** when you swap the roles of $x$ and $y$!",
        formula: "y' + P(x)y = Q(x)y^n \\qquad (n \\in \\mathbb{R})",
        bullets: [
          "For $n = 0$: $y^0 = 1 \\implies y' + P(x)y = Q(x)$ (ordinary **linear** DE).",
          "For $n = 1$: $y' = [Q(x) - P(x)]y$ (**separable** variables).",
          'For $n \\neq 0, 1$: the true nonlinear Bernoulli case, which is **always** linearized by the exact same substitution.',
        ],
      },
      {
        heading: 'Why $z = y^{1-n}$ Always Works (Derivation)',
        body: "The idea is wonderfully simple: multiply (or divide) the entire equation by $y^{-n}$ so the right-hand side no longer depends on $y$: $y^{-n}y' + P(x)y^{1-n} = Q(x)$.\n\nNow look at the middle term $y^{1-n}$ — call it $z = y^{1-n}$. By the chain rule, $z' = (1 - n)y^{-n}y'$, so $y^{-n}y' = \\frac{1}{1-n}z'$ — the exact expression sitting in the very first term!",
        formula: "\\frac{1}{1-n}z' + P(x)z = Q(x) \\implies z' + (1 - n)P(x)z = (1 - n)Q(x)",
        callout: {
          kind: 'tip',
          text: "Do not memorize the final formula blindly — on an exam it is easy to drop the minus sign when $n > 1$. Each time, just write the two lines $z = y^{1-n}$ and $z' = (1-n)y^{-n}y'$, then multiply through by $(1-n)$.",
        },
      },
      {
        heading: 'Subtleties: $y = 0$, Fractional $n$, and $x(y)$',
        body: 'A few important exam details:',
        bullets: [
          '**The solution $y = 0$:** when $n > 0$ we divide by $y^n$, so always check and include $y = 0$ in your answer.',
          '**When $n$ is negative** (e.g., $n = -1$), we get $1 - n = 2$ and $z = y^2$ (no division needed — just multiply by $y$).',
          '**Bernoulli for $x(y)$:** if the equation is nonlinear in $x$ with an $x^n$ term (like $2y\\,dx + x(x^2\\ln y - 1)dy = 0$), divide by $dy$ and solve for $x(y)$ using $z = x^{1-n}$!',
        ],
      },
    ],
    examples: bernoulliExamples,
  },
  {
    id: 'riccati',
    branchId: 'first-order',
    title: 'Riccati Equation',
    titleEn: 'Riccati Equation',
    sourcePdf: 'diff eq 26 27 4.pdf',
    totalLectureExamples: riccatiExamples.length,
    generalFormLatex: "y' + p(x)y^2 + q(x)y + r(x) = 0",
    previewExampleLatex: "y' + y^2 + \\frac{1}{x}y - \\frac{4}{x^2} = 0",
    shortHint: 'Given one particular solution y₁, substitute y = y₁ + 1/u',
    algorithm: [
      'Check special cases first: $p \\equiv 0$ is linear, $r \\equiv 0$ is Bernoulli, all constant coefficients is separable.',
      'In the general case, you need one known **particular solution** $y_1(x)$ (usually given in the problem statement).',
      "Make the substitution $y = y_1(x) + \\frac{1}{u(x)}$, so $y' = y_1' - \\frac{u'}{u^2}$.",
      'Plug into the equation: every term without $u$ must **cancel out** (because $y_1$ is a solution!).',
      'Multiply both sides by $-u^2$ to obtain a 1st-order linear DE for $u(x)$, solve it, and substitute back $y = y_1 + \\frac{1}{u}$.',
    ],
    theory: [
      {
        heading: 'What It Is and Why It Is Harder Than Bernoulli',
        body: "The Riccati equation looks like a quadratic in $y$: it contains $y^2$, $y$, and a \"free\" function $r(x)$ with no $y$ at all. In general, it **cannot be integrated in elementary functions** — there is no universal plug-and-integrate recipe.\n\nHowever, in three special cases it immediately drops back into topics you already know:",
        table: {
          headers: ['Special Case', 'What It Becomes', 'How to Solve'],
          rows: [
            ['$p(x) \\equiv 0$', '1st-order linear DE', 'Integrating factor $\\lambda(x) = e^{\\int q\\,dx}$'],
            ['$r(x) \\equiv 0$', 'Bernoulli equation ($n=2$)', 'Substitute $z = y^{-1}$'],
            ['$p, q, r = \\text{const}$', 'Autonomous (separable)', '$\\frac{dy}{py^2 + qy + r} = -dx$'],
          ],
        },
      },
      {
        heading: 'Why $y = y_1 + \\frac{1}{u}$ Works Like Magic (Derivation)',
        body: "Suppose we know at least one particular solution $y_1(x)$ (so $y_1' + p y_1^2 + q y_1 + r = 0$). Shifting by $y = y_1 + v$ and expanding $(y_1 + v)^2 = y_1^2 + 2y_1 v + v^2$ cancels every pure-$y_1$ term, leaving a **Bernoulli** equation with $n = 2$: $v' + (2p y_1 + q)v = -p v^2$.\n\nTo avoid doing two substitutions back-to-back, combine the shift $y = y_1 + v$ and the Bernoulli substitution $v = \\frac{1}{u}$ into a single step:",
        formula: "y = y_1 + \\frac{1}{u}, \\quad y' = y_1' - \\frac{u'}{u^2} \\implies u' - (2p y_1 + q)u = p",
      },
      {
        heading: 'How to Guess $y_1(x)$ When It Is Not Given',
        body: 'Occasionally an exercise (like Examples 4 and 5 in Lecture 4) does not state $y_1$ explicitly. Test the simplest candidates — in textbook problems one of these almost always hits:',
        bullets: [
          'A constant: $y_1 = 0, \\pm 1, \\pm 2$ (when the coefficients cancel neatly).',
          'A power / linear function: $y_1 = x, -x, ax, \\frac{a}{x}$ (look at the powers of $x$ in the equation).',
          'An exponential: $y_1 = e^x, e^{-x}, e^{ax}$ (when $e^x$ and $e^{2x}$ already appear in the DE).',
        ],
        callout: {
          kind: 'warning',
          text: "Mandatory self-check: after substituting $y = y_1 + \\frac{1}{u}$, **all terms without $u$ must cancel exactly to zero**. If any $u$-free term survives, either there is an algebra/sign slip or your $y_1$ is not actually a solution! Also be careful when multiplying by $-u^2$: it is easy to drop the minus sign in front of $u'$.",
        },
      },
    ],
    examples: riccatiExamples,
  },
  {
    id: 'applications-first-order',
    branchId: 'first-order',
    title: 'Applications: Cooling & Growth/Decay',
    titleEn: 'Cooling & Growth/Decay',
    sourcePdf: 'diff eq 26 27 4.pdf',
    totalLectureExamples: applicationsExamples.length,
    generalFormLatex: '\\frac{dT}{dt} = -k(T - T_m),\\; \\frac{dN}{dt} = kN',
    previewExampleLatex: 'T(0)=80,\\; T_m=50,\\; T(5)=70',
    shortHint: "Newton's law of cooling and exponential growth / decay",
    algorithm: [
      'Write the model: for temperature $\\frac{dT}{dt} = -k(T - T_m)$, for population/decay $\\frac{dN}{dt} = kN$.',
      'Solve the equation (separable or linear) to get $T(t) = T_m + Ce^{-kt}$ or $N(t) = N_0 e^{kt}$.',
      'Apply the **first** condition (at $t = 0$) to find $C$ or $N_0$.',
      'Apply the **second** condition (at a given $t_1$) to find $k$ (or directly the factor $e^{-k}$).',
      'Answer the question: compute the quantity at a new time, or the time needed to reach a target value.',
    ],
    theory: [
      {
        heading: 'Translating Word Problems into Differential Equations',
        body: 'In math, the phrase \"the rate of change of a quantity is proportional to…\" always translates into a time derivative $\\frac{d(\\cdot)}{dt} = k \\cdot (\\dots)$, where $k$ is the proportionality constant. Both lecture models are simple separable DEs that solve in two lines.',
        table: {
          headers: ['Physical Model', 'Differential Equation', 'Ready Solution', 'Parameter Meanings'],
          rows: [
            ["Newton's law of cooling (and warming)", '$\\dfrac{dT}{dt} = -k(T - T_m)$', '$T(t) = T_m + C e^{-kt}$', '$T_m$ — ambient temp.; $C = T(0) - T_m$; $k > 0$.'],
            ['Exponential growth and decay', '$\\dfrac{dN}{dt} = kN$', '$N(t) = N_0 e^{kt}$', '$N_0 = N(0)$; $k > 0$ (growth) or $k < 0$ (decay).'],
          ],
        },
      },
      {
        heading: "Why Newton's Law Has a Minus Sign ($k > 0$)",
        body: 'When an object is **hotter** than its surroundings ($T > T_m$), it cools down — temperature drops, so $\\frac{dT}{dt} < 0$. The minus sign in front of $k(T - T_m)$ guarantees the right direction with positive $k > 0$.\n\nRemarkably, the exact same formula covers **warming**: pull a cold object out of the freezer ($T < T_m$), then $T - T_m < 0$, and minus times minus gives $\\frac{dT}{dt} > 0$ — temperature rises toward $T_m$!',
        formula: '\\int \\frac{dT}{T - T_m} = -k\\int dt \\implies \\ln|T - T_m| = -kt + C_1 \\implies T(t) = T_m + C e^{-kt}',
      },
      {
        heading: 'A Clever Trick to Avoid Rounding Errors',
        body: 'Word problems almost always give **two** data points: one finds $C$ (or $N_0$), the second finds $k$. Students often round $k$ to something like $0.08$, and by the end the answer drifts by several degrees or minutes.\n\n**Shortcut:** instead of approximating $k$, keep the exact value of the **exponential power**!',
        bullets: [
          'If $T(5) = 70$ gives $e^{-5k} = \\frac{2}{3}$, then for $T(10)$ just square it: $e^{-10k} = (e^{-5k})^2 = \\frac{4}{9}$ — not a single logarithm needed!',
          'If a population doubles every $2$ years ($e^{2k} = 2$), immediately write $N(t) = N_0 \\cdot 2^{t/2}$ — the arithmetic becomes mental math.',
          'Sanity-check your answer: an object cannot cool below $T_m$, and the target time should sit sensibly between the known measurements.',
        ],
        callout: {
          kind: 'warning',
          text: 'If $N(0)$ is unknown and you are given two later times $t_1$ and $t_2$ (like a bacteria count at $1$ and $4$ hours), simply **divide** the second equation by the first — the unknown $N_0$ cancels immediately!',
        },
      },
    ],
    examples: applicationsExamples,
  },
];
