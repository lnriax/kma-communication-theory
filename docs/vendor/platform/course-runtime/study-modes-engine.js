/**
 * Study Modes, Retrieval Queues, Statistical Weakness Diagnosis & Local Backup Engine
 * Pure ESM (Zero DOM). Shares UNIFIED_QBANK & DEEP_THEORY_UNITS cleanly.
 */

import { cloneAndMaybeShuffleOptions, createSeededRng } from './exam-generator.js';
import {
  createScopedBackupPayload,
  validateScopedBackupPayload
} from '../storage-namespace/namespace.js';

export const STUDY_MODES = [
  {
    id: 'guided',
    group: 'theory',
    title: 'Học từng bước (Guided Learning)',
    shortDesc: 'Đọc lần lượt từng khối lý thuyết từ ngữ cảnh → trực giác → công thức → ví dụ kèm câu tự kiểm tra xen kẽ.'
  },
  {
    id: 'active_recall',
    group: 'retrieval',
    title: 'Gợi nhớ Chủ động (Active Recall)',
    shortDesc: 'Tự nhớ lại định nghĩa, quy tắc và công thức trước khi lật đáp án chuẩn; chấm mức độ tự tin của bạn.'
  },
  {
    id: 'flashcards',
    group: 'retrieval',
    title: 'Thẻ ghi nhớ (Flashcards)',
    shortDesc: 'Bộ thẻ Khái niệm ↔ Định nghĩa và Câu hỏi ↔ Lời giải có đánh dấu Đã thuộc / Cần ôn lại.'
  },
  {
    id: 'lesson_practice',
    group: 'practice',
    title: 'Luyện theo Bài học (Lesson Practice)',
    shortDesc: 'Tập trung đúng các câu hỏi đã kiểm chứng thuộc bài học bạn vừa đọc.'
  },
  {
    id: 'chapter_practice',
    group: 'practice',
    title: 'Luyện theo Chương & Độ khó',
    shortDesc: 'Chọn 1 hoặc nhiều chương kết hợp lọc 5 mức độ khó (Foundation → Challenging).'
  },
  {
    id: 'mixed_practice',
    group: 'practice',
    title: 'Luyện Tổng hợp Phân bố (Mixed Practice)',
    shortDesc: 'Trộn đều câu hỏi có kiểm soát tỷ lệ across tất cả các chương và nhóm chuẩn đầu ra.'
  },
  {
    id: 'weakness_training',
    group: 'practice',
    title: 'Khắc phục Điểm yếu (Weakness Training)',
    shortDesc: 'Tổng hợp thống kê từ >= 2 lượt làm bài trên mỗi chủ đề/CLO; không vội đánh giá chỉ qua 1 câu.'
  },
  {
    id: 'timed_drill',
    group: 'exam',
    title: 'Luyện Phản xạ Có Thời gian (Timed Drill)',
    shortDesc: 'Tùy chỉnh số câu (10 / 20 / 30) và thời lượng (10 / 15 / 25 phút) để rèn tốc độ giải đề.'
  },
  {
    id: 'mock_exam',
    group: 'exam',
    title: 'Thi thử Đa Mã đề (Mock Exam)',
    shortDesc: 'Clean Exam Mode bấm giờ liên tục bám sát Ma trận đề thi chính thức, sinh nhiều mã đề không trùng.'
  },
  {
    id: 'review_mistakes',
    group: 'practice',
    title: 'Ôn lại Câu sai (Review Mistakes)',
    shortDesc: 'Xem lại từng câu đã làm sai kèm giải thích chi tiết, liên kết bài học và luyện lại ngay.'
  }
];

/**
 * Statistical weakness analyzer requiring at least `minAttempts` (default 2)
 * attempts on a topic/unit or CLO before inferring weakness.
 */
