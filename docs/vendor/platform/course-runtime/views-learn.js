import { buildLearningPath } from './academic-engine.js';
import { clear, createSvgIcon, el, formattedSpan } from './dom-safe.js';
import { filterQuestions } from './qbank-engine.js';

const UNIT_DIAGRAM_KEYS = {
  'lu-er-model': ['kh_multi_comp', 'nv_ok'],
  'lu-eer-model': ['eer_lk_d_ok', 'eer_lk_o_ok'],
  'lu-rel-model-mapping': ['svg_1n_thannhan', 'svg_11_khoa']
};

const PRIORITY_TIER_LABELS = {
  core: 'Cốt lõi (Nên học trước)',
  supporting: 'Bổ trợ (Mở rộng tư duy)',
  advanced: 'Nâng cao (Hoàn thiện toàn diện)'
};

const DEPTH_LABELS = {
  essential: 'Cốt lõi',
  standard: 'Tiêu chuẩn',
  advanced: 'Nâng cao'
};

const READING_WIDTH_OPTIONS = [
  ['narrow', 'Hẹp', 'Độ rộng hẹp (55–65 ký tự/dòng)'],
  ['standard', 'Chuẩn', 'Độ rộng chuẩn (70–80 ký tự/dòng)'],
  ['wide', 'Rộng', 'Độ rộng rộng mặc định (85–100 ký tự/dòng)'],
  ['full', 'Toàn màn hình', 'Mở rộng toàn chiều ngang khung làm việc']
];

