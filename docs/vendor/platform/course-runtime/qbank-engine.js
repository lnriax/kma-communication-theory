/**
 * Unified Question Bank V3 Engine — Pure ESM (Zero DOM, Zero external deps).
 * Provides live single-source-of-truth statistics, full schema/mapping/duplicate validation,
 * and unified filtering across verified baseline, verified corpus, and supplementary AI questions.
 */

export const DIFFICULTY_LEVELS = [
  { id: 'foundation', label: 'Nền tảng (Foundation)', order: 1 },
  { id: 'basic', label: 'Cơ bản (Basic)', order: 2 },
  { id: 'intermediate', label: 'Trung bình (Intermediate)', order: 3 },
  { id: 'advanced', label: 'Nâng cao (Advanced)', order: 4 },
  { id: 'challenging', label: 'Thử thách (Challenging)', order: 5 }
];

export const COGNITIVE_LEVELS_5 = [
  { id: 'remember', label: 'Nhận biết (Remember)', order: 1 },
  { id: 'understand', label: 'Thông hiểu (Understand)', order: 2 },
  { id: 'apply', label: 'Vận dụng (Apply)', order: 3 },
  { id: 'analyze', label: 'Phân tích (Analyze)', order: 4 },
  { id: 'evaluate', label: 'Đánh giá (Evaluate)', order: 5 }
];

export const POOL_TIER_LABELS = {
  baseline_legacy: 'Ngân hàng câu hỏi gốc',
  baseline_src0046: 'Tài liệu hướng dẫn giải',
  v3_corpus_verified: 'Mở rộng Corpus (đã kiểm chứng)',
  supplementary_unverified: 'AI đề xuất (Chưa xác minh)'
};

export function getPoolTierLabel(poolTier, customLabels = null) {
  return customLabels?.[poolTier] || POOL_TIER_LABELS[poolTier] || poolTier || 'Nguồn chuẩn';
}

const VALID_DIFFICULTIES = new Set(DIFFICULTY_LEVELS.map((d) => d.id));
const VALID_COGNITIVE = new Set(COGNITIVE_LEVELS_5.map((c) => c.id));
const VALID_POOL_TIERS = new Set(Object.keys(POOL_TIER_LABELS));
const VALID_STATUSES = new Set([
  'source_verified',
  'independently_verified',
  'partially_verified',
  'ambiguous',
  'incorrect',
  'unverified'
]);

function stemTokens(text) {
  return new Set(
    String(text || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 1)
  );
}

