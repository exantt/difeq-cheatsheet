import type { UIStrings } from '../types/course';

export const en: UIStrings = {
  pageTitle: 'Differential Equations — Interactive Cheat Sheet',
  appTitle: 'Diff Eq — Cheat Sheet',
  appSubtitle: 'Lectures 1–14 · 28 topics',
  navHint: 'Scroll / pinch to zoom · drag to pan',
  rootNodeTitle: 'Differential Equations',
  rootNodeSubtitle: 'ODE Course · 5 branches · 28 topics · Lectures 1–14',
  searchPlaceholder: 'Search equation type...',
  searchEmpty: 'No matching topics',
  searchClearAria: 'Clear search',
  cardGeneralForm: 'General Form',
  cardExample: 'Example',
  cardOpenHint: 'Open theory',
  zoomIn: 'Zoom in (+)',
  zoomOut: 'Zoom out (−)',
  zoomReset: 'Reset zoom to 100%',
  fitToView: 'Fit all',
  zoomControlsAria: 'Zoom controls',
  languageLabel: 'Language',
  modalClose: 'Close',
  modalBackToMap: 'Back to flowchart',
  modalTocAria: 'Topic sections',
  modalAlgorithmTitle: 'Quick Solving Algorithm',
  modalTheoryTitle: 'Full Theory',
  modalExamplesTitle: 'Worked Lecture Examples',
  modalExamplesQuickJump: (count) => `Examples (${count})`,
  modalExampleLabel: 'Example',
  modalExampleOf: (shown, total) =>
    shown >= total
      ? `All ${shown} lecture ${shown === 1 ? 'example' : 'examples'}`
      : `Showing ${shown} of ${total} lecture examples`,
  modalMoreExamplesNote: (remaining) =>
    remaining > 0
      ? `Approximately ${remaining} more examples from the lecture notes will be added later.`
      : 'All examples and exercises from the lecture notes for this topic are solved above.',
  modalAnswerLabel: 'Answer',
  modalSourceLabel: 'Source',
  modalCollapseAll: 'Collapse solutions',
  modalExpandAll: 'Expand all',
  modalShowSolution: 'Show solution',
  modalHideSolution: 'Hide solution',
  modalPrevTopic: 'Previous topic',
  modalNextTopic: 'Next topic',
  modalTipLabel: 'Tip',
  modalWarningLabel: 'Warning',
  branchTopicsCount: (count) => `${count} ${count === 1 ? 'topic' : 'topics'}`,
};
