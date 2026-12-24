import type { WorkedExample } from '../../../../types/course';

export const laplaceBasicsExamples: WorkedExample[] = [
  {
    id: 'laplace-basics-ex-1',
    source: 'diff eq 26 27 14 (1).pdf, p. 19 (Example 1)',
    problem: 'Compute the inverse Laplace transform (completing the square):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s + 4}{s^2 + 4s + 8}\\right\\}',
    steps: [
      {
        title: 'Complete the square in the denominator',
        math: 's^2 + 4s + 8 = (s + 2)^2 + 4 = (s + 2)^2 + 2^2',
        explanation: 'We see the shift $a = -2$ and frequency $b = 2$ (complex roots in the denominator).',
      },
      {
        title: 'Split the numerator to match the cosine and sine forms',
        math: '\\frac{s + 4}{(s + 2)^2 + 2^2} = \\frac{(s + 2) + 2}{(s + 2)^2 + 2^2} = \\frac{s + 2}{(s + 2)^2 + 2^2} + \\frac{2}{(s + 2)^2 + 2^2}',
        explanation: 'Write $s + 4 = (s + 2) + 2$ so both table fractions appear directly.',
      },
      {
        title: 'Invert using the Laplace table',
        math: 'e^{-2t}\\cos 2t + e^{-2t}\\sin 2t = e^{-2t}(\\cos 2t + \\sin 2t)',
        explanation: 'Apply $\\mathcal{L}^{-1}\\{\\frac{s-a}{(s-a)^2+b^2}\\}$ and $\\mathcal{L}^{-1}\\{\\frac{b}{(s-a)^2+b^2}\\}$ with $a = -2, b = 2$.',
      },
    ],
    answerMath: 'e^{-2t}(\\cos 2t + \\sin 2t)',
  },
  {
    id: 'laplace-basics-ex-2',
    source: 'diff eq 26 27 14 (1).pdf, p. 2 (by definition)',
    problem: 'Compute the Laplace transform of $f(t) = 1$ ($t > 0$) from the definition:',
    problemMath: '\\mathcal{L}\\{1\\} = \\int_0^\\infty e^{-st}\\cdot 1\\,dt',
    steps: [
      {
        title: 'Evaluate the improper integral ($s > 0$)',
        math: '\\lim_{b\\to\\infty}\\left[-\\frac{e^{-st}}{s}\\right]_0^b = \\lim_{b\\to\\infty}\\left(-\\frac{e^{-sb}}{s} + \\frac{1}{s}\\right) = \\frac{1}{s}',
        explanation: 'For $s > 0$, the exponential $e^{-sb} \\to 0$.',
      },
    ],
    answerMath: '\\mathcal{L}\\{1\\} = \\frac{1}{s} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-3',
    source: 'diff eq 26 27 14 (1).pdf, p. 3 (Example 1 — by definition)',
    problem: 'Compute the Laplace transform of $f(t) = t$ ($t > 0$) from the definition:',
    problemMath: '\\mathcal{L}\\{t\\} = \\int_0^\\infty t e^{-st}\\,dt',
    steps: [
      {
        title: 'Integrate by parts ($s > 0$)',
        math: '\\left[-\\frac{t e^{-st}}{s}\\right]_0^\\infty + \\frac{1}{s}\\int_0^\\infty e^{-st}\\,dt = 0 + \\frac{1}{s}\\cdot\\frac{1}{s} = \\frac{1}{s^2}',
        explanation: 'For $s > 0$, the boundary term $t e^{-st} \\to 0$ at infinity.',
      },
    ],
    answerMath: '\\mathcal{L}\\{t\\} = \\frac{1}{s^2} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-4',
    source: 'diff eq 26 27 14 (1).pdf, p. 3 (Example 2 — by definition)',
    problem: 'Compute the Laplace transform of $f(t) = e^{at}$ ($t > 0$) from the definition:',
    problemMath: '\\mathcal{L}\\{e^{at}\\} = \\int_0^\\infty e^{-st} e^{at}\\,dt',
    steps: [
      {
        title: 'Combine the exponentials and integrate ($s > a$)',
        math: '\\int_0^\\infty e^{-(s-a)t}\\,dt = \\lim_{b\\to\\infty}\\left[\\frac{e^{-(s-a)t}}{-(s-a)}\\right]_0^b = \\frac{1}{s - a}',
        explanation: 'The integral converges for $s - a > 0$, i.e., $s > a$.',
      },
    ],
    answerMath: '\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-5',
    source: 'diff eq 26 27 14 (1).pdf, p. 5 (Example 1)',
    problem: 'Compute using the table and linearity:',
    problemMath: '\\mathcal{L}\\{3t^2 + 5\\cos(4t)\\}',
    steps: [
      {
        title: 'Apply linearity',
        math: '3\\cdot\\frac{2!}{s^3} + 5\\cdot\\frac{s}{s^2 + 4^2} = \\frac{6}{s^3} + \\frac{5s}{s^2 + 16}',
        explanation: 'Pull out the constants and take the table transforms ($s > 0$).',
      },
    ],
    answerMath: '\\frac{6}{s^3} + \\frac{5s}{s^2 + 16} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-6',
    source: 'diff eq 26 27 14 (1).pdf, p. 5 (Example 2)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{3e^{5t} + 2\\cos(2t)\\}',
    steps: [
      {
        title: 'Table transform',
        math: '3\\cdot\\frac{1}{s - 5} + 2\\cdot\\frac{s}{s^2 + 4}',
        explanation: 'Region of convergence: $s > 5$ (the intersection of $s > 5$ and $s > 0$).',
      },
    ],
    answerMath: '\\frac{3}{s - 5} + \\frac{2s}{s^2 + 4} \\quad (s > 5)',
  },
  {
    id: 'laplace-basics-ex-7',
    source: 'diff eq 26 27 14 (1).pdf, p. 5 (Example 3)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{5 + e^t + 3\\cos t\\}',
    steps: [
      {
        title: 'Linearity and table',
        math: '\\frac{5}{s} + \\frac{1}{s - 1} + \\frac{3s}{s^2 + 1}',
        explanation: 'Apply the table term by term ($s > 1$).',
      },
    ],
    answerMath: '\\frac{5}{s} + \\frac{1}{s - 1} + \\frac{3s}{s^2 + 1} \\quad (s > 1)',
  },
  {
    id: 'laplace-basics-ex-8',
    source: 'diff eq 26 27 14 (1).pdf, p. 6 (Example 1)',
    problem: 'Compute the transform using the first shift theorem ($n \\in \\mathbb{N}$):',
    problemMath: '\\mathcal{L}\\{x^{n-1} e^{ax}\\}',
    steps: [
      {
        title: 'Shift $s \\to s - a$',
        math: '\\mathcal{L}\\{x^{n-1}\\} = \\frac{(n - 1)!}{s^n} \\xrightarrow{\\;s \\to s - a\\;} \\frac{(n - 1)!}{(s - a)^n}',
        explanation: 'Use the property $\\mathcal{L}\\{e^{ax}f(x)\\} = F(s - a)$ ($s > a$).',
      },
    ],
    answerMath: '\\frac{(n - 1)!}{(s - a)^n} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-9',
    source: 'diff eq 26 27 14 (1).pdf, p. 6 (Example 2)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{x^3 e^{5x}\\}',
    steps: [
      {
        title: 'Shift $s \\to s - 5$',
        math: '\\mathcal{L}\\{x^3\\} = \\frac{3!}{s^4} = \\frac{6}{s^4} \\implies \\mathcal{L}\\{x^3 e^{5x}\\} = \\frac{6}{(s - 5)^4}',
        explanation: 'Special case of the formula with $n = 4, a = 5$ ($s > 5$).',
      },
    ],
    answerMath: '\\frac{6}{(s - 5)^4} \\quad (s > 5)',
  },
  {
    id: 'laplace-basics-ex-10',
    source: 'diff eq 26 27 14 (1).pdf, p. 6 (Example 3)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{e^{-x}\\cos(2x)\\}',
    steps: [
      {
        title: 'Shift $s \\to s + 1$',
        math: '\\mathcal{L}\\{\\cos 2x\\} = \\frac{s}{s^2 + 4} \\xrightarrow{\\;s \\to s + 1\\;} \\frac{s + 1}{(s + 1)^2 + 4}',
        explanation: 'Multiplying by $e^{-x}$ ($a = -1$) replaces $s$ with $s - (-1) = s + 1$.',
      },
    ],
    answerMath: '\\frac{s + 1}{(s + 1)^2 + 4} \\quad (s > -1)',
  },
  {
    id: 'laplace-basics-ex-11',
    source: 'diff eq 26 27 14 (1).pdf, p. 7 (Example 1)',
    problem: 'Compute using differentiation of the transform with respect to $s$:',
    problemMath: '\\mathcal{L}\\{x^3 \\cos x\\}',
    steps: [
      {
        title: 'Property $\\mathcal{L}\\{x^3 f(x)\\} = (-1)^3 F\'\'\'(s)$',
        math: "F(s) = \\frac{s}{s^2 + 1}, \\qquad F'(s) = \\frac{1 - s^2}{(s^2 + 1)^2}",
        explanation: 'First derivative by the quotient rule.',
      },
      {
        title: 'Second derivative $F\'\'(s)$',
        math: "F''(s) = \\frac{2s(s^2 - 3)}{(s^2 + 1)^3}",
        explanation: 'Simplify the numerator: $-2s(s^2+1) - 4s(1-s^2) = 2s^3 - 6s$.',
      },
      {
        title: 'Third derivative and minus sign',
        math: "F'''(s) = \\frac{-6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4} \\implies -F'''(s) = \\frac{6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4}",
        explanation: 'Check: $\\frac{d}{ds}[2s^3-6s](s^2+1) - 6s(2s^3-6s) = (6s^2-6)(s^2+1) - 12s^4 + 36s^2 = -6s^4 + 36s^2 - 6 = -6(s^4 - 6s^2 + 1)$.',
      },
    ],
    answerMath: '\\frac{6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-12',
    source: 'diff eq 26 27 14 (1).pdf, p. 7 (Example 2)',
    problem: 'Compute using differentiation of the transform with respect to $s$:',
    problemMath: '\\mathcal{L}\\{x^3 e^{ax}\\}',
    steps: [
      {
        title: 'Differentiate $F(s) = (s - a)^{-1}$ three times',
        math: '(-1)^3 \\frac{d^3}{ds^3}(s - a)^{-1} = -\\bigl[(-1)(-2)(-3)(s - a)^{-4}\\bigr] = \\frac{6}{(s - a)^4}',
        explanation: 'The signs $(-1)^3 \\cdot (-1)^3 = +1$ yield a positive result ($s > a$).',
      },
    ],
    answerMath: '\\frac{6}{(s - a)^4} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-13',
    source: 'diff eq 26 27 14 (1).pdf, p. 8 (Example 1)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{4\\cos(4t) - 9\\sin(4t) + 2\\cos(10t)\\}',
    steps: [
      {
        title: 'Apply the table term by term',
        math: '4\\cdot\\frac{s}{s^2 + 16} - 9\\cdot\\frac{4}{s^2 + 16} + 2\\cdot\\frac{s}{s^2 + 100} = \\frac{4s - 36}{s^2 + 16} + \\frac{2s}{s^2 + 100}',
        explanation: 'Combine the first two fractions with the common denominator $s^2 + 16$.',
      },
    ],
    answerMath: '\\frac{4s - 36}{s^2 + 16} + \\frac{2s}{s^2 + 100} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-14',
    source: 'diff eq 26 27 14 (1).pdf, p. 8 (Example 2)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{e^{3t} + \\cos(6t) - e^{3t}\\cos(6t)\\}',
    steps: [
      {
        title: 'Apply the table and the shift $s \\to s - 3$',
        math: '\\frac{1}{s - 3} + \\frac{s}{s^2 + 36} - \\frac{s - 3}{(s - 3)^2 + 36}',
        explanation: 'Region of convergence: $s > 3$.',
      },
    ],
    answerMath: '\\frac{1}{s - 3} + \\frac{s}{s^2 + 36} - \\frac{s - 3}{(s - 3)^2 + 36} \\quad (s > 3)',
  },
  {
    id: 'laplace-basics-ex-15',
    source: 'diff eq 26 27 14 (1).pdf, p. 9 (Example 1)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{6e^{-5t} + e^{3t} + 5t^3 - 9\\}',
    steps: [
      {
        title: 'Apply the table term by term',
        math: '\\frac{6}{s + 5} + \\frac{1}{s - 3} + 5\\cdot\\frac{3!}{s^4} - \\frac{9}{s} = \\frac{6}{s + 5} + \\frac{1}{s - 3} + \\frac{30}{s^4} - \\frac{9}{s}',
        explanation: 'Most restrictive convergence condition: $s > 3$.',
      },
    ],
    answerMath: '\\frac{6}{s + 5} + \\frac{1}{s - 3} + \\frac{30}{s^4} - \\frac{9}{s} \\quad (s > 3)',
  },
  {
    id: 'laplace-basics-ex-16',
    source: 'diff eq 26 27 14 (1).pdf, p. 9 (Example 2)',
    problem: 'Compute the Laplace transform (power-reduction identity for $\\sin^2 x$):',
    problemMath: '\\mathcal{L}\\{e^{7x}\\sin^2 x\\}',
    steps: [
      {
        title: 'Power-reduction identity',
        math: '\\sin^2 x = \\frac{1 - \\cos 2x}{2} \\implies \\mathcal{L}\\{\\sin^2 x\\} = \\frac{1}{2}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 4}\\right) = \\frac{2}{s(s^2 + 4)}',
        explanation: 'Then apply the shift $s \\to s - 7$.',
      },
    ],
    answerMath: '\\frac{2}{(s - 7)\\bigl((s - 7)^2 + 4\\bigr)} \\quad (s > 7)',
  },
  {
    id: 'laplace-basics-ex-17',
    source: 'diff eq 26 27 14 (1).pdf, p. 9 (Example 3)',
    problem: 'Compute the Laplace transform:',
    problemMath: '\\mathcal{L}\\{e^{2x}(3\\sin 4x - 4\\cos 4x)\\}',
    steps: [
      {
        title: 'Transform of the parentheses and shift $s \\to s - 2$',
        math: '3\\cdot\\frac{4}{(s-2)^2 + 16} - 4\\cdot\\frac{s - 2}{(s-2)^2 + 16} = \\frac{12 - 4s + 8}{(s-2)^2 + 16} = \\frac{20 - 4s}{(s - 2)^2 + 16}',
        explanation: 'Region of convergence: $s > 2$.',
      },
    ],
    answerMath: '\\frac{20 - 4s}{(s - 2)^2 + 16} \\quad (s > 2)',
  },
  {
    id: 'laplace-basics-ex-18',
    source: 'diff eq 26 27 14 (1).pdf, p. 10',
    problem: 'Compute using differentiation of the transform with respect to $s$:',
    problemMath: '\\mathcal{L}\\{x(3\\sin 2x - 2\\cos 2x)\\}',
    steps: [
      {
        title: 'Transform of the parentheses $F(s)$',
        math: 'F(s) = \\frac{6}{s^2 + 4} - \\frac{2s}{s^2 + 4} = \\frac{6 - 2s}{s^2 + 4}',
        explanation: 'Apply $\\mathcal{L}\\{x f(x)\\} = -F\'(s)$.',
      },
      {
        title: 'Compute $-F\'(s)$',
        math: "-F'(s) = -\\frac{-2(s^2 + 4) - (6 - 2s)(2s)}{(s^2 + 4)^2} = \\frac{2s^2 + 8 + 12s - 4s^2}{(s^2 + 4)^2} = \\frac{-2s^2 + 12s + 8}{(s^2 + 4)^2}",
        explanation: 'Combine like terms in the numerator ($s > 0$).',
      },
    ],
    answerMath: '\\frac{-2s^2 + 12s + 8}{(s^2 + 4)^2} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-19',
    source: 'diff eq 26 27 14 (1).pdf, p. 11',
    problem: 'Compute the transform (shift + differentiation with respect to $s$):',
    problemMath: '\\mathcal{L}\\{t \\cdot e^{2t} \\cdot \\cos 7t\\}',
    steps: [
      {
        title: 'Multiply $\\cos 7t$ by $t$',
        math: "\\mathcal{L}\\{t\\cos 7t\\} = -\\frac{d}{ds}\\!\\left(\\frac{s}{s^2 + 49}\\right) = -\\frac{(s^2 + 49) - 2s^2}{(s^2 + 49)^2} = \\frac{s^2 - 49}{(s^2 + 49)^2}",
        explanation: 'Handle the factor $t$ first.',
      },
      {
        title: 'Shift $s \\to s - 2$ (from the factor $e^{2t}$)',
        math: '\\frac{(s - 2)^2 - 49}{\\bigl((s - 2)^2 + 49\\bigr)^2} = \\frac{s^2 - 4s - 45}{(s^2 - 4s + 53)^2}',
        explanation: 'Region of convergence: $s > 2$.',
      },
    ],
    answerMath: '\\frac{(s - 2)^2 - 49}{\\bigl((s - 2)^2 + 49\\bigr)^2} \\quad (s > 2)',
  },
  {
    id: 'laplace-basics-ex-20',
    source: 'diff eq 26 27 14 (1).pdf, p. 13 (4 basic examples)',
    problem: 'Compute the four basic inverse Laplace transforms:',
    problemMath:
      '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s+1}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{s^2+9}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{2}{s^3}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{s^4}\\right\\}',
    steps: [
      {
        title: 'Read directly from the table',
        math: 'e^{-t}; \\qquad \\sin 3t; \\qquad t^2; \\qquad \\frac{3}{3!}t^3 = \\frac{1}{2}t^3',
        explanation: 'In the last fraction, multiply and divide by $3! = 6$ to match $\\frac{3!}{s^4}$.',
      },
    ],
    answerMath: 'e^{-t}; \\qquad \\sin 3t; \\qquad t^2; \\qquad \\frac{1}{2}t^3',
  },
  {
    id: 'laplace-basics-ex-21',
    source: 'diff eq 26 27 14 (1).pdf, p. 14 (Example 1)',
    problem: 'Basic inverse transforms with a shift (variable $x$):',
    problemMath:
      '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s+4}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{(s+4)^2}\\right\\}',
    steps: [
      {
        title: 'Table and shift $s \\to s + 4$',
        math: '1; \\qquad x; \\qquad e^{-4x}; \\qquad x e^{-4x}',
        explanation: 'All four results are shown directly on slide 14.',
      },
    ],
    answerMath: '1; \\qquad x; \\qquad e^{-4x}; \\qquad x e^{-4x}',
  },
  {
    id: 'laplace-basics-ex-22',
    source: 'diff eq 26 27 14 (1).pdf, p. 14 (Example 2)',
    problem: 'Compute the inverse transform:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{(s - 5)^3}\\right\\}',
    steps: [
      {
        title: 'Match to $\\frac{2!}{(s - 5)^3}$',
        math: '\\frac{3}{2!}\\,\\mathcal{L}^{-1}\\!\\left\\{\\frac{2!}{(s - 5)^3}\\right\\} = \\frac{3}{2} t^2 e^{5t}',
        explanation: 'Use the formula $\\mathcal{L}\\{t^n e^{at}\\} = \\frac{n!}{(s-a)^{n+1}}$ with $n = 2, a = 5$.',
      },
    ],
    answerMath: '\\frac{3}{2} t^2 e^{5t}',
  },
  {
    id: 'laplace-basics-ex-23',
    source: 'diff eq 26 27 14 (1).pdf, p. 14 (Example 3)',
    problem: 'Compute the inverse transform:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{3s}{(s + 1)^4}\\right\\}',
    steps: [
      {
        title: 'Isolate $(s + 1)$ in the numerator',
        math: '\\frac{3s}{(s + 1)^4} = \\frac{3(s + 1) - 3}{(s + 1)^4} = \\frac{3}{(s + 1)^3} - \\frac{3}{(s + 1)^4}',
        explanation: 'Apply the table formula to both fractions ($a = -1$).',
      },
      {
        title: 'Inverse transform',
        math: '3\\cdot\\frac{t^2}{2!}e^{-t} - 3\\cdot\\frac{t^3}{3!}e^{-t} = \\left(\\frac{3}{2}t^2 - \\frac{1}{2}t^3\\right)e^{-t}',
        explanation: 'Simplify the coefficients: $3/2$ and $3/6 = 1/2$.',
      },
    ],
    answerMath: '\\left(\\frac{3}{2}t^2 - \\frac{1}{2}t^3\\right)e^{-t}',
  },
  {
    id: 'laplace-basics-ex-24',
    source: 'diff eq 26 27 14 (1).pdf, p. 15 (parts a, b, c)',
    problem: 'Find the inverse transforms of the three functions:',
    problemMath:
      '\\text{(a) } \\frac{6}{s} - \\frac{1}{s-8} + \\frac{4}{s-3}; \\quad \\text{(b) } \\frac{19}{s+2} - \\frac{1}{3s-5} + \\frac{7}{s^5}; \\quad \\text{(c) } \\frac{6s}{s^2+25} + \\frac{3}{s^2+25}',
    steps: [
      {
        title: 'Part (a)',
        math: '6 - e^{8t} + 4e^{3t}',
        explanation: 'Every term appears directly in the table.',
      },
      {
        title: 'Part (b)',
        math: '19e^{-2t} - \\frac{1}{3}\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s - 5/3}\\right\\} + \\frac{7}{4!}t^4 = 19e^{-2t} - \\frac{1}{3}e^{5t/3} + \\frac{7}{24}t^4',
        explanation: 'Be sure to factor $3$ out of the denominator $3s - 5 = 3(s - 5/3)$!',
      },
      {
        title: 'Part (c)',
        math: '6\\cos 5t + \\frac{3}{5}\\cdot\\frac{5}{s^2 + 25} \\longrightarrow 6\\cos 5t + \\frac{3}{5}\\sin 5t',
        explanation: 'In the second term, adjust the numerator to match $b = 5$.',
      },
    ],
    answerMath:
      '\\text{(a) } 6 - e^{8t} + 4e^{3t}; \\quad \\text{(b) } 19e^{-2t} - \\frac{1}{3}e^{5t/3} + \\frac{7}{24}t^4; \\quad \\text{(c) } 6\\cos 5t + \\frac{3}{5}\\sin 5t',
  },
  {
    id: 'laplace-basics-ex-25',
    source: 'diff eq 26 27 14 (1).pdf, p. 16 (Example 1)',
    problem: 'Compute the inverse transform (completing the square):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2 + 6s + 13}\\right\\}',
    steps: [
      {
        title: 'Complete the square and adjust the numerator to $b = 2$',
        math: '\\frac{1}{(s + 3)^2 + 4} = \\frac{1}{2}\\cdot\\frac{2}{(s + 3)^2 + 2^2} \\longrightarrow \\frac{1}{2}e^{-3t}\\sin 2t',
        explanation: 'Shift $a = -3$, frequency $b = 2$.',
      },
    ],
    answerMath: '\\frac{1}{2}e^{-3t}\\sin 2t',
  },
  {
    id: 'laplace-basics-ex-26',
    source: 'diff eq 26 27 14 (1).pdf, p. 16 (Example 2 — Partial Fractions)',
    problem: 'Compute the inverse transform using partial fractions:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2 + 1)}\\right\\}',
    steps: [
      {
        title: 'Partial fraction decomposition',
        math: '\\frac{1}{s(s^2 + 1)} = \\frac{1}{s} - \\frac{s}{s^2 + 1}',
        explanation: 'Check: $\\frac{(s^2 + 1) - s^2}{s(s^2 + 1)} = \\frac{1}{s(s^2 + 1)}$.',
      },
      {
        title: 'Inverse transform',
        math: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s}\\right\\} - \\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{s^2 + 1}\\right\\} = 1 - \\cos t',
        explanation: 'Both fractions are standard table entries.',
      },
    ],
    answerMath: '1 - \\cos t',
  },
  {
    id: 'laplace-basics-ex-27',
    source: 'diff eq 26 27 14 (1).pdf, p. 17 (Example 1 — Partial Fractions)',
    problem: 'Compute the inverse transform using partial fractions:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 - 2s}\\right]',
    steps: [
      {
        title: 'Partial fraction decomposition',
        math: '\\frac{1}{s(s - 2)} = -\\frac{1/2}{s} + \\frac{1/2}{s - 2}',
        explanation: 'At $s=0 \\Rightarrow A = -1/2$; at $s=2 \\Rightarrow B = 1/2$.',
      },
    ],
    answerMath: '\\frac{1}{2}(e^{2t} - 1)',
  },
  {
    id: 'laplace-basics-ex-28',
    source: 'diff eq 26 27 14 (1).pdf, p. 17 (Example 2 — Partial Fractions)',
    problem: 'Compute the inverse transform:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 + 3s + 2}\\right]',
    steps: [
      {
        title: 'Factor the denominator and decompose',
        math: '\\frac{1}{(s + 1)(s + 2)} = \\frac{1}{s + 1} - \\frac{1}{s + 2}',
        explanation: 'Inverting each term yields exponentials.',
      },
    ],
    answerMath: 'e^{-t} - e^{-2t}',
  },
  {
    id: 'laplace-basics-ex-29',
    source: 'diff eq 26 27 14 (1).pdf, p. 18 (Example 1 — Partial Fractions)',
    problem: 'Compute the inverse transform:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{s^2 - 2s + 3}{s^3 + 3s^2}\\right]',
    steps: [
      {
        title: 'Partial fraction decomposition',
        math: '\\frac{s^2 - 2s + 3}{s^2(s + 3)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s + 3} = -\\frac{1}{s} + \\frac{1}{s^2} + \\frac{2}{s + 3}',
        explanation: 'From $s^2-2s+3 = As(s+3)+B(s+3)+Cs^2$: $s=0 \\Rightarrow B=1$; $s=-3 \\Rightarrow C=2$; coefficient of $s^2$: $A+C=1 \\Rightarrow A=-1$.',
      },
    ],
    answerMath: '-1 + t + 2e^{-3t}',
  },
  {
    id: 'laplace-basics-ex-30',
    source: 'diff eq 26 27 14 (1).pdf, p. 18 (Example 2)',
    problem: 'Compute the inverse transform:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{(s + 1)^5}\\right\\}',
    steps: [
      {
        title: 'Isolate $(s + 1)$ in the numerator',
        math: '\\frac{s}{(s + 1)^5} = \\frac{(s + 1) - 1}{(s + 1)^5} = \\frac{1}{(s + 1)^4} - \\frac{1}{(s + 1)^5}',
        explanation: 'Apply $\\mathcal{L}^{-1}\\{\\frac{1}{(s+1)^{n+1}}\\} = \\frac{t^n}{n!}e^{-t}$ for $n=3$ and $n=4$.',
      },
    ],
    answerMath: '\\left(\\frac{t^3}{6} - \\frac{t^4}{24}\\right)e^{-t}',
  },
  {
    id: 'laplace-basics-ex-31',
    source: 'diff eq 26 27 14 (1).pdf, p. 19 (Example 2)',
    problem: 'Compute the inverse transform (completing the square):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2 - 2s + 9}\\right\\}',
    steps: [
      {
        title: 'Complete the square',
        math: 's^2 - 2s + 9 = (s - 1)^2 + 8 = (s - 1)^2 + (2\\sqrt{2})^2',
        explanation: 'Shift $a = 1$, frequency $b = 2\\sqrt{2}$. Multiply and divide by $2\\sqrt{2}$.',
      },
    ],
    answerMath: '\\frac{1}{2\\sqrt{2}} e^t \\sin\\!\\left(2\\sqrt{2}\\,t\\right)',
  },
  {
    id: 'laplace-basics-ex-32',
    source: 'diff eq 26 27 14 (1).pdf, p. 21 (Convolution Theorem)',
    problem: 'Compute using the **convolution theorem**:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 - 2s}\\right]',
    steps: [
      {
        title: 'Split into a product $F(s)G(s)$',
        math: 'F(s) = \\frac{1}{s} \\Rightarrow f(t) = 1, \\qquad G(s) = \\frac{1}{s - 2} \\Rightarrow g(t) = e^{2t}',
        explanation: 'Apply the convolution $(f * g)(t) = \\int_0^t f(t - \\tau)g(\\tau)\\,d\\tau$.',
      },
      {
        title: 'Evaluate the convolution integral',
        math: '\\int_0^t 1 \\cdot e^{2\\tau}\\,d\\tau = \\left[\\frac{e^{2\\tau}}{2}\\right]_0^t = \\frac{1}{2}(e^{2t} - 1)',
        explanation: 'The answer matches partial fractions completely (p. 17)!',
      },
    ],
    answerMath: '\\frac{1}{2}(e^{2t} - 1)',
  },
  {
    id: 'laplace-basics-ex-33',
    source: 'diff eq 26 27 14 (1).pdf, p. 22 (Convolution Theorem)',
    problem: 'Compute using the convolution theorem:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2 + 2s + 2)}\\right\\}',
    steps: [
      {
        title: 'Inverse transforms of the factors',
        math: 'F(s) = \\frac{1}{s} \\Rightarrow f(t) = 1, \\qquad G(s) = \\frac{1}{(s+1)^2 + 1} \\Rightarrow g(t) = e^{-t}\\sin t',
        explanation: 'Convolution with $1$ is simply the integral from $0$ to $t$!',
      },
      {
        title: 'Evaluate the integral',
        math: '\\int_0^t e^{-\\tau}\\sin\\tau\\,d\\tau = \\left[-\\frac{e^{-\\tau}(\\sin\\tau + \\cos\\tau)}{2}\\right]_0^t = \\frac{1}{2} - \\frac{1}{2}e^{-t}(\\sin t + \\cos t)',
        explanation: 'Differentiate the antiderivative to check: $-\\frac{1}{2}[ -e^{-\\tau}(\\sin\\tau+\\cos\\tau) + e^{-\\tau}(\\cos\\tau-\\sin\\tau) ] = e^{-\\tau}\\sin\\tau$.',
      },
    ],
    answerMath: '\\frac{1}{2} - \\frac{1}{2}e^{-t}(\\cos t + \\sin t)',
  },
  {
    id: 'laplace-basics-ex-34',
    source: 'diff eq 26 27 14 (1).pdf, p. 23 (Convolution Theorem)',
    problem: 'Compute using the convolution theorem:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2(s^2 + 1)}\\right\\}',
    steps: [
      {
        title: 'Inverse transforms of the factors',
        math: 'F(s) = \\frac{1}{s^2} \\Rightarrow f(t) = t, \\qquad G(s) = \\frac{1}{s^2 + 1} \\Rightarrow g(t) = \\sin t',
        explanation: 'Write the convolution: $(f * g)(t) = \\int_0^t (t - \\tau)\\sin\\tau\\,d\\tau$.',
      },
      {
        title: 'Integrate by parts',
        math: '\\bigl[-(t - \\tau)\\cos\\tau\\bigr]_0^t - \\int_0^t \\cos\\tau\\,d\\tau = t - \\bigl[\\sin\\tau\\bigr]_0^t = t - \\sin t',
        explanation: 'Take $u = t - \\tau$, $dv = \\sin\\tau\\,d\\tau \\Rightarrow v = -\\cos\\tau$.',
      },
    ],
    answerMath: 't - \\sin t',
  },
];

