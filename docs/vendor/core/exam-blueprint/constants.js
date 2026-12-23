export const EXAM_BLUEPRINT_SCHEMA_VERSION = '1.0.0';
export const EXAM_BLUEPRINT_DATA_TYPE = 'edu-exam-blueprint';

export const BLUEPRINT_STATUSES = Object.freeze([
  'proposed',
  'under_review',
  'confirmed',
  'superseded'
]);

export const EXAM_SCOPES = Object.freeze([
  'midterm',
  'final',
  'quiz',
  'course_overall',
  'unspecified'
]);

export const BLUEPRINT_LAYOUT_FORMATS = Object.freeze([
  'chapter_by_cognitive_level',
  'topic_weight_list',
  'outcome_table',
  'unstructured_prose',
  'other'
]);

export const BLUEPRINT_COMPLETENESS = Object.freeze([
  'complete',
  'partial',
  'ambiguous',
  'conflicting'
]);

export const COGNITIVE_LEVELS = Object.freeze([
  'recognition',
  'comprehension',
  'application',
  'higher_order_application',
  'unspecified'
]);

export const WEIGHT_SOURCES = Object.freeze([
  'source_explicit',
  'derived_from_points',
  'unspecified'
]);

export const INTERPRETATION_STATUSES = Object.freeze([
  'direct_extract',
  'needs_review',
  'ambiguous',
  'conflicting'
]);