function syncChapterAccordionDom(chapterId, isCollapsed) {
  document.querySelectorAll(`.chapter-group[data-chapter-id="${chapterId}"]`).forEach((group) => {
    group.classList.toggle('is-collapsed', isCollapsed);
    const trigger = group.querySelector('.chapter-accordion-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
    group.querySelectorAll('.unit-rail-btn').forEach((btn) => {
      btn.tabIndex = isCollapsed ? -1 : 0;
    });
  });
}

function buildOutlineContent({
  scope = 'desktop',
  content,
  deepUnits,
  pathResult,
  activeUnitId,
  learnDepth,
  bookmarks,
  collapsedChapters,
  onSelectDepth,
  onToggleChapterAccordion,
  onSelectUnit
}) {
  const depthTabs = [
    ['essential', 'Cốt lõi'],
    ['standard', 'Tiêu chuẩn'],
    ['advanced', 'Nâng cao']
  ].map(([k, lbl]) =>
    el('button', {
      type: 'button',
      className: 'segmented-btn',
      'aria-pressed': learnDepth === k ? 'true' : 'false',
      onClick: () => onSelectDepth(k),
      text: lbl
    })
  );

  const unitMetaMap = new Map(pathResult.allUnits.map((u) => [u.unitId, u]));
  const bmSet = new Set(bookmarks || []);
  const collapsedSet = collapsedChapters instanceof Set ? collapsedChapters : new Set();

  const groups = content.chapters.map((ch) => {
    const filteredUnits = (ch.topicIds || [])
      .map((tid) => content.learningUnits.find((u) => u.topicId === tid))
      .filter((u) => {
        if (!u) return false;
        const meta = unitMetaMap.get(u.unitId);
        return Boolean(meta && meta.inCurrentDepth);
      });

    if (filteredUnits.length === 0) return null;

    const isCollapsed = collapsedSet.has(ch.id);
    const doneInChapter = filteredUnits.filter((u) => unitMetaMap.get(u.unitId)?.completed).length;
    const hasActiveUnit = filteredUnits.some((u) => u.unitId === activeUnitId);
    const btnId = `ch-btn-${scope}-${ch.id}`;
    const panelId = `ch-panel-${scope}-${ch.id}`;

    const unitButtons = filteredUnits.map((u) => {
      const meta = unitMetaMap.get(u.unitId);
      const deep = deepUnits[u.unitId];
      const isActive = u.unitId === activeUnitId;
      return el('button', {
        type: 'button',
        className: `unit-rail-btn ${isActive ? 'is-active' : ''}`,
        tabindex: isCollapsed ? '-1' : '0',
        'aria-current': isActive ? 'page' : null,
        onClick: () => onSelectUnit(u.unitId)
      }, [
        el('span', { text: deep ? deep.title : u.title }),
        meta?.completed
          ? el('span', { className: 'unit-done-dot', title: 'Đã hoàn thành', 'aria-label': 'Đã hoàn thành' })
          : bmSet.has(u.unitId)
            ? createSvgIcon('bookmark', 13)
            : null
      ].filter(Boolean));
    });

    const trigger = el('button', {
      id: btnId,
      type: 'button',
      className: `chapter-accordion-trigger ${hasActiveUnit ? 'has-active-unit' : ''}`,
      'aria-expanded': isCollapsed ? 'false' : 'true',
      'aria-controls': panelId,
      onClick: () => {
        const nowCollapsed = typeof onToggleChapterAccordion === 'function'
          ? Boolean(onToggleChapterAccordion(ch.id))
          : !collapsedSet.has(ch.id);
        syncChapterAccordionDom(ch.id, nowCollapsed);
      }
    }, [
      el('span', { className: 'chapter-accordion-label' }, [
        hasActiveUnit ? el('span', { className: 'chapter-active-dot', 'aria-hidden': 'true' }) : null,
        el('span', { className: 'chapter-accordion-title', text: ch.title })
      ].filter(Boolean)),
      el('span', { className: 'chapter-accordion-right' }, [
        el('span', {
          className: 'chapter-accordion-count tabular-nums',
          text: `${doneInChapter}/${filteredUnits.length}`
        }),
        el('span', { className: 'chapter-accordion-chevron', 'aria-hidden': 'true' }, createSvgIcon('chevronDown', 14))
      ])
    ]);

    const panel = el('div', {
      id: panelId,
      className: 'chapter-accordion-panel',
      role: 'region',
      'aria-labelledby': btnId
    }, el('div', { className: 'chapter-accordion-inner' }, unitButtons));

    return el('section', {
      className: `chapter-group ${isCollapsed ? 'is-collapsed' : ''}`,
      'data-chapter-id': ch.id
    }, [trigger, panel]);
  }).filter(Boolean);

  const visibleCount = pathResult.pathUnits.length;
  const totalCount = content.learningUnits.length;
  const activeMeta = unitMetaMap.get(activeUnitId);
  const outsideFilterNotice = activeMeta && !activeMeta.inCurrentDepth
    ? el('div', { className: 'outline-active-outside-note', role: 'status' }, [
        el('span', { text: 'Bài đang mở nằm ngoài mức lọc hiện tại.' }),
        el('button', {
          type: 'button',
          className: 'btn-text',
          style: 'padding:0;min-height:28px;font-size:0.78rem',
          text: 'Hiện toàn bộ 10 bài',
          onClick: () => onSelectDepth('advanced')
        })
      ])
    : null;

  const emptyState = groups.length === 0
    ? el('div', { className: 'outline-empty-state' }, [
        el('p', { className: 'ed-muted', text: 'Không có bài học nào khớp mức độ lọc này.' }),
        el('button', {
          type: 'button',
          className: 'btn btn-sm btn-secondary',
          style: 'margin-top:8px',
          text: 'Mở tất cả (Nâng cao)',
          onClick: () => onSelectDepth('advanced')
        })
      ])
    : null;

  return el('div', {}, [
    el('p', { className: 'chapter-group-title', text: 'Chiều sâu lộ trình' }),
    el('div', { className: 'segmented depth-segmented', role: 'group', 'aria-label': 'Chọn chiều sâu lộ trình học' }, depthTabs),
    el('p', {
      className: 'ed-citation tabular-nums',
      style: 'margin-top:8px',
      text: `Hiển thị ${visibleCount}/${totalCount} bài (${DEPTH_LABELS[learnDepth] || 'Cốt lõi'}).`
    }),
    outsideFilterNotice,
    emptyState,
    ...groups
  ].filter(Boolean));
}

function populateContextDrawer({
  contextDrawerBody,
  legacyUnit,
  deep,
  rec,
  unitCloRows,
  onSelectUnit,
  onOpenCloInExamMatrix
}) {
  if (!contextDrawerBody) return;
  clear(contextDrawerBody);

  contextDrawerBody.appendChild(
    el('section', { className: 'context-block' }, [
      el('h3', { className: 'context-title', text: 'Mục tiêu bài học' }),
      el('ul', { className: 'ed-list', style: 'font-size:0.84rem;margin-top:6px' }, (legacyUnit.learningObjectives || []).map((obj) => el('li', { text: obj })))
    ])
  );

  if (deep.learningContext?.prerequisites?.length) {
    contextDrawerBody.appendChild(
      el('section', { className: 'context-block' }, [
        el('h3', { className: 'context-title', text: 'Kiến thức liên kết trước' }),
        ...deep.learningContext.prerequisites.map((pr) =>
          el('div', { style: 'margin-bottom:8px' }, [
            el('strong', { text: pr.concept }),
            el('p', { style: 'margin:2px 0', text: pr.recap }),
            pr.unitId
              ? el('button', {
                  type: 'button',
                  className: 'btn-text',
                  style: 'padding-left:0;font-size:0.78rem',
                  text: 'Mở bài tiên quyết →',
                  onClick: () => onSelectUnit(pr.unitId)
                })
              : null
          ].filter(Boolean))
        )
      ])
    );
  }

  if (rec) {
    contextDrawerBody.appendChild(
      el('section', { className: 'context-block' }, [
        el('h3', { className: 'context-title', text: 'Vai trò trong môn học' }),
        el('p', { style: 'margin:4px 0', text: PRIORITY_TIER_LABELS[rec.priorityTier] || rec.priorityTier }),
        el('p', { style: 'margin:4px 0 0', text: rec.rationale })
      ])
    );
  }

  contextDrawerBody.appendChild(
    el('section', { className: 'context-block' }, [
      el('h3', { className: 'context-title', text: `Chuẩn đầu ra liên quan (${unitCloRows.length} CLO)` }),
      ...unitCloRows.map((row) =>
        el('div', { style: 'margin-bottom:8px' }, [
          el('button', {
            type: 'button',
            className: 'btn-text',
            style: 'padding-left:0;font-size:0.8rem',
            text: `${row.cloCode} · ${row.required} câu trong đề →`,
            onClick: () => onOpenCloInExamMatrix(row.entryId)
          }),
          el('div', { text: row.topicLabelRaw })
        ])
      )
    ])
  );
}

export function renderLearnView({
  main,
  drawerBody,
  contextDrawerBody,
  state,
  content,
  deepUnits,
  qbank,
  coverageRows,
  createDiagramElement = null,
  onSelectDepth,
  onToggleChapterAccordion,
  onSelectUnit,
  onToggleToc,
  onOpenChapterDrawer,
  onOpenContextDrawer,
  onToggleUnitComplete,
  onToggleBookmark,
  onSaveUnitNote,
  onStartUnitPractice,
  onStartGuidedUnitPractice,
  onOpenCloInExamMatrix,
  onOpenFast8020,
  onToggleGuidedMode,
  onGuidedStepChange,
  onFontScaleChange,
  onReadingWidthChange
}) {
  clear(main);
  const completedIds = state.saved.completedUnits || [];
  const bookmarks = state.saved.bookmarks || [];
  const pathResult = buildLearningPath(content, {
    depth: state.learnDepth || 'essential',
    completedUnitIds: completedIds
  });

  const orderedUnits = pathResult.allUnits.map((meta) =>
    content.learningUnits.find((u) => u.unitId === meta.unitId)
  ).filter(Boolean);

  const activeIdx = Math.max(0, orderedUnits.findIndex((u) => u.unitId === state.activeUnitId));
  const legacyUnit = orderedUnits[activeIdx] || orderedUnits[0];
  const deep = deepUnits[legacyUnit.unitId];
  const prevUnit = activeIdx > 0 ? orderedUnits[activeIdx - 1] : null;
  const nextUnit = activeIdx < orderedUnits.length - 1 ? orderedUnits[activeIdx + 1] : null;

  const chapterInfo = content.chapters.find((c) => c.id === legacyUnit.chapterId);
  const prio = content.priorityMap.find((p) => p.topicId === legacyUnit.topicId);
  const rec = prio?.recommendation;
  const unitCloRows = (coverageRows || []).filter((r) => r.topicId === legacyUnit.topicId);
  const verifiedQs = filterQuestions(qbank, { examEligibleOnly: true, unitId: legacyUnit.unitId });
  const isCompleted = completedIds.includes(legacyUnit.unitId);
  const isBookmarked = bookmarks.includes(legacyUnit.unitId);

  const outlineDesktop = buildOutlineContent({
    scope: 'desktop',
    content,
    deepUnits,
    pathResult,
    activeUnitId: legacyUnit.unitId,
    learnDepth: state.learnDepth || 'essential',
    bookmarks,
    collapsedChapters: state.collapsedChapters,
    onSelectDepth,
    onToggleChapterAccordion,
    onSelectUnit
  });
  if (drawerBody) {
    clear(drawerBody);
    drawerBody.appendChild(
      buildOutlineContent({
        scope: 'mobile',
        content,
        deepUnits,
        pathResult,
        activeUnitId: legacyUnit.unitId,
        learnDepth: state.learnDepth || 'essential',
        bookmarks,
        collapsedChapters: state.collapsedChapters,
        onSelectDepth,
        onToggleChapterAccordion,
        onSelectUnit
      })
    );
  }

  populateContextDrawer({
    contextDrawerBody,
    legacyUnit,
    deep,
    rec,
    unitCloRows,
    onSelectUnit,
    onOpenCloInExamMatrix
  });

  // Mobile Chapter Bar (< 960px)
  main.appendChild(
    el('div', { className: 'learn-mobile-bar' }, [
      el('button', { type: 'button', className: 'btn btn-sm', onClick: onOpenChapterDrawer }, [
        createSvgIcon('list', 15),
        el('span', { text: `Mục lục (${activeIdx + 1}/${orderedUnits.length})` })
      ]),
      el('button', { type: 'button', className: 'btn btn-sm btn-ghost', onClick: onOpenContextDrawer }, [
        createSvgIcon('panelRight', 15),
        el('span', { text: 'Mục tiêu & CLO' })
      ])
    ])
  );

  // Clean Textbook Sections (ZERO raw provenance/audit metadata cluttering reading)
  const diagramKeys = UNIT_DIAGRAM_KEYS[legacyUnit.unitId] || [];
  const completedSet = new Set(completedIds);
  const pendingPrereqs = (deep.learningContext?.prerequisites || []).filter(
    (pr) => pr.unitId && !completedSet.has(pr.unitId)
  );

  const prereqBanner = pendingPrereqs.length > 0
    ? el('div', { className: 'prereq-banner', role: 'note' }, [
        el('div', { className: 'ed-row-between' }, [
          el('strong', { text: 'Kiến thức tiên quyết gợi ý xem trước' }),
          el('span', { className: 'ed-citation', text: `${pendingPrereqs.length} bài trước chưa đánh dấu xong` })
        ]),
        el('p', {
          className: 'ed-muted',
          style: 'margin-top:4px',
          text: 'Bạn vẫn có thể đọc bài này ngay, hoặc ôn nhanh các bài nền sau để không bị hổng ký hiệu:'
        }),
        el('div', { className: 'ed-actions', style: 'margin-top:8px' }, pendingPrereqs.map((pr) =>
          el('button', {
            type: 'button',
            className: 'btn btn-sm',
            text: `Ôn trước: ${pr.concept} →`,
            onClick: () => onSelectUnit(pr.unitId)
          })
        ))
      ])
    : null;

  const objBlock = deep.learningObjectives
    ? el('div', { className: 'objectives-grid', 'aria-label': 'Mục tiêu đầu ra của bài học' }, [
        deep.learningObjectives.conceptual?.length
          ? el('div', { className: 'comparison-col' }, [
              el('strong', { text: 'Mục tiêu Hiểu bản chất' }),
              el('ul', { className: 'ed-list', style: 'font-size:0.9rem;margin-top:6px' }, deep.learningObjectives.conceptual.map((x) => el('li', { text: x })))
            ])
          : null,
        deep.learningObjectives.applied?.length
          ? el('div', { className: 'comparison-col' }, [
              el('strong', { text: 'Mục tiêu Vận dụng làm bài' }),
              el('ul', { className: 'ed-list', style: 'font-size:0.9rem;margin-top:6px' }, deep.learningObjectives.applied.map((x) => el('li', { text: x })))
            ])
          : null
      ].filter(Boolean))
    : null;

  const sec1Context = el('section', { id: 'sec-context', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: '1. Ngữ cảnh học tập & Kiến thức tiên quyết' }),
    prereqBanner,
    el('p', { className: 'ed-prose' }, [el('strong', { text: 'Bài học giải quyết vấn đề gì: ' }), document.createTextNode(deep.learningContext.problemSolved)]),
    el('p', { className: 'ed-prose' }, [el('strong', { text: 'Tại sao cần học trước khi đi tiếp: ' }), document.createTextNode(deep.learningContext.whyLearnIt)]),
    el('p', { className: 'ed-muted' }, [el('strong', { text: 'Vị trí trong chương trình: ' }), document.createTextNode(deep.learningContext?.placeInCourse || deep.chapterTitle || '')]),
    objBlock,
    el('div', { style: 'margin-top:12px' }, [
      el('strong', { text: 'Kiến thức nền cần nhớ:' }),
      el('ul', { className: 'ed-list' }, (deep.learningContext.prerequisites || []).map((pr) =>
        el('li', {}, [
          el('strong', { text: `${pr.concept}: ` }),
          document.createTextNode(pr.recap),
          pr.unitId
            ? el('button', {
                type: 'button',
                className: 'btn-text',
                style: 'padding:0 6px',
                text: 'Xem lại →',
                onClick: () => onSelectUnit(pr.unitId)
              })
            : null
        ].filter(Boolean))
      ))
    ])
  ].filter(Boolean));

  const intuitionObj = deep.intuition || {};
  const sec2Intuition = el('section', { id: 'sec-intuition', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: `2. Trực giác trước Định nghĩa${intuitionObj.title ? ` — ${intuitionObj.title}` : ''}` }),
    intuitionObj.everydayScenario ? el('p', { className: 'ed-prose', text: intuitionObj.everydayScenario }) : null,
    intuitionObj.coreInsight
      ? el('div', { className: 'ed-callout', style: 'margin-top:14px' }, [
          el('strong', { text: 'Bản chất cốt lõi:' }),
          el('p', { className: 'ed-prose', style: 'margin-top:6px', text: intuitionObj.coreInsight })
        ])
      : null,
    intuitionObj.bridgeToFormal
      ? el('p', { className: 'ed-muted', style: 'margin-top:12px' }, [
          el('strong', { text: 'Chuyển sang khái niệm hình thức: ' }),
          document.createTextNode(intuitionObj.bridgeToFormal)
        ])
      : null
  ].filter(Boolean));

  const sec3Formal = el('section', { id: 'sec-formal', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: '3. Nền tảng Hình thức: Định nghĩa, Ký hiệu & Phân biệt' }),
    ...(deep.formalFoundations.definitions || []).map((def) =>
      el('div', { className: 'definition-item' }, [
        el('div', { className: 'ed-row-between' }, [
          el('h3', { className: 'definition-term', text: def.term }),
          def.symbol ? el('span', { className: 'status-tag is-lilac math-expr', text: def.symbol }) : null
        ].filter(Boolean)),
        el('p', { className: 'ed-prose math-expr', style: 'white-space:pre-line', text: def.formal }),
        el('p', { className: 'ed-muted' }, [el('strong', { text: 'Hiểu nôm na: ' }), document.createTextNode(def.plain)]),
        def.conditions
          ? el('p', { className: 'ed-muted' }, [el('strong', { text: 'Điều kiện & Lưu ý: ' }), document.createTextNode(def.conditions)])
          : null
      ].filter(Boolean))
    ),
    ...(deep.formalFoundations.comparisons || []).map((cmp) =>
      el('div', { style: 'margin-top:18px' }, [
        el('h3', { className: 'ed-h3', text: cmp.title }),
        el('div', { className: 'comparison-grid' }, [
          el('div', { className: 'comparison-col' }, [
            el('strong', { text: cmp.leftLabel }),
            el('p', { className: 'ed-prose', style: 'font-size:0.94rem', text: cmp.leftDesc })
          ]),
          el('div', { className: 'comparison-col' }, [
            el('strong', { text: cmp.rightLabel }),
            el('p', { className: 'ed-prose', style: 'font-size:0.94rem', text: cmp.rightDesc })
          ])
        ]),
        cmp.contrastExample
          ? el('p', { className: 'ed-muted', style: 'margin-top:8px' }, [
              el('strong', { text: 'Ví dụ đối chiếu: ' }),
              document.createTextNode(cmp.contrastExample)
            ])
          : null
      ].filter(Boolean))
    ),
    (diagramKeys.length > 0 && typeof createDiagramElement === 'function')
      ? el('div', { style: 'margin-top:18px' }, [
          el('h3', { className: 'ed-h3', text: 'Sơ đồ ký hiệu minh họa chuẩn' }),
          el('div', { className: 'diagram-pair-grid' }, diagramKeys.map((k) => createDiagramElement(k)).filter(Boolean))
        ])
      : null
  ].filter(Boolean));

  const sec4Teaching = el('section', { id: 'sec-teaching', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: '4. Giảng giải Chi tiết & Chạy tay Thuật toán' }),
    ...(deep.detailedTeaching || []).map((dt) =>
      el('article', { style: 'margin-top:16px' }, [
        el('h3', { className: 'ed-h3', text: dt.heading }),
        ...(dt.paragraphs || []).map((p) => el('p', { className: 'ed-prose math-expr', text: p })),
        dt.bulletPoints
          ? el('ul', { className: 'ed-list math-expr' }, dt.bulletPoints.map((b) => el('li', { text: b })))
          : null,
        dt.algorithmSpec
          ? el('div', { className: 'algo-spec-box' }, [
              el('strong', { text: 'Đặc tả Thuật toán từng bước' }),
              el('p', { className: 'ed-muted math-expr' }, [el('strong', { text: 'Đầu vào (Input): ' }), document.createTextNode(dt.algorithmSpec.input)]),
              el('p', { className: 'ed-muted math-expr' }, [el('strong', { text: 'Đầu ra (Output): ' }), document.createTextNode(dt.algorithmSpec.output)]),
              el('ol', { className: 'worked-step-list math-expr' }, dt.algorithmSpec.steps.map((s) => el('li', { text: s }))),
              dt.algorithmSpec.dryRun
                ? el('div', { className: 'dry-run-trace' }, [
                    el('strong', { text: `Chạy tay từng bước (Dry Run) — ${dt.algorithmSpec.dryRun.setup}` }),
                    el('ol', { className: 'worked-step-list math-expr', style: 'font-size:0.9rem' }, dt.algorithmSpec.dryRun.traceSteps.map((t) => el('li', { text: t }))),
                    el('p', { className: 'math-expr', style: 'margin:8px 0 0;font-weight:600', text: `Kết quả: ${dt.algorithmSpec.dryRun.result}` })
                  ])
                : null
            ].filter(Boolean))
          : null,
        dt.tableWalkthrough
          ? el('div', { style: 'margin-top:14px' }, [
              el('strong', { text: dt.tableWalkthrough.title }),
              el('div', { className: 'table-wrap', style: 'margin-top:8px' }, [
                el('table', { className: 'academic-table' }, [
                  el('thead', {}, el('tr', {}, dt.tableWalkthrough.columns.map((c) => el('th', { text: c })))),
                  el('tbody', {}, dt.tableWalkthrough.rows.map((row) =>
                    el('tr', {}, row.map((cell) => el('td', { className: 'math-expr', text: cell })))
                  ))
                ])
              ]),
              el('p', { className: 'ed-muted', text: dt.tableWalkthrough.explanation })
            ])
          : null,
        dt.edgeCases
          ? el('div', { className: 'ed-callout is-warning', style: 'margin-top:14px' }, [
              el('strong', { text: 'Trường hợp biên & Ngoại lệ cần chú ý:' }),
              el('ul', { className: 'ed-list', style: 'font-size:0.9rem;margin-top:6px' }, dt.edgeCases.map((ec) => el('li', { text: ec })))
            ])
          : null
      ].filter(Boolean))
    ),
    ...(legacyUnit.syllabusExtensions || []).map((ext) =>
      el('div', { className: 'syllabus-ext-block' }, [
        el('div', { className: 'ed-row-between' }, [
          el('h3', { className: 'ed-h3', text: ext.title }),
          el('span', { className: 'status-tag is-info', text: 'Nội dung mở rộng nâng cao' })
        ]),
        el('p', { className: 'ed-prose math-expr', text: ext.definition }),
        el('p', { className: 'ed-muted math-expr', text: ext.workedExample })
      ])
    )
  ]);

  const sec5Examples = el('section', { id: 'sec-examples', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: `5. Ví dụ Có lời giải Phân tích Sâu (${(deep.workedExamples || []).length} ví dụ)` }),
    ...(deep.workedExamples || []).map((ex) =>
      el('article', { className: 'worked-example-block' }, [
        el('div', { className: 'ed-row-between' }, [
          el('h3', { className: 'ed-h3', text: ex.title }),
          el('span', { className: 'status-tag', text: `Mức: ${ex.level}` })
        ]),
        el('p', { className: 'ed-prose math-expr' }, [el('strong', { text: 'Đề bài: ' }), document.createTextNode(ex.problem)]),
        el('p', { className: 'ed-muted' }, [el('strong', { text: 'Hướng phân tích: ' }), document.createTextNode(ex.analysis)]),
        el('ol', { className: 'worked-step-list math-expr' }, ex.steps.map((st) => el('li', { text: st }))),
        el('div', { className: 'dry-run-trace' }, [
          el('p', { className: 'math-expr', style: 'margin:0;font-weight:700', text: `Kết quả: ${ex.result}` }),
          el('p', { className: 'ed-muted', style: 'margin-top:4px', text: `Kiểm chứng: ${ex.verification}` })
        ]),
        ex.commonMistakes?.length
          ? el('p', { className: 'ed-muted', style: 'margin-top:10px' }, [
              el('strong', { text: 'Lỗi hay mắc: ' }),
              document.createTextNode(ex.commonMistakes.join(' '))
            ])
          : null
      ].filter(Boolean))
    )
  ]);

  const sec6Understanding = el('section', { id: 'sec-checks', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: '6. Ngộ nhận Thường gặp, Bẫy đề thi & Câu hỏi Tự kiểm tra' }),
    ...(deep.understanding.misconceptions || []).map((m) =>
      el('div', { className: 'ed-callout is-warning', style: 'margin-top:14px' }, [
        el('strong', { text: `Ngộ nhận: "${m.myth}"` }),
        el('p', { className: 'ed-prose', style: 'font-size:0.94rem', text: `Sự thật chuẩn xác: ${m.reality}` }),
        el('p', { className: 'ed-muted', text: `Vì sao dễ nhầm: ${m.why}` })
      ])
    ),
    ...(deep.understanding.examTraps || []).map((tr) =>
      el('div', { className: 'exam-trap-callout', style: 'margin-top:12px' }, [
        el('strong', { text: `Bẫy đề thi: ${tr.trap}` }),
        el('p', { className: 'ed-muted', text: `Cách tránh: ${tr.howToAvoid}` })
      ])
    ),
    ...(deep.understanding.selfChecks || []).map((sc, sIdx) => {
      const ansPanel = el('div', { className: 'explanation-box is-hidden', style: 'margin-top:12px' }, [
        el('div', { className: 'explanation-title', text: 'Đáp án & Diễn giải chuẩn' }),
        el('p', { className: 'ed-prose math-expr', style: 'margin-top:4px;color:inherit', text: sc.modelAnswer })
      ]);
      const btn = el('button', {
        type: 'button',
        className: 'btn btn-sm',
        text: 'Tự trả lời xong — Hiện đáp án kiểm tra',
        onClick: () => {
          const hidden = ansPanel.classList.toggle('is-hidden');
          btn.textContent = hidden ? 'Tự trả lời xong — Hiện đáp án kiểm tra' : 'Ẩn đáp án';
        }
      });
      return el('div', { className: 'self-check-block' }, [
        el('div', { className: 'ed-row-between' }, [
          el('strong', { text: `Kiểm tra #${sIdx + 1} (${sc.kind === 'application' ? 'Vận dụng' : 'Hiểu bản chất'})` }),
          sc.hint ? el('span', { className: 'ed-citation', text: `Gợi ý: ${sc.hint}` }) : null
        ].filter(Boolean)),
        el('p', { className: 'ed-prose math-expr', style: 'margin-top:8px;font-weight:600', text: sc.prompt }),
        el('div', { style: 'margin-top:10px' }, btn),
        ansPanel
      ]);
    })
  ]);

  const summaryBox = deep.summary
    ? el('div', { className: 'summary-takeaway-box' }, [
        el('strong', { text: 'Điểm cốt lõi cần đọng lại sau bài học:' }),
        el('ul', { className: 'ed-list', style: 'font-size:0.94rem;margin-top:8px' }, (deep.summary.keyTakeaways || []).map((k) => el('li', { text: k }))),
        deep.summary.connectionToNext
          ? el('p', { className: 'ed-muted', style: 'margin-top:10px' }, [
              el('strong', { text: 'Kết nối tiếp theo: ' }),
              document.createTextNode(deep.summary.connectionToNext)
            ])
          : null,
        deep.summary.practiceRecommendation
          ? el('p', { className: 'ed-citation', text: `Khuyến nghị ôn luyện: ${deep.summary.practiceRecommendation}` })
          : null
      ].filter(Boolean))
    : null;

  const cloCodesList = deep.assessment?.relatedCloCodes || [];
  const sec7Assessment = el('section', { id: 'sec-assessment', className: 'theory-section' }, [
    el('h2', { className: 'ed-h2', text: '7. Tổng kết, Kết nối & Luyện tập Theo Bài' }),
    summaryBox,
    deep.assessment?.practiceFocus ? el('p', { className: 'ed-prose', text: deep.assessment.practiceFocus }) : null,
    el('p', {
      className: 'ed-muted tabular-nums',
      text: `${cloCodesList.length ? `CLO gắn với bài này: ${cloCodesList.join(', ')} · ` : ''}Hiện có ${verifiedQs.length} câu hỏi luyện tập xác minh.`
    }),
    el('div', { className: 'ed-actions' }, [
      typeof onStartGuidedUnitPractice === 'function'
        ? el('button', {
            type: 'button',
            className: 'btn btn-secondary',
            disabled: verifiedQs.length === 0,
            text: 'Luyện có gợi ý từng bước (Guided)',
            onClick: () => onStartGuidedUnitPractice(legacyUnit.unitId)
          })
        : null,
      el('button', {
        type: 'button',
        className: 'btn btn-primary',
        disabled: verifiedQs.length === 0,
        text: `Luyện độc lập ${verifiedQs.length} câu bài này`,
        onClick: () => onStartUnitPractice(legacyUnit.unitId)
      }),
      el('button', {
        type: 'button',
        className: `btn ${isCompleted ? 'btn-secondary' : ''}`,
        onClick: () => onToggleUnitComplete(legacyUnit.unitId),
        text: isCompleted ? 'Đã đánh dấu hoàn thành ✓' : 'Đánh dấu hoàn thành bài này'
      }),
      el('button', {
        type: 'button',
        className: 'btn btn-ghost',
        text: 'Mở bản tóm tắt 80/20',
        onClick: onOpenFast8020
      })
    ].filter(Boolean))
  ].filter(Boolean));

  const allBlocks = [
    { key: 'Ngữ cảnh', node: sec1Context },
    { key: 'Trực giác', node: sec2Intuition },
    { key: 'Hình thức', node: sec3Formal },
    { key: 'Giảng chi tiết', node: sec4Teaching },
    { key: 'Ví dụ sâu', node: sec5Examples },
    { key: 'Tự kiểm tra', node: sec6Understanding },
    { key: 'Luyện tập', node: sec7Assessment }
  ];

  const isGuided = Boolean(state.guidedLearningActive);
  const guidedIdx = Math.max(0, Math.min(allBlocks.length - 1, state.guidedStepMap?.[legacyUnit.unitId] || 0));
  const progressPct = isGuided
    ? Math.round(((guidedIdx + 1) / allBlocks.length) * 100)
    : Math.round(((activeIdx + 1) / orderedUnits.length) * 100);

  const progressFill = el('div', { className: 'reading-progress-fill' });
  progressFill.style.width = `${progressPct}%`;

  const renderedSections = isGuided
    ? [
        el('div', { className: 'guided-step-bar' }, [
          el('strong', { className: 'tabular-nums', text: `Học từng bước (Guided): Phần ${guidedIdx + 1}/${allBlocks.length} — ${allBlocks[guidedIdx].key}` }),
          el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-sm',
              disabled: guidedIdx === 0,
              text: '← Phần trước',
              onClick: () => onGuidedStepChange(legacyUnit.unitId, guidedIdx - 1)
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-sm btn-primary',
              disabled: guidedIdx === allBlocks.length - 1,
              text: 'Tiếp tục phần kế →',
              onClick: () => onGuidedStepChange(legacyUnit.unitId, guidedIdx + 1)
            })
          ])
        ]),
        allBlocks[guidedIdx].node
      ]
    : allBlocks.map((b) => b.node);

  // Personal unit notes box (saved locally)
  const noteVal = state.saved.unitNotes?.[legacyUnit.unitId] || '';
  const noteInput = el('textarea', {
    id: `noteInput-${legacyUnit.unitId}`,
    className: 'ed-textarea',
    placeholder: 'Ghi chú lại công thức nhớ nhanh, bẫy dễ quên hoặc câu hỏi của riêng bạn cho bài này...',
    'aria-label': 'Ghi chú cá nhân cho bài học'
  });
  noteInput.value = noteVal;

  const notesBox = el('section', { className: 'unit-notes-box', 'aria-label': 'Ghi chú cá nhân' }, [
    el('div', { className: 'ed-row-between' }, [
      el('strong', { text: 'Ghi chú cá nhân (Lưu trên máy)' }),
      el('button', {
        type: 'button',
        className: 'btn btn-sm btn-secondary',
        text: 'Lưu ghi chú',
        onClick: () => onSaveUnitNote(legacyUnit.unitId, noteInput.value)
      })
    ]),
    el('div', { style: 'margin-top:10px' }, noteInput)
  ]);

  const readerCol = el('article', { className: 'learn-reader' }, [
    el('div', { className: 'learn-breadcrumb-bar' }, [
      el('span', { text: `${chapterInfo ? chapterInfo.title : legacyUnit.chapterId} · Bài ${activeIdx + 1}/${orderedUnits.length} · ~${deep.estimatedMinutes} phút đọc` }),
      el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-ghost btn-sm desktop-only-flex',
          onClick: onToggleToc,
          'aria-expanded': !state.learnTocCollapsed ? 'true' : 'false',
          text: state.learnTocCollapsed ? 'Hiện mục lục' : 'Thu gọn mục lục'
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-ghost btn-sm desktop-only-flex',
          onClick: onOpenContextDrawer
        }, [
          createSvgIcon('panelRight', 15),
          el('span', { text: 'Mục tiêu & CLO' })
        ])
      ])
    ]),

    el('header', {}, [
      el('h1', { className: 'ed-h1', text: deep.title }),
      el('p', { className: 'ed-muted', text: deep.subtitle }),
      el('div', { className: 'reading-progress-track', 'aria-label': 'Tiến độ đọc bài' }, progressFill),
      el('div', { className: 'reader-toolbar' }, [
        el('div', { className: 'reader-toolbar-group' }, [
          el('div', { className: 'segmented', role: 'group', 'aria-label': 'Chế độ đọc giáo trình' }, [
            el('button', {
              type: 'button',
              className: 'segmented-btn',
              'aria-pressed': !isGuided ? 'true' : 'false',
              text: 'Đọc toàn bài',
              onClick: () => onToggleGuidedMode(false)
            }),
            el('button', {
              type: 'button',
              className: 'segmented-btn',
              'aria-pressed': isGuided ? 'true' : 'false',
              text: 'Từng bước',
              onClick: () => onToggleGuidedMode(true)
            })
          ])
        ]),
        el('div', { className: 'reader-toolbar-group' }, [
          el('div', { className: 'segmented width-segmented', role: 'group', 'aria-label': 'Độ rộng vùng đọc nội dung' }, READING_WIDTH_OPTIONS.map(([wKey, wLabel, wTitle]) =>
            el('button', {
              type: 'button',
              className: 'segmented-btn',
              'data-width-opt': wKey,
              title: wTitle,
              'aria-pressed': (state.readingWidth || 'wide') === wKey ? 'true' : 'false',
              text: wLabel,
              onClick: () => {
                if (typeof onReadingWidthChange === 'function') onReadingWidthChange(wKey);
                document.querySelectorAll('.width-segmented .segmented-btn').forEach((btn) => {
                  btn.setAttribute('aria-pressed', btn.getAttribute('data-width-opt') === wKey ? 'true' : 'false');
                });
              }
            })
          )),
          el('div', { className: 'segmented', role: 'group', 'aria-label': 'Cỡ chữ đọc bài lâu dài' }, [
            ['sm', 'Nhỏ'],
            ['md', 'Vừa'],
            ['lg', 'Lớn']
          ].map(([k, lbl]) =>
            el('button', {
              type: 'button',
              className: 'segmented-btn',
              'aria-pressed': state.fontScale === k ? 'true' : 'false',
              text: lbl,
              onClick: () => onFontScaleChange(k)
            })
          )),
          el('button', {
            type: 'button',
            className: `btn btn-sm ${isBookmarked ? 'btn-secondary' : 'btn-ghost'}`,
            'aria-pressed': isBookmarked ? 'true' : 'false',
            onClick: () => onToggleBookmark(legacyUnit.unitId)
          }, [
            createSvgIcon('bookmark', 14),
            el('span', { text: isBookmarked ? 'Đã lưu' : 'Lưu' })
          ])
        ])
      ])
    ]),

    ...renderedSections,
    notesBox,

    el('nav', { className: 'learn-pager', 'aria-label': 'Chuyển bài học trước hoặc tiếp theo' }, [
      el('button', {
        type: 'button',
        className: 'btn',
        disabled: !prevUnit,
        onClick: () => prevUnit && onSelectUnit(prevUnit.unitId)
      }, [
        createSvgIcon('chevronLeft', 16),
        el('span', { text: prevUnit ? `Bài trước: ${prevUnit.title.slice(0, 22)}…` : 'Đầu giáo trình' })
      ]),
      el('button', {
        type: 'button',
        className: `btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`,
        onClick: () => onToggleUnitComplete(legacyUnit.unitId),
        text: isCompleted ? 'Đã học xong ✓' : 'Đánh dấu hoàn thành'
      }),
      el('button', {
        type: 'button',
        className: 'btn',
        disabled: !nextUnit,
        onClick: () => nextUnit && onSelectUnit(nextUnit.unitId)
      }, [
        el('span', { text: nextUnit ? `Bài tiếp: ${nextUnit.title.slice(0, 22)}…` : 'Cuối giáo trình' }),
        createSvgIcon('chevronRight', 16)
      ])
    ])
  ]);

  const shellClass = `learn-shell ${state.learnTocCollapsed ? 'is-toc-collapsed' : ''}`;
  main.appendChild(
    el('div', { className: shellClass }, [
      el('aside', { className: 'learn-outline-rail', 'aria-label': 'Mục lục Chương và Bài học' }, outlineDesktop),
      readerCol
    ])
  );
}
