import { computeAcademicBreakdown, VALIDATION_STATUS_LABELS } from './academic-engine.js';
import { clear, createSvgIcon, el, formattedSpan } from './dom-safe.js';
import { DIFFICULTY_LEVELS } from './qbank-engine.js';
import {
  renderActiveRecallStage,
  renderFlashcardsStage,
  renderMistakeReviewStage,
  renderPracticeConfiguratorAndGenerator,
  renderStudyHistoryStage,
  renderWeaknessStage
} from './views-study-modes.js';

function getConceptualHint(q, deepUnits) {
  if (q?.hint && String(q.hint).trim().length > 0) {
    return q.hint;
  }
  if (!q?.unitId) return null;
  const u = deepUnits[q.unitId];
  if (!u) return null;
  const def = u.formalFoundations?.definitions?.[0];
  if (def?.term && def?.plain) {
    return `Gợi ý tư duy (${def.term}): ${def.plain}`;
  }
  return `Gợi ý: Hãy xem lại phần lý thuyết trong bài "${u.title}".`;
}

export function renderPracticeHubView({
  main,
  state,
  chapters,
  stats,
  deepUnits,
  activeRecallCards,
  conceptCards,
  content,
  blueprint,
  activeSaved,
  formatTime,
  onSelectStudyTab,
  onResumeSession,
  onDiscardSession,
  onToggleChapter,
  onToggleDifficulty,
  onSelectAllFilters,
  onStartChapterFiltered,
  onStartMixed,
  onStartTimedDrill,
  onStartAdvancedChallenge,
  onStartUnitPractice,
  onStartGuidedPractice,
  onStartWeakClusterPractice,
  onStartWrongPractice,
  onStartFlaggedPractice,
  onClearWrongId,
  onOpenUnit,
  recallHandlers,
  flashcardHandlers
}) {
  clear(main);

  if (activeSaved && activeSaved.mode === 'practice') {
    main.appendChild(
      el('section', { className: 'resume-strip', 'aria-label': 'Phiên luyện tập chưa hoàn thành' }, [
        el('div', {}, [
          el('strong', { text: `Phiên đang luyện dở: ${activeSaved.sessionTitle}` }),
          el('div', {
            className: 'ed-muted tabular-nums',
            style: 'margin-top:2px;color:inherit',
            text: `Đã trả lời ${Object.keys(activeSaved.answers || {}).length}/${activeSaved.items.length} câu`
          })
        ]),
        el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Tiếp tục làm bài', onClick: onResumeSession }),
          el('button', { type: 'button', className: 'btn', text: 'Hủy phiên cũ', onClick: onDiscardSession })
        ])
      ])
    );
  }

  main.appendChild(
    el('header', {}, [
      el('h1', { className: 'ed-h1', text: 'Luyện tập Theo Mục tiêu Học tập' }),
      el('p', {
        className: 'ed-muted',
        text: `Chọn phương pháp luyện theo đúng nhu cầu hiện tại: hiểu bài, ghi nhớ thẻ, sửa điểm yếu hoặc rèn tốc độ (${stats.verifiedQuestions} câu luyện chính thức).`
      })
    ])
  );

  const studyTabs = [
    ['goals', 'Mục tiêu Luyện tập'],
    ['active_recall', 'Gợi nhớ (Active Recall)'],
    ['flashcards', 'Thẻ Flashcards'],
    ['weakness_training', 'Điểm yếu'],
    ['review_mistakes', `Câu sai (${(state.saved.wrongIds || []).length})`],
    ['history', `Lịch sử học (${(state.saved.studyHistory || []).length})`]
  ];

  main.appendChild(
    el('div', { className: 'study-mode-tabs', role: 'tablist', 'aria-label': 'Chọn phương pháp luyện tập' }, studyTabs.map(([k, lbl]) =>
      el('button', {
        type: 'button',
        role: 'tab',
        className: 'chip-toggle',
        'aria-selected': state.studyModeTab === k ? 'true' : 'false',
        'aria-pressed': state.studyModeTab === k ? 'true' : 'false',
        text: lbl,
        onClick: () => onSelectStudyTab(k)
      })
    ))
  );

  const stage = el('div', { id: 'practiceModeStage' });
  main.appendChild(stage);

  if (state.studyModeTab === 'active_recall') {
    renderActiveRecallStage({
      stage,
      deepUnits,
      activeRecallCards,
      state,
      ...recallHandlers,
      onOpenUnit
    });
    return;
  }

  if (state.studyModeTab === 'flashcards') {
    renderFlashcardsStage({
      stage,
      conceptCards,
      qbank: state.unifiedQBank,
      deepUnits,
      state,
      ...flashcardHandlers
    });
    return;
  }

  if (state.studyModeTab === 'weakness_training') {
    renderWeaknessStage({
      stage,
      qbank: state.unifiedQBank,
      content,
      blueprint,
      saved: state.saved,
      onStartUnitPractice,
      onStartWeakClusterPractice,
      onOpenUnit
    });
    return;
  }

  if (state.studyModeTab === 'review_mistakes') {
    renderMistakeReviewStage({
      stage,
      qbank: state.unifiedQBank,
      deepUnits,
      wrongIds: state.saved.wrongIds,
      onStartWrongPractice,
      onClearWrongId,
      onOpenUnit
    });
    return;
  }

  if (state.studyModeTab === 'history') {
    renderStudyHistoryStage({
      stage,
      studyHistory: state.saved.studyHistory || [],
      onOpenLearnUnit: onOpenUnit,
      onStartUnitPractice,
      onOpenGoalsTab: () => onSelectStudyTab('goals')
    });
    return;
  }

  renderPracticeConfiguratorAndGenerator({
    stage,
    state,
    chapters,
    deepUnits,
    stats,
    onToggleChapter,
    onToggleDifficulty,
    onSelectAllFilters,
    onSelectStudyTab,
    onStartChapterFiltered,
    onStartUnitPractice,
    onStartGuidedPractice,
    onStartMixed,
    onStartTimedDrill,
    onStartAdvancedChallenge,
    onStartWrongPractice,
    onStartFlaggedPractice
  });
}

