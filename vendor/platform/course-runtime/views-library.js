import { VALIDATION_STATUS_LABELS } from './academic-engine.js';
import { clear, createSvgIcon, el } from './dom-safe.js';
import { DIFFICULTY_LEVELS } from './qbank-engine.js';
import { renderBlueprintView } from './views-blueprint.js';

/**
 * Space 6: Library (Knowledge Base + Isolated Academic Verification Console)
 */
export function renderLibraryView({
  main,
  activeTab,
  glossaryFilter,
  content,
  deepUnits,
  sourceHierarchy,
  qbank,
  stats,
  blueprint,
  v3Capacity,
  baselineCapacity,
  blueprintFilter,
  poolLens,
  supplementaryAiPractice,
  saved,
  courseConfig = null,
  plugins = null,
  onSelectTab,
  onGlossaryFilterChange,
  onOpenUnit,
  onPoolLensChange,
  onFilterChange,
  onToggleExpand,
  onStartMatrixCode,
  onStartCloPractice,
  onStartAiPractice,
  onExportBackup,
  onImportBackupFile,
  onOpenResetModal
}) {
  clear(main);

  const diagramKeys = Array.isArray(plugins?.diagramKeys) ? plugins.diagramKeys : [];
  const diagramLabels = plugins?.diagramLabels || {};
  const createDiagramElement = typeof plugins?.createDiagramElement === 'function' ? plugins.createDiagramElement : null;
  const hasDiagrams = Boolean(createDiagramElement && diagramKeys.length > 0);
  const sampleTerms = (content.glossary || []).slice(0, 3).map((g) => g.term).join(', ');

  main.appendChild(
    el('header', {}, [
      el('h1', { className: 'ed-h1', text: 'Thư viện Kiến thức & Tài liệu Tham khảo' }),
      el('p', {
        className: 'ed-muted',
        text: `Tra cứu ${(content.glossary || []).length} thuật ngữ${hasDiagrams ? `, ${diagramKeys.length} sơ đồ minh họa` : ''}, công thức tổng hợp, ghi chú đã lưu và hồ sơ kiểm định học thuật.`
      })
    ])
  );

  const tabs = [
    ['glossary', `Thuật ngữ (${(content.glossary || []).length})`],
    ...(hasDiagrams ? [['diagrams', `${diagramKeys.length} Sơ đồ minh họa`]] : []),
    ['formulas', 'Công thức & Quy tắc'],
    ['materials', 'Tài liệu & Sao lưu'],
    ['verification', 'Kiểm định học thuật']
  ];

  main.appendChild(
    el('div', { className: 'subtabs-bar', role: 'tablist', 'aria-label': 'Các mục trong Thư viện' }, tabs.map(([k, lbl]) =>
      el('button', {
        type: 'button',
        role: 'tab',
        className: `subtab-btn ${activeTab === k ? 'is-active' : ''}`,
        'aria-selected': activeTab === k ? 'true' : 'false',
        onClick: () => onSelectTab(k),
        text: lbl
      })
    ))
  );

  if (activeTab === 'glossary') {
    const q = (glossaryFilter || '').trim().toLowerCase();
    const filtered = q
      ? content.glossary.filter((g) =>
          g.term.toLowerCase().includes(q) ||
          (g.englishTerm || '').toLowerCase().includes(q) ||
          g.definition.toLowerCase().includes(q)
        )
      : content.glossary;

    const filterInput = el('input', {
      id: 'resourcesGlossaryFilter',
      type: 'search',
      className: 'ed-input',
      style: 'max-width:440px',
      value: glossaryFilter || '',
      placeholder: sampleTerms ? `Lọc thuật ngữ (vd: ${sampleTerms})...` : 'Lọc thuật ngữ...',
      'aria-label': 'Lọc thuật ngữ môn học',
      onInput: (e) => onGlossaryFilterChange(e.target.value)
    });

    main.appendChild(filterInput);
    main.appendChild(el('p', { className: 'ed-muted tabular-nums', text: `Hiển thị ${filtered.length}/${content.glossary.length} thuật ngữ.` }));

    if (!filtered.length) {
      main.appendChild(el('div', { className: 'ed-panel', style: 'margin-top:16px' }, el('p', { className: 'ed-muted', text: 'Không tìm thấy thuật ngữ phù hợp.' })));
    } else {
      main.appendChild(
        el('div', { className: 'glossary-lexicon' }, filtered.map((g) =>
          el('article', { className: 'glossary-entry' }, [
            el('div', {}, [
              el('h2', { className: 'ed-h3', text: g.term }),
              g.englishTerm ? el('div', { className: 'ed-citation', text: g.englishTerm }) : null,
              el('p', { className: 'ed-prose', style: 'font-size:0.93rem;margin-top:6px', text: g.definition })
            ].filter(Boolean)),
            g.unitId
              ? el('div', { style: 'margin-top:4px' }, el('button', {
                  type: 'button',
                  className: 'btn-text',
                  style: 'padding-left:0',
                  text: 'Mở bài giảng chi tiết →',
                  onClick: () => onOpenUnit(g.unitId)
                }))
              : null
          ].filter(Boolean))
        ))
      );
    }

    if (glossaryFilter) {
      filterInput.focus();
      filterInput.setSelectionRange(glossaryFilter.length, glossaryFilter.length);
    }
    return;
  }

  if (activeTab === 'diagrams' && hasDiagrams) {
    main.appendChild(
      el('p', {
        className: 'ed-muted',
        text: `Toàn bộ ${diagramKeys.length} sơ đồ minh họa chuẩn được vẽ bằng SVG vector thích ứng cả giao diện Sáng và Tối.`
      })
    );
    main.appendChild(
      el('div', { className: 'diagram-gallery-grid' }, diagramKeys.map((key) =>
        el('figure', { className: 'ed-panel', style: 'margin:0' }, [
          createDiagramElement(key),
          el('figcaption', { className: 'ed-muted', style: 'margin-top:10px;font-weight:600', text: diagramLabels[key] || key })
        ])
      ))
    );
    return;
  }

  if (activeTab === 'formulas') {
    const blocks = [];
    for (const u of content.learningUnits) {
      for (const r of u.rulesFormulasAndConditions || []) {
        blocks.push(
          el('article', { className: 'ed-panel', style: 'margin-bottom:16px' }, [
            el('div', { className: 'ed-row-between' }, [
              el('h2', { className: 'ed-h3', text: r.label }),
              el('button', { type: 'button', className: 'btn-text', text: 'Xem bài học →', onClick: () => onOpenUnit(u.unitId) })
            ]),
            el('div', { className: 'ed-formula', text: r.statementOrFormula }),
            r.applicabilityConditions ? el('p', { className: 'ed-muted', text: `Điều kiện: ${r.applicabilityConditions}` }) : null
          ].filter(Boolean))
        );
      }
      for (const ext of u.syllabusExtensions || []) {
        blocks.push(
          el('article', { className: 'ed-panel', style: 'margin-bottom:16px' }, [
            el('div', { className: 'ed-row-between' }, [
              el('h2', { className: 'ed-h3', text: ext.title }),
              el('span', { className: 'status-tag is-info', text: 'Mở rộng' })
            ]),
            el('p', { className: 'ed-prose math-expr', text: ext.definition }),
            el('p', { className: 'ed-muted math-expr', text: ext.workedExample })
          ])
        );
      }
    }
    main.appendChild(el('div', {}, blocks));
    return;
  }

  if (activeTab === 'materials') {
    const bookmarks = saved?.bookmarks || [];
    const notesEntries = Object.entries(saved?.unitNotes || {}).filter(([, v]) => String(v || '').trim().length > 0);
    const fileInput = el('input', {
      id: 'backupImportInput',
      type: 'file',
      accept: '.json,application/json',
      className: 'sr-only',
      onChange: (e) => {
        const f = e.target.files?.[0];
        if (f) onImportBackupFile(f);
        e.target.value = '';
      }
    });

    main.appendChild(
      el('div', { className: 'overview-primary' }, [
        el('section', { className: 'ed-panel' }, [
          el('h2', { className: 'ed-h3', text: `Bài học Đã lưu (${bookmarks.length})` }),
          bookmarks.length === 0
            ? el('p', { className: 'ed-muted', text: 'Bạn chưa gắn dấu lưu bài học nào trong Giáo trình.' })
            : el('ul', { className: 'editorial-rows' }, bookmarks.map((uid) => {
                const u = deepUnits?.[uid];
                return el('li', { className: 'editorial-row' }, [
                  el('span', { className: 'editorial-row-title', text: u ? u.title : uid }),
                  el('button', { type: 'button', className: 'btn btn-sm', text: 'Mở bài học →', onClick: () => onOpenUnit(uid) })
                ]);
              }))
        ]),

        el('section', { className: 'ed-panel' }, [
          el('h2', { className: 'ed-h3', text: `Ghi chú Cá nhân Đã viết (${notesEntries.length} bài)` }),
          notesEntries.length === 0
            ? el('p', { className: 'ed-muted', text: 'Các ghi chú cá nhân bạn viết ở cuối mỗi bài Giáo trình sẽ được tổng hợp tại đây.' })
            : el('ul', { className: 'editorial-rows' }, notesEntries.map(([uid, txt]) => {
                const u = deepUnits?.[uid];
                return el('li', { className: 'editorial-row' }, [
                  el('div', { className: 'editorial-row-main' }, [
                    el('span', { className: 'editorial-row-title', text: u ? u.title : uid }),
                    el('span', { className: 'editorial-row-sub', text: String(txt).slice(0, 140) })
                  ]),
                  el('button', { type: 'button', className: 'btn btn-sm', text: 'Xem bài →', onClick: () => onOpenUnit(uid) })
                ]);
              }))
        ]),

        el('section', { className: 'ed-panel' }, [
          el('h2', { className: 'ed-h3', text: 'Sao lưu & Khôi phục Dữ liệu Học tập (JSON Cục bộ)' }),
          el('p', {
            className: 'ed-muted',
            text: 'Xuất toàn bộ tiến độ Giáo trình, 80/20, Flashcards, Active Recall, lịch sử học, bookmark và ghi chú thành tệp JSON để sao lưu hoặc mang sang máy khác.'
          }),
          fileInput,
          el('div', { className: 'ed-actions' }, [
            el('button', { type: 'button', className: 'btn btn-primary', onClick: onExportBackup }, [
              createSvgIcon('download', 15),
              el('span', { text: 'Xuất bản sao lưu (.json)' })
            ]),
            el('button', {
              type: 'button',
              className: 'btn btn-secondary',
              onClick: () => document.getElementById('backupImportInput')?.click()
            }, [
              createSvgIcon('upload', 15),
              el('span', { text: 'Khôi phục từ tệp (.json)' })
            ]),
            el('button', {
              type: 'button',
              className: 'btn btn-danger-ghost',
              text: 'Xóa toàn bộ tiến độ cục bộ',
              onClick: onOpenResetModal
            })
          ])
        ])
      ])
    );
    return;
  }

  // Tab 5: Dedicated Academic Verification & Provenance Console (Isolated from Learning UI)
  const flagged = (qbank || []).filter((q) => !q.examEligible && q.poolTier !== 'supplementary_unverified');
  const similarGroups = new Map();
  for (const q of qbank || []) {
    if (q.similarityGroup) {
      if (!similarGroups.has(q.similarityGroup)) similarGroups.set(q.similarityGroup, []);
      similarGroups.get(q.similarityGroup).push(q.id);
    }
  }

  const chapterIds = (content.chapters || []).map((c) => c.id);
  const chapterCounts = chapterIds.map((ch) => ({
    ch,
    total: (qbank || []).filter((q) => q.ch === ch).length,
    eligible: (qbank || []).filter((q) => q.ch === ch && q.examEligible).length
  }));
  const flaggedListText = flagged.length > 0 ? `#${flagged.map((q) => q.id).join(', #')}` : '0 câu';

  const auditWrap = el('div', { id: 'academicVerificationRoot', className: 'overview-primary' }, [
    el('section', { className: 'ed-panel', 'aria-labelledby': 'qbankStatsAuditHeading' }, [
      el('h2', { id: 'qbankStatsAuditHeading', className: 'ed-h2', text: 'Thống kê Ngân hàng Câu hỏi Thống nhất & Trạng thái Kiểm định' }),
      el('p', {
        className: 'ed-muted',
        text: 'Đây là khu vực kỹ thuật lưu trữ provenance, kiểm định thuật toán, câu hỏi gắn cờ, câu hỏi AI thử nghiệm và đối chiếu ma trận gốc.'
      }),
      el('div', { className: 'ledger-metric-row', style: 'margin-top:12px' }, [
        el('span', { text: 'Tổng câu hỏi duy nhất trong kho thống nhất' }),
        el('strong', { className: 'ledger-value tabular-nums', text: `${stats.totalQuestions} câu` })
      ]),
      el('div', { className: 'ledger-metric-row' }, [
        el('span', { text: 'Câu hỏi đủ điều kiện Thi thử chính thức (Verified)' }),
        el('strong', { className: 'ledger-value tabular-nums', text: `${stats.verifiedQuestions} câu` })
      ]),
      el('div', { className: 'ledger-metric-row' }, [
        el('span', { text: `Câu gốc có lưu ý kiểm định (${flaggedListText})` }),
        el('strong', { className: 'ledger-value tabular-nums', text: `${stats.flaggedExcludedQuestions} câu (examEligible: false)` })
      ]),
      el('div', { className: 'ledger-metric-row' }, [
        el('span', { text: 'Câu hỏi AI bổ sung chưa xác minh (Cách ly hoàn toàn)' }),
        el('strong', { className: 'ledger-value tabular-nums', text: `${stats.unverifiedQuestions} câu (examEligible: false)` })
      ]),
      el('p', {
        className: 'ed-citation tabular-nums',
        style: 'margin-top:10px',
        text: `Theo chương (thi chuẩn / tổng): ${chapterCounts.map((c) => `${c.ch}: ${c.eligible}/${c.total}`).join(' · ')} | Theo độ khó: ${DIFFICULTY_LEVELS.map((d) => `${d.label.split(' ')[0]}: ${stats.byDifficulty[d.id] || 0}`).join(' · ')}`
      })
    ]),

    el('section', { className: 'ed-panel' }, [
      el('h2', { className: 'ed-h2', text: 'Thứ tự Ưu tiên Nguồn Học thuật & Phương pháp Kiểm định' }),
      el('ol', { className: 'worked-step-list' }, (sourceHierarchy || []).map((tier) =>
        el('li', {}, [
          el('strong', { text: `${tier.label}: ` }),
          document.createTextNode(`${tier.authority} [${tier.documents.join(', ')}]`)
        ])
      ))
    ])
  ]);

  main.appendChild(auditWrap);

  // Full 35-CLO Audit Table (V3 vs Baseline 94)
  renderBlueprintView({
    main,
    blueprint,
    stats,
    v3Capacity,
    baselineCapacity,
    qbank,
    supplementaryAiPractice,
    learningUnits: content.learningUnits,
    courseConfig,
    filterState: blueprintFilter,
    poolLens,
    onPoolLensChange,
    onFilterChange,
    onToggleExpand,
    onOpenUnit,
    onStartMatrixCode,
    onStartCloPractice,
    onStartAiPractice
  });

  main.appendChild(
    el('div', { className: 'overview-primary', style: 'margin-top:28px' }, [
      el('section', {}, [
        el('h2', { className: 'ed-h2', text: `Hồ sơ ${flagged.length} Câu gốc Có lưu ý & ${similarGroups.size} Nhóm câu Gần giống` }),
        ...flagged.map((q) =>
          el('article', { className: 'ed-callout is-warning', style: 'margin-top:14px' }, [
            el('div', { className: 'ed-row-between' }, [
              el('strong', { text: `Câu #${q.id} (${q.cloCode}) — ${VALIDATION_STATUS_LABELS[q.validationStatus]}` }),
              el('span', { className: 'status-tag', text: q.cloGroup })
            ]),
            el('p', { className: 'ed-muted', text: String(q.q).replace(/<\/?(?:sub|sup|u)>/gi, '') }),
            el('p', { className: 'ed-prose', text: q.auditNote })
          ])
        ),
        el('p', {
          className: 'ed-muted',
          style: 'margin-top:14px',
          text: `Các cặp câu gốc tương đồng (${[...similarGroups.entries()].map(([g, ids]) => `${g}: #${ids.join(', #')}`).join(' · ')}) đã được đánh dấu similarityGroup để kiểm soát trùng lặp.`
        })
      ]),

      el('hr', { className: 'ed-divider' }),

      el('section', {}, [
        el('div', { className: 'ed-row-between' }, [
          el('h2', { className: 'ed-h2', text: `Câu hỏi AI bổ sung chưa xác minh (${supplementaryAiPractice.length} câu)` }),
          el('span', { className: 'status-tag is-error', text: 'Không đưa vào Đề thi chính thức' })
        ]),
        el('p', {
          className: 'ed-muted',
          text: 'Các câu này được tách riêng hoàn toàn khỏi đề thi và ngân hàng luyện chính thức cho đến khi được kiểm định học thuật độc lập.'
        }),
        el('ul', { className: 'editorial-rows' }, supplementaryAiPractice.map((aiQ) =>
          el('li', { className: 'editorial-row' }, [
            el('div', { className: 'editorial-row-main' }, [
              el('span', { className: 'editorial-row-title', text: `[${aiQ.cloCode} · Chưa xác minh] ${aiQ.q}` }),
              el('span', { className: 'editorial-row-sub', text: `Ngữ cảnh tham chiếu: ${(aiQ.sourceEvidence || []).map((r) => r.documentId).join(', ')}` })
            ]),
            el('button', {
              type: 'button',
              className: 'btn btn-sm btn-danger-ghost',
              text: 'Luyện thử (có cảnh báo)',
              onClick: () => onStartAiPractice(aiQ.cloEntryId)
            })
          ])
        ))
      ])
    ])
  );
}
