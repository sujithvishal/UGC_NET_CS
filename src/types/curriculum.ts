export type DiagramType =
  | 'propositional-truth'
  | 'predicate-quantifiers'
  | 'equivalence-laws'
  | 'normal-forms'
  | 'inference-rules'
  | 'set-venn'
  | 'relation-matrix'
  | 'hasse-poset'
  | 'pigeonhole-counting'
  | 'combinatorics-pascal'
  | 'bayes-tree'
  | 'group-cayley'
  | 'subgroup-cosets'
  | 'homomorphism-map'
  | 'rings-fields'
  | 'graph-types'
  | 'shortest-path'
  | 'euler-hamilton'
  | 'planar-coloring'
  | 'bipartite-matching'
  | 'tree-huffman'
  | 'tree-traversal'
  | 'mst-cutset'
  | 'kmap-boolean'
  | 'lp-graphical'
  | 'simplex-tableau'
  | 'transportation-grid'
  | 'pert-cpm'
  | 'cs-architecture'
  | 'dbms-er'
  | 'algo-complexity';

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: 'Core' | 'Moderate' | 'Exam Level';
  yearTag?: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface KeyFormula {
  label: string;
  expression: string;
  note?: string;
}

export interface TopicTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  readMinutes: number;
  diagramType: DiagramType;
  diagramCaption: string;
  diagramPreset?: string;
  concepts: {
    heading: string;
    body: string;
    points?: string[];
  }[];
  tables?: TopicTable[];
  formulas: KeyFormula[];
  examTips: string[];
  examples: WorkedExample[];
  quiz: QuizQuestion[];
}

export interface Section {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  topics: Topic[];
}

export interface Subject {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  unitLabel: string;
  description: string;
  sections: Section[];
}

export type WorkspaceMode = 'learn' | 'topic-quiz' | 'section-quiz' | 'mock-test';

export interface MockTestResult {
  id: string;
  subjectId: string;
  sectionId: string | 'full-unit';
  title: string;
  dateIso: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score: number;
  maxScore: number;
  timeTakenSeconds: number;
}

export interface UserProgress {
  completedTopics: Record<string, boolean>;
  topicQuizBest: Record<string, { score: number; total: number }>;
  sectionQuizBest: Record<string, { score: number; total: number }>;
  mockHistory: MockTestResult[];
}
