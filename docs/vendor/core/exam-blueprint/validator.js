import {
  BLUEPRINT_COMPLETENESS,
  BLUEPRINT_LAYOUT_FORMATS,
  BLUEPRINT_STATUSES,
  COGNITIVE_LEVELS,
  EXAM_BLUEPRINT_DATA_TYPE,
  EXAM_SCOPES,
  INTERPRETATION_STATUSES,
  WEIGHT_SOURCES
} from './constants.js';

function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

/**
 * Validate an edu-exam-blueprint v1.0.0 document against rules BP-001 through BP-006.
 * Never fabricates missing weights, counts, or cognitive levels.
 */
export function validateExamBlueprint(bp) {
  const errors = [];
  const warnings = [];

  if (!bp || typeof bp !== 'object') {
    return { valid: false, errors: [{ code: 'BP-001', message: 'ExamBlueprint must be an object' }], warnings };
  }
  if (bp.dataType !== EXAM_BLUEPRINT_DATA_TYPE) {
    errors.push({ code: 'BP-001', message: `dataType must equal "${EXAM_BLUEPRINT_DATA_TYPE}"` });
  }
  if (typeof bp.schemaVersion !== 'string' || !/^1\.\d+\.\d+$/.test(bp.schemaVersion)) {
    errors.push({ code: 'BP-001', message: `Unsupported schemaVersion: ${bp.schemaVersion}` });
  }
  if (!isNonEmptyString(bp.blueprintId) || !isNonEmptyString(bp.subjectId) || !isNonEmptyString(bp.sourceDocumentId)) {
    errors.push({ code: 'BP-002', message: 'blueprintId, subjectId, and sourceDocumentId are required' });
  }

  if (!BLUEPRINT_STATUSES.includes(bp.status)) {
    errors.push({ code: 'BP-003', message: `Invalid status: ${bp.status}` });
  }
  if (bp.status === 'superseded' && !isNonEmptyString(bp.supersededByBlueprintId)) {
    errors.push({ code: 'BP-003', message: 'superseded blueprint requires supersededByBlueprintId' });
  }
  if (!EXAM_SCOPES.includes(bp.examScope)) {
    errors.push({ code: 'BP-003', message: `Invalid examScope: ${bp.examScope}` });
  }
  if (!BLUEPRINT_LAYOUT_FORMATS.includes(bp.layoutFormat)) {
    errors.push({ code: 'BP-003', message: `Invalid layoutFormat: ${bp.layoutFormat}` });
  }
  if (!BLUEPRINT_COMPLETENESS.includes(bp.completeness)) {
    errors.push({ code: 'BP-003', message: `Invalid completeness: ${bp.completeness}` });
  } else if (bp.completeness !== 'complete') {
    warnings.push({ code: 'BP-006', message: `Blueprint completeness is "${bp.completeness}"` });
  }

  if (!Array.isArray(bp.entries) || bp.entries.length === 0) {
    errors.push({ code: 'BP-002', message: 'entries must be a non-empty array' });
    return { valid: errors.length === 0, errors, warnings };
  }

  const seenEntryIds = new Set();
  let explicitWeightSum = 0;

  for (const entry of bp.entries) {
    if (!entry || typeof entry !== 'object') {
      errors.push({ code: 'BP-002', message: 'BlueprintEntry must be an object' });
      continue;
    }
    if (!isNonEmptyString(entry.entryId)) {
      errors.push({ code: 'BP-002', message: 'entryId is required' });
    } else if (seenEntryIds.has(entry.entryId)) {
      errors.push({ code: 'BP-002', message: `Duplicate entryId: ${entry.entryId}` });
    } else {
      seenEntryIds.add(entry.entryId);
    }

    if (!isNonEmptyString(entry.topicLabelRaw) || !isNonEmptyString(entry.sourceLocation)) {
      errors.push({ code: 'BP-002', message: `Entry ${entry.entryId} requires topicLabelRaw and sourceLocation` });
    }
    if (!COGNITIVE_LEVELS.includes(entry.cognitiveLevel)) {
      errors.push({ code: 'BP-003', message: `Entry ${entry.entryId} has invalid cognitiveLevel: ${entry.cognitiveLevel}` });
    }
    if (!WEIGHT_SOURCES.includes(entry.weightSource)) {
      errors.push({ code: 'BP-003', message: `Entry ${entry.entryId} has invalid weightSource: ${entry.weightSource}` });
    }
    if (!INTERPRETATION_STATUSES.includes(entry.interpretationStatus)) {
      errors.push({ code: 'BP-003', message: `Entry ${entry.entryId} has invalid interpretationStatus: ${entry.interpretationStatus}` });
    }

    if (entry.questionCount !== null && (!Number.isInteger(entry.questionCount) || entry.questionCount < 0)) {
      errors.push({ code: 'BP-004', message: `Entry ${entry.entryId} questionCount must be null or integer >= 0` });
    }
    if (entry.points !== null && (typeof entry.points !== 'number' || !Number.isFinite(entry.points) || entry.points < 0)) {
      errors.push({ code: 'BP-004', message: `Entry ${entry.entryId} points must be null or finite number >= 0` });
    }

    if (entry.weightSource === 'unspecified') {
      if (entry.weightPercent !== null) {
        errors.push({ code: 'BP-004', message: `Entry ${entry.entryId} with weightSource="unspecified" must keep weightPercent=null` });
      }
    } else if (entry.weightSource === 'source_explicit' || entry.weightSource === 'derived_from_points') {
      if (typeof entry.weightPercent !== 'number' || !Number.isFinite(entry.weightPercent) || entry.weightPercent < 0 || entry.weightPercent > 100) {
        errors.push({ code: 'BP-004', message: `Entry ${entry.entryId} requires numeric weightPercent in [0, 100]` });
      } else {
        explicitWeightSum += entry.weightPercent;
      }
    }

    if (['needs_review', 'ambiguous', 'conflicting'].includes(entry.interpretationStatus)) {
      warnings.push({ code: 'BP-006', entryId: entry.entryId, message: `Entry ${entry.entryId} flagged "${entry.interpretationStatus}"` });
    }
  }

  if (explicitWeightSum > 100.5) {
    errors.push({ code: 'BP-005', message: `Explicit weightPercent sum (${explicitWeightSum.toFixed(2)}) exceeds 100.5%` });
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Aggregate per-topic observed evidence across multiple non-merged blueprints
 * and detect cross-blueprint weight conflicts without altering source blueprints.
 */
export function summarizeBlueprintCoverage(blueprints) {
  const byTopic = new Map();
  const activeBlueprints = (blueprints || []).filter((b) => b && b.status !== 'superseded');

  for (const bp of activeBlueprints) {
    for (const entry of bp.entries || []) {
      if (!entry.topicId) continue;
      if (!byTopic.has(entry.topicId)) {
        byTopic.set(entry.topicId, {
          topicId: entry.topicId,
          blueprintEvidence: [],
          hasAmbiguityOrConflict: false,
          hasMissingWeights: false,
          hasCrossBlueprintConflict: false
        });
      }
      const bucket = byTopic.get(entry.topicId);
      let bpRow = bucket.blueprintEvidence.find((item) => item.blueprintId === bp.blueprintId);
      if (!bpRow) {
        bpRow = {
          blueprintId: bp.blueprintId,
          blueprintStatus: bp.status,
          examScope: bp.examScope,
          entryIds: [],
          explicitWeightPercent: null,
          questionCount: null,
          cognitiveLevels: [],
          sourceLocations: []
        };
        bucket.blueprintEvidence.push(bpRow);
      }

      bpRow.entryIds.push(entry.entryId);
      if (!bpRow.sourceLocations.includes(entry.sourceLocation)) {
        bpRow.sourceLocations.push(entry.sourceLocation);
      }
      if (entry.cognitiveLevel && !bpRow.cognitiveLevels.includes(entry.cognitiveLevel)) {
        bpRow.cognitiveLevels.push(entry.cognitiveLevel);
      }
      if (typeof entry.weightPercent === 'number') {
        bpRow.explicitWeightPercent = (bpRow.explicitWeightPercent ?? 0) + entry.weightPercent;
      } else {
        bucket.hasMissingWeights = true;
      }
      if (typeof entry.questionCount === 'number') {
        bpRow.questionCount = (bpRow.questionCount ?? 0) + entry.questionCount;
      }
      if (['needs_review', 'ambiguous', 'conflicting'].includes(entry.interpretationStatus)) {
        bucket.hasAmbiguityOrConflict = true;
      }
    }
  }

  for (const bucket of byTopic.values()) {
    const weights = bucket.blueprintEvidence
      .map((e) => e.explicitWeightPercent)
      .filter((w) => typeof w === 'number');
    if (weights.length >= 2) {
      const span = Math.max(...weights) - Math.min(...weights);
      if (span >= 15) {
        bucket.hasCrossBlueprintConflict = true;
      }
    }
  }

  return byTopic;
}