export function computeStatisticalWeaknesses({
  questionStats = {},
  qbank = [],
  learningUnits = [],
  blueprintEntries = [],
  minAttempts = 2
}) {
  const unitMap = new Map((learningUnits || []).map((u) => [u.unitId, u]));
  const cloMap = new Map((blueprintEntries || []).map((e) => [e.entryId, e]));

  const unitBuckets = new Map();
  const cloBuckets = new Map();

  for (const q of qbank || []) {
    const st = questionStats[String(q.id)] || questionStats[q.id];
    if (!st || !st.attempts) continue;

    if (q.unitId) {
      if (!unitBuckets.has(q.unitId)) {
        unitBuckets.set(q.unitId, {
          unitId: q.unitId,
          title: unitMap.get(q.unitId)?.title || q.unitId,
          attempts: 0,
          wrong: 0,
          questionIds: [],
          wrongQuestionIds: []
        });
      }
      const ub = unitBuckets.get(q.unitId);
      ub.attempts += st.attempts;
      ub.wrong += st.wrong || 0;
      ub.questionIds.push(q.id);
      if ((st.wrong || 0) > 0) ub.wrongQuestionIds.push(q.id);
    }

    if (q.cloEntryId) {
      if (!cloBuckets.has(q.cloEntryId)) {
        const bp = cloMap.get(q.cloEntryId);
        cloBuckets.set(q.cloEntryId, {
          cloEntryId: q.cloEntryId,
          cloCode: q.cloCode,
          unitId: q.unitId,
          label: bp?.topicLabelRaw || q.cloCode,
          attempts: 0,
          wrong: 0,
          wrongQuestionIds: []
        });
      }
      const cb = cloBuckets.get(q.cloEntryId);
      cb.attempts += st.attempts;
      cb.wrong += st.wrong || 0;
      if ((st.wrong || 0) > 0) cb.wrongQuestionIds.push(q.id);
    }
  }

  const weakUnits = [];
  const insufficientDataUnits = [];
  for (const ub of unitBuckets.values()) {
    const accuracy = ub.attempts > 0 ? (ub.attempts - ub.wrong) / ub.attempts : 1;
    const item = { ...ub, accuracyPct: Math.round(accuracy * 100) };
    if (ub.attempts < minAttempts) {
      if (ub.wrong > 0) insufficientDataUnits.push(item);
    } else if (accuracy < 0.7 || ub.wrong >= 2) {
      weakUnits.push(item);
    }
  }

  weakUnits.sort((a, b) => a.accuracyPct - b.accuracyPct || b.wrong - a.wrong);

  const weakClos = [];
  const insufficientDataClos = [];
  for (const cb of cloBuckets.values()) {
    const accuracy = cb.attempts > 0 ? (cb.attempts - cb.wrong) / cb.attempts : 1;
    const item = { ...cb, accuracyPct: Math.round(accuracy * 100) };
    if (cb.attempts < minAttempts) {
      if (cb.wrong > 0) insufficientDataClos.push(item);
    } else if (accuracy < 0.7 || cb.wrong >= 2) {
      weakClos.push(item);
    }
  }
  weakClos.sort((a, b) => a.accuracyPct - b.accuracyPct || b.wrong - a.wrong);

  const targetUnitIds = new Set(weakUnits.map((u) => u.unitId));
  const recommendedQuestionIds = (qbank || [])
    .filter((q) => q.examEligible && targetUnitIds.has(q.unitId))
    .map((q) => q.id);

  return {
    minAttemptsRequired: minAttempts,
    weakUnits,
    weakClos,
    insufficientDataUnits,
    insufficientDataClos,
    recommendedQuestionIds
  };
}

/**
 * Stratified Mixed Practice generator ensuring even spread across Chapters C1..C5 & CLO groups.
 */
