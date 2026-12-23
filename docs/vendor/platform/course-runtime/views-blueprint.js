import { filterAndSortBlueprintRows, VALIDATION_STATUS_LABELS } from './academic-engine.js';
import { clear, createSvgIcon, el } from './dom-safe.js';
import { createCustomSelect } from './ui-select.js';

const COGNITIVE_LABELS = {
  recognition: 'Nhận biết (NB)',
  comprehension: 'Thông hiểu (TH)',
  application: 'Vận dụng (VD)',
  higher_order_application: 'Vận dụng cao (VDC)'
};

function buildCloGroupOptions(stats, blueprint, courseConfig) {
  const totalClos = (blueprint?.entries || []).length;
  const labels = courseConfig?.cloGroupLabels || {};
  const countsByGroup = new Map();
  for (const e of blueprint?.entries || []) {
    const g = e.chapterRef || e.cloGroup;
    if (g) countsByGroup.set(g, (countsByGroup.get(g) || 0) + 1);
  }
  return [
    { value: 'all', label: `Nhóm CLO: Tất cả (${totalClos})` },
    ...[...countsByGroup.entries()].map(([g, cnt]) => ({
      value: g,
      label: labels[g] ? `${labels[g]} (${cnt})` : `${g} (${cnt})`
    }))
  ];
}

/**
 * Learner-facing Exam Structure & CLO Study Map inside Space 5 (Exam -> Cấu trúc Ma trận).
 */