function buildQuestionCard({
  q,
  idx,
  total,
  state,
  chapterMap,
  deepUnits,
  hintOpenMap,
  createDiagramElement = null,
  onToggleHint,
  onToggleFlag,
  onSelectOption,
  onOpenUnit
}) {
  const userAns = state.answers[idx];
  const isAnswered = userAns !== undefined;
  const isFlagged = (state.saved.flaggedIds || []).includes(q.id);
  const isExamActive = state.mode === 'exam' && !state.submitted;
  const reveal = state.submitted || (state.mode === 'practice' && isAnswered);
  const letters = ['A', 'B', 'C', 'D'];
  const chInfo = chapterMap[q.ch];
  const diffMeta = DIFFICULTY_LEVELS.find((d) => d.id === q.difficulty);
  const hintText = !isExamActive && !reveal ? getConceptualHint(q, deepUnits) : null;
  const hintOpen = Boolean(hintOpenMap[idx] || state.isGuidedPractice);

  // Clean typographic metadata line (eliminates badge clutter while surfacing warnings strictly for unverified/flagged items)
  const metaParts = [`Câu ${idx + 1}/${total}`];
  if (chInfo) metaParts.push(`${chInfo.short} — ${chInfo.name}`);
  if (!isExamActive && diffMeta) metaParts.push(diffMeta.label.split(' ')[0]);

  const leftMeta = el('div', { className: 'qid-chip-row', style: 'margin-top:0;align-items:center' }, [
    el('span', { className: 'question-meta-line tabular-nums', text: metaParts.join(' · ') }),
    (q.validationStatus === 'unverified' || q.validationStatus === 'ambiguous')
      ? el('span', {
          className: 'status-tag is-error',
          text: VALIDATION_STATUS_LABELS[q.validationStatus] || 'Cần lưu ý kiểm định'
        })
      : null
  ].filter(Boolean));

  const head = el('div', { className: 'ed-row-between' }, [
    leftMeta,
    el('button', {
      type: 'button',
      className: `btn btn-sm ${isFlagged ? 'btn-secondary' : 'btn-ghost'}`,
      'aria-pressed': isFlagged ? 'true' : 'false',
      onClick: () => onToggleFlag(q.id)
    }, [
      createSvgIcon('flag', 14),
      el('span', { text: isFlagged ? 'Đã đánh dấu' : 'Đánh dấu xem lại (F)' })
    ])
  ]);

  const cardChildren = [
    head,
    el('h2', { className: 'question-stem math-expr' }, formattedSpan(q.q))
  ];

  if (q.qSvg && typeof createDiagramElement === 'function') {
    const diagNode = createDiagramElement(q.qSvg);
    if (diagNode) cardChildren.push(diagNode);
  }

  if (hintText) {
    cardChildren.push(
      el('div', {}, [
        el('button', {
          type: 'button',
          className: 'btn-text',
          style: 'padding-left:0',
          'aria-expanded': hintOpen ? 'true' : 'false',
          onClick: () => onToggleHint(idx)
        }, [
          createSvgIcon('help', 15),
          el('span', { text: hintOpen ? 'Ẩn gợi ý tư duy' : 'Gợi ý hướng tư duy (không lộ đáp án)' })
        ]),
        hintOpen ? el('p', { className: 'ed-muted', style: 'margin-top:4px', text: hintText }) : null
      ].filter(Boolean))
    );
  }

  const optsWrap = el('div', { className: 'options-stack' });
  q.opts.forEach((opt, oIdx) => {
    let cls = 'option-btn';
    let statusIcon = null;
    if (reveal) {
      if (oIdx === q.ans) {
        cls += ' is-correct';
        statusIcon = createSvgIcon('check', 18);
      } else if (oIdx === userAns && oIdx !== q.ans) {
        cls += ' is-wrong';
        statusIcon = createSvgIcon('close', 18);
      } else {
        cls += ' is-dimmed';
      }
    } else if (oIdx === userAns) {
      cls += ' is-selected';
    }

    const bodyNode = (String(opt).startsWith('SVG:') && typeof createDiagramElement === 'function')
      ? createDiagramElement(opt.slice(4))
      : formattedSpan(opt, 'option-text math-expr');

    optsWrap.appendChild(
      el('button', {
        type: 'button',
        className: cls,
        disabled: reveal,
        'aria-pressed': oIdx === userAns ? 'true' : 'false',
        onClick: () => onSelectOption(idx, oIdx)
      }, [
        el('span', { className: 'option-main' }, [
          el('span', { className: 'option-letter', text: letters[oIdx] }),
          bodyNode
        ]),
        statusIcon || null
      ].filter(Boolean))
    );
  });
  cardChildren.push(optsWrap);

  if (reveal) {
    const unitInfo = q.unitId ? deepUnits[q.unitId] : null;
    const expParts = [
      el('div', { className: 'explanation-title', text: `Giải thích (Đáp án đúng: ${letters[q.ans]})` }),
      (q.underlyingConcept || q.cloCode)
        ? el('p', {
            className: 'ed-citation',
            style: 'margin:0 0 8px;color:inherit',
            text: [q.underlyingConcept ? `Khái niệm cốt lõi: ${q.underlyingConcept}` : null, q.cloCode ? `CLO: ${q.cloCode}` : null].filter(Boolean).join(' · ')
          })
        : null,
      el('p', { className: 'ed-prose math-expr', style: 'margin-top:0;color:inherit' }, formattedSpan(q.exp))
    ].filter(Boolean);
    if (Array.isArray(q.distractorExplanations) && q.distractorExplanations.length === q.opts.length) {
      expParts.push(
        el('ul', { className: 'distractor-list' }, q.distractorExplanations.map((dExp, dIdx) => {
          const isChosenWrong = userAns !== undefined && userAns !== q.ans && dIdx === userAns;
          const isRight = dIdx === q.ans;
          const cls = isRight ? 'is-correct-opt' : isChosenWrong ? 'is-chosen-wrong' : null;
          const prefix = isChosenWrong ? `${letters[dIdx]} (Bạn đã chọn): ` : `${letters[dIdx]}: `;
          return el('li', { className: cls, text: `${prefix}${dExp}` });
        }))
      );
    }
    if (q.unitId) {
      expParts.push(
        el('div', { style: 'margin-top:8px' }, el('button', {
          type: 'button',
          className: 'btn-text',
          style: 'padding-left:0;color:inherit',
          text: unitInfo ? `Xem lại lý thuyết: ${unitInfo.title} →` : 'Xem lại bài học lý thuyết tương ứng →',
          onClick: () => onOpenUnit(q.unitId)
        }))
      );
    }
    cardChildren.push(el('div', { className: 'explanation-box' }, expParts));

    if (q.auditNote && !q.examEligible) {
      cardChildren.push(
        el('div', { className: 'ed-callout is-warning' }, [
          el('strong', { text: 'Lưu ý về câu hỏi này' }),
          el('p', { className: 'ed-muted', text: q.auditNote })
        ])
      );
    }
  }

  return el('article', { id: `q-card-${idx}`, className: 'question-card' }, cardChildren);
}

