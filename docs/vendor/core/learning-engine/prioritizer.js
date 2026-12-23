import { summarizeBlueprintCoverage } from '../exam-blueprint/index.js';

/**
 * Build a transparent PriorityRecommendation keeping observedEvidence distinct from recommendation.
 * Never fabricates historical frequency when < 2 historical exams exist, and never forces a 20% quota.
 */
export function buildPriorityRecommendation({
  topicId,
  blueprints = [],
  examPapersAnalyzed = 0,
  historicalAppearanceCount = null,
  directPrerequisiteIds = [],
  downstreamDependentCount = 0,
  isFoundational = false,
  sourceDocumentIds = [],
  sourceCompleteness = 'complete'
}) {
  const coverageMap = summarizeBlueprintCoverage(blueprints);
  const topicCov = coverageMap.get(topicId);
  const blueprintEvidence = topicCov ? topicCov.blueprintEvidence : [];

  const weights = blueprintEvidence
    .map((b) => b.explicitWeightPercent)
    .filter((w) => typeof w === 'number');
  const maxWeight = weights.length > 0 ? Math.max(...weights) : null;

  let examImportance = 'unknown';
  if (maxWeight !== null) {
    if (maxWeight >= 20) examImportance = 'high';
    else if (maxWeight >= 10) examImportance = 'medium';
    else examImportance = 'low';
  } else if (blueprintEvidence.some((b) => (b.questionCount || 0) >= 5)) {
    examImportance = 'high';
  } else if (blueprintEvidence.some((b) => (b.questionCount || 0) > 0)) {
    examImportance = 'medium';
  }

  const conceptualImportance = isFoundational || downstreamDependentCount >= 2
    ? 'foundational'
    : (downstreamDependentCount >= 1 ? 'standard' : 'extension');

  let disagreement = 'none';
  if (topicCov?.hasCrossBlueprintConflict) {
    disagreement = 'conflicting_blueprints';
  } else if (blueprintEvidence.length === 0 || (examImportance === 'unknown' && conceptualImportance === 'foundational')) {
    disagreement = 'missing_blueprint_evidence';
  } else if (conceptualImportance === 'foundational' && examImportance === 'low') {
    disagreement = 'foundational_low_exam_weight';
  } else if (examImportance === 'high' && conceptualImportance === 'extension') {
    disagreement = 'high_exam_weight_narrow_scope';
  }

  let priorityTier = 'supporting';
  if (examImportance === 'high' || conceptualImportance === 'foundational') {
    priorityTier = 'core';
  } else if (examImportance === 'low' && conceptualImportance === 'extension') {
    priorityTier = 'advanced';
  }

  const hasSufficientHistory = examPapersAnalyzed >= 2 && typeof historicalAppearanceCount === 'number';
  const historicalExamRecurrence = {
    status: hasSufficientHistory ? 'measured' : 'insufficient_history',
    examCountAnalyzed: examPapersAnalyzed,
    appearanceCount: hasSufficientHistory ? historicalAppearanceCount : null
  };

  let confidence = 'medium';
  if (disagreement === 'conflicting_blueprints' || disagreement === 'missing_blueprint_evidence' || topicCov?.hasAmbiguityOrConflict) {
    confidence = 'low';
  } else if (maxWeight !== null && sourceCompleteness === 'complete') {
    confidence = 'high';
  }

  const parts = [];
  if (maxWeight !== null) parts.push(`Ma trận ghi nhận tỷ trọng lên tới ${maxWeight}%`);
  else if (blueprintEvidence.length > 0) parts.push('Có xuất hiện trong ma trận nhưng chưa đủ dữ liệu tỷ trọng rõ ràng');
  else parts.push('Chưa có bằng chứng trực tiếp trong ma trận đề thi');

  if (conceptualImportance === 'foundational') {
    parts.push(`là kiến thức nền tảng (tiên quyết trực tiếp cho ${downstreamDependentCount} chủ đề)`);
  }
  if (!hasSufficientHistory) {
    parts.push('chưa đủ dữ liệu tần suất đề thi lịch sử (< 2 đề)');
  }
  if (disagreement !== 'none') {
    parts.push(`lưu ý sai lệch bằng chứng: ${disagreement}`);
  }

  return {
    priorityRecommendationId: `prio-${topicId}`,
    topicId,
    observedEvidence: {
      blueprintEvidence,
      historicalExamRecurrence,
      prerequisiteMetrics: {
        directPrerequisiteIds: [...directPrerequisiteIds],
        downstreamDependentCount,
        isFoundational: Boolean(isFoundational)
      },
      sourceCoverage: {
        sourceDocumentIds: [...sourceDocumentIds],
        completeness: sourceCompleteness
      }
    },
    recommendation: {
      priorityTier,
      examImportance,
      conceptualImportance,
      disagreement,
      confidence,
      rationale: `${parts.join('; ')}.`,
      reviewStatus: confidence === 'low' ? 'needs_review' : 'ai_proposed',
      reviewedAt: null
    }
  };
}

/**
 * Derive an editable, non-binding ExamConfig preset from a confirmed ExamBlueprint.
 * Never mutates QuestionBank or ExamEngine.
 */
export function suggestExamConfigFromBlueprint(blueprint, availableTopics = []) {
  if (!blueprint || !Array.isArray(blueprint.entries)) return null;
  const knownTopicSet = new Set(availableTopics);
  const topicIds = [];
  let sumQuestions = 0;

  for (const e of blueprint.entries) {
    if (e.topicId && (knownTopicSet.size === 0 || knownTopicSet.has(e.topicId)) && !topicIds.includes(e.topicId)) {
      topicIds.push(e.topicId);
    }
    if (typeof e.questionCount === 'number' && e.questionCount > 0) {
      sumQuestions += e.questionCount;
    }
  }

  const questionCount = blueprint.totals?.totalQuestions || (sumQuestions > 0 ? sumQuestions : null);
  return {
    mode: 'exam',
    topicFilter: topicIds,
    questionCount,
    durationSec: questionCount ? questionCount * 90 : 1800,
    suggestedFromBlueprintId: blueprint.blueprintId,
    editable: true
  };
}