export function renderLearnerBlueprintSection({
  container,
  blueprint,
  stats,
  v3Capacity,
  learningUnits,
  courseConfig = null,
  filterState,
  onFilterChange,
  onToggleExpand,
  onOpenUnit,
  onStartMatrixCode,
  onStartCloPractice,
  onOpenVerification
}) {
  clear(container);
  const unitMap = new Map(learningUnits.map((u) => [u.unitId, u]));
  const visibleRows = filterAndSortBlueprintRows(stats.cloRows || [], {
    query: filterState.query,
    cloGroup: filterState.cloGroup,
    coverageFilter: 'all',
    sortBy: filterState.sortBy
  });
  const expandedSet = new Set(filterState.expandedEntryIds || []);
  const summary = stats.blueprintSummary;
  const totalClos = (blueprint?.entries || []).length;
  const reqTotal = blueprint?.totals?.totalQuestions || 0;

  container.appendChild(
    el('div', { className: 'blueprint-summary-grid' }, [
      el('section', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h3', text: courseConfig?.examConfig?.officialRuleTitle || 'Quy định Đề thi Chính thức' }),
        el('div', { className: 'ledger-metric-row', style: 'margin-top:10px' }, [
          el('span', { text: 'Số lượng câu hỏi' }),
          el('strong', { className: 'tabular-nums', text: `${reqTotal} câu trắc nghiệm (${totalClos} CLO)` })
        ]),
        el('div', { className: 'ledger-metric-row' }, [
          el('span', { text: 'Thời gian & Tài liệu' }),
          el('strong', { className: 'tabular-nums', text: `${blueprint.durationMinutes} phút · ${blueprint.materialsAllowed ? 'Được dùng tài liệu' : 'Không sử dụng tài liệu'}` })
        ]),
        el('div', { className: 'ledger-metric-row' }, [
          el('span', { text: 'Thang điểm mỗi câu' }),
          el('strong', { text: blueprint?.totals?.totalPoints == null ? 'Quy đồng đều (Ma trận không ghi trọng số riêng)' : `${blueprint.totals.totalPoints} điểm tổng` })
        ])
      ]),

      el('section', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h3', text: `Phân bổ ${summary.byGroup.length} Nhóm Chuẩn đầu ra (CLO)` }),
        ...summary.byGroup.map((g) =>
          el('div', { className: 'ledger-metric-row', style: 'margin-top:8px' }, [
            el('span', { text: `${g.cloGroup}` }),
            el('strong', { className: 'tabular-nums', text: `${g.required} câu (${reqTotal > 0 ? Math.round((g.required / reqTotal) * 100) : 0}%)` })
          ])
        ),
        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            text: `Làm đề chuẩn (${v3Capacity.fillableTotal} câu · ${blueprint.durationMinutes}p)`,
            onClick: () => onStartMatrixCode(1, 'v3_full')
          }),
          el('button', {
            type: 'button',
            className: 'btn-text',
            text: 'Xem chi tiết kiểm định nguồn →',
            onClick: onOpenVerification
          })
        ])
      ])
    ])
  );

  const searchInput = el('input', {
    id: 'blueprintSearchInput',
    type: 'search',
    className: 'ed-input',
    value: filterState.query || '',
    placeholder: 'Tìm theo mã CLO (vd: LO-2.14) hoặc nội dung chủ đề...',
    'aria-label': 'Tìm kiếm trong bảng 35 CLO',
    onInput: (e) => onFilterChange({ query: e.target.value })
  });

  const groupSelect = createCustomSelect({
    id: 'blueprintGroupSelect',
    ariaLabel: 'Lọc theo nhóm CLO',
    value: filterState.cloGroup,
    options: buildCloGroupOptions(stats, blueprint, courseConfig),
    onChange: (e) => onFilterChange({ cloGroup: e.target.value })
  });

  const sortSelect = createCustomSelect({
    id: 'blueprintSortSelect',
    ariaLabel: 'Sắp xếp danh sách CLO',
    value: filterState.sortBy,
    options: [
      { value: 'matrix', label: 'Thứ tự Ma trận đề thi' },
      { value: 'count_desc', label: 'Nhiều câu hỏi luyện hơn trước' }
    ],
    onChange: (e) => onFilterChange({ sortBy: e.target.value })
  });

  container.appendChild(
    el('div', { className: 'blueprint-controls', style: 'grid-template-columns:minmax(220px,1.5fr) repeat(2,minmax(160px,1fr))' }, [
      searchInput,
      groupSelect,
      sortSelect
    ])
  );

  const tbodyRows = [];
  for (const row of visibleRows) {
    const isExpanded = expandedSet.has(row.entryId);
    const unit = unitMap.get(row.unitId);

    tbodyRows.push(
      el('tr', {}, [
        el('td', { className: 'tabular-nums', style: 'font-weight:700', text: row.cloCode }),
        el('td', {}, [
          el('div', { style: 'font-weight:600', text: row.topicLabelRaw }),
          el('div', { className: 'ed-citation', text: unit ? unit.title : row.topicId })
        ]),
        el('td', { text: COGNITIVE_LABELS[row.cognitiveLevel] || row.cognitiveLevel }),
        el('td', { className: 'tabular-nums', text: String(row.required) }),
        el('td', { className: 'tabular-nums', text: `${row.verifiedCount} câu` }),
        el('td', {}, el('button', {
          type: 'button',
          className: 'btn btn-sm btn-ghost',
          'aria-expanded': isExpanded ? 'true' : 'false',
          onClick: () => onToggleExpand(row.entryId)
        }, [
          el('span', { text: isExpanded ? 'Thu gọn' : 'Học & Luyện' }),
          createSvgIcon('chevronDown', 14)
        ]))
      ])
    );

    if (isExpanded) {
      tbodyRows.push(
        el('tr', { className: 'clo-detail-row' }, [
          el('td', { colspan: '6' }, [
            el('div', { className: 'ed-row-between' }, [
              el('strong', { text: `Bài học liên kết: ${unit ? unit.title : row.unitId}` }),
              el('span', { className: 'status-tag is-info', text: row.cloGroup })
            ]),
            el('div', { className: 'ed-actions', style: 'margin-top:10px' }, [
              el('button', { type: 'button', className: 'btn btn-sm', text: 'Mở bài Giáo trình →', onClick: () => onOpenUnit(row.unitId) }),
              el('button', {
                type: 'button',
                className: 'btn btn-sm btn-secondary',
                disabled: row.verifiedCount === 0,
                text: `Luyện ${row.verifiedCount} câu CLO này`,
                onClick: () => onStartCloPractice(row.entryId)
              })
            ])
          ])
        ])
      );
    }
  }

  container.appendChild(
    visibleRows.length === 0
      ? el('div', { className: 'ed-panel', style: 'margin-top:16px;text-align:center' }, [
          el('p', { className: 'ed-muted', style: 'margin:0 auto', text: 'Không tìm thấy CLO phù hợp.' }),
          el('div', { className: 'ed-actions', style: 'justify-content:center' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-sm',
              text: 'Đặt lại bộ lọc',
              onClick: () => onFilterChange({ query: '', cloGroup: 'all', coverageFilter: 'all', sortBy: 'matrix' })
            })
          ])
        ])
      : el('div', { className: 'table-wrap' }, [
          el('table', { className: 'academic-table' }, [
            el('thead', {}, el('tr', {}, [
              el('th', { text: 'CLO' }),
              el('th', { text: 'Chuẩn đầu ra & Bài học' }),
              el('th', { text: 'Mức độ nhận thức' }),
              el('th', { text: 'Số câu thi' }),
              el('th', { text: 'Câu luyện hiện có' }),
              el('th', { text: 'Thao tác' })
            ])),
            el('tbody', {}, tbodyRows)
          ])
        ])
  );

  if (document.activeElement?.id !== 'blueprintSearchInput' && filterState.restoreSearchFocus) {
    searchInput.focus();
    const len = searchInput.value.length;
    searchInput.setSelectionRange(len, len);
  }
}

