export const SUBJECT_CONTENT_SCHEMA_VERSION = '1.0.0';
export const SUBJECT_CONTENT_DATA_TYPE = 'edu-subject-content';

export const PRIORITY_TIERS = Object.freeze(['core', 'supporting', 'advanced']);
export const LEARNING_DEPTHS = Object.freeze(['essential', 'standard', 'advanced']);

export const EXAM_IMPORTANCE_LEVELS = Object.freeze(['high', 'medium', 'low', 'unknown']);
export const CONCEPTUAL_IMPORTANCE_LEVELS = Object.freeze(['foundational', 'standard', 'extension']);

export const PRIORITY_DISAGREEMENTS = Object.freeze([
  'none',
  'foundational_low_exam_weight',
  'high_exam_weight_narrow_scope',
  'conflicting_blueprints',
  'missing_blueprint_evidence'
]);

export const TEACHING_ORIGINS = Object.freeze([
  'source_direct',
  'ai_restructured',
  'ai_generated_example'
]);

export const TEACHING_REVIEW_STATUSES = Object.freeze([
  'unreviewed',
  'human_reviewed',
  'uncertain',
  'conflicting_sources'
]);

export const PRIORITY_REVIEW_STATUSES = Object.freeze([
  'ai_proposed',
  'human_confirmed',
  'needs_review'
]);
