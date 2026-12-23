import { clear, el } from './dom-safe.js';
import { renderLearnerBlueprintSection } from './views-blueprint.js';

/**
 * Dedicated Space 5: Exam (Thi thử)
 * Separated strictly from Practice Modes and Audit Logs.
 */
export function renderExamSpaceView({
  main,
  activeTab,
  blueprint,
  stats,
  v3Capacity,
  sources,
  learningUnits,
  courseConfig = null,
  filterState,
  activeSaved,
  saved,
  formatTime,
  onSelectExamTab,
  onResumeSession,
  onDiscardSession,
  onStartMatrixCode,
  onStartSource,
  onFilterChange,
  onToggleExpand,
  onOpenUnit,
  onStartCloPractice,
  onOpenVerification,
  onOpenHistory
}) {
  clear(main);

  if (activeSaved && activeSaved.mode === 'exam') {
    const remSec = Math.max(0, (activeSaved.durationSec || 3600) - Math.floor((Date.now() - (activeSaved.startedWallMs || Date.now())) / 1000));
    main.appendChild(
      el('section', { className: 'resume-strip', 'aria-label': 'Phiên thi đang dở' }, [
        el('div', {}, [
          el('strong', { text: `Phòng thi đang mở: ${activeSaved.sessionTitle}` }),
          el('div', {
            className: 'ed-muted tabular-nums',
            style: 'margin-top:2px;color:inherit',
            text: `Đã trả lời ${Object.keys(activeSaved.answers || {}).length}/${activeSaved.items.length} câu · Còn lại ${formatTime(remSec)}`
          })
        ]),
        el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Quay lại phòng thi', onClick: onResumeSession }),
          el('button', { type: 'button', className: 'btn', text: 'Hủy phiên thi', onClick: onDiscardSession })
        ])
      ])
    );
  }

  const examHeading = courseConfig?.examConfig?.roomTitle || 'Phòng Thi thử Chuẩn Ma trận';
  const totalClos = (blueprint.entries || []).length;
  const durMin = blueprint.durationMinutes || 60;
  const reqTotal = blueprint.totals?.totalQuestions || v3Capacity.requiredTotal || 0;
  const hasSecondarySources = Array.isArray(sources) && sources.length > 0;

  main.appendChild(
    el('header', {}, [
      el('h1', { className: 'ed-h1', text: examHeading }),
      el('p', {
        className: 'ed-muted',
        text: `Môi trường thi tập trung không lộ đáp án hay gợi ý, bám sát cấu trúc đề thi kết thúc học phần ${reqTotal} câu / ${durMin} phút.`
      })
    ])
  );

  const tabs = [
    ['setup', 'Thiết lập & Vào phòng thi'],
    ['blueprint', `Cấu trúc Ma trận (${totalClos} CLO)`]
  ];

  main.appendChild(
    el('div', { className: 'subtabs-bar', role: 'tablist', 'aria-label': 'Khu vực Thi thử' }, tabs.map(([k, lbl]) =>
      el('button', {
        type: 'button',
        role: 'tab',
        className: `subtab-btn ${activeTab === k ? 'is-active' : ''}`,
        'aria-selected': activeTab === k ? 'true' : 'false',
        text: lbl,
        onClick: () => onSelectExamTab(k)
      })
    ))
  );

  const body = el('div', { id: 'examSpaceBody' });
  main.appendChild(body);

  if (activeTab === 'blueprint') {
    renderLearnerBlueprintSection({
      container: body,
      blueprint,
      stats,
      v3Capacity,
      learningUnits,
      courseConfig,
      filterState,
      onFilterChange,
      onToggleExpand,
      onOpenUnit,
      onStartMatrixCode,
      onStartCloPractice,
      onOpenVerification
    });
    return;
  }

  // Sub-tab 1: Clean Exam Configuration & Legacy 45m Exams
  const history = saved.examCodeHistory || [];
  const examAttempts = (saved.studyHistory || []).filter((h) => h.mode === 'exam').slice(0, 3);

  const cloGroupCount = stats.blueprintSummary?.byGroup?.length || 1;
  const primaryExamCard = el('section', { className: 'ed-panel', 'aria-labelledby': 'officialExamHeading' }, [
    el('div', { className: 'ed-row-between' }, [
      el('h2', { id: 'officialExamHeading', className: 'ed-h2', text: `Đề thi Chuẩn Ma trận (${reqTotal} câu · ${durMin} phút)` }),
      el('span', { className: 'status-tag is-lilac', text: 'Clean Exam Mode' })
    ]),
    el('p', {
      className: 'ed-muted',
      text: `Phủ ${totalClos} chuẩn đầu ra qua ${cloGroupCount} nhóm CLO. Đồng hồ ${durMin} phút đếm liên tục và lưu trạng thái tự động khi tải lại trang.`
    }),
    el('div', { className: 'ledger-metric-row', style: 'margin-top:12px' }, [
      el('span', { text: 'Cấu hình phòng thi' }),
      el('strong', { className: 'tabular-nums', text: `${v3Capacity.fillableTotal} câu · ${durMin} phút · Không tài liệu` })
    ]),
    el('div', { className: 'ledger-metric-row' }, [
      el('span', { text: 'Mã đề độc lập hỗ trợ' }),
      el('strong', { className: 'tabular-nums', text: `Tối đa ${v3Capacity.disjointCodeCapacity} mã đầu không lặp câu hỏi` })
    ]),
    el('div', { className: 'ed-actions' }, [
      el('button', {
        type: 'button',
        className: 'btn btn-primary',
        disabled: v3Capacity.fillableTotal === 0,
        text: `Bắt đầu Mã đề #01 (${v3Capacity.fillableTotal} câu · ${durMin}p)`,
        onClick: () => onStartMatrixCode(1, 'v3_full')
      }),
      v3Capacity.disjointCodeCapacity >= 2
        ? el('button', {
            type: 'button',
            className: 'btn btn-secondary',
            text: `Sinh Mã đề #02 (Không lặp #01 · ${durMin}p)`,
            onClick: () => onStartMatrixCode(2, 'v3_full')
          })
        : null,
      history.length >= 2
        ? el('button', {
            type: 'button',
            className: 'btn',
            text: `Sinh mã tiếp theo (#${String(history.length + 1).padStart(2, '0')})`,
            onClick: () => onStartMatrixCode(history.length + 1, 'v3_full')
          })
        : null
    ].filter(Boolean)),
    history.length > 0
      ? el('p', {
          className: 'ed-citation tabular-nums',
          style: 'margin-top:12px',
          text: `Mã đề vừa sinh: ${history.slice(-3).map((h) => `${h.codeId} (${h.overlapPct}% trùng mã liền trước)`).join(' · ')}.`
        })
      : null
  ].filter(Boolean));

  const recentExamCard = el('aside', { className: 'ed-panel', 'aria-label': 'Lịch sử thi thử gần đây' }, [
    el('div', { className: 'ed-row-between' }, [
      el('h2', { className: 'ed-h3', text: 'Kết quả Thi thử Gần đây' }),
      el('button', { type: 'button', className: 'btn-text', text: 'Xem tất cả →', onClick: onOpenHistory })
    ]),
    examAttempts.length === 0
      ? el('p', { className: 'ed-muted', text: 'Bạn chưa hoàn thành bài thi thử nào. Kết quả chấm theo CLO và Chương sẽ được lưu lại tại đây sau khi nộp bài.' })
      : el('ul', { className: 'editorial-rows' }, examAttempts.map((ex) =>
          el('li', { className: 'editorial-row' }, [
            el('div', { className: 'editorial-row-main' }, [
              el('span', { className: 'editorial-row-title', text: ex.title }),
              el('span', { className: 'editorial-row-sub tabular-nums', text: `${ex.score10}/10 (${ex.correct}/${ex.total} câu)` })
            ])
          ])
        ))
  ]);

  body.appendChild(el('div', { className: 'exam-setup-grid' }, [primaryExamCard, recentExamCard]));

  // Secondary Legacy / Practice Exams (Shown only when course provides sources)
  if (hasSecondarySources) {
    body.appendChild(
      el('section', { style: 'margin-top:28px', 'aria-labelledby': 'origExamsHeading' }, [
        el('div', { className: 'ed-row-between' }, [
          el('h2', { id: 'origExamsHeading', className: 'ed-h2', text: courseConfig?.examConfig?.legacySectionTitle || 'Bộ Đề Luyện Thi Cổ điển (45 phút)' }),
          courseConfig?.features?.legacyRandomExam !== false
            ? el('button', {
                type: 'button',
                className: 'btn btn-sm',
                text: courseConfig?.examConfig?.legacyRandomLabel || 'Thi ngẫu nhiên 50 câu gốc (45p)',
                onClick: () => onStartSource('random50', 'exam')
              })
            : null
        ].filter(Boolean)),
        el('ul', { className: 'editorial-rows' }, (sources || []).map((src) => {
          const sc = saved.scores?.[src.id];
          const scoreTxt = sc ? `Cao nhất: ${sc.best.toFixed(1)}/10 (${sc.correct}/${sc.total})` : 'Chưa làm bài';
          return el('li', { className: 'editorial-row' }, [
            el('div', { className: 'editorial-row-main' }, [
              el('span', { className: 'editorial-row-title', text: `${src.title} (${src.pairs.length} câu)` }),
              el('span', { className: 'editorial-row-sub tabular-nums', text: `${src.desc} · ${scoreTxt}` })
            ]),
            el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
              el('button', { type: 'button', className: 'btn btn-sm btn-secondary', text: 'Ôn tập', onClick: () => onStartSource(src.id, 'practice') }),
              el('button', { type: 'button', className: 'btn btn-sm', text: 'Thi thử (45p)', onClick: () => onStartSource(src.id, 'exam') })
            ])
          ]);
        }))
      ])
    );
  }
}
