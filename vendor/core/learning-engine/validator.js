import {
  CONCEPTUAL_IMPORTANCE_LEVELS,
  EXAM_IMPORTANCE_LEVELS,
  LEARNING_DEPTHS,
  PRIORITY_DISAGREEMENTS,
  PRIORITY_REVIEW_STATUSES,
  PRIORITY_TIERS,
  SUBJECT_CONTENT_DATA_TYPE,
  TEACHING_ORIGINS,
  TEACHING_REVIEW_STATUSES
} from './constants.js';

function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

function validateTeachingProvenance(block, label, unitId, errors, warnings) {
  if (!block || typeof block !== 'object') {
    errors.push({ code: 'LE-004', unitId, message: `${label} must be an object` });
    return;
  }
  if (!TEACHING_ORIGINS.includes(block.origin)) {
    errors.push({ code: 'LE-004', unitId, message: `${label} has invalid origin: ${block.origin}` });
  }
  if (block.contentReviewStatus && !TEACHING_REVIEW_STATUSES.includes(block.contentReviewStatus)) {
    errors.push({ code: 'LE-004', unitId, message: `${label} has invalid contentReviewStatus: ${block.contentReviewStatus}` });
  }
  if (block.contentReviewStatus === 'human_reviewed' && !isNonEmptyString(block.reviewedAt)) {
    errors.push({ code: 'LE-004', unitId, message: `${label} marked human_reviewed requires reviewedAt` });
  }
  if (block.origin === 'source_direct') {
    const hasDirect = Array.isArray(block.sourceRefs) && block.sourceRefs.some((r) => r?.role === 'direct_source' && isNonEmptyString(r.documentId));
    if (!hasDirect) {
      errors.push({ code: 'LE-004', unitId, message: `${label} with origin="source_direct" requires >=1 direct_source ref` });
    }
  } else if (block.origin === 'ai_generated_example' && Array.isArray(block.sourceRefs)) {
    const bad = block.sourceRefs.some((r) => r?.role !== 'topic_context');
    if (bad) {
      errors.push({ code: 'LE-004', unitId, message: `${label} with origin="ai_generated_example" may ONLY use role="topic_context"` });
    }
  }
  if (block.contentReviewStatus === 'uncertain' || block.contentReviewStatus === 'conflicting_sources') {
    warnings.push({ code: 'LE-W02', unitId, message: `${label} flagged "${block.contentReviewStatus}"` });
  }
}

/**
 * Validate a 10-component LearningUnit and ensure essential units are never superficial summaries.
 */
