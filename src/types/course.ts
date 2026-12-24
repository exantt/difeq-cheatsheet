export type Locale = 'ru' | 'en' | 'tr';

export type BranchId =
  | 'basics'
  | 'first-order'
  | 'higher-degree'
  | 'higher-order'
  | 'systems-laplace';

export interface Branch {
  id: BranchId;
  title: string;
  subtitleEn: string;
  accentColor: string;
  lectureRange: string;
}

export interface ExampleStep {
  title: string;
  math?: string;
  explanation: string;
}

export interface WorkedExample {
  id: string;
  source: string;
  problem: string;
  problemMath: string;
  steps: ExampleStep[];
  answerMath: string;
  note?: string;
}

export interface TheoryBlock {
  heading: string;
  body: string;
  formula?: string;
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    kind: 'tip' | 'warning';
    text: string;
  };
}

export interface Topic {
  id: string;
  branchId: BranchId;
  title: string;
  titleEn: string;
  sourcePdf: string;
  totalLectureExamples: number;
  generalFormLatex: string;
  previewExampleLatex: string;
  shortHint: string;
  algorithm: string[];
  theory: TheoryBlock[];
  examples: WorkedExample[];
}

export interface CourseData {
  branches: Branch[];
  topics: Topic[];
  topicsByBranch: Record<BranchId, Topic[]>;
}

export interface UIStrings {
  pageTitle: string;
  appTitle: string;
  appSubtitle: string;
  navHint: string;
  rootNodeTitle: string;
  rootNodeSubtitle: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchClearAria: string;
  cardGeneralForm: string;
  cardExample: string;
  cardOpenHint: string;
  zoomIn: string;
  zoomOut: string;
  zoomReset: string;
  fitToView: string;
  zoomControlsAria: string;
  languageLabel: string;
  modalClose: string;
  modalBackToMap: string;
  modalTocAria: string;
  modalAlgorithmTitle: string;
  modalTheoryTitle: string;
  modalExamplesTitle: string;
  modalExamplesQuickJump: (count: number) => string;
  modalExampleLabel: string;
  modalExampleOf: (shown: number, total: number) => string;
  modalMoreExamplesNote: (remaining: number) => string;
  modalAnswerLabel: string;
  modalSourceLabel: string;
  modalCollapseAll: string;
  modalExpandAll: string;
  modalShowSolution: string;
  modalHideSolution: string;
  modalPrevTopic: string;
  modalNextTopic: string;
  modalTipLabel: string;
  modalWarningLabel: string;
  branchTopicsCount: (count: number) => string;
}