export const laplaceOdeSystemsExamples: WorkedExample[] = [
  {
    id: 'laplace-ode-ex-1',
    source: 'diff eq 26 27 14 (1).pdf, p. 28',
    problem: 'Solve the initial value problem using the Laplace transform:',
    problemMath: "y'' - 6y' + 5y = 3e^{2t}, \\qquad y(0) = 2, \\quad y'(0) = 3",
    steps: [
      {
        title: 'Apply $\\mathcal{L}$ to both sides',
        math: '\\bigl(s^2 Y - 2s - 3\\bigr) - 6\\bigl(sY - 2\\bigr) + 5Y = \\frac{3}{s - 2}',
        explanation: "Substitute $y(0) = 2$ and $y'(0) = 3$ immediately.",
      },
      {
        title: 'Solve for $Y(s)$',
        math: '(s^2 - 6s + 5)Y = 2s - 9 + \\frac{3}{s - 2} = \\frac{2s^2 - 13s + 21}{s - 2}',
        explanation: 'Combine the right-hand side over a common denominator. The quadratic on the left factors as $(s-1)(s-5)$.',
      },
      {
        title: 'Partial fraction decomposition',
        math: 'Y(s) = \\frac{2s^2 - 13s + 21}{(s-1)(s-2)(s-5)} = \\frac{A}{s-1} + \\frac{B}{s-2} + \\frac{C}{s-5}',
        explanation:
          'By the *cover-up* method: at $s=1 \\Rightarrow A = \\frac{10}{(-1)(-4)} = \\frac{5}{2}$; at $s=2 \\Rightarrow B = \\frac{3}{(1)(-3)} = -1$; at $s=5 \\Rightarrow C = \\frac{6}{(4)(3)} = \\frac{1}{2}$.',
      },
      {
        title: 'Inverse Laplace transform',
        math: 'y(t) = \\mathcal{L}^{-1}\\!\\left\\{\\frac{5/2}{s-1} - \\frac{1}{s-2} + \\frac{1/2}{s-5}\\right\\} = \\frac{5}{2}e^t - e^{2t} + \\frac{1}{2}e^{5t}',
        explanation: "Check: $y(0) = \\frac{5}{2} - 1 + \\frac{1}{2} = 2$ and $y'(0) = \\frac{5}{2} - 2 + \\frac{5}{2} = 3$ — verified!",
      },
    ],
    answerMath: 'y(t) = \\frac{5}{2}e^t - e^{2t} + \\frac{1}{2}e^{5t}',
  },
  {
    id: 'laplace-ode-ex-2',
    source: 'diff eq 26 27 14 (1).pdf, p. 24',
    problem: 'Solve the initial value problem using the Laplace transform:',
    problemMath: "y'' + 4y = 0, \\qquad y(0) = a, \\quad y'(0) = b",
    steps: [
      {
        title: 'Apply $\\mathcal{L}$',
        math: '(s^2 Y - as - b) + 4Y = 0 \\implies Y(s) = \\frac{as + b}{s^2 + 4} = a\\frac{s}{s^2 + 2^2} + \\frac{b}{2}\\frac{2}{s^2 + 2^2}',
        explanation: 'Split immediately into cosine and sine terms of frequency $2$.',
      },
      {
        title: 'Inverse transform',
        math: 'y(t) = a\\cos 2t + \\frac{b}{2}\\sin 2t',
        explanation: 'Check: $y(0) = a$, $y\'(0) = b$.',
      },
    ],
    answerMath: 'y(t) = a\\cos 2t + \\frac{b}{2}\\sin 2t',
  },
  {
    id: 'laplace-ode-ex-3',
    source: 'diff eq 26 27 14 (1).pdf, p. 25',
    problem: 'Solve the initial value problem using the Laplace transform (variable $x$):',
    problemMath: "y' + y = x, \\qquad y(0) = 1",
    steps: [
      {
        title: 'Apply $\\mathcal{L}$ and solve for $Y(s)$',
        math: '(sY - 1) + Y = \\frac{1}{s^2} \\implies (s + 1)Y = 1 + \\frac{1}{s^2} = \\frac{s^2 + 1}{s^2}',
        explanation: 'Divide by $s + 1$ and decompose into partial fractions:',
      },
      {
        title: 'Partial fractions and inverse transform',
        math: 'Y(s) = \\frac{1}{s + 1} + \\frac{1}{s^2(s + 1)} = \\frac{1}{s^2} - \\frac{1}{s} + \\frac{2}{s + 1}',
        explanation: 'Check: $\\frac{(s+1) - s(s+1) + 2s^2}{s^2(s+1)} = \\frac{s^2 + 1}{s^2(s+1)}$. Take $\\mathcal{L}^{-1}$.',
      },
    ],
    answerMath: 'y(x) = x - 1 + 2e^{-x}',
  },
  {
    id: 'laplace-ode-ex-4',
    source: 'diff eq 26 27 14 (1).pdf, p. 26',
    problem: 'Solve the initial value problem using the Laplace transform:',
    problemMath: "y'' + 4y' - 5y = 0, \\qquad y(0) = 1, \\quad y'(0) = 0",
    steps: [
      {
        title: 'Apply $\\mathcal{L}$',
        math: '(s^2 Y - s) + 4(sY - 1) - 5Y = 0 \\implies Y(s) = \\frac{s + 4}{(s - 1)(s + 5)}',
        explanation: 'Decompose into partial fractions using the cover-up method.',
      },
      {
        title: 'Partial fractions and $\\mathcal{L}^{-1}$',
        math: 'Y(s) = \\frac{5/6}{s - 1} + \\frac{1/6}{s + 5} \\implies y(t) = \\frac{5}{6}e^t + \\frac{1}{6}e^{-5t}',
        explanation: 'Check: $y(0) = \\frac{5}{6} + \\frac{1}{6} = 1$, $y\'(0) = \\frac{5}{6} - \\frac{5}{6} = 0$.',
      },
    ],
    answerMath: 'y(t) = \\frac{5}{6}e^t + \\frac{1}{6}e^{-5t}',
  },
  {
    id: 'laplace-ode-ex-5',
    source: 'diff eq 26 27 14 (1).pdf, p. 27',
    problem: 'Solve the initial value problem using the Laplace transform:',
    problemMath: '\\frac{dy}{dt} - 2y = e^{5t}, \\qquad y(0) = 3',
    steps: [
      {
        title: 'Apply $\\mathcal{L}$',
        math: '(sY - 3) - 2Y = \\frac{1}{s - 5} \\implies Y(s) = \\frac{3}{s - 2} + \\frac{1}{(s - 2)(s - 5)}',
        explanation: 'Decompose $\\frac{1}{(s-2)(s-5)} = -\\frac{1/3}{s-2} + \\frac{1/3}{s-5}$.',
      },
      {
        title: 'Simplify and take $\\mathcal{L}^{-1}$',
        math: 'Y(s) = \\frac{8/3}{s - 2} + \\frac{1/3}{s - 5} \\implies y(t) = \\frac{8}{3}e^{2t} + \\frac{1}{3}e^{5t}',
        explanation: 'Check: $y(0) = \\frac{8}{3} + \\frac{1}{3} = 3$.',
      },
    ],
    answerMath: 'y(t) = \\frac{8}{3}e^{2t} + \\frac{1}{3}e^{5t}',
  },
  {
    id: 'laplace-ode-ex-6',
    source: 'diff eq 26 27 14 (1).pdf, p. 29 (system of DEs)',
    problem: 'Solve the system using the Laplace transform:',
    problemMath:
      '\\begin{cases} x\' - 6x + 3y = 8e^t \\\\ y\' - 2x - y = 4e^t \\end{cases}, \\qquad x(0) = -1, \\quad y(0) = 0',
    steps: [
      {
        title: 'Transform to $X(s), Y(s)$',
        math: '\\begin{cases} (s - 6)X + 3Y = -1 + \\frac{8}{s - 1} = \\frac{9 - s}{s - 1} \\\\ -2X + (s - 1)Y = \\frac{4}{s - 1} \\end{cases}',
        explanation: 'System determinant: $\\Delta = (s - 6)(s - 1) + 6 = s^2 - 7s + 12 = (s - 3)(s - 4)$.',
      },
      {
        title: 'Find $X(s)$',
        math: 'X(s) = \\frac{-s^2 + 10s - 21}{(s-1)(s-3)(s-4)} = \\frac{-(s-3)(s-7)}{(s-1)(s-3)(s-4)} = \\frac{7 - s}{(s-1)(s-4)} = -\\frac{2}{s - 1} + \\frac{1}{s - 4}',
        explanation: 'The factor $(s - 3)$ cancels nicely!',
      },
      {
        title: 'Find $Y(s)$ and invert',
        math: '(s - 1)Y = \\frac{4}{s - 1} + \\frac{2(7 - s)}{(s - 1)(s - 4)} = \\frac{2}{s - 4} \\implies Y(s) = \\frac{2}{(s-1)(s-4)} = -\\frac{2/3}{s - 1} + \\frac{2/3}{s - 4}',
        explanation: 'Apply $\\mathcal{L}^{-1}$ to $X(s)$ and $Y(s)$.',
      },
    ],
    answerMath: 'x(t) = -2e^t + e^{4t}, \\qquad y(t) = -\\frac{2}{3}e^t + \\frac{2}{3}e^{4t}',
  },
  {
    id: 'laplace-ode-ex-7',
    source: 'diff eq 26 27 14 (1).pdf, p. 31 (system of DEs)',
    problem: 'Solve the system using the Laplace transform:',
    problemMath:
      '\\begin{cases} x\' + y = 3e^{2t} \\\\ y\' + x = 0 \\end{cases}, \\qquad x(0) = 2, \\quad y(0) = 0',
    steps: [
      {
        title: 'Transform to Laplace domain',
        math: '\\begin{cases} (sX - 2) + Y = \\frac{3}{s - 2} \\\\ X + sY = 0 \\end{cases} \\implies Y = -\\frac{X}{s}',
        explanation: 'Substitute $Y = -X/s$ into the first equation.',
      },
      {
        title: 'Solve for $X(s)$ and $Y(s)$',
        math: '\\frac{s^2 - 1}{s}X = \\frac{2s - 1}{s - 2} \\implies X(s) = \\frac{s(2s - 1)}{(s - 2)(s - 1)(s + 1)}, \\quad Y(s) = -\\frac{2s - 1}{(s - 2)(s - 1)(s + 1)}',
        explanation: 'Decompose into partial fractions using the cover-up method:',
      },
      {
        title: 'Partial fractions and $\\mathcal{L}^{-1}$',
        math: 'X(s) = \\frac{2}{s - 2} - \\frac{1/2}{s - 1} + \\frac{1/2}{s + 1}, \\qquad Y(s) = -\\frac{1}{s - 2} + \\frac{1/2}{s - 1} + \\frac{1/2}{s + 1}',
        explanation: 'Check at $t = 0$: $x(0) = 2 - \\frac{1}{2} + \\frac{1}{2} = 2$, $y(0) = -1 + \\frac{1}{2} + \\frac{1}{2} = 0$.',
      },
    ],
    answerMath:
      'x(t) = 2e^{2t} - \\frac{1}{2}e^t + \\frac{1}{2}e^{-t}, \\qquad y(t) = -e^{2t} + \\frac{1}{2}e^t + \\frac{1}{2}e^{-t}',
  },
  {
    id: 'laplace-ode-ex-8',
    source: 'diff eq 26 27 14 (1).pdf, p. 32 (system of DEs)',
    problem: 'Solve the system using the Laplace transform:',
    problemMath:
      '\\begin{cases} x\' - 2y = 0 \\\\ y\' + x - 3y = 2 \\end{cases}, \\qquad x(0) = 3, \\quad y(0) = 0',
    steps: [
      {
        title: 'Transform to Laplace domain',
        math: '\\begin{cases} sX - 3 - 2Y = 0 \\implies X = \\frac{3 + 2Y}{s} \\\\ sY + X - 3Y = \\frac{2}{s} \\end{cases}',
        explanation: 'Substitute $X(s)$ into the second equation.',
      },
      {
        title: 'Find $Y(s)$',
        math: '\\left(s - 3 + \\frac{2}{s}\\right)Y = -\\frac{1}{s} \\implies Y(s) = \\frac{-1}{(s - 1)(s - 2)} = \\frac{1}{s - 1} - \\frac{1}{s - 2}',
        explanation: 'The inverse transform gives $y(t) = e^t - e^{2t}$.',
      },
      {
        title: 'Find $X(s)$ and invert',
        math: 'X(s) = \\frac{3}{s} + \\frac{2}{s(s-1)} - \\frac{2}{s(s-2)} = \\frac{2}{s} + \\frac{2}{s - 1} - \\frac{1}{s - 2}',
        explanation: 'The inverse transform gives $x(t) = 2 + 2e^t - e^{2t}$. Check: $x(0)=3$, $y(0)=0$, $x\'-2y=0$, $y\'+x-3y=2$!',
      },
    ],
    answerMath: 'x(t) = 2 + 2e^t - e^{2t}, \\qquad y(t) = e^t - e^{2t}',
  },
];
