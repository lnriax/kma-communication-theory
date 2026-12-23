/**
 * Pure Blueprint Exam selection, validation filtering, and CLO/Topic analytics
 * shared between the browser application and automated node:test validation.
 */

import { buildLearningPath } from '../../core/learning-engine/learning-path.js';

export { buildLearningPath };

export const VERIFIED_EXAM_STATUSES = new Set([
  'source_verified',
  'independently_verified'
]);

export const VALIDATION_STATUS_LABELS = {
  source_verified: 'Đã xác minh nguồn',
  independently_verified: 'Kiểm chứng độc lập',
  partially_verified: 'Xác minh một phần (có lưu ý)',
  ambiguous: 'Mơ hồ — đang rà soát',
  incorrect: 'Sai học thuật',
  unverified: 'AI đề xuất — Chưa xác minh'
};

export function isQuestionExamEligible(meta) {
  return Boolean(meta && VERIFIED_EXAM_STATUSES.has(meta.validationStatus));
}

function defaultShuffle(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Assemble an Official Blueprint Exam session strictly respecting:
 * - No unverified, ambiguous, partially_verified, or incorrect questions.
 * - Never exceed entry.questionCount for any CLO.
 * - Report exact CLO shortages transparently without backfilling with AI questions.
 */
export function buildBlueprintExamSelection({
  blueprint,
  bank,
  extras = [],
  validation,
  rng = Math.random
}) {
  const allVerifiedPool = [...bank, ...extras]
    .map((q) => {
      const meta = validation[q.id];
      return meta && isQuestionExamEligible(meta) ? { ...q, opts: [...q.opts], academicMeta: meta } : null;
    })
    .filter(Boolean);

  const byCloEntry = new Map();
  for (const item of allVerifiedPool) {
    const key = item.academicMeta.cloEntryId;
    if (!byCloEntry.has(key)) byCloEntry.set(key, []);
    byCloEntry.get(key).push(item);
  }

  const selected = [];
  const shortages = [];
  const perCloCounts = [];

  for (const entry of blueprint.entries || []) {
    const candidates = defaultShuffle(byCloEntry.get(entry.entryId) || [], rng);
    const takeCount = Math.min(entry.questionCount, candidates.length);
    const picked = candidates.slice(0, takeCount);
    selected.push(...picked);

    const deficit = entry.questionCount - takeCount;
    perCloCounts.push({
      entryId: entry.entryId,
      learningOutcomeCode: entry.learningOutcomeIds?.find((x) => x.startsWith('LO-')) || entry.entryId,
      cloGroup: entry.chapterRef,
      topicId: entry.topicId,
      required: entry.questionCount,
      selected: takeCount,
      shortage: deficit
    });

    if (deficit > 0) {
      shortages.push({
        entryId: entry.entryId,
        learningOutcomeCode: entry.learningOutcomeIds?.find((x) => x.startsWith('LO-')) || entry.entryId,
        cloGroup: entry.chapterRef,
        topicId: entry.topicId,
        topicLabelRaw: entry.topicLabelRaw,
        cognitiveLevel: entry.cognitiveLevel,
        required: entry.questionCount,
        availableVerified: takeCount,
        shortage: deficit
      });
    }
  }

  const excludedFlaggedIds = [...bank, ...extras]
    .map((q) => q.id)
    .filter((id) => !isQuestionExamEligible(validation[id]));

  const durationMinutes = Number.isFinite(blueprint?.durationMinutes) ? blueprint.durationMinutes : 60;

  return {
    blueprintId: blueprint.blueprintId,
    blueprintTitle: blueprint.title,
    durationMinutes,
    durationSec: durationMinutes * 60,
    materialsAllowed: Boolean(blueprint?.materialsAllowed),
    totalRequired: blueprint?.totals?.totalQuestions || 50,
    totalSelected: selected.length,
    shortageTotal: shortages.reduce((acc, s) => acc + s.shortage, 0),
    shortages,
    perCloCounts,
    excludedFlaggedIds,
    items: selected
  };
}

/**
 * Compute per-CLO and per-topic breakdown after submission.
 * Derives CLO groups dynamically from blueprint entries or items (no hardcoded course names).
 */
export function computeAcademicBreakdown({ items, answers, validation, topics = [], blueprint = null, cloGroupLabels = null }) {
  const topicMap = new Map(topics.map((t) => [t.id, t]));
  const cloMap = new Map();

  for (const entry of blueprint?.entries || []) {
    const grp = entry.chapterRef || entry.cloGroup;
    if (grp && !cloMap.has(grp)) {
      cloMap.set(grp, { id: grp, label: cloGroupLabels?.[grp] || grp, ok: 0, total: 0 });
    }
  }
  const perTopicMap = new Map();

  items.forEach((q, idx) => {
    const meta = q.academicMeta || validation?.[q.id] || null;
    const isCorrect = answers[idx] === q.ans;

    const cloKey = meta?.cloGroup || q.cloGroup || null;
    if (cloKey) {
      if (!cloMap.has(cloKey)) {
        cloMap.set(cloKey, { id: cloKey, label: cloGroupLabels?.[cloKey] || cloKey, ok: 0, total: 0 });
      }
      const cloRow = cloMap.get(cloKey);
      cloRow.total += 1;
      if (isCorrect) cloRow.ok += 1;
    }

    if (meta?.topicId) {
      if (!perTopicMap.has(meta.topicId)) {
        const t = topicMap.get(meta.topicId);
        perTopicMap.set(meta.topicId, {
          topicId: meta.topicId,
          title: t?.title || meta.topicId,
          unitId: meta.unitId || null,
          ok: 0,
          total: 0
        });
      }
      const tr = perTopicMap.get(meta.topicId);
      tr.total += 1;
      if (isCorrect) tr.ok += 1;
    }
  });

  const cloBreakdown = [...cloMap.values()]
    .filter((r) => r.total > 0)
    .map((r) => ({ ...r, pct: Math.round((r.ok / r.total) * 100) }));

  const topicBreakdown = [...perTopicMap.values()]
    .map((r) => ({ ...r, pct: Math.round((r.ok / r.total) * 100) }))
    .sort((a, b) => a.pct - b.pct);

  let knowledgeOk = 0;
  let knowledgeTotal = 0;
  let appOk = 0;
  let appTotal = 0;

  items.forEach((q, idx) => {
    const cog = q.cognitiveLevel;
    if (!cog) return;
    const isCorrect = answers[idx] === q.ans;
    if (cog === 'remember' || cog === 'understand') {
      knowledgeTotal += 1;
      if (isCorrect) knowledgeOk += 1;
    } else if (cog === 'apply' || cog === 'analyze' || cog === 'evaluate') {
      appTotal += 1;
      if (isCorrect) appOk += 1;
    }
  });

  const knowledge = {
    label: 'Kiến thức nền (Nhận biết & Thông hiểu)',
    ok: knowledgeOk,
    total: knowledgeTotal,
    pct: knowledgeTotal > 0 ? Math.round((knowledgeOk / knowledgeTotal) * 100) : 0,
    sufficientSample: knowledgeTotal >= 3
  };
  const application = {
    label: 'Vận dụng & Phân tích (Áp dụng, Phân tích, Đánh giá)',
    ok: appOk,
    total: appTotal,
    pct: appTotal > 0 ? Math.round((appOk / appTotal) * 100) : 0,
    sufficientSample: appTotal >= 3
  };

  let summaryNote = 'Chưa đủ số câu tối thiểu (≥ 3 câu/nhóm) để phân tách đáng tin cậy giữa lỗi kiến thức nền và lỗi vận dụng.';
  if (knowledge.sufficientSample && application.sufficientSample) {
    if (knowledge.pct < 70 && application.pct < 70) {
      summaryNote = 'Cả kiến thức nền và kỹ năng vận dụng đều cần củng cố: nên đọc kỹ lại phần Trực giác/Định nghĩa rồi làm bài tập từng bước.';
    } else if (knowledge.pct - application.pct >= 15) {
      summaryNote = 'Bạn nắm khái niệm nền khá tốt nhưng đang mất điểm ở câu vận dụng/phân tích: hãy luyện thêm các Ví dụ giải sâu và câu hỏi ĐSQH/thuật toán.';
    } else if (application.pct - knowledge.pct >= 15) {
      summaryNote = 'Kỹ năng giải bài tập khá tốt nhưng còn nhầm lẫn ở định nghĩa/thuật ngữ nền: hãy dùng Active Recall và Flashcards để chốt lại khái niệm.';
    } else {
      summaryNote = 'Tỷ lệ đúng cân bằng giữa nhận thức khái niệm nền và vận dụng giải bài tập.';
    }
  }

  const cognitiveDiagnostics = { knowledge, application, summaryNote };

  return { cloBreakdown, topicBreakdown, cognitiveDiagnostics };
}

/**
 * Filter and sort 35 CLO coverage rows for the Exam Blueprint workspace.
 */
export function filterAndSortBlueprintRows(
  rows,
  {
    query = '',
    cloGroup = 'all',
    coverageFilter = 'all',
    sortBy = 'matrix'
  } = {}
) {
  const q = String(query || '').trim().toLowerCase();
  const filtered = (rows || []).filter((r) => {
    if (cloGroup !== 'all' && r.cloGroup !== cloGroup) return false;
    if (coverageFilter === 'covered' && r.shortage > 0) return false;
    if (coverageFilter === 'gap' && r.shortage === 0) return false;
    if (coverageFilter === 'flagged' && (!Array.isArray(r.flaggedIds) || r.flaggedIds.length === 0)) return false;
    if (q) {
      const hay = `${r.cloCode} ${r.topicLabelRaw} ${r.sourceLocation}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortBy === 'shortage_first') {
    return [...filtered].sort((a, b) => b.shortage - a.shortage || b.required - a.required);
  }
  if (sortBy === 'count_desc') {
    return [...filtered].sort((a, b) => b.required - a.required || b.shortage - a.shortage);
  }
  return filtered;
}

/**
 * Aggregate saved wrong question IDs into weak Learning Units sorted by wrong count.
 */
export function computeWeakUnitsFromWrongIds({ wrongIds = [], validation = {}, learningUnits = [] }) {
  const unitMap = new Map(learningUnits.map((u) => [u.unitId, u]));
  const counts = new Map();
  for (const rawId of wrongIds) {
    const meta = validation[rawId] || validation[Number(rawId)];
    if (!meta?.unitId) continue;
    if (!counts.has(meta.unitId)) {
      counts.set(meta.unitId, {
        unitId: meta.unitId,
        topicId: meta.topicId,
        title: unitMap.get(meta.unitId)?.title || meta.unitId,
        wrongCount: 0,
        questionIds: []
      });
    }
    const row = counts.get(meta.unitId);
    row.wrongCount += 1;
    row.questionIds.push(rawId);
  }
  return [...counts.values()].sort((a, b) => b.wrongCount - a.wrongCount);
}

/**
 * Pick one clear recommended next Learning Unit for Overview:
 * - First incomplete Essential unit (respecting prerequisite topological order),
 * - Or weakest topic unit if all Essential units are completed,
 * - Or first incomplete unit overall.
 */
export function getRecommendedNextUnit({ subjectContent, completedUnitIds = [], weakUnits = [] }) {
  const completed = new Set(completedUnitIds);
  const pathRes = buildLearningPath(subjectContent, { depth: 'essential', completedUnitIds });
  const nextEssential = pathRes.pathUnits.find((u) => !completed.has(u.unitId));
  if (nextEssential) {
    const full = subjectContent.learningUnits.find((u) => u.unitId === nextEssential.unitId);
    return {
      unitId: nextEssential.unitId,
      title: nextEssential.title,
      priorityTier: nextEssential.priorityTier,
      reason: nextEssential.isPrerequisiteBridge
        ? 'Kiến thức nền tảng tiên quyết cần nắm trước các bài trọng tâm.'
        : full?.examAlignment?.whyItMattersInExam || 'Bài học tiếp theo trong Lộ trình Essential (80/20).'
    };
  }
  if (weakUnits.length > 0) {
    const w = weakUnits[0];
    return {
      unitId: w.unitId,
      title: w.title,
      priorityTier: 'weak_review',
      reason: `Đang có ${w.wrongCount} câu sai gần nhất ở chủ đề này — nên ôn lại trước khi thi thử.`
    };
  }
  const nextAny = pathRes.allUnits.find((u) => !completed.has(u.unitId)) || pathRes.allUnits[0];
  return {
    unitId: nextAny.unitId,
    title: nextAny.title,
    priorityTier: nextAny.priorityTier,
    reason: completed.size >= pathRes.allUnits.length
      ? 'Đã hoàn thành toàn bộ 10 bài học — tiếp tục củng cố hoặc thi thử.'
      : 'Bài học mở rộng tiếp theo ngoài lộ trình Essential.'
  };
}
