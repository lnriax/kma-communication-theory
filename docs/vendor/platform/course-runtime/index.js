/**
 * EDU WEB STUDIO V2 — Generic 6-Space Course Runtime Bootstrap (`mountCourseApp`)
 * Strictly decoupled from any subject content, question bank, or blueprint.
 */

import { computeAcademicBreakdown } from './academic-engine.js';
import { clear, createSvgIcon, el, formattedSpan } from './dom-safe.js';
import {
  computeExamCodeCapacity,
  generateCustomQuestionSet,
  generateMatrixExamCode
} from './exam-generator.js';
import { computeUnifiedQBankStats, filterQuestions } from './qbank-engine.js';
import {
  appendStudyHistoryEntry,
  buildBackupPayload,
  buildFlashcardDeck,
  buildMixedPracticeSet,
  validateBackupPayload
} from './study-modes-engine.js';
import {
  createCourseStorageKeys,
  migrateLegacyStorageIfNeeded
} from '../storage-namespace/namespace.js';
import { renderFast8020View } from './views-8020.js';
import { renderExamSpaceView } from './views-exam.js';
import { renderLearnView } from './views-learn.js';
import { renderLibraryView } from './views-library.js';
import { renderOverviewView } from './views-overview.js';
import { renderActiveQuizView, renderPracticeHubView } from './views-practice.js';
import { closeAllCustomSelects } from './ui-select.js';

function stripTags(str) {
  return String(str || '').replace(/<\/?(?:sub|sup|u)>/gi, '');
}