export function validateLearningUnit(unit) {
  const errors = [];
  const warnings = [];
  const uid = unit?.unitId || '(unknown)';

  if (!unit || typeof unit !== 'object') {
    return { valid: false, errors: [{ code: 'LE-001', message: 'LearningUnit must be an object' }], warnings };
  }
  if (!isNonEmptyString(unit.unitId) || !isNonEmptyString(unit.chapterId) || !isNonEmptyString(unit.topicId) || !isNonEmptyString(unit.title)) {
    errors.push({ code: 'LE-001', unitId: uid, message: 'unitId, chapterId, topicId, and title are required' });
  }

  // 1. Learning objectives
  if (!Array.isArray(unit.learningObjectives) || unit.learningObjectives.length === 0) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'LearningUnit requires learningObjectives[]' });
  }
  // 2. Core concepts and definitions
  if (!Array.isArray(unit.coreConceptsAndDefinitions) || unit.coreConceptsAndDefinitions.length === 0) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'LearningUnit requires coreConceptsAndDefinitions[]' });
  } else {
    unit.coreConceptsAndDefinitions.forEach((c, idx) => validateTeachingProvenance(c, `coreConceptsAndDefinitions[${idx}]`, uid, errors, warnings));
  }
  // 3. First-principles explanation
  const fp = unit.firstPrinciplesExplanation;
  if (!fp || !isNonEmptyString(fp.problemSolved) || !isNonEmptyString(fp.whyItExists) || !isNonEmptyString(fp.intuitionAndMechanism)) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'firstPrinciplesExplanation requires problemSolved, whyItExists, and intuitionAndMechanism' });
  } else {
    validateTeachingProvenance(fp, 'firstPrinciplesExplanation', uid, errors, warnings);
  }
  // 4. Rules, formulas, conditions & relationships
  if (!Array.isArray(unit.rulesFormulasAndConditions)) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'rulesFormulasAndConditions must be an array' });
  } else {
    unit.rulesFormulasAndConditions.forEach((r, idx) => validateTeachingProvenance(r, `rulesFormulasAndConditions[${idx}]`, uid, errors, warnings));
  }
  // 5. Worked examples
  if (!Array.isArray(unit.workedExamples) || unit.workedExamples.length === 0) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'LearningUnit requires >=1 workedExamples[]' });
  } else {
    unit.workedExamples.forEach((ex, idx) => validateTeachingProvenance(ex, `workedExamples[${idx}]`, uid, errors, warnings));
  }
  // 6. Common misconceptions & exam traps
  if (!Array.isArray(unit.misconceptionsAndExamTraps)) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'misconceptionsAndExamTraps must be an array' });
  } else {
    unit.misconceptionsAndExamTraps.forEach((m, idx) => validateTeachingProvenance(m, `misconceptionsAndExamTraps[${idx}]`, uid, errors, warnings));
  }
  // 7. Knowledge checks
  if (!Array.isArray(unit.knowledgeChecks) || unit.knowledgeChecks.length === 0) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'LearningUnit requires >=1 knowledgeChecks[]' });
  }
  // 8. Related questions / exercises
  if (!Array.isArray(unit.relatedQuestionIds) || !Array.isArray(unit.relatedExerciseRefs)) {
    errors.push({ code: 'LE-002', unitId: uid, message: 'relatedQuestionIds[] and relatedExerciseRefs[] must be arrays' });
  }
  // 9. Exam alignment
  const ea = unit.examAlignment;
  if (!ea || !PRIORITY_TIERS.includes(ea.priorityTier) || !LEARNING_DEPTHS.includes(ea.learningDepth) || !isNonEmptyString(ea.whyItMattersInExam)) {
    errors.push({ code: 'LE-003', unitId: uid, message: 'examAlignment requires valid priorityTier, learningDepth, and whyItMattersInExam' });
  }
  // Guard against superficial essential units
  if (ea?.learningDepth === 'essential' && (unit.misconceptionsAndExamTraps?.length || 0) === 0) {
    warnings.push({ code: 'LE-W01', unitId: uid, message: 'Essential LearningUnit has no misconceptionsAndExamTraps listed' });
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate a full edu-subject-content v1.0.0 object.
 */
export function validateSubjectContent(content) {
  const errors = [];
  const warnings = [];

  if (!content || typeof content !== 'object') {
    return { valid: false, errors: [{ code: 'SC-001', message: 'SubjectContent must be an object' }], warnings };
  }
  if (content.dataType !== SUBJECT_CONTENT_DATA_TYPE) {
    errors.push({ code: 'SC-001', message: `dataType must equal "${SUBJECT_CONTENT_DATA_TYPE}"` });
  }
  if (typeof content.schemaVersion !== 'string' || !/^1\.\d+\.\d+$/.test(content.schemaVersion)) {
    errors.push({ code: 'SC-001', message: `Unsupported schemaVersion: ${content.schemaVersion}` });
  }
  if (!isNonEmptyString(content.subjectId) || !isNonEmptyString(content.title)) {
    errors.push({ code: 'SC-001', message: 'subjectId and title are required' });
  }

  for (const prio of content.priorityMap || []) {
    const rec = prio?.recommendation;
    const obs = prio?.observedEvidence;
    if (!rec || !obs) {
      errors.push({ code: 'SC-002', message: `PriorityRecommendation ${prio?.priorityRecommendationId} missing observedEvidence or recommendation` });
      continue;
    }
    if (!PRIORITY_TIERS.includes(rec.priorityTier) || !EXAM_IMPORTANCE_LEVELS.includes(rec.examImportance) ||
        !CONCEPTUAL_IMPORTANCE_LEVELS.includes(rec.conceptualImportance) || !PRIORITY_DISAGREEMENTS.includes(rec.disagreement) ||
        !PRIORITY_REVIEW_STATUSES.includes(rec.reviewStatus) || !isNonEmptyString(rec.rationale)) {
      errors.push({ code: 'SC-002', message: `Invalid fields in PriorityRecommendation ${prio.priorityRecommendationId}` });
    }
    const hist = obs.historicalExamRecurrence;
    if (!hist || typeof hist.examCountAnalyzed !== 'number') {
      errors.push({ code: 'SC-003', message: `PriorityRecommendation ${prio.priorityRecommendationId} requires historicalExamRecurrence` });
    } else if (hist.examCountAnalyzed < 2 && (hist.status !== 'insufficient_history' || hist.appearanceCount !== null)) {
      errors.push({ code: 'SC-003', message: `PriorityRecommendation ${prio.priorityRecommendationId} with <2 exams must set status="insufficient_history" and appearanceCount=null` });
    }
  }

  for (const unit of content.learningUnits || []) {
    const res = validateLearningUnit(unit);
    errors.push(...res.errors);
    warnings.push(...res.warnings);
  }

  return { valid: errors.length === 0, errors, warnings };
}