function jaccardSet(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

/**
 * Compute live, zero-hardcode question counts and per-CLO coverage from UNIFIED_QBANK.
 */
export function computeUnifiedQBankStats(qbank, blueprint) {
  const list = Array.isArray(qbank) ? qbank : [];
  const entries = blueprint?.entries || [];

  const byChapter = {};
  const byUnit = {};
  const byDifficulty = Object.fromEntries(DIFFICULTY_LEVELS.map((d) => [d.id, 0]));
  const byCognitive = Object.fromEntries(COGNITIVE_LEVELS_5.map((c) => [c.id, 0]));
  const byPoolTier = Object.fromEntries(Object.keys(POOL_TIER_LABELS).map((k) => [k, 0]));
  const byStatus = {};

  let verifiedCount = 0;
  let baselineVerifiedCount = 0;
  let v3VerifiedCount = 0;
  let flaggedExcludedCount = 0;
  let supplementaryUnverifiedCount = 0;

  const baselineByClo = new Map();
  const v3ByClo = new Map();
  const totalByClo = new Map();
  const flaggedByClo = new Map();

  for (const q of list) {
    byChapter[q.ch] = (byChapter[q.ch] || 0) + 1;
    if (q.unitId) {
      if (!byUnit[q.unitId]) byUnit[q.unitId] = { total: 0, verified: 0, unverified: 0, flagged: 0 };
      byUnit[q.unitId].total += 1;
    }
    if (byDifficulty[q.difficulty] !== undefined) byDifficulty[q.difficulty] += 1;
    if (byCognitive[q.cognitiveLevel] !== undefined) byCognitive[q.cognitiveLevel] += 1;
    if (byPoolTier[q.poolTier] !== undefined) byPoolTier[q.poolTier] += 1;
    byStatus[q.validationStatus] = (byStatus[q.validationStatus] || 0) + 1;

    if (q.poolTier === 'supplementary_unverified' || q.validationStatus === 'unverified') {
      supplementaryUnverifiedCount += 1;
      if (q.unitId) byUnit[q.unitId].unverified += 1;
    } else if (q.examEligible) {
      verifiedCount += 1;
      if (q.unitId) byUnit[q.unitId].verified += 1;
      if (q.poolTier === 'v3_corpus_verified') v3VerifiedCount += 1;
      else baselineVerifiedCount += 1;
    } else {
      flaggedExcludedCount += 1;
      if (q.unitId) byUnit[q.unitId].flagged += 1;
    }

    if (q.cloEntryId) {
      if (!totalByClo.has(q.cloEntryId)) totalByClo.set(q.cloEntryId, []);
      if (q.poolTier !== 'supplementary_unverified') {
        totalByClo.get(q.cloEntryId).push(q.id);
      }
      if (q.examEligible) {
        if (!v3ByClo.has(q.cloEntryId)) v3ByClo.set(q.cloEntryId, []);
        v3ByClo.get(q.cloEntryId).push(q.id);
        if (q.poolTier !== 'v3_corpus_verified') {
          if (!baselineByClo.has(q.cloEntryId)) baselineByClo.set(q.cloEntryId, []);
          baselineByClo.get(q.cloEntryId).push(q.id);
        }
      } else if (q.poolTier !== 'supplementary_unverified') {
        if (!flaggedByClo.has(q.cloEntryId)) flaggedByClo.set(q.cloEntryId, []);
        flaggedByClo.get(q.cloEntryId).push(q.id);
      }
    }
  }

  const cloRows = entries.map((entry) => {
    const baseVerIds = baselineByClo.get(entry.entryId) || [];
    const v3VerIds = v3ByClo.get(entry.entryId) || [];
    const allIds = totalByClo.get(entry.entryId) || [];
    const flIds = flaggedByClo.get(entry.entryId) || [];

    const baselineFill = Math.min(entry.questionCount, baseVerIds.length);
    const v3Fill = Math.min(entry.questionCount, v3VerIds.length);
    const v3Shortage = Math.max(0, entry.questionCount - v3VerIds.length);
    const baselineShortage = Math.max(0, entry.questionCount - baseVerIds.length);

    return {
      entryId: entry.entryId,
      cloGroup: entry.chapterRef,
      cloCode: entry.learningOutcomeIds?.find((x) => x.startsWith('LO-')) || entry.entryId,
      topicId: entry.topicId,
      unitId: list.find((q) => q.cloEntryId === entry.entryId)?.unitId || null,
      topicLabelRaw: entry.topicLabelRaw,
      cognitiveLevel: entry.cognitiveLevel,
      required: entry.questionCount,
      existingCount: allIds.length,
      baselineVerifiedCount: baseVerIds.length,
      baselineFillable: baselineFill,
      baselineShortage,
      verifiedCount: v3VerIds.length,
      fillableInExamCount: v3Fill,
      shortage: v3Shortage,
      disjointCodesSupported: entry.questionCount > 0 ? Math.floor(v3VerIds.length / entry.questionCount) : 0,
      status: v3Shortage === 0 ? 'covered' : v3VerIds.length > 0 ? 'partial' : 'gap',
      baselineStatus: baselineShortage === 0 ? 'covered' : baseVerIds.length > 0 ? 'partial' : 'gap',
      questionIds: allIds,
      verifiedIds: v3VerIds,
      baselineVerifiedIds: baseVerIds,
      flaggedIds: flIds,
      sourceLocation: entry.sourceLocation
    };
  });

  const requiredTotal = cloRows.reduce((s, r) => s + r.required, 0);
  const v3FillableTotal = cloRows.reduce((s, r) => s + r.fillableInExamCount, 0);
  const v3ShortageTotal = cloRows.reduce((s, r) => s + r.shortage, 0);
  const baselineFillableTotal = cloRows.reduce((s, r) => s + r.baselineFillable, 0);
  const baselineShortageTotal = cloRows.reduce((s, r) => s + r.baselineShortage, 0);

  return {
    totalQuestions: list.length,
    officialPoolNonAiTotal: list.length - supplementaryUnverifiedCount,
    verifiedQuestions: verifiedCount,
    officialExamEligible: verifiedCount,
    baselineVerifiedQuestions: baselineVerifiedCount,
    v3CorpusVerifiedQuestions: v3VerifiedCount,
    flaggedExcludedQuestions: flaggedExcludedCount,
    unverifiedQuestions: supplementaryUnverifiedCount,
    byChapter,
    byUnit,
    byDifficulty,
    byCognitive,
    byPoolTier,
    byStatus,
    blueprintSummary: {
      requiredTotal,
      v3FillableTotal,
      v3ShortageTotal,
      v3FullCloCount: cloRows.filter((r) => r.shortage === 0).length,
      v3GapCloCount: cloRows.filter((r) => r.shortage > 0).length,
      baselineFillableTotal,
      baselineShortageTotal,
      baselineFullCloCount: cloRows.filter((r) => r.baselineShortage === 0).length,
      baselineGapCloCount: cloRows.filter((r) => r.baselineShortage > 0).length,
      disjointExamCodeCapacity: cloRows.reduce(
        (min, r) => Math.min(min, r.disjointCodesSupported),
        Infinity
      ),
      byGroup: ['CLO1', 'CLO2', 'CLO3'].map((g) => {
        const sub = cloRows.filter((r) => r.cloGroup === g);
        return {
          cloGroup: g,
          required: sub.reduce((s, r) => s + r.required, 0),
          v3Fillable: sub.reduce((s, r) => s + r.fillableInExamCount, 0),
          v3Shortage: sub.reduce((s, r) => s + r.shortage, 0),
          baselineFillable: sub.reduce((s, r) => s + r.baselineFillable, 0),
          baselineShortage: sub.reduce((s, r) => s + r.baselineShortage, 0)
        };
      })
    },
    cloRows
  };
}

/**
 * Full Question Bank Gate Validator:
 * Detects missing CLO/Unit mappings, invalid enums, out-of-range answers,
 * unverified/flagged items marked examEligible, near-duplicate entries, and counting drift.
 */
export function validateUnifiedQBank(qbank, blueprint, content) {
  const errors = [];
  const warnings = [];
  const list = Array.isArray(qbank) ? qbank : [];
  const validCloIds = new Set((blueprint?.entries || []).map((e) => e.entryId));
  const validUnitIds = new Set((content?.learningUnits || []).map((u) => u.unitId));
  const seenIds = new Set();
  const seenStableIds = new Set();

  for (const q of list) {
    if (seenIds.has(q.id)) errors.push(`Duplicate id: ${q.id}`);
    seenIds.add(q.id);
    if (!q.stableId || seenStableIds.has(q.stableId)) errors.push(`Missing/duplicate stableId on ${q.id}`);
    seenStableIds.add(q.stableId);

    if (!validCloIds.has(q.cloEntryId)) errors.push(`Invalid cloEntryId ${q.cloEntryId} on #${q.id}`);
    if (!validUnitIds.has(q.unitId)) errors.push(`Invalid unitId ${q.unitId} on #${q.id}`);
    if (!VALID_DIFFICULTIES.has(q.difficulty)) errors.push(`Invalid difficulty ${q.difficulty} on #${q.id}`);
    if (!VALID_COGNITIVE.has(q.cognitiveLevel)) errors.push(`Invalid cognitiveLevel ${q.cognitiveLevel} on #${q.id}`);
    if (!VALID_POOL_TIERS.has(q.poolTier)) errors.push(`Invalid poolTier ${q.poolTier} on #${q.id}`);
    if (!VALID_STATUSES.has(q.validationStatus)) errors.push(`Invalid validationStatus ${q.validationStatus} on #${q.id}`);

    if (!Array.isArray(q.opts) || q.opts.length < 2) errors.push(`Invalid options array on #${q.id}`);
    if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= (q.opts?.length || 0)) {
      errors.push(`Answer index out of bounds on #${q.id}`);
    }
    if (!q.exp || String(q.exp).trim().length < 10) {
      errors.push(`Missing detailed explanation on #${q.id}`);
    }
    if (!Array.isArray(q.sourceEvidence) || q.sourceEvidence.length === 0) {
      errors.push(`Missing sourceEvidence on #${q.id}`);
    }

    // Strict integrity guard: flagged or unverified MUST NEVER be examEligible
    const isVerifiedStatus =
      q.validationStatus === 'source_verified' || q.validationStatus === 'independently_verified';
    if (q.examEligible && !isVerifiedStatus) {
      errors.push(`Question #${q.id} (${q.validationStatus}) illegally marked examEligible=true`);
    }
    if (q.poolTier === 'supplementary_unverified' && q.examEligible) {
      errors.push(`AI supplementary question #${q.id} illegally marked examEligible=true`);
    }
  }

  // Pairwise near-duplicate detection across verified questions
  const eligible = list.filter((q) => q.examEligible);
  const sigs = eligible.map((q) => ({
    id: q.id,
    similarityGroup: q.similarityGroup || null,
    keyToks: stemTokens(`${q.q} || ${q.opts[q.ans]} || ${q.qSvg || ''}`),
    stemToks: stemTokens(q.q)
  }));
  for (let i = 0; i < sigs.length; i++) {
    for (let j = i + 1; j < sigs.length; j++) {
      const sim = jaccardSet(sigs[i].keyToks, sigs[j].keyToks);
      const declared = Boolean(
        sigs[i].similarityGroup && sigs[i].similarityGroup === sigs[j].similarityGroup
      );
      if (sim >= 0.85) {
        if (declared) {
          warnings.push(`Documented legacy similarity pair (${sigs[i].similarityGroup}): #${sigs[i].id} vs #${sigs[j].id}`);
        } else {
          errors.push(`Near-duplicate verified question pair: #${sigs[i].id} vs #${sigs[j].id} (${sim.toFixed(2)})`);
        }
      } else if (jaccardSet(sigs[i].stemToks, sigs[j].stemToks) >= 0.85 && Number(sigs[i].id) >= 100) {
        warnings.push(`High stem similarity on #${sigs[i].id} vs #${sigs[j].id}`);
      }
    }
  }

  // Check stat consistency
  const stats = computeUnifiedQBankStats(list, blueprint);
  const sumDiff = Object.values(stats.byDifficulty).reduce((a, b) => a + b, 0);
  const sumCog = Object.values(stats.byCognitive).reduce((a, b) => a + b, 0);
  if (sumDiff !== stats.totalQuestions || sumCog !== stats.totalQuestions) {
    errors.push(`Unified counting mismatch: total=${stats.totalQuestions}, diffSum=${sumDiff}, cogSum=${sumCog}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats
  };
}

/**
 * Unified question filter selector used across Lesson Practice, Chapter Practice, Mixed, Flashcards & Blueprint.
 */
export function filterQuestions(qbank, filters = {}) {
  const {
    examEligibleOnly = false,
    excludeUnverified = true,
    excludeFlagged = false,
    onlyPoolTiers = null,
    chapters = null,
    unitId = null,
    cloEntryId = null,
    difficulties = null,
    cognitiveLevels = null,
    ids = null,
    query = ''
  } = filters;

  const chSet = chapters && chapters.length ? new Set(chapters) : null;
  const diffSet = difficulties && difficulties.length ? new Set(difficulties) : null;
  const cogSet = cognitiveLevels && cognitiveLevels.length ? new Set(cognitiveLevels) : null;
  const tierSet = onlyPoolTiers && onlyPoolTiers.length ? new Set(onlyPoolTiers) : null;
  const idSet = ids && ids.length ? new Set(ids) : null;
  const qNorm = String(query || '').trim().toLowerCase();

  return (qbank || []).filter((q) => {
    if (examEligibleOnly && !q.examEligible) return false;
    if (excludeUnverified && (q.poolTier === 'supplementary_unverified' || q.validationStatus === 'unverified')) {
      return false;
    }
    if (excludeFlagged && !q.examEligible && q.poolTier !== 'supplementary_unverified') return false;
    if (tierSet && !tierSet.has(q.poolTier)) return false;
    if (chSet && !chSet.has(q.ch)) return false;
    if (unitId && q.unitId !== unitId) return false;
    if (cloEntryId && q.cloEntryId !== cloEntryId) return false;
    if (diffSet && !diffSet.has(q.difficulty)) return false;
    if (cogSet && !cogSet.has(q.cognitiveLevel)) return false;
    if (idSet && !idSet.has(q.id)) return false;
    if (qNorm) {
      const hay = `${q.id} ${q.q} ${q.opts.join(' ')} ${q.cloCode || ''}`.toLowerCase();
      if (!hay.includes(qNorm)) return false;
    }
    return true;
  });
}