function formatTime(sec) {
  const clamped = Math.max(0, Math.floor(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Mount the full 6-space Learning & Exam Platform onto the DOM using a validated
 * V2 Course Manifest, course academic datasets, and optional plugins (e.g. SVG diagrams).
 */
export function mountCourseApp({ manifest, data, plugins = {} }) {
  const courseId = manifest?.courseId || 'edu-course';
  const SUBJECT_CONTENT = data.subjectContent;
  const DEEP_THEORY_UNITS = data.deepTheoryUnits || {};
  const FAST_8020_CURRICULUM = data.fast8020Curriculum || { title: 'Học nhanh 80/20', disclaimer: '', coreTopics: [] };
  const ACTIVE_RECALL_CARDS = data.activeRecallCards || [];
  const CONCEPT_FLASHCARDS = data.conceptFlashcards || [];
  const SOURCE_HIERARCHY = data.sourceHierarchy || [];
  const SUPPLEMENTARY_AI_PRACTICE = data.supplementaryAiPractice || [];
  const ACADEMIC_BLUEPRINT = data.blueprint;
  const UNIFIED_QBANK = data.unifiedQBank || [];
  const CHAPTERS = data.chapters || SUBJECT_CONTENT.chapters || [];
  const CHAPTER_MAP = data.chapterMap || Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
  const SOURCES = data.sources || [];
  const BANK_MAP = data.bankMap || {};
  const RANDOM50_QUOTAS = data.random50Quotas || {};

  const createDiagramElement = typeof plugins.createDiagramElement === 'function' ? plugins.createDiagramElement : null;
  const diagramKeys = Array.isArray(plugins.diagramKeys) ? plugins.diagramKeys : [];
  const diagramLabels = plugins.diagramLabels || {};

  const defaultUnitId = SUBJECT_CONTENT.learningUnits?.[0]?.unitId || Object.keys(DEEP_THEORY_UNITS)[0] || '';
  const LEGACY_DURATION_SEC = (manifest?.examConfig?.legacyDurationMinutes || 45) * 60;
  const BLUEPRINT_DURATION_SEC = (ACADEMIC_BLUEPRINT?.durationMinutes || manifest?.examConfig?.officialDurationMinutes || 60) * 60;
  const codePrefix = manifest?.examConfig?.codePrefix || ACADEMIC_BLUEPRINT?.codePrefix || 'EXAM';
  const allowLegacyBackup = Boolean(manifest?.storage?.legacyMigration?.allowLegacyUnscopedBackup);
  const acceptedLegacySchemas = Array.isArray(manifest?.storage?.legacyMigration?.acceptedLegacySchemas)
    ? manifest.storage.legacyMigration.acceptedLegacySchemas
    : [];

  const courseConfig = {
    courseId,
    title: manifest?.title || SUBJECT_CONTENT.title || courseId,
    shortTitle: manifest?.shortTitle || courseId,
    subtitle: manifest?.subtitle || '',
    overviewTitle: manifest?.overviewTitle || null,
    overviewSubtitle: manifest?.overviewSubtitle || null,
    features: manifest?.features || {},
    examConfig: manifest?.examConfig || {},
    cloGroupLabels: manifest?.examConfig?.cloGroupLabels || null,
    sourceLabels: manifest?.examConfig?.sourceLabels || null,
    blueprint: ACADEMIC_BLUEPRINT
  };

  // Run one-time non-destructive legacy key migration & derive isolated course storage keys
  migrateLegacyStorageIfNeeded(manifest);
  const storageKeys = createCourseStorageKeys(manifest);

  const UNIFIED_MAP = Object.fromEntries(UNIFIED_QBANK.map((q) => [q.id, q]));
  const UNIFIED_STATS = computeUnifiedQBankStats(UNIFIED_QBANK, ACADEMIC_BLUEPRINT);
  const V3_CAPACITY = computeExamCodeCapacity(UNIFIED_QBANK, ACADEMIC_BLUEPRINT, { poolMode: 'v3_full' });
  const BASELINE_CAPACITY = computeExamCodeCapacity(UNIFIED_QBANK, ACADEMIC_BLUEPRINT, { poolMode: 'baseline_94' });

  function defaultSavedState() {
    return {
      scores: {},
      wrongIds: [],
      flaggedIds: [],
      completedUnits: [],
      completed8020Ids: [],
      questionStats: {},
      flashcardMastery: {},
      recallRatings: {},
      examCodeHistory: [],
      guidedStepMap: {},
      studyHistory: [],
      bookmarks: [],
      unitNotes: {},
      lastVisitedUnitId: defaultUnitId,
      focused8020StepMap: {}
    };
  }

  function loadSavedProgress() {
    const base = defaultSavedState();
    try {
      const raw = localStorage.getItem(storageKeys.progress);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        return {
          scores: parsed.scores && typeof parsed.scores === 'object' ? parsed.scores : {},
          wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
          flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
          completedUnits: Array.isArray(parsed.completedUnits) ? parsed.completedUnits : [],
          completed8020Ids: Array.isArray(parsed.completed8020Ids) ? parsed.completed8020Ids : [],
          questionStats: parsed.questionStats && typeof parsed.questionStats === 'object' ? parsed.questionStats : {},
          flashcardMastery: parsed.flashcardMastery && typeof parsed.flashcardMastery === 'object' ? parsed.flashcardMastery : {},
          recallRatings: parsed.recallRatings && typeof parsed.recallRatings === 'object' ? parsed.recallRatings : {},
          examCodeHistory: Array.isArray(parsed.examCodeHistory) ? parsed.examCodeHistory : [],
          guidedStepMap: parsed.guidedStepMap && typeof parsed.guidedStepMap === 'object' ? parsed.guidedStepMap : {},
          studyHistory: Array.isArray(parsed.studyHistory) ? parsed.studyHistory : [],
          bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
          unitNotes: parsed.unitNotes && typeof parsed.unitNotes === 'object' ? parsed.unitNotes : {},
          lastVisitedUnitId: typeof parsed.lastVisitedUnitId === 'string' && DEEP_THEORY_UNITS[parsed.lastVisitedUnitId]
            ? parsed.lastVisitedUnitId
            : defaultUnitId,
          focused8020StepMap: parsed.focused8020StepMap && typeof parsed.focused8020StepMap === 'object' ? parsed.focused8020StepMap : {}
        };
      }
    } catch {
      // Recover cleanly on corrupted localStorage
    }
    return base;
  }

  function writeSavedProgress(saved) {
    try {
      localStorage.setItem(storageKeys.progress, JSON.stringify(saved));
    } catch {
      // Ignore quota errors
    }
  }

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(storageKeys.activeSession);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0 && !parsed.submitted) {
        return parsed;
      }
    } catch {
      // Ignore invalid JSON
    }
    return null;
  }

  function saveActiveSession(st) {
    try {
      if (!st.items.length || st.submitted) {
        localStorage.removeItem(storageKeys.activeSession);
        return;
      }
      localStorage.setItem(
        storageKeys.activeSession,
        JSON.stringify({
          sourceId: st.sourceId,
          sessionTitle: st.sessionTitle,
          mode: st.mode,
          layout: st.layout,
          isBlueprintExam: Boolean(st.isBlueprintExam),
          isSupplementaryAi: Boolean(st.isSupplementaryAi),
          isGuidedPractice: Boolean(st.isGuidedPractice),
          examCodeMeta: st.examCodeMeta || null,
          selectedChapters: [...st.selectedChapters],
          statusFilter: st.statusFilter,
          items: st.items,
          currentIdx: st.currentIdx,
          answers: st.answers,
          startedWallMs: st.startedWallMs,
          durationSec: st.durationSec
        })
      );
    } catch {
      // Ignore quota errors
    }
  }

  function clearActiveSessionStorage() {
    try {
      localStorage.removeItem(storageKeys.activeSession);
    } catch {
      // Ignore
    }
  }

  const initialSaved = loadSavedProgress();

  const state = {
    dest: 'overview',
    practiceSubView: 'hub',
    studyModeTab: 'goals',
    examTab: 'setup',
    libraryTab: 'glossary',
    blueprintPoolLens: 'v3_full',
    learnDepth: 'essential',
    activeUnitId: initialSaved.lastVisitedUnitId || defaultUnitId,
    guidedLearningActive: false,
    guidedStepMap: initialSaved.guidedStepMap || {},
    learnTocCollapsed: false,
    focused8020: {
      topicId: FAST_8020_CURRICULUM.coreTopics?.[0]?.id || '',
      step: 0,
      selectedOptIdx: null
    },
    recallUnitFilter: 'all',
    recallIndex: 0,
    recallRevealed: false,
    flashcardDeckType: 'concepts',
    flashcardUnitFilter: 'all',
    flashcardDueOnly: false,
    flashcardIndex: 0,
    flashcardFlipped: false,
    blueprintFilter: {
      query: '',
      cloGroup: 'all',
      coverageFilter: 'all',
      sortBy: 'matrix',
      expandedEntryIds: [],
      restoreSearchFocus: false
    },
    glossaryFilter: '',
    mode: 'practice',
    layout: 'single',
    sourceId: 'all',
    isBlueprintExam: false,
    isSupplementaryAi: false,
    isGuidedPractice: false,
    examCodeMeta: null,
    selectedChapters: new Set(CHAPTERS.map((c) => c.id)),
    selectedDifficulties: new Set(),
    statusFilter: 'all',
    sessionTitle: '',
    unifiedQBank: UNIFIED_QBANK,
    baseItems: [],
    items: [],
    currentIdx: 0,
    answers: {},
    hintOpenMap: {},
    submitted: false,
    startedWallMs: null,
    durationSec: LEGACY_DURATION_SEC,
    timerSeconds: LEGACY_DURATION_SEC,
    timerInterval: null,
    saved: initialSaved,
    theme: 'light',
    fontScale: 'md',
    readingWidth: 'wide',
    collapsedChapters: new Set()
  };

  try {
    const storedTheme = localStorage.getItem(storageKeys.theme);
    if (storedTheme === 'light' || storedTheme === 'dark') state.theme = storedTheme;
    const storedFont = localStorage.getItem(storageKeys.fontScale);
    if (storedFont === 'sm' || storedFont === 'md' || storedFont === 'lg') state.fontScale = storedFont;
    const storedDepth = localStorage.getItem(storageKeys.learnDepth);
    if (storedDepth === 'essential' || storedDepth === 'standard' || storedDepth === 'advanced') {
      state.learnDepth = storedDepth;
    }
    const storedWidth = localStorage.getItem(storageKeys.readingWidth);
    if (storedWidth === 'narrow' || storedWidth === 'standard' || storedWidth === 'wide' || storedWidth === 'full') {
      state.readingWidth = storedWidth;
    }
    const storedCollapsed = localStorage.getItem(storageKeys.collapsedChapters);
    if (storedCollapsed) {
      const parsed = JSON.parse(storedCollapsed);
      if (Array.isArray(parsed)) state.collapsedChapters = new Set(parsed.filter((x) => typeof x === 'string'));
    }
  } catch {
    // Default UI preferences
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem(storageKeys.theme, state.theme);
    } catch {
      // Ignore
    }
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      clear(btn);
      btn.appendChild(createSvgIcon(state.theme === 'dark' ? 'sun' : 'moon', 16));
      btn.appendChild(el('span', { text: state.theme === 'dark' ? 'Nền sáng' : 'Nền tối' }));
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối');
    }
  }

  function applyFontScale(scale) {
    state.fontScale = ['sm', 'md', 'lg'].includes(scale) ? scale : 'md';
    document.documentElement.setAttribute('data-font-scale', state.fontScale);
    try {
      localStorage.setItem(storageKeys.fontScale, state.fontScale);
    } catch {
      // Ignore
    }
  }

  function applyReadingWidth(width) {
    state.readingWidth = ['narrow', 'standard', 'wide', 'full'].includes(width) ? width : 'wide';
    document.documentElement.setAttribute('data-reading-width', state.readingWidth);
    try {
      localStorage.setItem(storageKeys.readingWidth, state.readingWidth);
    } catch {
      // Ignore
    }
    const main = document.getElementById('mainContent');
    if (main) {
      main.classList.toggle('is-learn-wide-shell', state.dest === 'learn');
      main.classList.toggle('is-learn-full', state.dest === 'learn' && state.readingWidth === 'full');
    }
  }

  function ensureUnitChapterExpanded(unitId) {
    const unit = SUBJECT_CONTENT.learningUnits.find((u) => u.unitId === unitId);
    if (unit && state.collapsedChapters.has(unit.chapterId)) {
      state.collapsedChapters.delete(unit.chapterId);
      try {
        localStorage.setItem(storageKeys.collapsedChapters, JSON.stringify([...state.collapsedChapters]));
      } catch {
        // Ignore
      }
    }
  }

  let toastTimeout = null;
  function showToast(msg, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    document.getElementById('toastMsg').textContent = msg;
    document.getElementById('toastIcon').className = `toast-icon ${type === 'success' ? 'is-success' : type === 'warn' ? 'is-warn' : 'is-info'}`;
    toast.classList.remove('is-hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.add('is-hidden'), 3000);
  }

  let lastFocused = null;
  function isModalOpen() {
    return !document.getElementById('customModal').classList.contains('is-hidden');
  }
  function isSearchOpen() {
    return !document.getElementById('searchModal').classList.contains('is-hidden');
  }
  function isCleanExamRunning() {
    return (
      (state.dest === 'exam' || state.dest === 'practice') &&
      state.practiceSubView === 'active' &&
      state.mode === 'exam' &&
      !state.submitted
    );
  }

  function openModal(titleText, messageNodes, actionButtons) {
    lastFocused = document.activeElement;
    document.getElementById('modalTitle').textContent = titleText;
    const msgEl = document.getElementById('modalMessage');
    clear(msgEl);
    const nodes = Array.isArray(messageNodes) ? messageNodes : [messageNodes];
    for (const n of nodes) msgEl.appendChild(typeof n === 'string' ? document.createTextNode(n) : n);
    const actionsEl = document.getElementById('modalActions');
    clear(actionsEl);
    for (const b of actionButtons) actionsEl.appendChild(b);
    document.getElementById('customModal').classList.remove('is-hidden');
    actionsEl.querySelector('button')?.focus();
  }

  function closeModal() {
    const modal = document.getElementById('customModal');
    if (modal.classList.contains('is-hidden')) return;
    modal.classList.add('is-hidden');
    lastFocused?.focus?.();
    lastFocused = null;
  }

  function closeChapterDrawer() {
    document.getElementById('mobileChapterDrawer')?.classList.add('is-hidden');
  }
  function openChapterDrawer() {
    document.getElementById('mobileChapterDrawer')?.classList.remove('is-hidden');
  }
  function closeContextDrawer() {
    document.getElementById('contextDrawer')?.classList.add('is-hidden');
  }
  function openContextDrawer() {
    document.getElementById('contextDrawer')?.classList.remove('is-hidden');
  }
  function closeMobilePalette() {
    document.getElementById('mobilePaletteDrawer')?.classList.add('is-hidden');
    document.getElementById('examPaletteToggleBtn')?.setAttribute('aria-expanded', 'false');
  }
  function toggleMobilePalette() {
    const d = document.getElementById('mobilePaletteDrawer');
    const open = d.classList.contains('is-hidden');
    d.classList.toggle('is-hidden', !open);
    document.getElementById('examPaletteToggleBtn')?.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function openSearchModal() {
    if (isCleanExamRunning()) {
      showToast('Chế độ Thi tập trung đang khóa tìm kiếm để bảo đảm tính trung thực.', 'warn');
      return;
    }
    lastFocused = document.activeElement;
    document.getElementById('searchModal').classList.remove('is-hidden');
    const input = document.getElementById('globalSearchInput');
    renderSearchResults(input.value.trim());
    input.focus();
  }

  function closeSearchModal() {
    const modal = document.getElementById('searchModal');
    if (modal.classList.contains('is-hidden')) return;
    modal.classList.add('is-hidden');
    clear(document.getElementById('searchResultsBody'));
    lastFocused?.focus?.();
    lastFocused = null;
  }

  function computeRemainingSeconds() {
    if (!state.startedWallMs) return state.durationSec;
    const elapsed = Math.floor((Date.now() - state.startedWallMs) / 1000);
    return Math.max(0, state.durationSec - elapsed);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateChromeForState() {
    const activeExamRunning = isCleanExamRunning();
    document.body.classList.toggle('is-exam-active', activeExamRunning);
    document.getElementById('topbarExam').classList.toggle('is-hidden', !activeExamRunning);

    if (activeExamRunning) {
      document.getElementById('examBarTitle').textContent = state.sessionTitle;
      document.getElementById('examBarProgress').textContent = `${Object.keys(state.answers).length}/${state.items.length} câu`;
      clear(document.getElementById('searchResultsBody'));
    }

    document.querySelectorAll('[data-dest]').forEach((btn) => {
      const active = btn.getAttribute('data-dest') === state.dest;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function updateTimerUI() {
    const node = document.getElementById('quizTimerDisplay');
    const pill = document.getElementById('examTimerPill');
    if (node) node.textContent = formatTime(state.timerSeconds);
    if (pill) pill.classList.toggle('is-urgent', state.timerSeconds <= 180);
  }

  function startTimer(sec = LEGACY_DURATION_SEC, existingStartedWallMs = null) {
    stopTimer();
    state.durationSec = sec;
    state.startedWallMs = existingStartedWallMs || Date.now();
    state.timerSeconds = computeRemainingSeconds();
    updateTimerUI();

    if (state.timerSeconds <= 0 && !state.submitted) {
      submitExam(true);
      return;
    }

    state.timerInterval = setInterval(() => {
      state.timerSeconds = computeRemainingSeconds();
      updateTimerUI();
      if (state.timerSeconds <= 0) {
        stopTimer();
        if (!state.submitted) {
          const mins = Math.round((state.durationSec || LEGACY_DURATION_SEC) / 60);
          showToast(`Hết ${mins} phút! Hệ thống tự động nộp bài.`, 'warn');
          submitExam(true);
        }
      }
    }, 1000);
  }

  function renderCurrentDestination() {
    closeAllCustomSelects();
    closeChapterDrawer();
    closeContextDrawer();
    closeMobilePalette();
    const main = document.getElementById('mainContent');
    main.classList.toggle('is-learn-wide-shell', state.dest === 'learn');
    main.classList.toggle('is-learn-full', state.dest === 'learn' && state.readingWidth === 'full');
    updateChromeForState();

    if (state.dest === 'overview') {
      stopTimer();
      renderOverviewView({
        main,
        content: SUBJECT_CONTENT,
        deepUnits: DEEP_THEORY_UNITS,
        curriculum8020: FAST_8020_CURRICULUM,
        blueprint: ACADEMIC_BLUEPRINT,
        qbank: UNIFIED_QBANK,
        conceptCardCount: CONCEPT_FLASHCARDS.length,
        courseConfig,
        activeSaved: loadActiveSession(),
        saved: state.saved,
        formatTime,
        onResumeSession: () => {
          const saved = loadActiveSession();
          if (saved) resumeSavedActiveSession(saved);
        },
        onDiscardSession: () => {
          clearActiveSessionStorage();
          renderCurrentDestination();
          showToast('Đã hủy phiên làm bài dở.', 'info');
        },
        onOpenLearn: (unitId, guided = false) => {
          state.guidedLearningActive = Boolean(guided);
          navigateTo('learn', { unitId });
        },
        onOpenFast8020: () => navigateTo('fast8020'),
        onOpenPracticeTab: (tab) => navigateTo('practice', { practiceSubView: 'hub', studyModeTab: tab }),
        onStartUnitPractice: (unitId) => startUnitPractice(unitId),
        onStartGuidedUnitPractice: (unitId) => startUnitPractice(unitId, true),
        onOpenExamSetup: () => navigateTo('exam', { practiceSubView: 'hub', examTab: 'setup' })
      });
      return;
    }

    if (state.dest === 'learn') {
      stopTimer();
      state.saved.lastVisitedUnitId = state.activeUnitId;
      writeSavedProgress(state.saved);

      renderLearnView({
        main,
        drawerBody: document.getElementById('mobileChapterDrawerBody'),
        contextDrawerBody: document.getElementById('contextDrawerBody'),
        state,
        content: SUBJECT_CONTENT,
        deepUnits: DEEP_THEORY_UNITS,
        qbank: UNIFIED_QBANK,
        coverageRows: UNIFIED_STATS.cloRows,
        createDiagramElement,
        onSelectDepth: (depth) => {
          state.learnDepth = ['essential', 'standard', 'advanced'].includes(depth) ? depth : 'essential';
          try {
            localStorage.setItem(storageKeys.learnDepth, state.learnDepth);
          } catch {
            // Ignore
          }
          renderCurrentDestination();
        },
        onToggleChapterAccordion: (chapterId) => {
          if (state.collapsedChapters.has(chapterId)) state.collapsedChapters.delete(chapterId);
          else state.collapsedChapters.add(chapterId);
          try {
            localStorage.setItem(storageKeys.collapsedChapters, JSON.stringify([...state.collapsedChapters]));
          } catch {
            // Ignore
          }
          return state.collapsedChapters.has(chapterId);
        },
        onSelectUnit: (unitId) => {
          state.activeUnitId = unitId;
          state.saved.lastVisitedUnitId = unitId;
          ensureUnitChapterExpanded(unitId);
          writeSavedProgress(state.saved);
          renderCurrentDestination();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        onToggleToc: () => {
          state.learnTocCollapsed = !state.learnTocCollapsed;
          renderCurrentDestination();
        },
        onOpenChapterDrawer: () => openChapterDrawer(),
        onOpenContextDrawer: () => openContextDrawer(),
        onToggleUnitComplete: (unitId) => {
          const set = new Set(state.saved.completedUnits || []);
          if (set.has(unitId)) set.delete(unitId);
          else set.add(unitId);
          state.saved.completedUnits = [...set];
          writeSavedProgress(state.saved);
          renderCurrentDestination();
        },
        onToggleBookmark: (unitId) => {
          const set = new Set(state.saved.bookmarks || []);
          if (set.has(unitId)) set.delete(unitId);
          else set.add(unitId);
          state.saved.bookmarks = [...set];
          writeSavedProgress(state.saved);
          renderCurrentDestination();
          showToast(set.has(unitId) ? 'Đã lưu bài học vào Thư viện.' : 'Đã bỏ lưu bài học.', 'info');
        },
        onSaveUnitNote: (unitId, text) => {
          if (!state.saved.unitNotes) state.saved.unitNotes = {};
          state.saved.unitNotes[unitId] = String(text || '');
          writeSavedProgress(state.saved);
          showToast('Đã lưu ghi chú cá nhân cho bài học!', 'success');
        },
        onStartUnitPractice: (unitId) => startUnitPractice(unitId),
        onStartGuidedUnitPractice: (unitId) => startUnitPractice(unitId, true),
        onOpenCloInExamMatrix: (cloEntryId) => {
          state.blueprintFilter = {
            query: '',
            cloGroup: 'all',
            coverageFilter: 'all',
            sortBy: 'matrix',
            expandedEntryIds: [cloEntryId],
            restoreSearchFocus: false
          };
          navigateTo('exam', { practiceSubView: 'hub', examTab: 'blueprint' });
        },
        onOpenFast8020: () => navigateTo('fast8020'),
        onToggleGuidedMode: (active) => {
          state.guidedLearningActive = Boolean(active);
          renderCurrentDestination();
        },
        onGuidedStepChange: (unitId, stepIdx) => {
          state.guidedStepMap[unitId] = Math.max(0, stepIdx);
          state.saved.guidedStepMap = { ...state.guidedStepMap };
          writeSavedProgress(state.saved);
          renderCurrentDestination();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        onFontScaleChange: (sc) => {
          applyFontScale(sc);
          renderCurrentDestination();
        },
        onReadingWidthChange: (rw) => {
          applyReadingWidth(rw);
        }
      });
      return;
    }

    if (state.dest === 'fast8020') {
      stopTimer();
      renderFast8020View({
        main,
        curriculum8020: FAST_8020_CURRICULUM,
        deepUnits: DEEP_THEORY_UNITS,
        activeRecallCards: ACTIVE_RECALL_CARDS,
        qbank: UNIFIED_QBANK,
        saved: state.saved,
        focusedState: state.focused8020,
        onSelectFocusedTopic: (topicId) => {
          state.focused8020 = { topicId, step: 0, selectedOptIdx: null };
          renderCurrentDestination();
        },
        onSelectFocusedStep: (step) => {
          state.focused8020.step = Math.max(0, Math.min(4, step));
          renderCurrentDestination();
        },
        onSelectFocusedAnswer: (optIdx) => {
          state.focused8020.selectedOptIdx = optIdx;
        },
        onToggle8020Complete: (topicId) => {
          const set = new Set(state.saved.completed8020Ids || []);
          if (set.has(topicId)) set.delete(topicId);
          else set.add(topicId);
          state.saved.completed8020Ids = [...set];
          writeSavedProgress(state.saved);
          renderCurrentDestination();
        },
        onOpenFullUnit: (unitId) => navigateTo('learn', { unitId }),
        onStartUnitPractice: (unitId) => startUnitPractice(unitId),
        onStartGuidedUnitPractice: (unitId) => startUnitPractice(unitId, true),
        onStartEssentialMix: () => {
          const coreUnits = new Set((FAST_8020_CURRICULUM.coreTopics || []).map((c) => c.unitId));
          const pool = filterQuestions(UNIFIED_QBANK, { examEligibleOnly: true })
            .filter((q) => coreUnits.has(q.unitId));
          launchCustomSession({
            items: pool.slice(0, 25).map((q) => ({ ...q, opts: [...q.opts] })),
            title: 'Luyện nhanh Trọng tâm 80/20 (25 câu)',
            sourceId: 'fast8020_mix',
            mode: 'practice',
            destSpace: 'practice'
          });
        }
      });
      return;
    }

    if (state.dest === 'library') {
      stopTimer();
      renderLibraryView({
        main,
        activeTab: state.libraryTab,
        glossaryFilter: state.glossaryFilter,
        content: SUBJECT_CONTENT,
        deepUnits: DEEP_THEORY_UNITS,
        sourceHierarchy: SOURCE_HIERARCHY,
        qbank: UNIFIED_QBANK,
        stats: UNIFIED_STATS,
        blueprint: ACADEMIC_BLUEPRINT,
        v3Capacity: V3_CAPACITY,
        baselineCapacity: BASELINE_CAPACITY,
        blueprintFilter: state.blueprintFilter,
        poolLens: state.blueprintPoolLens,
        supplementaryAiPractice: SUPPLEMENTARY_AI_PRACTICE,
        saved: state.saved,
        courseConfig,
        plugins: { diagramKeys, diagramLabels, createDiagramElement },
        onSelectTab: (tab) => {
          state.libraryTab = tab;
          renderCurrentDestination();
        },
        onGlossaryFilterChange: (q) => {
          state.glossaryFilter = q;
          renderCurrentDestination();
        },
        onOpenUnit: (unitId) => navigateTo('learn', { unitId }),
        onPoolLensChange: (lens) => {
          state.blueprintPoolLens = lens;
          renderCurrentDestination();
        },
        onFilterChange: (patch) => {
          state.blueprintFilter = {
            ...state.blueprintFilter,
            ...patch,
            restoreSearchFocus: Object.prototype.hasOwnProperty.call(patch, 'query')
          };
          renderCurrentDestination();
        },
        onToggleExpand: (entryId) => {
          const set = new Set(state.blueprintFilter.expandedEntryIds || []);
          if (set.has(entryId)) set.delete(entryId);
          else set.add(entryId);
          state.blueprintFilter = {
            ...state.blueprintFilter,
            expandedEntryIds: [...set],
            restoreSearchFocus: false
          };
          renderCurrentDestination();
        },
        onStartMatrixCode: (codeIdx, poolMode) => promptMatrixExam(codeIdx, poolMode),
        onStartCloPractice: (cloEntryId) => startCloPractice(cloEntryId),
        onStartAiPractice: (cloEntryId) => startSupplementaryAiPractice(cloEntryId),
        onExportBackup: () => exportBackupJson(),
        onImportBackupFile: (file) => importBackupJsonFile(file),
        onOpenResetModal: () => openResetModal()
      });
      return;
    }

    if ((state.dest === 'exam' || state.dest === 'practice') && state.practiceSubView === 'active') {
      renderActiveQuizView({
        main,
        mobilePaletteBody: document.getElementById('mobilePaletteContent'),
        state,
        chapters: CHAPTERS,
        chapterMap: CHAPTER_MAP,
        deepUnits: DEEP_THEORY_UNITS,
        content: SUBJECT_CONTENT,
        courseConfig,
        createDiagramElement,
        hintOpenMap: state.hintOpenMap,
        formatTime,
        onBackToHub: () => {
          stopTimer();
          state.practiceSubView = 'hub';
          state.dest = state.mode === 'exam' ? 'exam' : 'practice';
          renderCurrentDestination();
        },
        onToggleLayout: () => {
          state.layout = state.layout === 'single' ? 'list' : 'single';
          saveActiveSession(state);
          renderCurrentDestination();
        },
        onShuffleSession: () => shuffleCurrentSession(),
        onSetStatusFilter: (sf) => {
          state.statusFilter = sf;
          applyFiltersAndResetSession();
        },
        onResetFilters: () => {
          state.statusFilter = 'all';
          state.selectedChapters = new Set(CHAPTERS.map((c) => c.id));
          applyFiltersAndResetSession();
        },
        onJumpTo: (idx) => jumpTo(idx),
        onSelectOption: (qIdx, optIdx) => selectOption(qIdx, optIdx),
        onToggleFlag: (qId) => toggleFlag(qId),
        onToggleHint: (qIdx) => {
          state.hintOpenMap[qIdx] = !state.hintOpenMap[qIdx];
          renderCurrentDestination();
        },
        onRetryWrong: () => retryWrongInSession(),
        onRestartSession: () => applyFiltersAndResetSession(state.durationSec),
        onOpenUnit: (unitId) => {
          if (isCleanExamRunning()) {
            showToast('Đang khóa giáo trình trong lúc làm bài thi.', 'warn');
            return;
          }
          navigateTo('learn', { unitId });
        }
      });
      return;
    }

    if (state.dest === 'exam') {
      stopTimer();
      renderExamSpaceView({
        main,
        activeTab: state.examTab,
        blueprint: ACADEMIC_BLUEPRINT,
        stats: UNIFIED_STATS,
        v3Capacity: V3_CAPACITY,
        sources: SOURCES,
        learningUnits: SUBJECT_CONTENT.learningUnits,
        courseConfig,
        filterState: state.blueprintFilter,
        activeSaved: loadActiveSession(),
        saved: state.saved,
        formatTime,
        onSelectExamTab: (tab) => {
          state.examTab = tab;
          renderCurrentDestination();
        },
        onResumeSession: () => {
          const saved = loadActiveSession();
          if (saved) resumeSavedActiveSession(saved);
        },
        onDiscardSession: () => {
          clearActiveSessionStorage();
          renderCurrentDestination();
          showToast('Đã hủy phiên thi dở.', 'info');
        },
        onStartMatrixCode: (codeIdx, poolMode) => promptMatrixExam(codeIdx, poolMode),
        onStartSource: (srcId, mode) => startSource(srcId, mode),
        onFilterChange: (patch) => {
          state.blueprintFilter = {
            ...state.blueprintFilter,
            ...patch,
            restoreSearchFocus: Object.prototype.hasOwnProperty.call(patch, 'query')
          };
          renderCurrentDestination();
        },
        onToggleExpand: (entryId) => {
          const set = new Set(state.blueprintFilter.expandedEntryIds || []);
          if (set.has(entryId)) set.delete(entryId);
          else set.add(entryId);
          state.blueprintFilter = {
            ...state.blueprintFilter,
            expandedEntryIds: [...set],
            restoreSearchFocus: false
          };
          renderCurrentDestination();
        },
        onOpenUnit: (unitId) => navigateTo('learn', { unitId }),
        onStartCloPractice: (cloEntryId) => startCloPractice(cloEntryId),
        onOpenVerification: () => navigateTo('library', { libraryTab: 'verification' }),
        onOpenHistory: () => navigateTo('practice', { practiceSubView: 'hub', studyModeTab: 'history' })
      });
      return;
    }

    stopTimer();
    renderPracticeHubView({
      main,
      state,
      chapters: CHAPTERS,
      stats: UNIFIED_STATS,
      deepUnits: DEEP_THEORY_UNITS,
      activeRecallCards: ACTIVE_RECALL_CARDS,
      conceptCards: CONCEPT_FLASHCARDS,
      content: SUBJECT_CONTENT,
      blueprint: ACADEMIC_BLUEPRINT,
      activeSaved: loadActiveSession(),
      formatTime,
      onSelectStudyTab: (tab) => {
        state.studyModeTab = tab;
        renderCurrentDestination();
      },
      onResumeSession: () => {
        const saved = loadActiveSession();
        if (saved) resumeSavedActiveSession(saved);
      },
      onDiscardSession: () => {
        clearActiveSessionStorage();
        renderCurrentDestination();
        showToast('Đã hủy phiên luyện tập dở.', 'info');
      },
      onToggleChapter: (chId) => {
        if (state.selectedChapters.has(chId)) state.selectedChapters.delete(chId);
        else state.selectedChapters.add(chId);
        renderCurrentDestination();
      },
      onToggleDifficulty: (diffId) => {
        if (state.selectedDifficulties.has(diffId)) state.selectedDifficulties.delete(diffId);
        else state.selectedDifficulties.add(diffId);
        renderCurrentDestination();
      },
      onSelectAllFilters: () => {
        state.selectedChapters = new Set(CHAPTERS.map((c) => c.id));
        state.selectedDifficulties = new Set();
        renderCurrentDestination();
      },
      onStartChapterFiltered: (pool) => {
        if (!pool.length) return;
        launchCustomSession({
          items: pool.map((q) => ({ ...q, opts: [...q.opts] })),
          title: `Luyện theo bộ lọc (${pool.length} câu)`,
          sourceId: 'chapter_filtered',
          mode: 'practice',
          destSpace: 'practice'
        });
      },
      onStartMixed: (count = 20) => {
        const mixed = buildMixedPracticeSet({ qbank: UNIFIED_QBANK, count, seed: Date.now() });
        launchCustomSession({
          items: mixed,
          title: `Luyện Tổng hợp Phân bố (${mixed.length} câu)`,
          sourceId: 'mixed_practice',
          mode: 'practice',
          destSpace: 'practice'
        });
      },
      onStartTimedDrill: (count = 15, durationSec = 15 * 60) => {
        const drill = generateCustomQuestionSet({
          qbank: UNIFIED_QBANK,
          count,
          chapters: [...state.selectedChapters],
          difficulties: state.selectedDifficulties.size ? [...state.selectedDifficulties] : null,
          excludeUnverified: true,
          excludeFlagged: true,
          seed: Date.now(),
          shuffleOptions: true
        });
        if (!drill.length) {
          showToast('Không đủ câu hỏi khớp bộ lọc!', 'warn');
          return;
        }
        launchCustomSession({
          items: drill,
          title: `Timed Drill (${drill.length} câu · ${Math.round(durationSec / 60)} phút)`,
          sourceId: `drill_${drill.length}`,
          mode: 'exam',
          durationSec,
          destSpace: 'practice'
        });
      },
      onStartAdvancedChallenge: (count = 15) => {
        const adv = generateCustomQuestionSet({
          qbank: UNIFIED_QBANK,
          count,
          difficulties: ['advanced', 'challenging'],
          excludeUnverified: true,
          excludeFlagged: true,
          seed: Date.now(),
          shuffleOptions: true
        });
        if (!adv.length) {
          showToast('Chưa có câu hỏi mức nâng cao cho môn học này.', 'warn');
          return;
        }
        launchCustomSession({
          items: adv,
          title: `Thử thách Nâng cao (${adv.length} câu)`,
          sourceId: 'advanced_challenge',
          mode: 'practice',
          destSpace: 'practice'
        });
      },
      onStartUnitPractice: (unitId) => startUnitPractice(unitId, false),
      onStartGuidedPractice: (unitId) => startUnitPractice(unitId, true),
      onStartWeakClusterPractice: (ids) => {
        const subset = filterQuestions(UNIFIED_QBANK, { examEligibleOnly: true, ids }).slice(0, 20);
        launchCustomSession({
          items: subset.map((q) => ({ ...q, opts: [...q.opts] })),
          title: `Củng cố Chủ đề yếu (${subset.length} câu)`,
          sourceId: 'weakness_training',
          mode: 'practice',
          destSpace: 'practice'
        });
      },
      onStartWrongPractice: () => startSmartFilterPractice('wrong'),
      onStartFlaggedPractice: () => startSmartFilterPractice('flagged'),
      onClearWrongId: (qId) => {
        state.saved.wrongIds = (state.saved.wrongIds || []).filter((x) => x !== qId);
        writeSavedProgress(state.saved);
        renderCurrentDestination();
        showToast(`Đã bỏ câu #${qId} khỏi danh sách sai.`, 'success');
      },
      onOpenUnit: (unitId) => navigateTo('learn', { unitId }),
      recallHandlers: {
        onUnitFilterChange: (val) => {
          state.recallUnitFilter = val;
          state.recallIndex = 0;
          state.recallRevealed = false;
          renderCurrentDestination();
        },
        onToggleReveal: () => {
          state.recallRevealed = !state.recallRevealed;
          renderCurrentDestination();
        },
        onRateRecall: (cardId, rating, total) => {
          state.saved.recallRatings[cardId] = rating;
          writeSavedProgress(state.saved);
          state.recallRevealed = false;
          state.recallIndex = total > 0 ? (state.recallIndex + 1) % total : 0;
          renderCurrentDestination();
        },
        onNextCard: (total) => {
          state.recallRevealed = false;
          state.recallIndex = total > 0 ? (state.recallIndex + 1) % total : 0;
          renderCurrentDestination();
        }
      },
      flashcardHandlers: {
        onDeckTypeChange: (t) => {
          state.flashcardDeckType = t;
          state.flashcardIndex = 0;
          state.flashcardFlipped = false;
          renderCurrentDestination();
        },
        onUnitFilterChange: (val) => {
          state.flashcardUnitFilter = val;
          state.flashcardIndex = 0;
          state.flashcardFlipped = false;
          renderCurrentDestination();
        },
        onToggleDueOnly: () => {
          state.flashcardDueOnly = !state.flashcardDueOnly;
          state.flashcardIndex = 0;
          state.flashcardFlipped = false;
          renderCurrentDestination();
        },
        onFlipCard: () => {
          state.flashcardFlipped = !state.flashcardFlipped;
          renderCurrentDestination();
        },
        onRateCard: (cardId, level, total) => {
          state.saved.flashcardMastery[cardId] = level;
          writeSavedProgress(state.saved);
          state.flashcardFlipped = false;
          state.flashcardIndex = total > 0 ? (state.flashcardIndex + 1) % total : 0;
          renderCurrentDestination();
        }
      }
    });
  }

  function navigateTo(dest, opts = {}) {
    if (dest === 'blueprint') {
      state.dest = 'exam';
      state.examTab = 'blueprint';
      state.practiceSubView = 'hub';
    } else if (dest === 'resources') {
      state.dest = 'library';
    } else {
      state.dest = dest;
    }

    if (opts.unitId) {
      state.activeUnitId = opts.unitId;
      ensureUnitChapterExpanded(opts.unitId);
    }
    if (opts.practiceSubView) state.practiceSubView = opts.practiceSubView;
    if (opts.studyModeTab) state.studyModeTab = opts.studyModeTab;
    if (opts.examTab) state.examTab = opts.examTab;
    if (opts.libraryTab) state.libraryTab = opts.libraryTab;
    if (opts.resourcesTab) state.libraryTab = opts.resourcesTab === 'sources' ? 'verification' : opts.resourcesTab;
    renderCurrentDestination();
  }

  function launchCustomSession({
    items,
    title,
    sourceId,
    mode = 'practice',
    durationSec = null,
    isBlueprintExam = false,
    examCodeMeta = null,
    isSupplementaryAi = false,
    isGuidedPractice = false,
    destSpace = null
  }) {
    state.sourceId = sourceId;
    state.isBlueprintExam = Boolean(isBlueprintExam);
    state.isSupplementaryAi = Boolean(isSupplementaryAi);
    state.isGuidedPractice = Boolean(isGuidedPractice);
    state.examCodeMeta = examCodeMeta;
    state.statusFilter = 'all';
    state.selectedChapters = new Set(CHAPTERS.map((c) => c.id));
    state.mode = mode === 'exam' && !isSupplementaryAi ? 'exam' : 'practice';
    state.layout = 'single';
    state.baseItems = items.map((it) => ({ ...it, opts: [...it.opts] }));
    state.sessionTitle = title;
    state.dest = destSpace || (state.mode === 'exam' ? 'exam' : 'practice');
    state.practiceSubView = 'active';
    applyFiltersAndResetSession(durationSec);
  }

  function startSource(sourceId, mode = 'practice') {
    if (sourceId === 'random50') {
      let picked = [];
      for (const ch of CHAPTERS) {
        const pool = generateCustomQuestionSet({
          qbank: UNIFIED_QBANK.filter((q) => q.poolTier === 'baseline_legacy'),
          count: RANDOM50_QUOTAS[ch.id] || 0,
          chapters: [ch.id],
          excludeUnverified: true,
          excludeFlagged: false,
          seed: Date.now() + ch.id.charCodeAt(1)
        });
        picked = picked.concat(pool);
      }
      launchCustomSession({
        items: picked,
        title: `Thi thử ngẫu nhiên ${picked.length} câu gốc (${Math.round(LEGACY_DURATION_SEC / 60)} phút)`,
        sourceId: 'random50',
        mode: 'exam',
        durationSec: LEGACY_DURATION_SEC,
        destSpace: 'exam'
      });
      return;
    }

    const src = SOURCES.find((s) => s.id === sourceId);
    if (!src) return;
    const isOrig = sourceId !== 'all';
    const items = src.pairs.map(([origNo, id]) => {
      const unifiedQ = UNIFIED_MAP[id] || BANK_MAP[id];
      return { ...unifiedQ, opts: [...unifiedQ.opts], origNum: isOrig ? origNo : null };
    });
    const durMin = Math.round(LEGACY_DURATION_SEC / 60);
    launchCustomSession({
      items,
      title: mode === 'exam' ? `${src.title} — Thi thử (${durMin} phút)` : `${src.title} — Ôn tập`,
      sourceId,
      mode,
      durationSec: LEGACY_DURATION_SEC,
      destSpace: mode === 'exam' ? 'exam' : 'practice'
    });
  }

  function startSmartFilterPractice(filterKind) {
    const setIds = new Set(filterKind === 'wrong' ? state.saved.wrongIds : state.saved.flaggedIds);
    const pool = UNIFIED_QBANK.filter((q) => setIds.has(q.id));
    if (!pool.length) {
      showToast('Chưa có câu hỏi nào trong mục này.', 'warn');
      return;
    }
    launchCustomSession({
      items: pool,
      title: filterKind === 'wrong' ? 'Ôn lại các câu sai' : 'Ôn lại các câu đã đánh dấu',
      sourceId: `smart_${filterKind}`,
      mode: 'practice',
      destSpace: 'practice'
    });
  }

  function promptMatrixExam(codeIdx = 1, poolMode = 'v3_full') {
    const exam = generateMatrixExamCode({
      qbank: UNIFIED_QBANK,
      blueprint: ACADEMIC_BLUEPRINT,
      codeIndex: codeIdx,
      poolMode,
      codePrefix,
      seedNamespace: courseId,
      history: (state.saved.examCodeHistory || []).filter((h) => h.poolMode === poolMode)
    });

    const durMin = exam.durationMinutes || Math.round(BLUEPRINT_DURATION_SEC / 60);
    const infoMsg = exam.overlapWithPreviousCount > 0
      ? `Phòng thi ${exam.totalSelected} câu · ${durMin} phút · Không tài liệu. Do giới hạn câu hỏi gốc ở một số CLO, mã đề này sử dụng lại ${exam.overlapWithPreviousCount} câu từ mã gần nhất (đã xáo trộn).`
      : `Phòng thi chuẩn ${exam.totalSelected} câu · ${durMin} phút · Không sử dụng tài liệu. Mã đề độc lập 0% câu trùng với mã trước đó.`;

    openModal(
      `Vào phòng thi Ma trận · Mã đề ${exam.codeId}`,
      [
        el('span', { text: `${infoMsg} Kích hoạt chế độ Thi tập trung (ẩn giáo trình, tìm kiếm và đáp án cho tới khi nộp bài).` })
      ],
      [
        el('button', { type: 'button', className: 'btn', text: 'Xem Ma trận', onClick: () => { closeModal(); navigateTo('exam', { practiceSubView: 'hub', examTab: 'blueprint' }); } }),
        el('button', { type: 'button', className: 'btn', text: 'Hủy', onClick: closeModal }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: `Bắt đầu Mã đề ${exam.codeId} (${exam.totalSelected} câu · ${durMin}p)`,
          onClick: () => {
            closeModal();
            const hist = state.saved.examCodeHistory || [];
            hist.push({
              codeId: exam.codeId,
              poolMode: exam.poolMode,
              questionIds: exam.items.map((q) => q.id),
              overlapPct: exam.overlapWithPreviousPct,
              generatedAt: new Date().toISOString()
            });
            state.saved.examCodeHistory = hist.slice(-12);
            writeSavedProgress(state.saved);
            launchCustomSession({
              items: exam.items,
              title: `Ma trận · Mã đề ${exam.codeId} (${durMin} phút)`,
              sourceId: `matrix_${exam.codeId}`,
              mode: 'exam',
              durationSec: exam.durationSec,
              isBlueprintExam: true,
              destSpace: 'exam',
              examCodeMeta: {
                codeId: exam.codeId,
                poolMode: exam.poolMode,
                totalSelected: exam.totalSelected,
                totalRequired: exam.totalRequired,
                overlapWithPreviousCount: exam.overlapWithPreviousCount,
                overlapWithPreviousPct: exam.overlapWithPreviousPct
              }
            });
          }
        })
      ]
    );
  }

  function startUnitPractice(unitId, guided = false) {
    const deep = DEEP_THEORY_UNITS[unitId];
    const pool = filterQuestions(UNIFIED_QBANK, { examEligibleOnly: true, unitId });
    if (!pool.length) {
      showToast('Bài học này chưa có câu hỏi phù hợp.', 'warn');
      return;
    }
    launchCustomSession({
      items: pool,
      title: guided ? `Guided Practice: ${deep ? deep.title : unitId}` : `Luyện theo bài: ${deep ? deep.title : unitId}`,
      sourceId: `unit_${unitId}`,
      mode: 'practice',
      isGuidedPractice: guided,
      destSpace: 'practice'
    });
  }

  function startCloPractice(cloEntryId) {
    const row = UNIFIED_STATS.cloRows.find((r) => r.entryId === cloEntryId);
    const pool = filterQuestions(UNIFIED_QBANK, { examEligibleOnly: true, cloEntryId });
    if (!pool.length) {
      showToast('CLO này chưa có câu hỏi xác minh.', 'warn');
      return;
    }
    launchCustomSession({
      items: pool,
      title: `Ôn ${row ? row.cloCode : cloEntryId}: ${row?.topicLabelRaw || ''}`,
      sourceId: `clo_${cloEntryId}`,
      mode: 'practice',
      destSpace: 'practice'
    });
  }

  function startSupplementaryAiPractice(cloEntryId = null) {
    const pool = UNIFIED_QBANK.filter(
      (q) => q.poolTier === 'supplementary_unverified' && (!cloEntryId || q.cloEntryId === cloEntryId)
    );
    if (!pool.length) {
      showToast('Chưa có câu hỏi AI bổ sung phù hợp.', 'warn');
      return;
    }
    launchCustomSession({
      items: pool,
      title: cloEntryId ? `[Thử nghiệm chưa xác minh] Ôn ${cloEntryId}` : 'Câu hỏi AI bổ sung (Chưa xác minh)',
      sourceId: `ai_${cloEntryId || 'all'}`,
      mode: 'practice',
      isSupplementaryAi: true,
      destSpace: 'practice'
    });
  }

  function resumeSavedActiveSession(saved) {
    state.sourceId = saved.sourceId || 'all';
    state.isBlueprintExam = Boolean(saved.isBlueprintExam);
    state.isSupplementaryAi = Boolean(saved.isSupplementaryAi);
    state.isGuidedPractice = Boolean(saved.isGuidedPractice);
    state.examCodeMeta = saved.examCodeMeta || null;
    state.sessionTitle = saved.sessionTitle || 'Phiên làm bài đã lưu';
    state.mode = saved.mode === 'exam' && !state.isSupplementaryAi ? 'exam' : 'practice';
    state.layout = saved.layout === 'list' ? 'list' : 'single';
    state.selectedChapters = new Set(
      Array.isArray(saved.selectedChapters) && saved.selectedChapters.length > 0
        ? saved.selectedChapters
        : CHAPTERS.map((c) => c.id)
    );
    state.statusFilter = saved.statusFilter || 'all';
    state.items = saved.items.map((it) => ({ ...it, opts: [...it.opts] }));
    state.baseItems = state.items.map((it) => ({ ...it, opts: [...it.opts] }));
    state.currentIdx = Math.min(Math.max(0, saved.currentIdx || 0), Math.max(0, state.items.length - 1));
    state.answers = saved.answers && typeof saved.answers === 'object' ? { ...saved.answers } : {};
    state.hintOpenMap = {};
    state.submitted = false;
    state.dest = state.mode === 'exam' ? 'exam' : 'practice';
    state.practiceSubView = 'active';

    if (state.mode === 'exam') {
      const dur = saved.durationSec || (state.isBlueprintExam ? BLUEPRINT_DURATION_SEC : LEGACY_DURATION_SEC);
      startTimer(dur, saved.startedWallMs || Date.now());
    } else {
      stopTimer();
    }

    renderCurrentDestination();
    showToast('Đã khôi phục phiên làm bài trước đó!', 'success');
  }

  function applyFiltersAndResetSession(customDurationSec = null) {
    stopTimer();
    const wrongSet = new Set(state.saved.wrongIds);
    const flagSet = new Set(state.saved.flaggedIds);

    state.items = state.baseItems
      .filter((it) => state.selectedChapters.has(it.ch))
      .filter((it) => {
        if (state.statusFilter === 'wrong') return wrongSet.has(it.id);
        if (state.statusFilter === 'flagged') return flagSet.has(it.id);
        return true;
      })
      .map((it) => ({ ...it, opts: [...it.opts] }));

    state.currentIdx = 0;
    state.answers = {};
    state.hintOpenMap = {};
    state.submitted = false;

    if (state.mode === 'exam' && state.items.length > 0) {
      startTimer(customDurationSec || (state.isBlueprintExam ? BLUEPRINT_DURATION_SEC : LEGACY_DURATION_SEC));
    } else {
      state.startedWallMs = null;
    }

    saveActiveSession(state);
    renderCurrentDestination();
  }

  function shuffleCurrentSession() {
    if (!state.items.length) return;
    const copy = [...state.items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    state.items = copy;
    state.currentIdx = 0;
    state.answers = {};
    state.hintOpenMap = {};
    state.submitted = false;
    if (state.mode === 'exam') {
      startTimer(state.durationSec || (state.isBlueprintExam ? BLUEPRINT_DURATION_SEC : LEGACY_DURATION_SEC));
    }
    saveActiveSession(state);
    renderCurrentDestination();
    showToast('Đã trộn lại thứ tự câu hỏi!', 'success');
  }

  function retryWrongInSession() {
    const wrong = state.items.filter((q, idx) => state.answers[idx] !== q.ans);
    if (!wrong.length) {
      showToast('Xuất sắc! Bạn không sai câu nào.', 'success');
      return;
    }
    launchCustomSession({
      items: wrong,
      title: `Làm lại ${wrong.length} câu sai`,
      sourceId: 'retry_wrong',
      mode: 'practice',
      destSpace: 'practice'
    });
  }

  function recordQuestionStat(qId, isCorrect) {
    const key = String(qId);
    if (!state.saved.questionStats) state.saved.questionStats = {};
    const prev = state.saved.questionStats[key] || { attempts: 0, wrong: 0 };
    state.saved.questionStats[key] = {
      attempts: prev.attempts + 1,
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      lastAttemptAt: Date.now()
    };
  }

  function selectOption(qIdx, optIdx) {
    if (state.submitted) return;
    if (state.mode === 'practice' && state.answers[qIdx] !== undefined) return;
    state.answers[qIdx] = optIdx;
    const q = state.items[qIdx];

    if (state.mode === 'practice') {
      const ok = optIdx === q.ans;
      recordQuestionStat(q.id, ok);
      const set = new Set(state.saved.wrongIds);
      if (ok) set.delete(q.id);
      else set.add(q.id);
      state.saved.wrongIds = [...set];
      writeSavedProgress(state.saved);
      if (Object.keys(state.answers).length === state.items.length) {
        recordSessionScore();
        clearActiveSessionStorage();
      } else {
        saveActiveSession(state);
      }
    } else {
      saveActiveSession(state);
    }
    renderCurrentDestination();
  }

  function toggleFlag(qId) {
    const set = new Set(state.saved.flaggedIds);
    if (set.has(qId)) set.delete(qId);
    else set.add(qId);
    state.saved.flaggedIds = [...set];
    writeSavedProgress(state.saved);
    renderCurrentDestination();
  }

  function jumpTo(idx) {
    state.currentIdx = idx;
    saveActiveSession(state);
    if (state.layout === 'list') {
      closeMobilePalette();
      document.getElementById(`q-card-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      renderCurrentDestination();
    }
  }

  function confirmSubmitExam() {
    const total = state.items.length;
    const done = Object.keys(state.answers).length;
    const left = total - done;
    const messageNodes = left > 0
      ? ['Bạn mới trả lời ', el('strong', { className: 'tabular-nums', text: `${done}/${total}` }), ' câu (còn ', el('strong', { className: 'tabular-nums', text: String(left) }), ' câu bỏ trống). Xác nhận nộp bài?']
      : ['Bạn đã trả lời đủ ', el('strong', { className: 'tabular-nums', text: `${total}/${total}` }), ' câu. Nộp bài ngay để chấm điểm và xem thống kê theo CLO?'];

    openModal('Nộp bài thi?', messageNodes, [
      el('button', { type: 'button', className: 'btn', text: 'Làm tiếp', onClick: closeModal }),
      el('button', {
        type: 'button',
        className: 'btn btn-primary',
        text: 'Nộp bài',
        onClick: () => {
          closeModal();
          submitExam(false);
        }
      })
    ]);
  }

  function submitExam(isAuto = false) {
    stopTimer();
    state.submitted = true;
    clearActiveSessionStorage();

    const wrongSet = new Set(state.saved.wrongIds);
    state.items.forEach((q, idx) => {
      const ok = state.answers[idx] === q.ans;
      recordQuestionStat(q.id, ok);
      if (ok) wrongSet.delete(q.id);
      else wrongSet.add(q.id);
    });
    state.saved.wrongIds = [...wrongSet];
    recordSessionScore();
    renderCurrentDestination();
    if (!isAuto) showToast('Đã nộp bài! Xem phân tích theo CLO, Chương và Độ khó bên trên.', 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function recordSessionScore() {
    if (!state.items.length) return;
    let correct = 0;
    state.items.forEach((q, i) => {
      if (state.answers[i] === q.ans) correct++;
    });
    const score10 = (correct / state.items.length) * 10;
    if (state.selectedChapters.size === CHAPTERS.length && state.statusFilter === 'all') {
      const prev = state.saved.scores[state.sourceId];
      if (!prev || score10 >= prev.best) {
        state.saved.scores[state.sourceId] = { best: score10, correct, total: state.items.length };
      }
    }

    const { topicBreakdown } = computeAcademicBreakdown({
      items: state.items,
      answers: state.answers,
      validation: null,
      blueprint: ACADEMIC_BLUEPRINT,
      cloGroupLabels: courseConfig.cloGroupLabels,
      topics: SUBJECT_CONTENT.priorityMap.map((p) => ({
        id: p.topicId,
        title: DEEP_THEORY_UNITS[SUBJECT_CONTENT.learningUnits.find((u) => u.topicId === p.topicId)?.unitId]?.title || p.topicId
      }))
    });

    state.saved.studyHistory = appendStudyHistoryEntry(state.saved.studyHistory, {
      mode: state.mode,
      sourceId: state.sourceId,
      title: state.sessionTitle || 'Phiên luyện tập',
      total: state.items.length,
      correct,
      score10: score10.toFixed(2),
      strongTopics: topicBreakdown.filter((t) => t.pct >= 75),
      weakTopics: topicBreakdown.filter((t) => t.pct < 70)
    });

    writeSavedProgress(state.saved);
  }

  function exportBackupJson() {
    const payload = buildBackupPayload({
      courseId,
      storageNamespace: storageKeys.namespace,
      defaultUnitId,
      saved: state.saved,
      theme: state.theme,
      fontScale: state.fontScale,
      readingWidth: state.readingWidth,
      learnDepth: state.learnDepth
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `edu-${courseId}-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã xuất tệp sao lưu JSON thành công!', 'success');
  }

  function importBackupJsonFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const check = validateBackupPayload(parsed, {
          expectedCourseId: courseId,
          allowLegacyUnscoped: allowLegacyBackup,
          acceptedLegacySchemas
        });
        if (!check.valid) {
          showToast(`Tệp sao lưu không hợp lệ: ${check.errors[0]}`, 'warn');
          return;
        }
        openModal(
          'Khôi phục bản sao lưu JSON?',
          `Bản sao lưu xuất ngày ${parsed.exportedAt || 'không rõ'} sẽ khôi phục tiến độ cho môn "${courseConfig.shortTitle}".`,
          [
            el('button', { type: 'button', className: 'btn', text: 'Hủy', onClick: closeModal }),
            el('button', {
              type: 'button',
              className: 'btn btn-primary',
              text: 'Xác nhận khôi phục',
              onClick: () => {
                state.saved = { ...defaultSavedState(), ...parsed.saved };
                state.guidedStepMap = { ...(state.saved.guidedStepMap || {}) };
                state.activeUnitId = state.saved.lastVisitedUnitId && DEEP_THEORY_UNITS[state.saved.lastVisitedUnitId]
                  ? state.saved.lastVisitedUnitId
                  : defaultUnitId;
                writeSavedProgress(state.saved);
                if (parsed.theme) applyTheme(parsed.theme);
                if (parsed.fontScale) applyFontScale(parsed.fontScale);
                closeModal();
                renderCurrentDestination();
                showToast('Đã khôi phục tiến độ từ tệp JSON!', 'success');
              }
            })
          ]
        );
      } catch {
        showToast('Không thể đọc JSON từ tệp đã chọn.', 'warn');
      }
    };
    reader.readAsText(file, 'utf8');
  }

  function openResetModal() {
    openModal(
      'Xóa toàn bộ tiến độ & lịch sử?',
      'Điểm số, thống kê câu sai, câu gắn cờ, tiến độ Giáo trình, 80/20, Flashcards, ghi chú cá nhân và lịch sử học của môn này sẽ bị xóa khỏi trình duyệt. Thao tác không thể hoàn tác.',
      [
        el('button', { type: 'button', className: 'btn', text: 'Hủy', onClick: closeModal }),
        el('button', {
          type: 'button',
          className: 'btn btn-danger',
          text: 'Xóa vĩnh viễn',
          onClick: () => {
            state.saved = defaultSavedState();
            state.guidedStepMap = {};
            state.activeUnitId = defaultUnitId;
            writeSavedProgress(state.saved);
            clearActiveSessionStorage();
            closeModal();
            renderCurrentDestination();
            showToast('Đã xóa toàn bộ dữ liệu học tập của môn hiện tại.', 'info');
          }
        })
      ]
    );
  }

  function renderSearchResults(query) {
    const container = document.getElementById('searchResultsBody');
    clear(container);

    const ql = query.trim().toLowerCase();
    if (!ql) {
      container.appendChild(
        el('p', {
          className: 'ed-muted tabular-nums',
          text: `Nhập từ khóa để tìm đồng thời trong ${Object.keys(DEEP_THEORY_UNITS).length} bài Giáo trình, ${(SUBJECT_CONTENT.glossary || []).length} thuật ngữ và ${UNIFIED_QBANK.length} câu hỏi.`
        })
      );
      return;
    }

    const qMatches = UNIFIED_QBANK.filter((q) =>
      stripTags(q.q).toLowerCase().includes(ql) ||
      stripTags(q.exp).toLowerCase().includes(ql) ||
      q.opts.some((o) => !String(o).startsWith('SVG:') && stripTags(o).toLowerCase().includes(ql))
    );

    const uMatches = Object.values(DEEP_THEORY_UNITS).filter((u) =>
      u.title.toLowerCase().includes(ql) ||
      (u.formalFoundations?.definitions || []).some((d) => d.term.toLowerCase().includes(ql) || (d.formal || '').toLowerCase().includes(ql))
    );

    const gMatches = (SUBJECT_CONTENT.glossary || []).filter((g) =>
      g.term.toLowerCase().includes(ql) ||
      (g.englishTerm || '').toLowerCase().includes(ql) ||
      g.definition.toLowerCase().includes(ql)
    );

    container.appendChild(
      el('p', {
        className: 'ed-citation tabular-nums',
        text: `Tìm thấy ${uMatches.length} bài giảng · ${gMatches.length} thuật ngữ · ${qMatches.length} câu hỏi`
      })
    );

    if (!qMatches.length && !uMatches.length && !gMatches.length) {
      container.appendChild(el('p', { className: 'ed-muted', text: 'Không có kết quả nào khớp từ khóa.' }));
      return;
    }

    const letters = ['A', 'B', 'C', 'D'];
    for (const u of uMatches.slice(0, 5)) {
      container.appendChild(
        el('article', { className: 'ed-panel' }, [
          el('div', { className: 'ed-row-between' }, [
            el('span', { className: 'status-tag is-info', text: 'Bài giảng Giáo trình' }),
            el('button', {
              type: 'button',
              className: 'btn-text',
              text: 'Mở bài học →',
              onClick: () => {
                closeSearchModal();
                navigateTo('learn', { unitId: u.unitId });
              }
            })
          ]),
          el('h3', { className: 'ed-h3', style: 'margin-top:6px', text: u.title })
        ])
      );
    }

    for (const g of gMatches.slice(0, 5)) {
      container.appendChild(
        el('article', { className: 'ed-panel' }, [
          el('div', { className: 'ed-row-between' }, [
            el('strong', { text: `${g.term}${g.englishTerm ? ` (${g.englishTerm})` : ''}` }),
            g.unitId
              ? el('button', {
                  type: 'button',
                  className: 'btn-text',
                  text: 'Xem bài →',
                  onClick: () => {
                    closeSearchModal();
                    navigateTo('learn', { unitId: g.unitId });
                  }
                })
              : null
          ].filter(Boolean)),
          el('p', { className: 'ed-muted', text: g.definition })
        ])
      );
    }

    for (const q of qMatches.slice(0, 20)) {
      const itemsList = [
        el('div', { className: 'qid-chip-row', style: 'margin-top:0' }, [
          el('span', { className: 'status-tag tabular-nums', text: `#${q.id}` }),
          el('span', { className: 'status-tag', text: q.ch })
        ]),
        el('div', { className: 'math-expr', style: 'font-weight:600;margin-top:8px' }, formattedSpan(q.q))
      ];
      if (q.qSvg && createDiagramElement) itemsList.push(createDiagramElement(q.qSvg));
      itemsList.push(
        el('div', { className: 'options-stack', style: 'margin-top:8px' }, q.opts.map((opt, oIdx) =>
          el('div', {
            className: `option-btn ${oIdx === q.ans ? 'is-correct' : ''}`,
            style: 'min-height:auto;cursor:default'
          }, [
            el('span', { className: 'option-main' }, [
              el('span', { className: 'option-letter', text: letters[oIdx] }),
              (String(opt).startsWith('SVG:') && createDiagramElement) ? createDiagramElement(opt.slice(4)) : formattedSpan(opt, 'option-text math-expr')
            ])
          ])
        )),
        el('div', { className: 'explanation-box', style: 'margin-top:8px' }, [
          el('div', { className: 'explanation-title', text: 'Giải thích' }),
          el('p', { className: 'ed-prose math-expr', style: 'margin-top:0;color:inherit' }, formattedSpan(q.exp))
        ])
      );
      container.appendChild(el('article', { className: 'ed-panel' }, itemsList));
    }
  }

  function applyExperimentalPreviewIfRequested() {
    try {
      const params = new URLSearchParams(window.location.search);
      const previewTheme = params.get('previewTheme');
      if (!previewTheme || !/^[a-z0-9-]+$/i.test(previewTheme)) return;
      if (manifest?.design?.experimentalPreviewAllowed === false) return;

      const linkHref = plugins.experimentalThemeUrlBuilder
        ? plugins.experimentalThemeUrlBuilder(previewTheme)
        : `../../../design-system/experimental/${previewTheme}/tokens.css`;

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = linkHref;
      link.setAttribute('data-experimental-preview', previewTheme);
      document.head.appendChild(link);

      const header = document.getElementById('appHeader');
      if (header && !document.getElementById('experimentalPreviewBanner')) {
        const banner = el('div', { id: 'experimentalPreviewBanner', className: 'preview-theme-banner', role: 'region', 'aria-label': 'Chế độ xem thử giao diện' }, [
          el('span', {}, [
            el('strong', { text: 'Experimental Theme Preview: ' }),
            document.createTextNode(`${previewTheme} (Không làm thay đổi cấu hình chính thức ${manifest?.design?.themeId || ''}@${manifest?.design?.themeVersion || ''})`)
          ]),
          el('button', {
            type: 'button',
            className: 'btn btn-sm',
            text: 'Thoát xem thử',
            onClick: () => {
              params.delete('previewTheme');
              const qs = params.toString();
              window.location.search = qs ? `?${qs}` : '';
            }
          })
        ]);
        header.after(banner);
      }
    } catch {
      // Non-fatal in environments without search params
    }
  }

  // Hydrate page title and chrome from Course Manifest
  if (manifest?.title) {
    document.title = `${manifest.title} — ${manifest.subtitle || 'EDU WEB STUDIO'}`;
    const brandNameEl = document.querySelector('#brandHomeBtn .brand-name');
    const brandSubEl = document.querySelector('#brandHomeBtn .brand-sub');
    if (brandNameEl) brandNameEl.textContent = manifest.title;
    if (brandSubEl) brandSubEl.textContent = manifest.subtitle || manifest.shortTitle || '';
  }

  document.getElementById('brandMarkSlot')?.appendChild(createSvgIcon('database', 16));
  document.getElementById('searchIconSlot')?.appendChild(createSvgIcon('search', 16));
  document.getElementById('examClockIconSlot')?.appendChild(createSvgIcon('clock', 16));
  document.getElementById('examPaletteIconSlot')?.appendChild(createSvgIcon('grid', 16));
  document.getElementById('closeChapterDrawerBtn')?.appendChild(createSvgIcon('close', 18));
  document.getElementById('closeContextDrawerBtn')?.appendChild(createSvgIcon('close', 18));
  document.getElementById('closeMobilePaletteBtn')?.appendChild(createSvgIcon('close', 18));
  document.getElementById('searchModalIconSlot')?.appendChild(createSvgIcon('search', 16));

  const mobileIcons = {
    overview: 'home',
    learn: 'book',
    fast8020: 'bolt',
    practice: 'edit',
    exam: 'award',
    library: 'folder'
  };
  document.querySelectorAll('#mobileBottomNav .mob-nav-btn').forEach((btn) => {
    const dest = btn.getAttribute('data-dest');
    const slot = btn.querySelector('.mob-nav-icon');
    if (slot && mobileIcons[dest]) slot.appendChild(createSvgIcon(mobileIcons[dest], 18));
  });

  applyTheme(state.theme);
  applyFontScale(state.fontScale);
  applyReadingWidth(state.readingWidth);
  applyExperimentalPreviewIfRequested();

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => navigateTo('overview'));
  document.querySelectorAll('[data-dest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dest = btn.getAttribute('data-dest');
      if (dest === 'practice') {
        navigateTo('practice', { practiceSubView: 'hub', studyModeTab: 'goals' });
      } else if (dest === 'exam') {
        navigateTo('exam', { practiceSubView: 'hub', examTab: 'setup' });
      } else {
        navigateTo(dest);
      }
    });
  });

  document.getElementById('openSearchBtn')?.addEventListener('click', openSearchModal);
  document.getElementById('closeSearchModalBtn')?.addEventListener('click', closeSearchModal);
  document.getElementById('searchBackdrop')?.addEventListener('click', closeSearchModal);
  document.getElementById('globalSearchInput')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.getElementById('mobileChapterBackdrop')?.addEventListener('click', closeChapterDrawer);
  document.getElementById('closeChapterDrawerBtn')?.addEventListener('click', closeChapterDrawer);
  document.getElementById('contextDrawerBackdrop')?.addEventListener('click', closeContextDrawer);
  document.getElementById('closeContextDrawerBtn')?.addEventListener('click', closeContextDrawer);
  document.getElementById('examPaletteToggleBtn')?.addEventListener('click', toggleMobilePalette);
  document.getElementById('mobilePaletteBackdrop')?.addEventListener('click', closeMobilePalette);
  document.getElementById('closeMobilePaletteBtn')?.addEventListener('click', closeMobilePalette);
  document.getElementById('modalBackdrop')?.addEventListener('click', closeModal);

  document.getElementById('examSubmitBtn')?.addEventListener('click', confirmSubmitExam);
  document.getElementById('examExitBtn')?.addEventListener('click', () => {
    stopTimer();
    const backDest = state.mode === 'exam' ? 'exam' : 'overview';
    state.practiceSubView = 'hub';
    navigateTo(backDest);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.querySelector('.custom-select.is-open')) { closeAllCustomSelects(); return; }
      if (isModalOpen()) { closeModal(); return; }
      if (isSearchOpen()) { closeSearchModal(); return; }
      if (!document.getElementById('contextDrawer')?.classList.contains('is-hidden')) {
        closeContextDrawer();
        return;
      }
      if (!document.getElementById('mobilePaletteDrawer').classList.contains('is-hidden')) {
        closeMobilePalette();
        return;
      }
      closeChapterDrawer();
      return;
    }

    if (isModalOpen() || isSearchOpen() || e.ctrlKey || e.altKey || e.metaKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.closest?.('.custom-select')) return;

    if (e.key === '/') {
      e.preventDefault();
      openSearchModal();
      return;
    }

    if (state.dest === 'practice' && state.practiceSubView === 'hub' && state.studyModeTab === 'flashcards') {
      const deck = buildFlashcardDeck({
        conceptCards: CONCEPT_FLASHCARDS,
        qbank: UNIFIED_QBANK,
        deepTheoryUnits: DEEP_THEORY_UNITS,
        deckType: state.flashcardDeckType || 'concepts',
        unitId: state.flashcardUnitFilter === 'all' ? null : state.flashcardUnitFilter,
        masteryMap: state.saved.flashcardMastery || {},
        dueOnly: Boolean(state.flashcardDueOnly)
      });
      const total = deck.length;
      if (total > 0) {
        const curCard = deck[Math.min(state.flashcardIndex, total - 1)];
        if (e.code === 'Space') {
          e.preventDefault();
          state.flashcardFlipped = !state.flashcardFlipped;
          renderCurrentDestination();
          return;
        }
        if (['1', '2', '3'].includes(e.key)) {
          const map = { 1: 'again', 2: 'hard', 3: 'mastered' };
          state.saved.flashcardMastery[curCard.cardId] = map[e.key];
          writeSavedProgress(state.saved);
          state.flashcardFlipped = false;
          state.flashcardIndex = (state.flashcardIndex + 1) % total;
          renderCurrentDestination();
          return;
        }
      }
    }

    if ((state.dest === 'practice' || state.dest === 'exam') && state.practiceSubView === 'active' && state.layout === 'single' && state.items.length) {
      if (e.key === 'ArrowRight' && state.currentIdx < state.items.length - 1) {
        jumpTo(state.currentIdx + 1);
      } else if (e.key === 'ArrowLeft' && state.currentIdx > 0) {
        jumpTo(state.currentIdx - 1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const optIdx = Number(e.key) - 1;
        if (state.items[state.currentIdx]?.opts?.[optIdx] !== undefined) {
          selectOption(state.currentIdx, optIdx);
        }
      } else if (e.key.toLowerCase() === 'f') {
        toggleFlag(state.items[state.currentIdx].id);
      }
    }
  });

  renderCurrentDestination();
  return { state, storageKeys, navigateTo };
}