function buildPaletteNode({ items, state, onJumpTo }) {
  const total = items.length;
  return el('div', { className: 'ed-panel' }, [
    el('div', { className: 'ed-row-between' }, [
      el('strong', { text: `Lưới câu hỏi (${total})` }),
      el('span', { className: 'ed-muted tabular-nums', style: 'margin-top:0', text: `${Object.keys(state.answers).length}/${total}` })
    ]),
    el('div', { className: 'palette-grid' }, items.map((q, idx) => {
      const ans = state.answers[idx];
      const isAns = ans !== undefined;
      const isFlag = (state.saved.flaggedIds || []).includes(q.id);
      const isCur = state.layout === 'single' && state.currentIdx === idx;
      const reveal = state.submitted || (state.mode === 'practice' && isAns);

      let cls = 'palette-cell tabular-nums';
      if (reveal && isAns) cls += ans === q.ans ? ' is-correct' : ' is-wrong';
      else if (reveal && !isAns) cls += ' is-wrong';
      else if (isFlag) cls += ' is-flagged';
      else if (isAns) cls += ' is-answered';
      if (isCur) cls += ' is-current';

      return el('button', {
        type: 'button',
        className: cls,
        'aria-label': `Câu ${idx + 1}${isFlag ? ' (đã đánh dấu)' : isAns ? ' (đã trả lời)' : ' (chưa làm)'}`,
        'aria-current': isCur ? 'step' : null,
        onClick: () => onJumpTo(idx)
      }, [
        el('span', { text: String(idx + 1) }),
        isFlag ? el('span', { className: 'palette-flag-dot', 'aria-hidden': 'true' }) : null
      ].filter(Boolean));
    })),
    el('div', { className: 'palette-legend' }, [
      el('div', { className: 'legend-item' }, [el('span', { className: 'legend-swatch' }), el('span', { text: 'Chưa làm' })]),
      el('div', { className: 'legend-item' }, [el('span', { className: 'legend-swatch is-answered' }), el('span', { text: 'Đã trả lời' })]),
      el('div', { className: 'legend-item' }, [el('span', { className: 'legend-swatch is-flagged' }), el('span', { text: 'Xem lại' })]),
      el('div', { className: 'legend-item' }, [el('span', { className: 'legend-swatch is-current' }), el('span', { text: 'Đang xem' })])
    ])
  ]);
}