export function buildMixedPracticeSet({ qbank, count = 20, seed = Date.now(), excludeUnverified = true }) {
  const pool = (qbank || []).filter((q) => {
    if (excludeUnverified && !q.examEligible) return false;
    return true;
  });
  const rng = createSeededRng(seed);
  const chapters = ['C1', 'C2', 'C3', 'C4', 'C5'];
  const buckets = Object.fromEntries(chapters.map((ch) => [ch, []]));

  for (const q of pool) {
    if (buckets[q.ch]) buckets[q.ch].push(q);
  }
  for (const ch of chapters) {
    const arr = buckets[ch];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  const picked = [];
  let cursor = 0;
  while (picked.length < count) {
    let addedInRound = false;
    for (const ch of chapters) {
      if (picked.length >= count) break;
      const candidate = buckets[ch][cursor];
      if (candidate) {
        picked.push(candidate);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    cursor++;
  }

  return picked.map((q) => cloneAndMaybeShuffleOptions(q, rng, false));
}

/**
 * Build unified Active Recall queue combining ACTIVE_RECALL_CARDS + Deep Theory selfChecks.
 */
export function buildActiveRecallQueue({
  activeRecallCards = [],
  deepTheoryUnits = {},
  unitId = null,
  recallRatings = {}
}) {
  const items = [];
  for (const c of activeRecallCards || []) {
    if (unitId && c.unitId !== unitId) continue;
    items.push({
      id: c.id,
      unitId: c.unitId,
      unitTitle: deepTheoryUnits[c.unitId]?.title || c.unitId,
      category: c.category || 'Khái niệm & Quy tắc',
      prompt: c.prompt,
      keyCues: c.keyCues || [],
      modelAnswer: c.modelAnswer,
      sourceRef: c.sourceRef,
      rating: recallRatings[c.id] || 'unseen'
    });
  }

  for (const u of Object.values(deepTheoryUnits || {})) {
    if (unitId && u.unitId !== unitId) continue;
    for (const sc of u.understanding?.selfChecks || []) {
      items.push({
        id: sc.id,
        unitId: u.unitId,
        unitTitle: u.title,
        category: sc.kind === 'application' ? 'Vận dụng' : 'Hiểu bản chất',
        prompt: sc.prompt,
        keyCues: sc.hint ? [sc.hint] : [],
        modelAnswer: sc.modelAnswer,
        sourceRef: u.assessment?.sources?.[0]?.documentId || u.chapterTitle || 'Giáo trình môn học',
        rating: recallRatings[sc.id] || 'unseen'
      });
    }
  }

  // Sort unseen / needs_review first so active study focuses on weakest recall
  const priorityWeight = { forgot: 0, partial: 1, unseen: 2, solid: 3 };
  items.sort((a, b) => (priorityWeight[a.rating] ?? 2) - (priorityWeight[b.rating] ?? 2));
  return items;
}

/**
 * Build Flashcards deck supporting both Concept<->Definition and Verified Question<->Solution modes.
 */
export function buildFlashcardDeck({
  conceptCards = [],
  qbank = [],
  deepTheoryUnits = {},
  deckType = 'concepts',
  unitId = null,
  chapter = null,
  masteryMap = {},
  dueOnly = false
}) {
  let cards = [];
  if (deckType === 'questions') {
    cards = (qbank || [])
      .filter((q) => {
        if (!q.examEligible) return false;
        if (q.qSvg || (Array.isArray(q.opts) && q.opts.some((o) => String(o).startsWith('SVG:')))) return false;
        if (unitId && q.unitId !== unitId) return false;
        if (chapter && q.ch !== chapter) return false;
        return true;
      })
      .map((q) => ({
        cardId: `fc-q-${q.id}`,
        deck: 'questions',
        unitId: q.unitId,
        unitTitle: deepTheoryUnits[q.unitId]?.title || q.unitId,
        badge: `#${q.id} · ${q.cloCode} · ${q.difficulty}`,
        front: q.q,
        back: `Đáp án đúng: ${q.opts[q.ans]}\n\nGiải thích: ${q.exp}`,
        sourceRef: q.sourceEvidence?.[0]?.documentId || null,
        mastery: masteryMap[`fc-q-${q.id}`] || 'unseen'
      }));
  } else {
    cards = (conceptCards || [])
      .filter((c) => (!unitId || c.unitId === unitId) && (!chapter || deepTheoryUnits[c.unitId]?.chapterId === chapter))
      .map((c) => ({
        cardId: c.cardId,
        deck: 'concepts',
        unitId: c.unitId,
        unitTitle: c.unitTitle,
        badge: c.unitTitle,
        front: c.front,
        back: c.back,
        sourceRef: null,
        mastery: masteryMap[c.cardId] || 'unseen'
      }));
  }

  if (dueOnly) {
    cards = cards.filter((c) => c.mastery !== 'mastered');
  }
  const order = { again: 0, hard: 1, unseen: 2, mastered: 3 };
  cards.sort((a, b) => (order[a.mastery] ?? 2) - (order[b.mastery] ?? 2));
  return cards;
}

/**
 * Append a completed practice/exam session record cleanly to chronological Study History.
 */
export function appendStudyHistoryEntry(history = [], entry = {}, maxEntries = 50) {
  const list = Array.isArray(history) ? [...history] : [];
  const normalized = {
    id: entry.id || `hist-${Date.now()}`,
    timestamp: entry.timestamp || new Date().toISOString(),
    mode: entry.mode || 'practice',
    sourceId: entry.sourceId || '',
    title: entry.title || 'Phiên luyện tập',
    total: Number(entry.total) || 0,
    correct: Number(entry.correct) || 0,
    score10: entry.score10 ?? '0.00',
    strongTopics: Array.isArray(entry.strongTopics) ? entry.strongTopics.slice(0, 4) : [],
    weakTopics: Array.isArray(entry.weakTopics) ? entry.weakTopics.slice(0, 4) : []
  };
  list.unshift(normalized);
  return list.slice(0, maxEntries);
}

/**
 * Course-scoped JSON Backup & Restore Validation (preserves legacy schema compatibility when authorized).
 */
export function buildBackupPayload({
  courseId = null,
  storageNamespace = null,
  defaultUnitId = '',
  saved,
  theme,
  fontScale,
  readingWidth = 'wide',
  learnDepth = 'essential',
  prefs
}) {
  const safeSaved = {
    scores: saved?.scores || {},
    wrongIds: Array.isArray(saved?.wrongIds) ? saved.wrongIds : [],
    flaggedIds: Array.isArray(saved?.flaggedIds) ? saved.flaggedIds : [],
    completedUnits: Array.isArray(saved?.completedUnits) ? saved.completedUnits : [],
    completed8020Ids: Array.isArray(saved?.completed8020Ids) ? saved.completed8020Ids : [],
    questionStats: saved?.questionStats && typeof saved.questionStats === 'object' ? saved.questionStats : {},
    flashcardMastery: saved?.flashcardMastery && typeof saved.flashcardMastery === 'object' ? saved.flashcardMastery : {},
    recallRatings: saved?.recallRatings && typeof saved.recallRatings === 'object' ? saved.recallRatings : {},
    examCodeHistory: Array.isArray(saved?.examCodeHistory) ? saved.examCodeHistory : [],
    guidedStepMap: saved?.guidedStepMap && typeof saved.guidedStepMap === 'object' ? saved.guidedStepMap : {},
    studyHistory: Array.isArray(saved?.studyHistory) ? saved.studyHistory : [],
    bookmarks: Array.isArray(saved?.bookmarks) ? saved.bookmarks : [],
    unitNotes: saved?.unitNotes && typeof saved.unitNotes === 'object' ? saved.unitNotes : {},
    lastVisitedUnitId: typeof saved?.lastVisitedUnitId === 'string' ? saved.lastVisitedUnitId : defaultUnitId,
    focused8020StepMap: saved?.focused8020StepMap && typeof saved.focused8020StepMap === 'object' ? saved.focused8020StepMap : {}
  };

  return {
    ...createScopedBackupPayload({
      courseId: courseId || 'edu-course',
      storageNamespace: storageNamespace || `edu:course:${courseId || 'edu-course'}:v2`,
      saved: safeSaved,
      theme: theme === 'dark' ? 'dark' : 'light',
      fontScale: ['sm', 'md', 'lg'].includes(fontScale) ? fontScale : 'md',
      readingWidth,
      learnDepth
    }),
    prefs: prefs && typeof prefs === 'object' ? prefs : {}
  };
}

export function validateBackupPayload(
  raw,
  { expectedCourseId = null, allowLegacyUnscoped = true, acceptedLegacySchemas = [] } = {}
) {
  const errors = [];
  if (!raw || typeof raw !== 'object') {
    return { valid: false, errors: ['Tệp sao lưu không phải là đối tượng JSON hợp lệ.'] };
  }
  const scoped = validateScopedBackupPayload(raw, {
    expectedCourseId,
    allowLegacyUnscoped,
    acceptedLegacySchemas
  });
  if (!scoped.valid) errors.push(...scoped.errors);

  if (!raw.saved || typeof raw.saved !== 'object') {
    if (!errors.some((e) => e.includes('saved'))) errors.push('Thiếu đối tượng dữ liệu saved.');
  } else {
    const arrayFields = ['wrongIds', 'flaggedIds', 'completedUnits', 'completed8020Ids', 'examCodeHistory', 'studyHistory', 'bookmarks'];
    for (const f of arrayFields) {
      if (raw.saved[f] !== undefined && !Array.isArray(raw.saved[f])) {
        errors.push(`Trường saved.${f} phải là mảng.`);
      }
    }
    const objFields = ['scores', 'questionStats', 'flashcardMastery', 'recallRatings', 'guidedStepMap', 'unitNotes', 'focused8020StepMap'];
    for (const f of objFields) {
      if (raw.saved[f] !== undefined && (typeof raw.saved[f] !== 'object' || Array.isArray(raw.saved[f]))) {
        errors.push(`Trường saved.${f} phải là đối tượng.`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}
