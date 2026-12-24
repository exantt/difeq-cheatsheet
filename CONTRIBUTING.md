# Contributing

Thank you for helping expand the Differential Equations Interactive Cheat Sheet! All code, identifiers, and documentation in this repository are maintained in English.

## Adding a Worked Lecture Example

Localized course data lives under `src/data/locales/<locale>/` (`en`, `tr`, and `ru`), keeping identical IDs and structure across all locales:

- `topics/` — 5 topic modules (28 topics total):
  - `basics.ts` — Classification, Family of Curves, IVP & BVP
  - `firstOrder.ts` — First-Order, First-Degree Equations
  - `higherDegree.ts` — First-Order, Higher-Degree Equations
  - `higherOrder.ts` — Second- and Higher-Order Linear Equations
  - `systemsLaplace.ts` — Systems of Linear DEs & Laplace Transform
- `examples/` — 12 lecture modules containing all 222 worked examples (`lecture01.ts` through `lecture14.ts`).

To add a new example to a topic, append a `WorkedExample` object to its exported array in each locale (`en`, `tr`, `ru`):

```ts
{
  id: 'separable-ex-2',
  source: 'diff eq 26 27 2.pdf, p. 2',
  problem: 'Solve the equation:',
  problemMath: "y' = 2xy^2",
  steps: [
    {
      title: 'Separate variables',
      math: '\\frac{dy}{y^2} = 2x\\,dx \\quad (y \\neq 0)',
      explanation: 'Move factors with $y$ to the left-hand side and factors with $x$ to the right-hand side.',
    },
    {
      title: 'Integrate both sides',
      math: '-\\frac{1}{y} = x^2 + C \\implies y = -\\frac{1}{x^2 + C}',
      explanation: 'Integrate and solve for $y$. Check the singular solution $y = 0$ separately.',
    },
  ],
  answerMath: 'y = -\\frac{1}{x^2 + C}, \\quad y = 0',
  note: 'Always check the zeros of $h(y)$ for singular solutions.',
}
```

Rules for math formatting:
- Use valid KaTeX LaTeX strings.
- Escape backslashes inside TypeScript strings (`\\frac`, `\\int`, `\\ln`).
- Inside prose fields (`explanation`, `body`, `bullets`, `algorithm`, `table.rows`), wrap inline math in `$...$`.
- Keep `source` fields as plain text (no `$...$` math delimiters).
- Double-check every sign, constant, and initial condition by substituting the final answer back into the differential equation.

Update `totalLectureExamples` on the corresponding topic in all locales if the example count changes.

## Adding Another Language

English (`en`), Turkish (`tr`), and Russian (`ru`) are already live. To add a 4th language (e.g., `de`):

1. Extend the `Locale` union type in `src/types/course.ts`.
2. Create `src/i18n/<locale>.ts` implementing `UIStrings` and register it in `src/i18n/index.ts`.
3. Mirror `src/data/locales/en/` into `src/data/locales/<locale>/` keeping all branch, topic, and example `id` values identical.
4. Add the lazy `import('./locales/<locale>')` branch in `src/data/index.ts`.

## Verification Before Opening a PR

Run a full type-check and production build:

```bash
npm run build
```

Verify visually on both desktop (`1440x900`) and mobile (`390x844`) viewports that:
- Zero console or KaTeX parse errors appear.
- Flowchart cards do not clip long LaTeX formulas horizontally.
- Interactive states (`:hover`, `:focus-visible`, `:active`) work on all controls.