/**
 * Full Academic Audit & Baseline-94 vs V3 Comparison Table (Used strictly inside Library → Academic Verification).
 */
export function renderBlueprintView({
  main,
  blueprint,
  stats,
  v3Capacity,
  baselineCapacity,
  qbank,
  supplementaryAiPractice,
  learningUnits,
  courseConfig = null,
  filterState,
  poolLens,
  onPoolLensChange,
  onFilterChange,
  onToggleExpand,
  onOpenUnit,
  onStartMatrixCode,
  onStartCloPractice,
  onStartAiPractice
}) {
  const unitMap = new Map(learningUnits.map((u) => [u.unitId, u]));
  const qMap = new Map((qbank || []).map((q) => [q.id, q]));
  const aiByClo = new Map();
  for (const q of supplementaryAiPractice || []) {
    if (!aiByClo.has(q.cloEntryId)) aiByClo.set(q.cloEntryId, []);
    aiByClo.get(q.cloEntryId).push(q);
  }

  const isBaselineLens = poolLens === 'baseline_94';
  const lensRows = (stats.cloRows || []).map((r) => {
    const activeVerCount = isBaselineLens ? r.baselineVerifiedCount : r.verifiedCount;
    const activeShortage = isBaselineLens ? r.baselineShortage : r.shortage;
    return {
      ...r,
      verifiedCount: activeVerCount,
      shortage: activeShortage,
      status: activeShortage === 0 ? 'covered' : activeVerCount > 0 ? 'partial' : 'gap',
      questionIds: isBaselineLens
        ? r.questionIds.filter((id) => qMap.get(id)?.poolTier !== 'v3_corpus_verified')
        : r.questionIds
    };
  });

  const visibleRows = filterAndSortBlueprintRows(lensRows, {
    query: filterState.query,
    cloGroup: filterState.cloGroup,
    coverageFilter: filterState.coverageFilter,
    sortBy: filterState.sortBy
  });
  const expandedSet = new Set(filterState.expandedEntryIds || []);
  const summary = stats.blueprintSummary;
  const totalClos = (blueprint?.entries || []).length;
  const reqTotal = blueprint?.totals?.totalQuestions || 0;
  const activeFillable = isBaselineLens ? summary.baselineFillableTotal : summary.v3FillableTotal;
  const activeFullClos = isBaselineLens ? summary.baselineFullCloCount : summary.v3FullCloCount;
  const activeCap = isBaselineLens ? baselineCapacity : v3Capacity;
  const showBaselineLens = Boolean(courseConfig?.features?.baselineComparison !== false && summary.baselineFillableTotal !== summary.v3FillableTotal);

  const root = el('section', { 'aria-labelledby': 'auditBlueprintHeading' }, [
    el('div', { className: 'ed-row-between' }, [
      el('div', {}, [
        el('h2', { id: 'auditBlueprintHeading', className: 'ed-h2', text: `Kiểm định Độ phủ ${totalClos} CLO` }),
        el('p', {
          className: 'ed-muted',
          text: showBaselineLens
            ? `So sánh quy định Ma trận (${reqTotal} câu · ${blueprint.durationMinutes}p · thang điểm null) với kho xác minh (${summary.v3FillableTotal}/${reqTotal} · ${v3Capacity.disjointCodeCapacity} mã tách biệt) và bản kế thừa (${summary.baselineFillableTotal}/${reqTotal} · ${summary.baselineShortageTotal} thiếu).`
            : `Đối chiếu trực tiếp quy định Ma trận (${reqTotal} câu · ${blueprint.durationMinutes}p) với ngân hàng câu hỏi xác minh (${summary.v3FillableTotal}/${reqTotal} · ${v3Capacity.disjointCodeCapacity} mã độc lập).`
        })
      ]),
      showBaselineLens
        ? el('div', { className: 'segmented', role: 'group', 'aria-label': 'Chọn góc nhìn kiểm định ma trận' }, [
            ['v3_full', `Góc nhìn V3 Corpus (${summary.v3FillableTotal}/${reqTotal} · ${v3Capacity.disjointCodeCapacity} mã)`],
            ['baseline_94', `Bản kế thừa (${summary.baselineFillableTotal}/${reqTotal} · ${summary.baselineShortageTotal} thiếu)`]
          ].map(([k, lbl]) =>
            el('button', {
              type: 'button',
              className: 'segmented-btn',
              'aria-pressed': poolLens === k ? 'true' : 'false',
              text: lbl,
              onClick: () => onPoolLensChange(k)
            })
          ))
        : null
    ].filter(Boolean)),

    el('div', { className: 'blueprint-summary-grid' }, [
      el('section', { className: 'ed-panel' }, [
        el('h3', { className: 'ed-h3', text: 'Chứng cứ Ma trận nguồn' }),
        el('p', { className: 'ed-citation', text: blueprint.durationEvidence }),
        el('div', { className: 'ledger-metric-row', style: 'margin-top:8px' }, [
          el('span', { text: 'Khả dụng cho 1 mã đề chuẩn' }),
          el('strong', { className: 'tabular-nums', text: `${activeFillable}/${reqTotal} câu (${activeFullClos}/${totalClos} CLO đủ)` })
        ]),
        el('p', { className: 'ed-muted', text: activeCap.honestyDisclosure })
      ]),
      el('section', { className: 'ed-panel' }, [
        el('h3', { className: 'ed-h3', text: 'Phân bổ theo Nhóm CLO' }),
        ...summary.byGroup.map((g) => {
          const fill = isBaselineLens ? g.baselineFillable : g.v3Fillable;
          const short = isBaselineLens ? g.baselineShortage : g.v3Shortage;
          return el('div', { className: 'ledger-metric-row' }, [
            el('span', { text: `${g.cloGroup} (${g.required} câu)` }),
            el('strong', {
              className: 'tabular-nums',
              text: short > 0 ? `${fill}/${g.required} xác minh (thiếu ${short})` : `${fill}/${g.required} xác minh (đủ 100%)`
            })
          ]);
        }),
        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-primary',
            text: `Chạy thử bộ đề góc nhìn này (${activeFillable} câu)`,
            onClick: () => onStartMatrixCode(1, poolLens)
          })
        ])
      ])
    ])
  ]);

  const searchInput = el('input', {
    id: 'blueprintSearchInput',
    type: 'search',
    className: 'ed-input',
    value: filterState.query || '',
    placeholder: 'Tìm theo mã CLO (LO-2.14) hoặc nội dung...',
    'aria-label': 'Tìm kiếm trong bảng kiểm định CLO',
    onInput: (e) => onFilterChange({ query: e.target.value })
  });

  const groupSelect = createCustomSelect({
    id: 'blueprintGroupSelect',
    ariaLabel: 'Lọc theo nhóm CLO',
    value: filterState.cloGroup,
    options: buildCloGroupOptions(stats, blueprint, courseConfig),
    onChange: (e) => onFilterChange({ cloGroup: e.target.value })
  });

  const covSelect = createCustomSelect({
    id: 'blueprintCoverageSelect',
    ariaLabel: 'Lọc theo trạng thái bao phủ',
    value: filterState.coverageFilter,
    options: [
      { value: 'all', label: 'Bao phủ: Tất cả' },
      { value: 'covered', label: `Đủ câu xác minh (${activeFullClos})` },
      { value: 'gap', label: `Đang thiếu (${totalClos - activeFullClos})` },
      { value: 'flagged', label: 'Có câu hỏi gắn cờ' }
    ],
    onChange: (e) => onFilterChange({ coverageFilter: e.target.value })
  });

  const sortSelect = createCustomSelect({
    id: 'blueprintSortSelect',
    ariaLabel: 'Sắp xếp danh sách CLO',
    value: filterState.sortBy,
    options: [
      { value: 'matrix', label: 'Sắp xếp: Thứ tự Ma trận' },
      { value: 'shortage_first', label: 'Sắp xếp: Thiếu hụt trước' },
      { value: 'count_desc', label: 'Sắp xếp: Số câu giảm dần' }
    ],
    onChange: (e) => onFilterChange({ sortBy: e.target.value })
  });

  root.appendChild(el('div', { className: 'blueprint-controls' }, [searchInput, groupSelect, covSelect, sortSelect]));

  const tbodyRows = [];
  for (const row of visibleRows) {
    const isExpanded = expandedSet.has(row.entryId);
    const aiPool = aiByClo.get(row.entryId) || [];
    const unit = unitMap.get(row.unitId);

    tbodyRows.push(
      el('tr', {}, [
        el('td', { className: 'tabular-nums', style: 'font-weight:700', text: row.cloCode }),
        el('td', {}, [
          el('div', { style: 'font-weight:600', text: row.topicLabelRaw }),
          el('div', { className: 'ed-citation', text: unit ? unit.title : row.topicId })
        ]),
        el('td', { text: COGNITIVE_LABELS[row.cognitiveLevel] || row.cognitiveLevel }),
        el('td', { className: 'tabular-nums', text: String(row.required) }),
        el('td', { className: 'tabular-nums', text: String(row.verifiedCount) }),
        el('td', { className: 'tabular-nums', text: `${row.disjointCodesSupported} mã` }),
        el('td', {}, el('span', {
          className: `status-tag ${row.shortage === 0 ? 'is-success' : 'is-error'}`,
          text: row.shortage === 0 ? 'Đủ cho Thi thử' : `Thiếu ${row.shortage}`
        })),
        el('td', {}, el('button', {
          type: 'button',
          className: 'btn btn-sm btn-ghost',
          'aria-expanded': isExpanded ? 'true' : 'false',
          onClick: () => onToggleExpand(row.entryId)
        }, [
          el('span', { text: isExpanded ? 'Thu gọn' : 'Chi tiết' }),
          createSvgIcon('chevronDown', 14)
        ]))
      ])
    );

    if (isExpanded) {
      const qChips = row.questionIds.map((qid) => {
        const m = qMap.get(qid);
        const cls = m?.examEligible ? 'is-success' : 'is-warning';
        return el('span', {
          className: `status-tag tabular-nums ${cls}`,
          text: `#${qid} (${VALIDATION_STATUS_LABELS[m?.validationStatus] || 'Đã map'})`
        });
      });

      const detailActions = [
        el('button', {
          type: 'button',
          className: 'btn btn-sm',
          text: `Học bài: ${unit ? unit.title.slice(0, 32) : row.unitId}…`,
          onClick: () => onOpenUnit(row.unitId)
        })
      ];
      if (row.verifiedCount > 0) {
        detailActions.push(
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: `Ôn ${row.verifiedCount} câu xác minh`,
            onClick: () => onStartCloPractice(row.entryId)
          })
        );
      }
      if (aiPool.length > 0) {
        detailActions.push(
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-danger-ghost',
            text: `Luyện ${aiPool.length} câu AI bổ sung (Chưa xác minh)`,
            onClick: () => onStartAiPractice(row.entryId)
          })
        );
      }

      tbodyRows.push(
        el('tr', { className: 'clo-detail-row' }, [
          el('td', { colspan: '8' }, [
            el('div', { className: 'ed-row-between' }, [
              el('strong', { text: `Truy xuất nguồn: ${row.sourceLocation}` }),
              el('span', { className: 'status-tag', text: row.cloGroup })
            ]),
            row.flaggedIds.length > 0
              ? el('p', {
                  className: 'ed-muted',
                  text: `Câu hỏi gốc đang gắn cờ: #${row.flaggedIds.join(', #')} (loại khỏi Đề thi chuẩn Ma trận).`
                })
              : null,
            el('div', { className: 'qid-chip-row' }, qChips.length > 0 ? qChips : [
              el('span', { className: 'status-tag is-error', text: 'Chưa có câu hỏi xác minh trong góc nhìn này' })
            ]),
            el('div', { className: 'ed-actions', style: 'margin-top:12px' }, detailActions)
          ].filter(Boolean))
        ])
      );
    }
  }

  root.appendChild(
    visibleRows.length === 0
      ? el('div', { className: 'ed-panel', style: 'margin-top:16px;text-align:center' }, [
          el('p', { className: 'ed-muted', style: 'margin:0 auto', text: 'Không có CLO nào khớp điều kiện lọc.' }),
          el('div', { className: 'ed-actions', style: 'justify-content:center' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-sm',
              text: 'Đặt lại bộ lọc',
              onClick: () => onFilterChange({ query: '', cloGroup: 'all', coverageFilter: 'all', sortBy: 'matrix' })
            })
          ])
        ])
      : el('div', { className: 'table-wrap' }, [
          el('table', { className: 'academic-table' }, [
            el('thead', {}, el('tr', {}, [
              el('th', { text: 'CLO' }),
              el('th', { text: 'Mục tiêu & Bài học liên kết' }),
              el('th', { text: 'Cấp độ' }),
              el('th', { text: 'Yêu cầu' }),
              el('th', { text: 'Xác minh' }),
              el('th', { text: 'Số mã V3' }),
              el('th', { text: 'Bao phủ' }),
              el('th', { text: 'Chi tiết' })
            ])),
            el('tbody', {}, tbodyRows)
          ])
        ])
  );

  main.appendChild(root);

  if (document.activeElement?.id !== 'blueprintSearchInput' && filterState.restoreSearchFocus) {
    searchInput.focus();
    const len = searchInput.value.length;
    searchInput.setSelectionRange(len, len);
  }
}
