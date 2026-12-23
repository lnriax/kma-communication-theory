import { mountCourseApp } from './vendor/platform/course-runtime/index.js';
import { el, clear, createSvgIcon } from './vendor/platform/course-runtime/dom-safe.js';
import { createCustomSelect } from './vendor/platform/course-runtime/ui-select.js';

import {
  CHAPTERS,
  CHAPTER_MAP,
  DEEP_THEORY_UNITS,
  SUBJECT_CONTENT,
  FAST_8020_CURRICULUM,
  ACTIVE_RECALL_CARDS,
  CONCEPT_FLASHCARDS,
  SOURCE_HIERARCHY,
  SUPPLEMENTARY_AI_PRACTICE
} from './data/content/subject-data.js';
import { ACADEMIC_BLUEPRINT } from './data/exams/blueprint.js';
import {
  UNIFIED_QBANK,
  SOURCES,
  BANK_MAP,
  RANDOM50_QUOTAS
} from './data/question-bank/questions.js';
import * as studioData from './data/content/comm-studio-data.js';
import * as mathSolver from './data/content/math-solver.js';
import {
  createDiagramElement,
  DIAGRAM_LABELS,
  SVG_DIAGRAM_KEYS
} from './data/plugins/diagrams.js';
import { mountCommStudio } from './data/plugins/comm-studio.js';
import { installGlobalMathObserver } from './data/plugins/math-typesetter.js';
import { mountExplanationEnhancer } from './data/plugins/explanation-enhancer.js';

const manifestResponse = await fetch(new URL('./course.manifest.json', import.meta.url));
const manifest = await manifestResponse.json();

const app = mountCourseApp({
  manifest,
  data: {
    chapters: CHAPTERS,
    chapterMap: CHAPTER_MAP,
    deepTheoryUnits: DEEP_THEORY_UNITS,
    subjectContent: SUBJECT_CONTENT,
    fast8020Curriculum: FAST_8020_CURRICULUM,
    activeRecallCards: ACTIVE_RECALL_CARDS,
    conceptFlashcards: CONCEPT_FLASHCARDS,
    sourceHierarchy: SOURCE_HIERARCHY,
    supplementaryAiPractice: SUPPLEMENTARY_AI_PRACTICE,
    blueprint: ACADEMIC_BLUEPRINT,
    unifiedQBank: UNIFIED_QBANK,
    sources: SOURCES,
    bankMap: BANK_MAP,
    random50Quotas: RANDOM50_QUOTAS
  },
  plugins: {
    createDiagramElement,
    diagramKeys: SVG_DIAGRAM_KEYS,
    diagramLabels: DIAGRAM_LABELS
  }
});

const brandSlot = document.getElementById('brandMarkSlot');
if (brandSlot) {
  clear(brandSlot);
  brandSlot.appendChild(createSvgIcon('book', 18));
}

const mobCommSlot = document.getElementById('mobCommIconSlot');
if (mobCommSlot) {
  clear(mobCommSlot);
  mobCommSlot.appendChild(createSvgIcon('edit', 18));
}

const enhancer = mountExplanationEnhancer({
  app,
  allQuestions: [...UNIFIED_QBANK, ...SUPPLEMENTARY_AI_PRACTICE],
  deepUnits: DEEP_THEORY_UNITS,
  uiHelpers: { el, clear }
});

// Mount Explanation Engine & offline LaTeX-to-MathML observer across dynamic views
installGlobalMathObserver(
  [
    document.getElementById('mainContent'),
    document.getElementById('searchResultsBody'),
    document.getElementById('contextDrawerBody')
  ],
  () => enhancer.enhanceAllVisibleExplanations()
);

mountCommStudio({
  app,
  manifest,
  studioData,
  mathSolver,
  uiHelpers: { el, clear, createSvgIcon, createCustomSelect },
  diagramsPlugin: { createDiagramElement, diagramLabels: DIAGRAM_LABELS, diagramKeys: SVG_DIAGRAM_KEYS }
});
