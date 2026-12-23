/**
 * EDU WEB STUDIO V2 — Design System Governance Resolver
 * Pure, framework-free helpers implementing Global -> Components -> Course Override -> Experimental Preview.
 */

export function parseMajorMinor(versionStr) {
  const m = String(versionStr || '').trim().match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!m) return null;
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]) };
}

export function satisfiesCaretRange(rangeStr, actualVersion) {
  const r = String(rangeStr || '').trim();
  const actual = parseMajorMinor(actualVersion);
  if (!actual || !r) return false;
  if (r.startsWith('^')) {
    const req = parseMajorMinor(r.slice(1));
    if (!req) return false;
    return actual.major === req.major && (actual.minor > req.minor || (actual.minor === req.minor && actual.patch >= req.patch));
  }
  if (/^\d+\.x$/i.test(r)) {
    return actual.major === Number(r.split('.')[0]);
  }
  const exact = parseMajorMinor(r);
  if (!exact) return false;
  return actual.major === exact.major && actual.minor === exact.minor && actual.patch === exact.patch;
}

/**
 * Look up a theme entry in the design-system registry.
 * @param {object} themeRegistry
 * @param {string} themeId
 * @param {string} [themeVersion]
 */
export function findThemeEntry(themeRegistry, themeId, themeVersion = null) {
  const themes = Array.isArray(themeRegistry?.themes) ? themeRegistry.themes : [];
  if (!themeId) return null;
  if (themeVersion) {
    return themes.find((t) => t.themeId === themeId && t.version === themeVersion) || null;
  }
  const stableMatches = themes.filter((t) => t.themeId === themeId && t.status === 'stable');
  if (stableMatches.length > 0) return stableMatches[0];
  return themes.find((t) => t.themeId === themeId) || null;
}

/**
 * Ensure a course manifest's configured production theme exists and is NOT experimental.
 * @param {object} manifest
 * @param {object} themeRegistry
 */
export function assertProductionThemeSafe(manifest, themeRegistry) {
  const errors = [];
  const design = manifest?.design || {};
  const themeId = design.themeId || themeRegistry?.defaultThemeId;
  const themeVersion = design.themeVersion || null;
  const entry = findThemeEntry(themeRegistry, themeId, themeVersion);

  if (!entry) {
    errors.push(`Production theme "${themeId || '(unset)'}${themeVersion ? '@' + themeVersion : ''}" was not found in design-system registry.`);
    return { valid: false, errors, entry: null };
  }
  if (entry.status === 'experimental') {
    errors.push(`Experimental theme "${entry.themeId}@${entry.version}" cannot be configured as a production course theme.`);
    return { valid: false, errors, entry };
  }
  if (design.pinThemeVersion && !design.themeVersion) {
    errors.push('design.pinThemeVersion is true, so design.themeVersion must be explicitly set.');
    return { valid: false, errors, entry };
  }
  return { valid: true, errors: [], entry };
}

/**
 * Resolve ordered CSS layers for a course:
 *   1. Global/Pinned Theme Tokens
 *   2. Workspace Shared Components CSS
 *   3. Course Override CSS (if declared)
 *   4. Experimental Preview Overlay (ONLY when explicitly previewed & allowed)
 */
export function resolveCourseThemeLayers({ manifest, themeRegistry, previewThemeId = null } = {}) {
  const prodCheck = assertProductionThemeSafe(manifest, themeRegistry);
  if (!prodCheck.valid) {
    throw new Error(prodCheck.errors.join(' '));
  }
  const baseTheme = prodCheck.entry;
  const layers = [
    {
      layer: 'theme-tokens',
      themeId: baseTheme.themeId,
      version: baseTheme.version,
      pinned: Boolean(manifest?.design?.pinThemeVersion),
      path: baseTheme.path
    },
    {
      layer: 'workspace-components',
      path: themeRegistry.workspaceComponents || 'design-system/workspace-app/components.css'
    }
  ];

  if (manifest?.design?.overrideCss) {
    layers.push({
      layer: 'course-override',
      courseId: manifest.courseId,
      path: manifest.design.overrideCss
    });
  }

  let activePreview = null;
  if (previewThemeId) {
    if (manifest?.design?.experimentalPreviewAllowed === false) {
      throw new Error(`Course "${manifest.courseId}" disallows experimental theme previews.`);
    }
    const previewEntry = findThemeEntry(themeRegistry, previewThemeId);
    if (!previewEntry) {
      throw new Error(`Preview theme "${previewThemeId}" does not exist in design-system registry.`);
    }
    layers.push({
      layer: 'experimental-preview',
      themeId: previewEntry.themeId,
      version: previewEntry.version,
      status: previewEntry.status,
      path: previewEntry.path
    });
    activePreview = {
      themeId: previewEntry.themeId,
      version: previewEntry.version,
      status: previewEntry.status,
      path: previewEntry.path
    };
  }

  return {
    courseId: manifest?.courseId || null,
    productionTheme: {
      themeId: baseTheme.themeId,
      version: baseTheme.version,
      pinned: Boolean(manifest?.design?.pinThemeVersion)
    },
    activePreview,
    layers
  };
}

/**
 * Preview a theme version or profile migration and produce a non-destructive rollback plan.
 */
export function planThemeMigration(manifest, targetThemeId, targetVersion, themeRegistry, platformVersion = '2.0.0') {
  const warnings = [];
  const errors = [];
  const target = findThemeEntry(themeRegistry, targetThemeId, targetVersion);
  if (!target) {
    errors.push(`Target theme "${targetThemeId}@${targetVersion || '*'}" not found in registry.`);
  } else if (target.status === 'experimental') {
    errors.push(`Cannot migrate production manifest to experimental theme "${target.themeId}".`);
  } else if (target.platformCompatibility && !satisfiesCaretRange(target.platformCompatibility, platformVersion)) {
    errors.push(`Target theme "${target.themeId}@${target.version}" requires platform ${target.platformCompatibility}, got ${platformVersion}.`);
  }

  const from = {
    themeId: manifest?.design?.themeId || null,
    themeVersion: manifest?.design?.themeVersion || null,
    pinThemeVersion: Boolean(manifest?.design?.pinThemeVersion)
  };
  if (from.pinThemeVersion && from.themeId !== targetThemeId) {
    warnings.push(`Course "${manifest.courseId}" currently pins "${from.themeId}@${from.themeVersion}"; switching profiles requires explicit approval.`);
  }

  const rollbackSnapshot = structuredClone(manifest?.design || {});
  const nextDesign = target
    ? {
        ...rollbackSnapshot,
        themeId: target.themeId,
        themeVersion: target.version
      }
    : rollbackSnapshot;

  return {
    valid: errors.length === 0,
    compatible: errors.length === 0,
    errors,
    warnings,
    from,
    to: target ? { themeId: target.themeId, themeVersion: target.version } : null,
    previewManifestDesign: nextDesign,
    rollbackSnapshot
  };
}
