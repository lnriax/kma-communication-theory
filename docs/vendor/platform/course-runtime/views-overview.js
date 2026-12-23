import {
  buildLearningPath,
  getRecommendedNextUnit
} from './academic-engine.js';
import { clear, createSvgIcon, el } from './dom-safe.js';
import { computeStatisticalWeaknesses } from './study-modes-engine.js';

function pct(done, total) {
  if (!total) return 0;
  return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
}

function buildProgressMeterRow({ label, valueText, ratioPct, tone = '' }) {
  const fill = el('div', { className: `bento-bar-fill ${tone}`.trim() });
  fill.style.width = `${ratioPct}%`;
  return el('div', {}, [
    el('div', { className: 'bento-stat-row' }, [
      el('span', { text: label }),
      el('span', { className: 'ledger-value tabular-nums', text: valueText })
    ]),
    el('div', { className: 'bento-bar-track', 'aria-hidden': 'true' }, fill)
  ]);
}

export function renderOverviewView({
  main,
  content,
  deepUnits,
  curriculum8020,
  blueprint,
  qbank,
  conceptCardCount = 0,
  courseConfig = null,
  activeSaved,
  saved,
  formatTime,
  onResumeSession,
  onDiscardSession,
  onOpenLearn,
  onOpenFast8020,
  onOpenPracticeTab,
  onStartUnitPractice,
  onOpenExamSetup
}) {
  clear(main);
  const completedIds = saved.completedUnits || [];
  const completed8020Ids = saved.completed8020Ids || [];
  buildLearningPath(content, {
    depth: 'essential',
    completedUnitIds: completedIds
  });

  const totalUnits = content.learningUnits.length;
  const totalDone = completedIds.length;
  const weaknessDiag = computeStatisticalWeaknesses({
    questionStats: saved.questionStats || {},
    qbank,
    learningUnits: content.learningUnits,
    blueprintEntries: blueprint.entries,
    minAttempts: 2
  });

  const recommended = getRecommendedNextUnit({
    subjectContent: content,
    completedUnitIds: completedIds,
    weakUnits: weaknessDiag.weakUnits
  });

  const continueUnitId = saved.lastVisitedUnitId && deepUnits[saved.lastVisitedUnitId]
    ? saved.lastVisitedUnitId
    : recommended.unitId;
  const continueDeep = deepUnits[continueUnitId] || deepUnits[recommended.unitId];
  const continueIdx = content.learningUnits.findIndex((u) => u.unitId === continueUnitId);
  const continueDone = completedIds.includes(continueUnitId);

  const recDeep = deepUnits[recommended.unitId];
  const coreTopicsTotal = (curriculum8020.coreTopics || []).length;
  const core8020Done = (curriculum8020.coreTopics || []).filter((t) => completed8020Ids.includes(t.id)).length;
  const masteredCards = Object.values(saved.flashcardMastery || {}).filter((v) => v === 'mastered').length;
  const totalConceptCards = conceptCardCount || 1;
  const examLabel = courseConfig?.examConfig?.shortExamLabel || 'Thi thử';
  const overviewHeading = courseConfig?.overviewTitle || `Học & Ôn thi ${courseConfig?.title || content.title || 'Môn học'}`;
  const overviewSub = courseConfig?.overviewSubtitle || courseConfig?.subtitle || 'Từ trực giác ban đầu đến làm chủ kiến thức cốt lõi và kỳ thi chuẩn ma trận.';

  // Compute learner CLO practice readiness from real answered questions (never audit counts)
  const cloPracticed = new Set();
  const qMap = new Map((qbank || []).map((q) => [String(q.id), q]));
  for (const [qid, st] of Object.entries(saved.questionStats || {})) {
    if ((st?.attempts || 0) > 0) {
      const q = qMap.get(qid);
      if (q?.cloCode) cloPracticed.add(q.cloCode);
    }
  }
  const examSessionsDone = (saved.studyHistory || []).filter((h) => h.mode === 'exam').length;

  // Active Unsubmitted Session Resume Strip
  if (activeSaved) {
    const remSec = activeSaved.mode === 'exam'
      ? Math.max(0, (activeSaved.durationSec || 3600) - Math.floor((Date.now() - (activeSaved.startedWallMs || Date.now())) / 1000))
      : null;
    main.appendChild(
      el('section', { className: 'resume-strip', 'aria-label': 'Phiên làm bài đang dở' }, [
        el('div', {}, [
          el('strong', { text: `Phiên đang làm dở: ${activeSaved.sessionTitle}` }),
          el('div', {
            className: 'ed-muted tabular-nums',
            style: 'margin-top:2px;color:inherit',
            text: `Đã trả lời ${Object.keys(activeSaved.answers || {}).length}/${activeSaved.items.length} câu${remSec !== null ? ` · Còn lại ${formatTime(remSec)}` : ''}`
          })
        ]),
        el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Tiếp tục làm bài', onClick: onResumeSession }),
          el('button', { type: 'button', className: 'btn', text: 'Hủy phiên dở', onClick: onDiscardSession })
        ])
      ])
    );
  }

  main.appendChild(
    el('header', { className: 'overview-header' }, [
      el('h1', { className: 'ed-h1', text: overviewHeading }),
      el('p', {
        className: 'ed-muted',
        text: overviewSub
      })
    ])
  );

  // Tile A: Continue Learning (span 7, Powder Blue focus)
  const continueTile = el('section', { className: 'bento-tile bento-continue', 'aria-labelledby': 'continueLearningHeading' }, [
    el('div', {}, [
      el('div', { className: 'ed-row-between' }, [
        el('span', { className: 'status-tag is-info', text: totalDone === 0 ? 'Bắt đầu từ số 0' : 'Tiếp tục bài đang học' }),
        el('span', {
          className: 'ed-citation tabular-nums',
          text: `Bài ${Math.max(1, continueIdx + 1)}/${totalUnits} · ${continueDone ? 'Đã hoàn thành' : 'Đang học'}`
        })
      ]),
      el('h2', { id: 'continueLearningHeading', className: 'ed-h2', style: 'margin-top:12px', text: continueDeep.title }),
      el('p', { className: 'ed-muted', text: continueDeep.subtitle }),
      el('p', { className: 'ed-prose', text: continueDeep.learningContext.whyLearnIt })
    ]),
    el('div', { className: 'ed-actions' }, [
      el('button', {
        type: 'button',
        className: 'btn btn-primary',
        onClick: () => onOpenLearn(continueUnitId, false)
      }, [
        el('span', { text: 'Tiếp tục học bài này' }),
        createSvgIcon('chevronRight', 16)
      ]),
      el('button', {
        type: 'button',
        className: 'btn btn-secondary',
        text: 'Học từng bước (Guided)',
        onClick: () => onOpenLearn(continueUnitId, true)
      })
    ])
  ]);

  // Tile B: Recommended Next Step (span 5, Muted Sage)
  const coldStartSameUnit = totalDone === 0 && continueUnitId === recommended.unitId;
  const recommendTile = coldStartSameUnit
    ? el('section', { className: 'bento-tile bento-recommend', 'aria-labelledby': 'nextStepHeading' }, [
        el('div', {}, [
          el('div', { className: 'ed-row-between' }, [
            el('span', { className: 'status-tag is-success', text: 'Gợi ý bước tiếp theo' }),
            el('span', { className: 'ed-citation tabular-nums', text: `${coreTopicsTotal} trục · 80/20` })
          ]),
          el('h2', {
            id: 'nextStepHeading',
            className: 'ed-h2',
            style: 'margin-top:12px',
            text: 'Hoặc bắt đầu bằng Lộ trình Trọng tâm 80/20'
          }),
          el('p', {
            className: 'ed-muted',
            text: 'Nếu bạn đang cần nắm khung kiến thức trọng tâm trước khi đọc sâu từng chương, hãy đi theo 5 bước Học tập trung.'
          })
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn',
            text: 'Mở Học nhanh 80/20',
            onClick: onOpenFast8020
          }),
          el('button', {
            type: 'button',
            className: 'btn-text',
            text: 'Vào thẳng Thi thử →',
            onClick: onOpenExamSetup
          })
        ])
      ])
    : el('section', { className: 'bento-tile bento-recommend', 'aria-labelledby': 'nextStepHeading' }, [
        el('div', {}, [
          el('div', { className: 'ed-row-between' }, [
            el('span', { className: 'status-tag is-success', text: 'Gợi ý bước tiếp theo' }),
            recDeep ? el('span', { className: 'ed-citation tabular-nums', text: `~${recDeep.estimatedMinutes} phút` }) : null
          ].filter(Boolean)),
          el('h2', { id: 'nextStepHeading', className: 'ed-h2', style: 'margin-top:12px', text: recommended.title }),
          el('p', { className: 'ed-muted', text: recommended.reason })
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn',
            text: recommended.mode === 'weakness' ? 'Luyện bài này ngay' : 'Mở bài đề xuất',
            onClick: () => (recommended.mode === 'weakness' ? onStartUnitPractice(recommended.unitId) : onOpenLearn(recommended.unitId, false))
          }),
          el('button', {
            type: 'button',
            className: 'btn-text',
            text: 'Ôn nhanh 80/20 →',
            onClick: onOpenFast8020
          })
        ])
      ]);

  // Tile C: Learning Progress (span 4)
  const progressTile = el('section', { className: 'bento-tile bento-progress', 'aria-label': 'Tiến độ học tập' }, [
    el('div', {}, [
      el('h2', { className: 'ed-h3', text: 'Tiến độ Học tập' }),
      buildProgressMeterRow({
        label: 'Giáo trình đầy đủ',
        valueText: `${totalDone}/${totalUnits} bài`,
        ratioPct: pct(totalDone, totalUnits)
      }),
      buildProgressMeterRow({
        label: 'Trọng tâm 80/20',
        valueText: `${core8020Done}/${coreTopicsTotal} trục`,
        ratioPct: pct(core8020Done, coreTopicsTotal),
        tone: 'is-sage'
      }),
      buildProgressMeterRow({
        label: 'Thẻ Flashcards thuộc',
        valueText: `${masteredCards} thẻ`,
        ratioPct: pct(masteredCards, totalConceptCards),
        tone: 'is-lilac'
      })
    ]),
    el('div', { className: 'ledger-metric-row', style: 'margin-top:14px;border-top:1px solid var(--color-border-subtle);padding-top:10px' }, [
      el('span', { text: 'Đánh dấu ôn lại' }),
      el('span', { className: 'ledger-value tabular-nums', text: `${(saved.wrongIds || []).length} sai · ${(saved.flaggedIds || []).length} cờ` })
    ])
  ]);

  // Tile D: Weak Topics (span 4)
  const weaknessTile = el('section', { className: 'bento-tile bento-weakness', 'aria-labelledby': 'weakTopicsHeading' }, [
    el('div', {}, [
      el('h2', { id: 'weakTopicsHeading', className: 'ed-h3', text: 'Điểm yếu Cần củng cố' }),
      weaknessDiag.weakUnits.length === 0
        ? el('p', {
            className: 'ed-muted',
            text: weaknessDiag.insufficientDataUnits.length > 0
              ? `Đang có ${weaknessDiag.insufficientDataUnits.length} bài mới thử 1 câu — cần thêm lượt luyện để nhận diện điểm yếu chính xác.`
              : 'Chưa ghi nhận chủ đề yếu. Khi luyện tập từ 2 lượt/chủ đề trở lên, các phần có độ chính xác < 70% sẽ hiện tại đây.'
          })
        : el('ul', { className: 'editorial-rows' }, weaknessDiag.weakUnits.slice(0, 3).map((wu) =>
            el('li', { className: 'editorial-row' }, [
              el('div', { className: 'editorial-row-main' }, [
                el('span', { className: 'editorial-row-title', text: wu.title }),
                el('span', { className: 'editorial-row-sub tabular-nums', text: `Đúng ${wu.accuracyPct}% (${wu.attempts - wu.wrong}/${wu.attempts})` })
              ]),
              el('button', { type: 'button', className: 'btn btn-sm btn-secondary', text: 'Luyện lại', onClick: () => onStartUnitPractice(wu.unitId) })
            ])
          ))
    ]),
    el('div', { className: 'ed-actions' }, [
      el('button', {
        type: 'button',
        className: 'btn-text',
        style: 'padding-left:0',
        text: 'Xem phân tích Điểm yếu →',
        onClick: () => onOpenPracticeTab('weakness_training')
      })
    ])
  ]);

  // Tile E: Exam Readiness (span 4, Soft Lilac)
  const totalClos = (blueprint.entries || []).length;
  const readinessTile = el('section', { className: 'bento-tile bento-readiness', 'aria-label': 'Mức sẵn sàng thi thử' }, [
    el('div', {}, [
      el('div', { className: 'ed-row-between' }, [
        el('h2', { className: 'ed-h3', text: 'Sẵn sàng Thi thử' }),
        el('span', { className: 'status-tag is-lilac tabular-nums', text: `${cloPracticed.size}/${totalClos} CLO đã luyện` })
      ]),
      el('div', { className: 'ledger-metric-row', style: 'margin-top:12px' }, [
        el('span', { text: `Cấu trúc ${examLabel}` }),
        el('span', { className: 'ledger-value tabular-nums', text: `${blueprint.totals.totalQuestions} câu · ${blueprint.durationMinutes}p` })
      ]),
      el('div', { className: 'ledger-metric-row' }, [
        el('span', { text: 'Đề thi thử đã hoàn thành' }),
        el('span', { className: 'ledger-value tabular-nums', text: `${examSessionsDone} lượt` })
      ]),
      el('p', {
        className: 'ed-citation',
        text: 'Mức độ luyện tập phản ánh phạm vi bạn đã thử sức, không đồng nghĩa bảo đảm điểm thi thực tế.'
      })
    ]),
    el('div', { className: 'ed-actions' }, [
      el('button', {
        type: 'button',
        className: 'btn',
        text: 'Vào phòng Thi thử',
        onClick: onOpenExamSetup
      })
    ])
  ]);

  // Tile F: Quick Actions Bar (span 12)
  const quickTile = el('section', { className: 'bento-tile bento-quick', 'aria-label': 'Lối tắt học tập nhanh' }, [
    el('strong', { style: 'font-size:0.92rem', text: 'Hành động nhanh:' }),
    el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
      el('button', { type: 'button', className: 'btn btn-sm', text: 'Học tiếp', onClick: () => onOpenLearn(continueUnitId, false) }),
      el('button', { type: 'button', className: 'btn btn-sm', text: 'Học nhanh 80/20', onClick: onOpenFast8020 }),
      el('button', { type: 'button', className: 'btn btn-sm', text: 'Luyện theo chương', onClick: () => onOpenPracticeTab('goals') }),
      el('button', { type: 'button', className: 'btn btn-sm', text: `Ôn câu sai (${(saved.wrongIds || []).length})`, onClick: () => onOpenPracticeTab('review_mistakes') }),
      el('button', { type: 'button', className: 'btn btn-sm', text: 'Flashcards', onClick: () => onOpenPracticeTab('flashcards') }),
      el('button', { type: 'button', className: 'btn btn-sm btn-secondary', text: examLabel, onClick: onOpenExamSetup })
    ])
  ]);

  main.appendChild(
    el('div', { className: 'bento-grid' }, [
      continueTile,
      recommendTile,
      progressTile,
      weaknessTile,
      readinessTile,
      quickTile
    ])
  );
}
