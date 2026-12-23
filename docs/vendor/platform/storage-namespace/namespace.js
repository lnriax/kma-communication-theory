/**
 * EDU WEB STUDIO V2 — Course-Scoped Storage Namespace & Backup Isolation
 * Guarantees complete isolation of progress, notes, bookmarks, sessions, and theme prefs per course.
 */

export const SCOPED_BACKUP_SCHEMA_ID = 'edu-course-backup';
export const SCOPED_BACKUP_SCHEMA_VERSION = '2.0.0';

/**
 * Build isolated localStorage key names scoped strictly to a course's namespace.
 */
export function createCourseStorageKeys(manifest) {
  const courseId = manifest?.courseId || 'default-course';
  const rawNs = manifest?.storage?.namespace || `edu:course:${courseId}:v2`;
  const ns = rawNs.replace(/:+$/, '');
  return {
    courseId,
    namespace: ns,
    progress: `${ns}:progress`,
    activeSession: `${ns}:activeSession`,
    theme: `${ns}:theme`,
    fontScale: `${ns}:fontScale`,
    learnDepth: `${ns}:learnDepth`,
    readingWidth: `${ns}:readingWidth`,
    collapsedChapters: `${ns}:collapsedChapters`
  };
}

/**
 * Perform a one-time non-destructive migration from legacy flat localStorage keys
 * into this course's namespaced keys when the namespaced key is missing.
 * Legacy keys are intentionally retained for safe rollback to pre-V2 backups.
 */
export function migrateLegacyStorageIfNeeded(manifest, storage = globalThis.localStorage) {
  const migrated = [];
  if (!storage || typeof storage.getItem !== 'function') {
    return { migrated };
  }
  const mig = manifest?.storage?.legacyMigration;
  if (!mig || !mig.enabled || !mig.keyMap || typeof mig.keyMap !== 'object') {
    return { migrated };
  }
  const keys = createCourseStorageKeys(manifest);
  for (const [slot, legacyKey] of Object.entries(mig.keyMap)) {
    const newKey = keys[slot];
    if (!newKey || typeof legacyKey !== 'string' || !legacyKey) continue;
    try {
      if (storage.getItem(newKey) === null) {
        const legacyVal = storage.getItem(legacyKey);
        if (legacyVal !== null) {
          storage.setItem(newKey, legacyVal);
          migrated.push({ slot, from: legacyKey, to: newKey });
        }
      }
    } catch {
      // Ignore quota/storage access errors gracefully
    }
  }
  return { migrated };
}

/**
 * Build a course-scoped portable JSON backup payload.
 */
export function createScopedBackupPayload({
  courseId,
  storageNamespace,
  saved,
  theme = 'light',
  fontScale = 'md',
  readingWidth = 'wide',
  learnDepth = 'essential'
}) {
  return {
    schemaId: SCOPED_BACKUP_SCHEMA_ID,
    schemaVersion: SCOPED_BACKUP_SCHEMA_VERSION,
    courseId: courseId || 'default-course',
    storageNamespace: storageNamespace || `edu:course:${courseId || 'default-course'}:v2`,
    exportedAt: new Date().toISOString(),
    theme,
    fontScale,
    readingWidth,
    learnDepth,
    saved: saved && typeof saved === 'object' ? saved : {}
  };
}

/**
 * Validate a backup JSON payload and prevent accidental cross-course restoration.
 */
export function validateScopedBackupPayload(
  payload,
  { expectedCourseId = null, allowLegacyUnscoped = false, acceptedLegacySchemas = [] } = {}
) {
  const errors = [];
  if (!payload || typeof payload !== 'object') {
    return { valid: false, errors: ['Tệp sao lưu không phải JSON hợp lệ.'], isLegacy: false };
  }
  if (!payload.saved || typeof payload.saved !== 'object') {
    errors.push('Thiếu dữ liệu tiến độ học tập (saved).');
  }

  const schemaTag = payload.schemaId || payload.schema || '';
  const isAcceptedLegacy = Array.isArray(acceptedLegacySchemas) && acceptedLegacySchemas.includes(schemaTag);
  if (isAcceptedLegacy) {
    if (!allowLegacyUnscoped) {
      errors.push('Tệp sao lưu thế hệ cũ không được phép khôi phục vào môn học hiện tại.');
    }
    return { valid: errors.length === 0, errors, isLegacy: true };
  }

  if (payload.schemaId !== SCOPED_BACKUP_SCHEMA_ID) {
    errors.push(`Sai schemaId bản sao lưu ("${payload.schemaId || 'missing'}").`);
  }
  if (expectedCourseId && payload.courseId && payload.courseId !== expectedCourseId) {
    errors.push(`Bản sao lưu thuộc môn "${payload.courseId}", không thể khôi phục vào môn "${expectedCourseId}".`);
  }
  return { valid: errors.length === 0, errors, isLegacy: false };
}
