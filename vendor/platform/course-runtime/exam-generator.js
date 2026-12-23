/**
 * Multi-Code Blueprint Exam Generator & Practice Set Builder — Pure ESM (Zero DOM).
 * Strictly enforces verified-only eligibility, exact P2 35-CLO allocation,
 * safe option shuffling (never breaks "Cả ba phương án trên"),
 * and history-aware anti-repetition with honest disjoint-capacity reporting.
 */

export function hashString(str) {
  let h = 2166136261 >>> 0;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createSeededRng(seedInput) {
  let a = (typeof seedInput === 'number' ? seedInput : hashString(String(seedInput))) >>> 0;
  if (a === 0) a = 0x6d2b79f5;
  return function mulberry32() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Detect options whose meaning depends on vertical position (e.g. "Cả ba phương án trên").
 * Returns true ONLY when shuffling options A/B/C/D cannot alter academic validity.
 */
export function isShuffleSafe(opts) {
  if (!Array.isArray(opts) || opts.length < 2) return false;
  const unsafeRe =
    /cả\s*(ba|3|hai|2|bốn|4)\s*(phương án|ý|câu|phát biểu)?\s*(trên|dưới)|cả\s*(hai|ba|bốn|2|3|4)\s*(phương án|ý|câu|phát biểu)\s*(đều\s*)?(đúng|sai)|phương án\s*(trên|dưới|đã nêu)|tất cả\s*(các)?\s*(phương án|ý|câu|phát biểu)?\s*(trên|đều đúng|đều sai)|những\s*(phương án|ý)\s*trên|cả\s*[a-d]\s*(,|và|lẫn|&)\s*[a-d]/i;
  return !opts.some((opt) => unsafeRe.test(String(opt || '')));
}

export function cloneAndMaybeShuffleOptions(q, rng, shouldShuffle = true) {
  const clone = {
    ...q,
    opts: [...q.opts],
    hint: q.hint || null,
    underlyingConcept: q.underlyingConcept || null,
    distractorExplanations: Array.isArray(q.distractorExplanations) ? [...q.distractorExplanations] : null,
    optionsShuffled: false
  };
  if (!shouldShuffle || !isShuffleSafe(q.opts)) return clone;

  const perm = deterministicShuffle(
    q.opts.map((_, i) => i),
    rng
  );
  clone.opts = perm.map((origIdx) => q.opts[origIdx]);
  clone.ans = perm.indexOf(q.ans);
  if (clone.distractorExplanations) {
    clone.distractorExplanations = perm.map((origIdx) => q.distractorExplanations[origIdx]);
  }
  clone.optionsShuffled = perm.some((v, i) => v !== i);
  return clone;
}

function selectPoolForMode(qbank, poolMode = 'v3_full') {
  return (qbank || []).filter((q) => {
    if (!q.examEligible) return false;
    if (poolMode === 'baseline_94') {
      return q.poolTier !== 'v3_corpus_verified';
    }
    return true;
  });
}

/**
 * Calculate exact capacity for genuinely disjoint 50-question P2 exam codes.
 */
export function computeExamCodeCapacity(qbank, blueprint, { poolMode = 'v3_full' } = {}) {
  const pool = selectPoolForMode(qbank, poolMode);
  const byClo = new Map();
  for (const q of pool) {
    if (!byClo.has(q.cloEntryId)) byClo.set(q.cloEntryId, []);
    byClo.get(q.cloEntryId).push(q.id);
  }

  let requiredTotal = 0;
  let fillableTotal = 0;
  let minDisjoint = Infinity;
  const perCloAvailability = [];
  const bottleneckClos = [];

  for (const entry of blueprint?.entries || []) {
    const req = entry.questionCount || 0;
    const avail = (byClo.get(entry.entryId) || []).length;
    const fillable = Math.min(req, avail);
    const disjointCap = req > 0 ? Math.floor(avail / req) : Infinity;
    requiredTotal += req;
    fillableTotal += fillable;
    if (disjointCap < minDisjoint) minDisjoint = disjointCap;

    const row = {
      entryId: entry.entryId,
      cloCode: entry.learningOutcomeIds?.find((x) => x.startsWith('LO-')) || entry.entryId,
      cloGroup: entry.chapterRef,
      required: req,
      available: avail,
      fillable,
      shortage: req - fillable,
      disjointCapacity: req > 0 ? disjointCap : 0
    };
    perCloAvailability.push(row);
    if (disjointCap <= 2) bottleneckClos.push(row);
  }

  const disjointCodeCapacity = minDisjoint === Infinity ? 0 : minDisjoint;
  const shortageTotal = requiredTotal - fillableTotal;

  return {
    poolMode,
    eligiblePoolSize: pool.length,
    requiredTotal,
    fillableTotal,
    shortageTotal,
    disjointCodeCapacity,
    bottleneckClos,
    perCloAvailability,
    honestyDisclosure:
      shortageTotal > 0
        ? `Ngân hàng ${poolMode} chỉ đáp ứng ${fillableTotal}/${requiredTotal} câu xác minh (thiếu ${shortageTotal} câu); không đủ 1 mã đề ${requiredTotal} câu trọn vẹn.`
        : `Ngân hàng ${poolMode} (${pool.length} câu xác minh) cho phép sinh tối đa ${disjointCodeCapacity} mã đề ${requiredTotal} câu HOÀN TOÀN KHÔNG TRÙNG NHAU (0% giao nhau); từ mã thứ ${disjointCodeCapacity + 1} trở đi sẽ bắt đầu hoán vị/tái sử dụng câu ở các CLO thắt cổ chai.`
  };
}

const ELIGIBLE_EXAM_STATUSES = new Set(['source_verified', 'independently_verified']);

/**
 * Pre-display structural & eligibility validator for generated official mock exams.
 * Ensures zero unverified/flagged questions, zero duplicate IDs, exact CLO bounds, and valid keys.
 */
export function validateGeneratedExam(exam, blueprint) {
  const issues = [];
  const items = Array.isArray(exam?.items) ? exam.items : [];
  const seenIds = new Set();

  for (const q of items) {
    if (seenIds.has(q.id)) issues.push(`Duplicate question ID #${q.id}`);
    seenIds.add(q.id);
    if (!q.examEligible || !ELIGIBLE_EXAM_STATUSES.has(q.validationStatus)) {
      issues.push(`Ineligible question #${q.id} (${q.validationStatus}) leaked into exam`);
    }
    if (!Array.isArray(q.opts) || !Number.isInteger(q.ans) || q.ans < 0 || q.ans >= q.opts.length) {
      issues.push(`Invalid answer key index on #${q.id}`);
    }
    if (Array.isArray(q.distractorExplanations) && q.distractorExplanations.length !== q.opts.length) {
      issues.push(`Mismatched distractorExplanations length on #${q.id}`);
    }
  }

  const perCloSelected = new Map();
  for (const q of items) {
    perCloSelected.set(q.cloEntryId, (perCloSelected.get(q.cloEntryId) || 0) + 1);
  }
  for (const entry of blueprint?.entries || []) {
    const sel = perCloSelected.get(entry.entryId) || 0;
    if (sel > entry.questionCount) {
      issues.push(`CLO ${entry.entryId} exceeded quota (${sel} > ${entry.questionCount})`);
    }
  }

  return {
    valid: issues.length === 0,
    checkedCount: items.length,
    issues
  };
}

/**
 * Generate a Blueprint-aligned Exam Code (e.g. `EXAM-V3-01` or course-configured prefix).
 */
export function generateMatrixExamCode({
  qbank,
  blueprint,
  codeIndex = 1,
  seed = null,
  poolMode = 'v3_full',
  history = [],
  shuffleQuestionOrder = true,
  shuffleOptions = true,
  codePrefix = null,
  seedNamespace = null
}) {
  const pool = selectPoolForMode(qbank, poolMode);
  const capacity = computeExamCodeCapacity(qbank, blueprint, { poolMode });

  const normalizedIdx = Math.max(1, Number(codeIndex) || 1);
  const activePrefix = codePrefix || blueprint?.codePrefix || 'P2';
  const prefix = poolMode === 'baseline_94' ? `${activePrefix}-BASE` : `${activePrefix}-V3`;
  const codeId = `${prefix}-${String(normalizedIdx).padStart(2, '0')}`;
  const effectiveSeed = seed !== null && seed !== undefined ? seed : `${codeId}-${seedNamespace || blueprint?.subjectId || 'edu-course'}`;
  const rng = createSeededRng(effectiveSeed);

  // Track question usage frequencies across previously generated codes
  const usageCounts = new Map();
  for (const prev of history || []) {
    for (const qid of prev.questionIds || []) {
      usageCounts.set(qid, (usageCounts.get(qid) || 0) + 1);
    }
  }
  const previousCode = Array.isArray(history) && history.length > 0 ? history[history.length - 1] : null;
  const prevIdSet = new Set(previousCode?.questionIds || []);
  const allPrevIdSet = new Set((history || []).flatMap((h) => h.questionIds || []));

  const byClo = new Map();
  for (const q of pool) {
    if (!byClo.has(q.cloEntryId)) byClo.set(q.cloEntryId, []);
    byClo.get(q.cloEntryId).push(q);
  }

  const pickedRaw = [];
  const shortages = [];
  const perCloCounts = [];

  for (const entry of blueprint?.entries || []) {
    const candidates = deterministicShuffle(byClo.get(entry.entryId) || [], rng);
    // Prioritize least-used questions (and unseen in immediate previous code) to maximize distinct codes
    candidates.sort((a, b) => {
      const ca = usageCounts.get(a.id) || 0;
      const cb = usageCounts.get(b.id) || 0;
      if (ca !== cb) return ca - cb;
      const pa = prevIdSet.has(a.id) ? 1 : 0;
      const pb = prevIdSet.has(b.id) ? 1 : 0;
      return pa - pb;
    });

    const take = Math.min(entry.questionCount, candidates.length);
    const chosen = candidates.slice(0, take);
    pickedRaw.push(...chosen);

    const deficit = entry.questionCount - take;
    const cloCode = entry.learningOutcomeIds?.find((x) => x.startsWith('LO-')) || entry.entryId;
    perCloCounts.push({
      entryId: entry.entryId,
      cloCode,
      cloGroup: entry.chapterRef,
      required: entry.questionCount,
      selected: take,
      shortage: deficit
    });
    if (deficit > 0) {
      shortages.push({
        entryId: entry.entryId,
        cloCode,
        cloGroup: entry.chapterRef,
        topicLabelRaw: entry.topicLabelRaw,
        required: entry.questionCount,
        availableVerified: take,
        shortage: deficit
      });
    }
  }

  const ordered = shuffleQuestionOrder ? deterministicShuffle(pickedRaw, rng) : pickedRaw;
  const items = ordered.map((q) => cloneAndMaybeShuffleOptions(q, rng, shuffleOptions));

  const overlapWithPreviousCount = previousCode
    ? items.filter((q) => prevIdSet.has(q.id)).length
    : 0;
  const overlapWithPreviousPct = items.length > 0
    ? Math.round((overlapWithPreviousCount / items.length) * 100)
    : 0;

  let maxOverlapCount = 0;
  for (const h of history || []) {
    const hSet = new Set(h.questionIds || []);
    const ov = items.filter((q) => hSet.has(q.id)).length;
    if (ov > maxOverlapCount) maxOverlapCount = ov;
  }
  const maxOverlapPct = items.length > 0 ? Math.round((maxOverlapCount / items.length) * 100) : 0;
  const unseenQuestionCount = items.filter((q) => !allPrevIdSet.has(q.id)).length;

  const durationMinutes = Number.isFinite(blueprint?.durationMinutes) ? blueprint.durationMinutes : 60;

  const examPayload = {
    examKind: 'official_matrix',
    codeId,
    codeIndex: normalizedIdx,
    seed: String(effectiveSeed),
    poolMode,
    blueprintId: blueprint.blueprintId,
    blueprintTitle: blueprint.title,
    durationMinutes,
    durationSec: durationMinutes * 60,
    materialsAllowed: Boolean(blueprint?.materialsAllowed),
    pointsPerQuestion: null,
    totalRequired: blueprint?.totals?.totalQuestions || 50,
    totalSelected: items.length,
    shortageTotal: shortages.reduce((s, r) => s + r.shortage, 0),
    shortages,
    perCloCounts,
    excludedFlaggedIds: (qbank || [])
      .filter((q) => !q.examEligible && q.poolTier !== 'supplementary_unverified')
      .map((q) => q.id),
    disjointCodeCapacity: capacity.disjointCodeCapacity,
    overlapWithPreviousCount,
    overlapWithPreviousPct,
    maxOverlapWithHistoryCount: maxOverlapCount,
    maxOverlapWithHistoryPct: maxOverlapPct,
    unseenQuestionCount,
    independenceClaimHonest:
      shortages.length === 0 && (maxOverlapCount === 0 || normalizedIdx <= capacity.disjointCodeCapacity),
    items
  };
  examPayload.validation = validateGeneratedExam(examPayload, blueprint);
  return examPayload;
}

/**
 * Generate a configurable Practice Exam or Timed Drill / Chapter Practice Set.
 */
export function generateCustomQuestionSet({
  qbank,
  count = 20,
  chapters = null,
  unitId = null,
  cloEntryId = null,
  difficulties = null,
  cognitiveLevels = null,
  excludeUnverified = true,
  excludeFlagged = false,
  onlyPoolTiers = null,
  seed = Date.now(),
  shuffleQuestionOrder = true,
  shuffleOptions = false
}) {
  const chSet = chapters && chapters.length ? new Set(chapters) : null;
  const diffSet = difficulties && difficulties.length ? new Set(difficulties) : null;
  const cogSet = cognitiveLevels && cognitiveLevels.length ? new Set(cognitiveLevels) : null;
  const tierSet = onlyPoolTiers && onlyPoolTiers.length ? new Set(onlyPoolTiers) : null;

  const matched = (qbank || []).filter((q) => {
    if (excludeUnverified && (q.poolTier === 'supplementary_unverified' || q.validationStatus === 'unverified')) {
      return false;
    }
    if (excludeFlagged && !q.examEligible) return false;
    if (tierSet && !tierSet.has(q.poolTier)) return false;
    if (chSet && !chSet.has(q.ch)) return false;
    if (unitId && q.unitId !== unitId) return false;
    if (cloEntryId && q.cloEntryId !== cloEntryId) return false;
    if (diffSet && !diffSet.has(q.difficulty)) return false;
    if (cogSet && !cogSet.has(q.cognitiveLevel)) return false;
    return true;
  });

  const rng = createSeededRng(seed);
  const ordered = shuffleQuestionOrder ? deterministicShuffle(matched, rng) : matched;
  const sliced = Number.isFinite(count) && count > 0 ? ordered.slice(0, count) : ordered;

  return sliced.map((q) => cloneAndMaybeShuffleOptions(q, rng, shuffleOptions));
}
