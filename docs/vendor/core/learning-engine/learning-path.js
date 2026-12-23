/**
 * Progressive Learning Path builder (essential / standard / advanced).
 * Never hides supporting or advanced units from full subject browsing.
 */

const DEPTH_ALLOWED_TIERS = {
  essential: new Set(['core']),
  standard: new Set(['core', 'supporting']),
  advanced: new Set(['core', 'supporting', 'advanced'])
};

function getTopicPrereqs(priorityMap) {
  const map = new Map();
  for (const p of priorityMap || []) {
    map.set(p.topicId, p.observedEvidence?.prerequisiteMetrics?.directPrerequisiteIds || []);
  }
  return map;
}

/**
 * Build an ordered learning path for the requested depth while returning ALL units
 * with `inCurrentDepth` and `whyIncluded` metadata so supporting/advanced topics stay accessible.
 */
export function buildLearningPath(subjectContent, { depth = 'essential', completedUnitIds = [] } = {}) {
  const allowedTiers = DEPTH_ALLOWED_TIERS[depth] || DEPTH_ALLOWED_TIERS.essential;
  const units = Array.isArray(subjectContent?.learningUnits) ? subjectContent.learningUnits : [];
  const prioByTopic = new Map((subjectContent?.priorityMap || []).map((p) => [p.topicId, p]));
  const prereqsByTopic = getTopicPrereqs(subjectContent?.priorityMap);
  const completedSet = new Set(completedUnitIds);

  // Include core topics plus transitive prerequisites when in essential/standard depth.
  const selectedTopics = new Set();
  const prereqAddedTopics = new Set();

  for (const u of units) {
    const tier = u.examAlignment?.priorityTier || prioByTopic.get(u.topicId)?.recommendation?.priorityTier || 'supporting';
    if (allowedTiers.has(tier)) {
      selectedTopics.add(u.topicId);
    }
  }

  const queue = [...selectedTopics];
  while (queue.length > 0) {
    const tid = queue.shift();
    for (const pre of prereqsByTopic.get(tid) || []) {
      if (!selectedTopics.has(pre)) {
        selectedTopics.add(pre);
        prereqAddedTopics.add(pre);
        queue.push(pre);
      }
    }
  }

  // Topological order by topic prerequisites + chapter order fallback.
  const chapterOrder = new Map((subjectContent?.chapters || []).map((c) => [c.id, c.order ?? 999]));
  const visited = new Set();
  const topicOrder = [];

  function visit(tid, stack = new Set()) {
    if (visited.has(tid) || stack.has(tid)) return;
    stack.add(tid);
    for (const pre of prereqsByTopic.get(tid) || []) {
      visit(pre, stack);
    }
    stack.delete(tid);
    visited.add(tid);
    topicOrder.push(tid);
  }

  const sortedTopicSeeds = [...new Set(units.map((u) => u.topicId))].sort((a, b) => {
    const ua = units.find((u) => u.topicId === a);
    const ub = units.find((u) => u.topicId === b);
    return (chapterOrder.get(ua?.chapterId) ?? 999) - (chapterOrder.get(ub?.chapterId) ?? 999);
  });
  for (const tid of sortedTopicSeeds) visit(tid);

  const topicRank = new Map(topicOrder.map((t, idx) => [t, idx]));
  const orderedUnits = [...units]
    .sort((a, b) => (topicRank.get(a.topicId) ?? 999) - (topicRank.get(b.topicId) ?? 999))
    .map((u) => {
      const prio = prioByTopic.get(u.topicId);
      const tier = u.examAlignment?.priorityTier || prio?.recommendation?.priorityTier || 'supporting';
      const inCurrentDepth = selectedTopics.has(u.topicId);
      const isPrerequisiteBridge = prereqAddedTopics.has(u.topicId);
      return {
        unitId: u.unitId,
        topicId: u.topicId,
        chapterId: u.chapterId,
        title: u.title,
        priorityTier: tier,
        inCurrentDepth,
        isPrerequisiteBridge,
        completed: completedSet.has(u.unitId),
        priority: prio || null
      };
    });

  return {
    depth,
    disclaimer: '80/20 là phương pháp ưu tiên học tập dựa trên bằng chứng ma trận đề thi và tính nền tảng, không phải tỷ lệ cố định 20% hay cam kết điểm số.',
    pathUnits: orderedUnits.filter((u) => u.inCurrentDepth),
    allUnits: orderedUnits
  };
}