export function renderActiveQuizView({
  main,
  mobilePaletteBody,
  state,
  chapters,
  chapterMap,
  deepUnits,
  content,
  courseConfig = null,
  createDiagramElement = null,
  hintOpenMap,
  formatTime,
  onBackToHub,
  onToggleLayout,
  onShuffleSession,
  onSetStatusFilter,
  onResetFilters,
  onJumpTo,
  onSelectOption,
  onToggleFlag,
  onToggleHint,
  onRetryWrong,
  onRestartSession,
  onOpenUnit
}) {
  clear(main);
  const items = state.items;
  const total = items.length;
  const answeredCount = Object.keys(state.answers).length;
  let correctCount = 0;
  items.forEach((q, i) => {
    if (state.answers[i] === q.ans) correctCount++;
  });

  const isExamActive = state.mode === 'exam' && !state.submitted;
  const showSummary = state.submitted || (state.mode === 'practice' && total > 0 && answeredCount === total);
  const score10 = total ? ((correctCount / total) * 10).toFixed(2) : '0.00';
  const timeUsed = formatTime((state.durationSec || 3600) - state.timerSeconds);

  const stageChildren = [];

  if (isExamActive) {
    stageChildren.push(
      el('div', { className: 'clean-exam-notice', role: 'note' }, [
        el('span', { text: 'Chế độ Thi tập trung: Đáp án, giải thích và giáo trình đang tạm khóa. Phím tắt: ← / → chuyển câu · 1–4 chọn đáp án · F đánh dấu.' }),
        el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-sm',
            text: state.layout === 'single' ? 'Xem toàn bộ đề' : 'Xem từng câu',
            onClick: onToggleLayout
          })
        ])
      ])
    );
  } else {
    const statusTabs = [
      ['all', 'Tất cả'],
      ['wrong', `Sai (${(state.saved.wrongIds || []).length})`],
      ['flagged', `Đánh dấu (${(state.saved.flaggedIds || []).length})`]
    ].map(([k, lbl]) =>
      el('button', {
        type: 'button',
        className: 'segmented-btn',
        'aria-pressed': state.statusFilter === k ? 'true' : 'false',
        onClick: () => onSetStatusFilter(k),
        text: lbl
      })
    );

    stageChildren.push(
      el('header', {}, [
        el('div', { className: 'ed-row-between' }, [
          el('button', {
            type: 'button',
            className: 'btn-text',
            style: 'padding-left:0',
            onClick: onBackToHub
          }, [
            createSvgIcon('chevronLeft', 15),
            el('span', { text: state.mode === 'exam' ? 'Về Phòng Thi thử' : 'Về Luyện tập' })
          ]),
          el('span', {
            className: `status-tag ${state.isSupplementaryAi ? 'is-error' : 'is-info'}`,
            text: state.isSupplementaryAi ? 'Bài tập mở rộng (chưa xác minh)' : (state.submitted ? 'Đã nộp bài' : 'Ôn tập (Chấm ngay)')
          })
        ]),
        el('h1', { className: 'ed-h2', style: 'margin-top:6px', text: state.sessionTitle }),
        el('div', { className: 'quiz-toolbar-row', style: 'margin-top:12px' }, [
          el('div', { className: 'segmented', role: 'group', 'aria-label': 'Lọc câu hỏi trong phiên' }, statusTabs),
          el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-sm',
              text: state.layout === 'single' ? 'Xem danh sách' : 'Xem từng câu',
              onClick: onToggleLayout
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-sm',
              text: 'Trộn đề & Đáp án',
              onClick: onShuffleSession
            })
          ])
        ])
      ])
    );
  }

  if (showSummary) {
    const { cloBreakdown, topicBreakdown, cognitiveDiagnostics } = computeAcademicBreakdown({
      items,
      answers: state.answers,
      validation: null,
      blueprint: courseConfig?.blueprint || null,
      cloGroupLabels: courseConfig?.cloGroupLabels || null,
      topics: content.priorityMap.map((p) => ({
        id: p.topicId,
        title: deepUnits[content.learningUnits.find((u) => u.topicId === p.topicId)?.unitId]?.title || p.topicId
      }))
    });

    const diffStats = DIFFICULTY_LEVELS.map((d) => {
      const sub = items.map((q, idx) => ({ q, idx })).filter((x) => x.q.difficulty === d.id);
      const ok = sub.filter((x) => state.answers[x.idx] === x.q.ans).length;
      return { ...d, total: sub.length, ok, pct: sub.length ? Math.round((ok / sub.length) * 100) : 0 };
    }).filter((d) => d.total > 0);

    const chStats = chapters.map((c) => {
      const inCh = items.map((q, idx) => ({ q, idx })).filter((x) => x.q.ch === c.id);
      const ok = inCh.filter((x) => state.answers[x.idx] === x.q.ans).length;
      return { ...c, total: inCh.length, ok, pct: inCh.length ? Math.round((ok / inCh.length) * 100) : 0 };
    }).filter((c) => c.total > 0);

    const blankCount = Math.max(0, total - answeredCount);
    const wrongAnsCount = Math.max(0, answeredCount - correctCount);

    const summaryPanel = el('section', { className: 'ed-panel', 'aria-label': 'Kết quả bài làm' }, [
      el('div', { className: `results-hero ${Number(score10) >= 5 ? 'is-passing' : ''}` }, [
        el('div', {}, [
          el('h2', { className: 'ed-h1 tabular-nums', text: `${score10} / 10` }),
          el('p', {
            className: 'ed-muted tabular-nums',
            text: `Đúng ${correctCount}/${total} · Sai ${wrongAnsCount} · Bỏ trống ${blankCount}${state.mode === 'exam' ? ` · Thời gian ${timeUsed}` : ''}${state.examCodeMeta ? ` · Mã đề ${state.examCodeMeta.codeId}` : ''}`
          })
        ]),
        el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
          total - correctCount > 0
            ? el('button', { type: 'button', className: 'btn btn-danger', text: `Làm lại ${total - correctCount} câu sai`, onClick: onRetryWrong })
            : null,
          el('button', { type: 'button', className: 'btn', text: 'Làm lại từ đầu', onClick: onRestartSession }),
          el('button', { type: 'button', className: 'btn btn-ghost', text: state.mode === 'exam' ? 'Về Phòng Thi' : 'Về Luyện tập', onClick: onBackToHub })
        ].filter(Boolean))
      ]),

      cloBreakdown.length > 0
        ? el('div', { style: 'margin-top:20px' }, [
            el('h3', { className: 'ed-h3', text: 'Kết quả theo Chuẩn đầu ra (CLO) & Chủ đề cần ôn' }),
            el('div', { className: 'results-breakdown-grid' }, [
              ...cloBreakdown.map((c) => {
                const fill = el('div', { className: `progress-fill ${c.pct >= 80 ? 'is-good' : c.pct < 50 ? 'is-low' : ''}` });
                fill.style.width = `${c.pct}%`;
                return el('div', { className: 'breakdown-card' }, [
                  el('div', { className: 'breakdown-head' }, [
                    el('span', { text: c.label }),
                    el('span', { className: 'tabular-nums', text: `${c.ok}/${c.total} (${c.pct}%)` })
                  ]),
                  el('div', { className: 'progress-track' }, fill)
                ]);
              }),
              ...topicBreakdown.filter((t) => t.ok < t.total && t.unitId).map((t) =>
                el('div', { className: 'breakdown-card' }, [
                  el('div', { className: 'breakdown-head' }, [
                    el('span', { text: t.title }),
                    el('span', { className: 'tabular-nums', text: `${t.ok}/${t.total} (${t.pct}%)` })
                  ]),
                  el('button', {
                    type: 'button',
                    className: 'btn-text',
                    style: 'padding-left:0',
                    text: 'Ôn lại lý thuyết bài này →',
                    onClick: () => onOpenUnit(t.unitId)
                  })
                ])
              )
            ])
          ])
        : null,

      el('div', { style: 'margin-top:20px' }, [
        el('h3', { className: 'ed-h3', text: 'Chẩn đoán Kiến thức nền vs Vận dụng' }),
        el('div', { className: 'results-breakdown-grid' }, [cognitiveDiagnostics?.knowledge, cognitiveDiagnostics?.application]
          .filter((b) => b && b.total > 0)
          .map((b) => {
            const fill = el('div', { className: `progress-fill ${b.pct >= 80 ? 'is-good' : b.pct < 50 ? 'is-low' : ''}` });
            fill.style.width = `${b.pct}%`;
            return el('div', { className: 'breakdown-card' }, [
              el('div', { className: 'breakdown-head' }, [
                el('span', { text: b.label }),
                el('span', { className: 'tabular-nums', text: `${b.ok}/${b.total} (${b.pct}%)` })
              ]),
              el('div', { className: 'progress-track' }, fill),
              !b.sufficientSample
                ? el('p', { className: 'ed-citation', style: 'margin-top:6px', text: 'Mẫu nhỏ (< 3 câu) — chỉ mang tính tham khảo ban đầu.' })
                : null
            ].filter(Boolean));
          })),
        cognitiveDiagnostics?.summaryNote
          ? el('p', { className: 'cognitive-diag-note ed-muted', text: cognitiveDiagnostics.summaryNote })
          : null
      ].filter(Boolean)),

      el('div', { style: 'margin-top:20px' }, [
        el('h3', { className: 'ed-h3', text: 'Phân tích theo Chương & Mức độ khó' }),
        el('div', { className: 'results-breakdown-grid' }, [
          ...chStats.map((c) => {
            const fill = el('div', { className: `progress-fill ${c.pct >= 80 ? 'is-good' : c.pct < 50 ? 'is-low' : ''}` });
            fill.style.width = `${c.pct}%`;
            return el('div', { className: 'breakdown-card' }, [
              el('div', { className: 'breakdown-head' }, [
                el('span', { text: `${c.short}: ${c.name}` }),
                el('span', { className: 'tabular-nums', text: `${c.ok}/${c.total} (${c.pct}%)` })
              ]),
              el('div', { className: 'progress-track' }, fill)
            ]);
          }),
          ...diffStats.map((d) => {
            const fill = el('div', { className: `progress-fill ${d.pct >= 80 ? 'is-good' : d.pct < 50 ? 'is-low' : ''}` });
            fill.style.width = `${d.pct}%`;
            return el('div', { className: 'breakdown-card' }, [
              el('div', { className: 'breakdown-head' }, [
                el('span', { text: d.label }),
                el('span', { className: 'tabular-nums', text: `${d.ok}/${d.total} (${d.pct}%)` })
              ]),
              el('div', { className: 'progress-track' }, fill)
            ]);
          })
        ])
      ])
    ].filter(Boolean));

    stageChildren.push(summaryPanel);
  }

  if (total === 0) {
    stageChildren.push(
      el('div', { className: 'ed-panel', style: 'text-align:center' }, [
        el('p', { className: 'ed-muted', style: 'margin:0 auto', text: 'Không có câu hỏi nào phù hợp bộ lọc hiện tại.' }),
        el('div', { className: 'ed-actions', style: 'justify-content:center' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Đặt lại bộ lọc', onClick: onResetFilters })
        ])
      ])
    );
  } else if (state.layout === 'single') {
    const idx = Math.min(state.currentIdx, total - 1);
    state.currentIdx = idx;
    stageChildren.push(
      buildQuestionCard({
        q: items[idx],
        idx,
        total,
        state,
        chapterMap,
        deepUnits,
        hintOpenMap,
        createDiagramElement,
        onToggleHint,
        onToggleFlag,
        onSelectOption,
        onOpenUnit
      })
    );
    stageChildren.push(
      el('div', { className: 'ed-row-between' }, [
        el('button', {
          type: 'button',
          className: 'btn',
          disabled: idx === 0,
          onClick: () => onJumpTo(idx - 1)
        }, [createSvgIcon('chevronLeft', 16), el('span', { text: 'Câu trước' })]),
        el('span', { className: 'ed-muted tabular-nums', style: 'margin-top:0', text: `${idx + 1} / ${total}` }),
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: idx === total - 1,
          onClick: () => onJumpTo(idx + 1)
        }, [el('span', { text: 'Câu tiếp theo' }), createSvgIcon('chevronRight', 16)])
      ])
    );
  } else {
    items.forEach((q, idx) =>
      stageChildren.push(
        buildQuestionCard({
          q,
          idx,
          total,
          state,
          chapterMap,
          deepUnits,
          hintOpenMap,
          createDiagramElement,
          onToggleHint,
          onToggleFlag,
          onSelectOption,
          onOpenUnit
        })
      )
    );
  }

  const paletteDesktop = buildPaletteNode({ items, state, onJumpTo });
  if (mobilePaletteBody) {
    clear(mobilePaletteBody);
    mobilePaletteBody.appendChild(buildPaletteNode({ items, state, onJumpTo }));
  }

  main.appendChild(
    el('div', { className: 'quiz-workspace' }, [
      el('div', { className: 'quiz-stage' }, stageChildren),
      el('aside', { className: 'quiz-palette-rail', 'aria-label': 'Lưới điều hướng câu hỏi' }, paletteDesktop)
    ])
  );
}
