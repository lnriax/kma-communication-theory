import { clear, createSvgIcon, el, formattedSpan } from './dom-safe.js';
import { COGNITIVE_LEVELS_5, DIFFICULTY_LEVELS } from './qbank-engine.js';
import { buildActiveRecallQueue, buildFlashcardDeck, computeStatisticalWeaknesses } from './study-modes-engine.js';
import { createCustomSelect } from './ui-select.js';

export function renderActiveRecallStage({
  stage,
  deepUnits,
  activeRecallCards,
  state,
  onUnitFilterChange,
  onToggleReveal,
  onRateRecall,
  onNextCard,
  onOpenUnit
}) {
  clear(stage);
  const queue = buildActiveRecallQueue({
    activeRecallCards,
    deepTheoryUnits: deepUnits,
    unitId: state.recallUnitFilter === 'all' ? null : state.recallUnitFilter,
    recallRatings: state.saved.recallRatings || {}
  });
  const total = queue.length;
  const idx = total > 0 ? Math.min(state.recallIndex, total - 1) : 0;
  const card = queue[idx] || null;
  const solidCount = queue.filter((c) => c.rating === 'solid').length;

  stage.appendChild(
    el('div', { className: 'retrieval-stage' }, [
      el('div', { className: 'ed-row-between' }, [
        el('div', {}, [
          el('h2', { className: 'ed-h2', text: 'Gợi nhớ Chủ động (Active Recall)' }),
          el('p', {
            className: 'ed-muted tabular-nums',
            text: `Tự nhớ lại câu trả lời trước khi mở đáp án · Đã nắm chắc ${solidCount}/${total} mục.`
          })
        ]),
        createCustomSelect({
          id: 'recallUnitSelect',
          maxWidth: '280px',
          ariaLabel: 'Lọc câu gợi nhớ theo bài học',
          value: state.recallUnitFilter,
          options: [
            { value: 'all', label: 'Tất cả 10 bài học' },
            ...Object.values(deepUnits).map((u) => ({ value: u.unitId, label: u.title }))
          ],
          onChange: (e) => onUnitFilterChange(e.target.value)
        })
      ]),

      !card
        ? el('div', { className: 'ed-panel' }, el('p', { className: 'ed-muted', text: 'Chưa có câu gợi nhớ cho bộ lọc này.' }))
        : el('article', { className: 'flashcard-surface', 'aria-live': 'polite' }, [
            el('div', {}, [
              el('div', { className: 'ed-row-between' }, [
                el('span', { className: 'status-tag is-info', text: `${card.category} · Thẻ ${idx + 1}/${total}` }),
                el('span', { className: 'ed-citation', text: card.unitTitle })
              ]),
              el('p', { className: 'flashcard-prompt', style: 'margin-top:16px', text: card.prompt }),
              card.keyCues.length > 0 && !state.recallRevealed
                ? el('p', { className: 'ed-muted', text: `Gợi ý từ khóa: ${card.keyCues.join(' · ')}` })
                : null
            ].filter(Boolean)),

            state.recallRevealed
              ? el('div', { className: 'explanation-box' }, [
                  el('div', { className: 'explanation-title', text: 'Kiến thức chuẩn cần tái hiện' }),
                  el('p', { className: 'ed-prose math-expr', style: 'margin-top:6px;color:inherit', text: card.modelAnswer })
                ])
              : null,

            el('div', { className: 'ed-actions' }, [
              el('button', {
                type: 'button',
                className: `btn ${state.recallRevealed ? 'btn-ghost' : 'btn-primary'}`,
                text: state.recallRevealed ? 'Ẩn đáp án' : 'Tôi đã thử nhớ xong — Hiện đáp án',
                onClick: onToggleReveal
              }),
              ...(state.recallRevealed
                ? [
                    el('button', {
                      type: 'button',
                      className: 'btn btn-danger-ghost btn-sm',
                      text: 'Chưa nhớ (Ôn sớm)',
                      onClick: () => onRateRecall(card.id, 'forgot', total)
                    }),
                    el('button', {
                      type: 'button',
                      className: 'btn btn-sm',
                      text: 'Nhớ một phần',
                      onClick: () => onRateRecall(card.id, 'partial', total)
                    }),
                    el('button', {
                      type: 'button',
                      className: 'btn btn-secondary btn-sm',
                      text: 'Nắm chắc',
                      onClick: () => onRateRecall(card.id, 'solid', total)
                    })
                  ]
                : [
                    el('button', {
                      type: 'button',
                      className: 'btn btn-sm',
                      text: 'Chuyển thẻ tiếp →',
                      onClick: () => onNextCard(total)
                    })
                  ]),
              el('button', {
                type: 'button',
                className: 'btn-text',
                text: 'Mở giáo trình bài này →',
                onClick: () => onOpenUnit(card.unitId)
              })
            ])
          ])
    ])
  );
}

export function renderFlashcardsStage({
  stage,
  conceptCards,
  qbank,
  deepUnits,
  state,
  onDeckTypeChange,
  onUnitFilterChange,
  onToggleDueOnly,
  onFlipCard,
  onRateCard
}) {
  clear(stage);
  const deck = buildFlashcardDeck({
    conceptCards,
    qbank,
    deepTheoryUnits: deepUnits,
    deckType: state.flashcardDeckType || 'concepts',
    unitId: state.flashcardUnitFilter === 'all' ? null : state.flashcardUnitFilter,
    masteryMap: state.saved.flashcardMastery || {},
    dueOnly: Boolean(state.flashcardDueOnly)
  });

  const total = deck.length;
  const idx = total > 0 ? Math.min(state.flashcardIndex, total - 1) : 0;
  const card = deck[idx] || null;
  const masteredCount = deck.filter((c) => c.mastery === 'mastered').length;

  stage.appendChild(
    el('div', { className: 'retrieval-stage' }, [
      el('div', { className: 'ed-row-between' }, [
        el('div', {}, [
          el('h2', { className: 'ed-h2', text: 'Thẻ ghi nhớ (Flashcards)' }),
          el('p', {
            className: 'ed-muted tabular-nums',
            text: `Đang lọc ${total} thẻ (${masteredCount} thẻ đã thuộc). Phím tắt: Space để lật thẻ · 1/2/3 để đánh dấu.`
          })
        ]),
        el('div', { className: 'segmented', role: 'group', 'aria-label': 'Chọn loại bộ thẻ' }, [
          ['concepts', 'Khái niệm ↔ Định nghĩa'],
          ['questions', 'Câu hỏi ↔ Lời giải']
        ].map(([k, lbl]) =>
          el('button', {
            type: 'button',
            className: 'segmented-btn',
            'aria-pressed': state.flashcardDeckType === k ? 'true' : 'false',
            onClick: () => onDeckTypeChange(k),
            text: lbl
          })
        ))
      ]),

      el('div', { className: 'ed-row-between' }, [
        createCustomSelect({
          id: 'flashcardUnitSelect',
          maxWidth: '300px',
          ariaLabel: 'Lọc Flashcard theo bài học',
          value: state.flashcardUnitFilter,
          options: [
            { value: 'all', label: 'Tất cả bài học' },
            ...Object.values(deepUnits).map((u) => ({ value: u.unitId, label: u.title }))
          ],
          onChange: (e) => onUnitFilterChange(e.target.value)
        }),
        el('button', {
          type: 'button',
          className: 'chip-toggle',
          'aria-pressed': state.flashcardDueOnly ? 'true' : 'false',
          text: state.flashcardDueOnly ? 'Đang chỉ hiện thẻ chưa thuộc' : 'Hiện cả thẻ đã thuộc',
          onClick: onToggleDueOnly
        })
      ]),

      !card
        ? el('div', { className: 'ed-panel' }, [
            el('p', { className: 'ed-prose', text: 'Không còn thẻ nào cần ôn trong bộ lọc này!' }),
            el('p', { className: 'ed-muted', text: 'Bạn có thể tắt bộ lọc "chỉ hiện thẻ chưa thuộc" hoặc chuyển sang bộ thẻ Câu hỏi ↔ Lời giải.' })
          ])
        : el('article', { className: 'flashcard-surface', 'aria-live': 'polite' }, [
            el('div', {}, [
              el('div', { className: 'ed-row-between' }, [
                el('span', { className: 'status-tag is-lilac', text: `${state.flashcardFlipped ? 'Mặt sau · Lời giải' : 'Mặt trước · Gợi nhớ'} (${idx + 1}/${total})` }),
                el('span', { className: 'status-tag', text: card.unitTitle })
              ]),
              state.flashcardFlipped
                ? el('div', { className: 'explanation-box', style: 'margin-top:16px' }, [
                    el('div', { className: 'explanation-title', text: 'Nội dung ghi nhớ' }),
                    el('div', { className: 'ed-prose math-expr', style: 'margin-top:6px;white-space:pre-line;color:inherit' }, formattedSpan(card.back))
                  ])
                : el('p', { className: 'flashcard-prompt math-expr', style: 'margin-top:18px' }, formattedSpan(card.front))
            ]),
            el('div', { className: 'ed-actions' }, [
              el('button', {
                type: 'button',
                className: 'btn btn-primary',
                text: state.flashcardFlipped ? 'Lật lại mặt trước (Space)' : 'Lật xem mặt sau (Space)',
                onClick: onFlipCard
              }),
              el('button', {
                type: 'button',
                className: 'btn btn-danger-ghost btn-sm',
                text: '1 · Cần ôn lại',
                onClick: () => onRateCard(card.cardId, 'again', total)
              }),
              el('button', {
                type: 'button',
                className: 'btn btn-sm',
                text: '2 · Nhớ sơ',
                onClick: () => onRateCard(card.cardId, 'hard', total)
              }),
              el('button', {
                type: 'button',
                className: 'btn btn-secondary btn-sm',
                text: '3 · Đã thuộc',
                onClick: () => onRateCard(card.cardId, 'mastered', total)
              })
            ])
          ])
    ])
  );
}

export function renderWeaknessStage({
  stage,
  qbank,
  content,
  blueprint,
  saved,
  onStartUnitPractice,
  onStartWeakClusterPractice,
  onOpenUnit
}) {
  clear(stage);
  const diag = computeStatisticalWeaknesses({
    questionStats: saved.questionStats || {},
    qbank,
    learningUnits: content.learningUnits,
    blueprintEntries: blueprint.entries,
    minAttempts: 2
  });

  stage.appendChild(
    el('div', { className: 'overview-primary' }, [
      el('div', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h2', text: 'Huấn luyện Điểm yếu Theo Thống kê (Weakness Training)' }),
        el('p', {
          className: 'ed-muted',
          text: `Chỉ đánh dấu chủ đề cần củng cố khi có tối thiểu ${diag.minAttemptsRequired} lượt trả lời trên chủ đề đó và tỷ lệ đúng < 70% (hoặc >= 2 câu sai).`
        }),
        diag.weakUnits.length > 0
          ? el('div', { className: 'ed-actions' }, [
              el('button', {
                type: 'button',
                className: 'btn btn-primary',
                text: `Tạo bài luyện củng cố (${Math.min(20, diag.recommendedQuestionIds.length)} câu thuộc ${diag.weakUnits.length} bài yếu)`,
                onClick: () => onStartWeakClusterPractice(diag.recommendedQuestionIds)
              })
            ])
          : null
      ].filter(Boolean)),

      diag.weakUnits.length === 0
        ? el('div', { className: 'ed-panel' }, [
            el('h3', { className: 'ed-h3', text: 'Chưa phát hiện chủ đề yếu đủ ngưỡng thống kê' }),
            el('p', {
              className: 'ed-muted',
              text: diag.insufficientDataUnits.length > 0
                ? `Hiện có ${diag.insufficientDataUnits.length} bài mới chỉ ghi nhận 1 câu thử (chưa đủ >= 2 lượt để kết luận điểm yếu). Hãy làm thêm các bài Luyện theo chương hoặc Thi thử.`
                : 'Hãy hoàn thành một vài bài luyện tập hoặc thi thử để hệ thống thống kê độ chính xác theo từng bài học và CLO.'
            })
          ])
        : el('section', { className: 'ed-panel' }, [
            el('h3', { className: 'ed-h3', text: `Chủ đề cần củng cố (${diag.weakUnits.length} bài học)` }),
            el('ul', { className: 'editorial-rows' }, diag.weakUnits.map((wu) =>
              el('li', { className: 'editorial-row' }, [
                el('div', { className: 'editorial-row-main' }, [
                  el('span', { className: 'editorial-row-title', text: wu.title }),
                  el('span', { className: 'editorial-row-sub tabular-nums', text: `Đúng ${wu.attempts - wu.wrong}/${wu.attempts} lượt (${wu.accuracyPct}%) · ${wu.wrong} lượt sai` })
                ]),
                el('div', { className: 'ed-actions', style: 'margin-top:0' }, [
                  el('button', { type: 'button', className: 'btn btn-sm', text: 'Học lại bài', onClick: () => onOpenUnit(wu.unitId) }),
                  el('button', { type: 'button', className: 'btn btn-sm btn-secondary', text: 'Luyện bài này', onClick: () => onStartUnitPractice(wu.unitId) })
                ])
              ])
            ))
          ]),

      diag.weakClos.length > 0
        ? el('section', { className: 'ed-panel' }, [
            el('h3', { className: 'ed-h3', text: `Chuẩn đầu ra (CLO) cần cải thiện (${diag.weakClos.length})` }),
            el('ul', { className: 'editorial-rows' }, diag.weakClos.map((c) =>
              el('li', { className: 'editorial-row' }, [
                el('div', { className: 'editorial-row-main' }, [
                  el('span', { className: 'editorial-row-title', text: `${c.cloCode} — ${c.label}` }),
                  el('span', { className: 'editorial-row-sub tabular-nums', text: `Độ chính xác ${c.accuracyPct}% (${c.attempts - c.wrong}/${c.attempts})` })
                ])
              ])
            ))
          ])
        : null
    ].filter(Boolean))
  );
}

export function renderMistakeReviewStage({
  stage,
  qbank,
  deepUnits,
  wrongIds,
  onStartWrongPractice,
  onClearWrongId,
  onOpenUnit
}) {
  clear(stage);
  const wrongSet = new Set(wrongIds || []);
  const wrongItems = (qbank || []).filter((q) => wrongSet.has(q.id));

  stage.appendChild(
    el('div', { className: 'overview-primary' }, [
      el('div', { className: 'ed-panel' }, [
        el('div', { className: 'ed-row-between' }, [
          el('div', {}, [
            el('h2', { className: 'ed-h2', text: `Ôn lại Câu sai (${wrongItems.length} câu đang lưu)` }),
            el('p', { className: 'ed-muted', text: 'Đối chiếu từng câu đã làm sai, hiểu bản chất lời giải và quay thẳng về bài giảng tương ứng.' })
          ]),
          wrongItems.length > 0
            ? el('button', {
                type: 'button',
                className: 'btn btn-primary',
                text: `Luyện lại ${wrongItems.length} câu sai`,
                onClick: onStartWrongPractice
              })
            : null
        ].filter(Boolean))
      ]),

      wrongItems.length === 0
        ? el('div', { className: 'ed-panel' }, el('p', { className: 'ed-muted', text: 'Hiện tại không còn câu sai nào trong danh sách ôn lại.' }))
        : el('div', { className: 'overview-primary' }, wrongItems.map((q) =>
            el('article', { className: 'ed-panel' }, [
              el('div', { className: 'ed-row-between' }, [
                el('span', { className: 'status-tag is-error tabular-nums', text: `Câu #${q.id} · ${q.cloCode} · ${q.difficulty}` }),
                el('button', {
                  type: 'button',
                  className: 'btn btn-ghost btn-sm',
                  text: 'Đánh dấu đã sửa xong',
                  onClick: () => onClearWrongId(q.id)
                })
              ]),
              el('p', { className: 'question-stem math-expr', style: 'margin-top:10px' }, formattedSpan(q.q)),
              el('div', { className: 'explanation-box', style: 'margin-top:12px' }, [
                el('div', { className: 'explanation-title', text: `Đáp án đúng: ${['A', 'B', 'C', 'D'][q.ans]} — ${q.opts[q.ans]}` }),
                el('p', { className: 'ed-prose', style: 'margin-top:6px;color:inherit;font-size:0.94rem' }, formattedSpan(q.exp))
              ]),
              el('div', { className: 'ed-actions' }, [
                el('button', {
                  type: 'button',
                  className: 'btn-text',
                  style: 'padding-left:0',
                  text: `Ôn lại bài: ${deepUnits[q.unitId]?.title || q.unitId} →`,
                  onClick: () => onOpenUnit(q.unitId)
                })
              ])
            ])
          ))
    ])
  );
}

export function renderStudyHistoryStage({
  stage,
  studyHistory = [],
  onOpenLearnUnit,
  onStartUnitPractice,
  onOpenGoalsTab
}) {
  clear(stage);
  const items = Array.isArray(studyHistory) ? studyHistory : [];

  stage.appendChild(
    el('div', { className: 'overview-primary' }, [
      el('div', { className: 'ed-panel' }, [
        el('div', { className: 'ed-row-between' }, [
          el('div', {}, [
            el('h2', { className: 'ed-h2', text: `Lịch sử Học & Thi thử (${items.length} phiên gần đây)` }),
            el('p', { className: 'ed-muted', text: 'Theo dõi kết quả các phiên luyện tập và thi thử đã hoàn thành, xem lại chủ đề mạnh và chủ đề cần ôn lại.' })
          ]),
          el('button', { type: 'button', className: 'btn btn-sm btn-secondary', text: 'Bắt đầu phiên mới', onClick: onOpenGoalsTab })
        ])
      ]),

      items.length === 0
        ? el('div', { className: 'ed-panel' }, el('p', { className: 'ed-muted', text: 'Chưa có phiên luyện tập hoặc thi thử nào được ghi lại. Hoàn thành một phiên để xem lịch sử tại đây.' }))
        : el('div', { className: 'overview-primary' }, items.map((entry) => {
            const dt = new Date(entry.timestamp);
            const timeLabel = Number.isNaN(dt.getTime()) ? entry.timestamp : dt.toLocaleString('vi-VN');
            const isPass = Number(entry.score10) >= 5;
            return el('article', { className: 'ed-panel' }, [
              el('div', { className: 'ed-row-between' }, [
                el('div', {}, [
                  el('span', { className: `status-tag ${entry.mode === 'exam' ? 'is-lilac' : 'is-info'}`, text: entry.mode === 'exam' ? 'Thi thử' : 'Luyện tập' }),
                  el('span', { className: 'ed-citation', style: 'margin-left:8px', text: timeLabel })
                ]),
                el('span', { className: `status-tag ${isPass ? 'is-success' : 'is-warning'} tabular-nums`, text: `${entry.score10}/10 (${entry.correct}/${entry.total})` })
              ]),
              el('h3', { className: 'ed-h3', style: 'margin-top:8px', text: entry.title }),
              entry.strongTopics?.length
                ? el('p', { className: 'ed-muted', text: `Điểm vững: ${entry.strongTopics.map((t) => `${t.title} (${t.pct}%)`).join(' · ')}` })
                : null,
              entry.weakTopics?.length
                ? el('div', { className: 'ed-actions' }, entry.weakTopics.map((wt) =>
                    el('button', {
                      type: 'button',
                      className: 'btn btn-sm btn-ghost',
                      text: `Ôn lại: ${wt.title} (${wt.pct}%)`,
                      onClick: () => (wt.unitId ? onOpenLearnUnit(wt.unitId) : onOpenGoalsTab())
                    })
                  ))
                : el('div', { className: 'ed-actions' }, [
                    entry.weakTopics?.[0]?.unitId
                      ? el('button', { type: 'button', className: 'btn btn-sm', text: 'Luyện tiếp', onClick: () => onStartUnitPractice(entry.weakTopics[0].unitId) })
                      : null
                  ].filter(Boolean))
            ].filter(Boolean));
          }))
    ])
  );
}

/**
 * Goal-Oriented Practice Configurator (Strict 4 Study-Goal Groups — NO Mock Exam Generator clutter).
 */
export function renderPracticeConfiguratorAndGenerator({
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
}) {
  clear(stage);
  const wrongCount = (state.saved.wrongIds || []).length;
  const flaggedCount = (state.saved.flaggedIds || []).length;

  const filteredPool = (state.unifiedQBank || []).filter((q) => {
    if (!q.examEligible) return false;
    if (!state.selectedChapters.has(q.ch)) return false;
    if (state.selectedDifficulties.size > 0 && !state.selectedDifficulties.has(q.difficulty)) return false;
    return true;
  });

  const advancedCount = (state.unifiedQBank || []).filter(
    (q) => q.examEligible && (q.difficulty === 'advanced' || q.difficulty === 'challenging')
  ).length;

  const unitList = Object.values(deepUnits || {});
  const unitSelect = createCustomSelect({
    id: 'practiceUnitSelect',
    ariaLabel: 'Chọn bài học để luyện tập hoặc ôn có hướng dẫn',
    value: unitList[0]?.unitId || '',
    options: unitList.map((u) => ({ value: u.unitId, label: u.title }))
  });

  // Goal A: Learn & Understand
  const goalA = el('section', { className: 'goal-group-section', 'aria-labelledby': 'goalUnderstandHeading' }, [
    el('h2', { id: 'goalUnderstandHeading', className: 'ed-h2', text: 'A. Học & Hiểu bản chất' }),
    el('p', { className: 'ed-muted', text: 'Phù hợp khi mới học từng chương/bài, có gợi ý tư duy và giải thích ngay sau mỗi câu.' }),
    el('div', { className: 'goal-cards-grid' }, [
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Luyện theo Chương & Độ khó' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Mục tiêu: Nắm chắc từng chương từ Nền đến Thử thách' }),
            el('span', { text: `• Khớp bộ lọc: ${filteredPool.length}/${stats.verifiedQuestions} câu · Chấm ngay từng câu` })
          ]),
          el('div', { className: 'chapter-check-grid' }, chapters.map((ch) =>
            el('button', {
              type: 'button',
              className: 'chip-toggle',
              'aria-pressed': state.selectedChapters.has(ch.id) ? 'true' : 'false',
              onClick: () => onToggleChapter(ch.id),
              text: `${ch.short}: ${ch.name}`
            })
          )),
          el('div', { className: 'chapter-check-grid', style: 'margin-top:8px' }, DIFFICULTY_LEVELS.map((d) =>
            el('button', {
              type: 'button',
              className: 'chip-toggle',
              'aria-pressed': state.selectedDifficulties.has(d.id) ? 'true' : 'false',
              onClick: () => onToggleDifficulty(d.id),
              text: d.label
            })
          ))
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            disabled: filteredPool.length === 0,
            text: `Luyện ${filteredPool.length} câu đã lọc`,
            onClick: () => onStartChapterFiltered(filteredPool)
          }),
          el('button', { type: 'button', className: 'btn-text', text: 'Chọn lại tất cả', onClick: onSelectAllFilters })
        ])
      ]),

      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Luyện theo Bài & Có hướng dẫn (Guided)' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Mục tiêu: Củng cố ngay sau khi đọc 1 bài Giáo trình' }),
            el('span', { text: '• Phản hồi: Gợi ý hướng tư duy mở sẵn + Giải thích + Link lý thuyết' })
          ]),
          el('div', { style: 'margin-top:12px' }, unitSelect)
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            text: 'Luyện câu hỏi bài này',
            onClick: () => onStartUnitPractice(unitSelect.value)
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-secondary',
            text: 'Guided Practice (Mở gợi ý)',
            onClick: () => onStartGuidedPractice(unitSelect.value)
          })
        ])
      ])
    ])
  ]);

  // Goal B: Memorize & Recall
  const goalB = el('section', { className: 'goal-group-section', 'aria-labelledby': 'goalMemoryHeading' }, [
    el('h2', { id: 'goalMemoryHeading', className: 'ed-h2', text: 'B. Ghi nhớ & Tái hiện chủ động' }),
    el('div', { className: 'goal-cards-grid' }, [
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Thẻ Flashcards (Khái niệm & Câu hỏi)' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Phù hợp: Ôn nhanh thuật ngữ, quy tắc ER/chuẩn hóa mỗi ngày' }),
            el('span', { text: '• Phản hồi: Tự chấm 1/2/3 (Cần ôn / Nhớ sơ / Đã thuộc)' })
          ])
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', { type: 'button', className: 'btn btn-secondary', text: 'Mở bộ Thẻ Flashcards', onClick: () => onSelectStudyTab('flashcards') })
        ])
      ]),
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Gợi nhớ Chủ động (Active Recall)' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Phù hợp: Kiểm tra khả năng tự nhớ lại định nghĩa & thuật toán' }),
            el('span', { text: '• Phản hồi: Tự tái hiện trước khi mở đáp án chuẩn' })
          ])
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', { type: 'button', className: 'btn btn-secondary', text: 'Bắt đầu Active Recall', onClick: () => onSelectStudyTab('active_recall') })
        ])
      ])
    ])
  ]);

  // Goal C: Improve Weaknesses
  const goalC = el('section', { className: 'goal-group-section', 'aria-labelledby': 'goalWeakHeading' }, [
    el('h2', { id: 'goalWeakHeading', className: 'ed-h2', text: 'C. Khắc phục Điểm yếu & Lỗi sai' }),
    el('div', { className: 'goal-cards-grid' }, [
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Huấn luyện Điểm yếu (Weakness Training)' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Phù hợp: Lấp lỗ hổng ở các chủ đề có tỷ lệ sai >= 30%' }),
            el('span', { text: '• Cách tính: Cần >= 2 lượt làm/bài để kết luận chính xác' })
          ])
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', { type: 'button', className: 'btn btn-secondary', text: 'Xem chẩn đoán Điểm yếu', onClick: () => onSelectStudyTab('weakness_training') })
        ])
      ]),
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: `Ôn Câu sai (${wrongCount}) & Câu gắn cờ (${flaggedCount})` }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Mục tiêu: Triệt tiêu các lỗi lặp lại trước ngày thi' }),
            el('span', { text: '• Phản hồi: Giải thích từng phương án nhiễu + Quay lại lý thuyết' })
          ])
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', { type: 'button', className: 'btn btn-secondary', disabled: wrongCount === 0, text: `Luyện ${wrongCount} câu sai`, onClick: onStartWrongPractice }),
          el('button', { type: 'button', className: 'btn', disabled: flaggedCount === 0, text: `Luyện ${flaggedCount} câu gắn cờ`, onClick: onStartFlaggedPractice })
        ])
      ])
    ])
  ]);

  // Goal D: Speed & Application
  const goalD = el('section', { className: 'goal-group-section', 'aria-labelledby': 'goalSpeedHeading' }, [
    el('h2', { id: 'goalSpeedHeading', className: 'ed-h2', text: 'D. Tốc độ & Vận dụng Tổng hợp' }),
    el('div', { className: 'goal-cards-grid' }, [
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Timed Drill (Rèn tốc độ làm bài)' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Thời lượng: 15 câu / 15 phút hoặc 25 câu / 25 phút' }),
            el('span', { text: '• Phản hồi: Chấm tổng thể sau khi hoàn thành hoặc hết giờ' })
          ])
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Timed Drill 15 câu / 15 phút', onClick: () => onStartTimedDrill(15, 15 * 60) }),
          el('button', { type: 'button', className: 'btn', text: 'Timed Drill 25 câu / 25 phút', onClick: () => onStartTimedDrill(25, 25 * 60) })
        ])
      ]),
      el('article', { className: 'goal-mode-card' }, [
        el('div', {}, [
          el('h3', { className: 'ed-h3', text: 'Luyện Tổng hợp Mixed & Thử thách Nâng cao' }),
          el('div', { className: 'goal-meta-list', style: 'margin-top:8px' }, [
            el('span', { text: '• Phù hợp: Phản xạ đa chương (20 câu) hoặc bài tập phân tích, vận dụng nâng cao' }),
            el('span', { text: `• Mức nâng cao: Có ${advancedCount} câu Vận dụng cao sẵn sàng` })
          ])
        ]),
        el('div', { className: 'ed-actions' }, [
          el('button', { type: 'button', className: 'btn btn-secondary', text: 'Luyện Tổng hợp Mixed (20 câu)', onClick: () => onStartMixed(20) }),
          el('button', { type: 'button', className: 'btn', text: 'Thử thách Nâng cao (15 câu)', onClick: () => onStartAdvancedChallenge(15) })
        ])
      ])
    ])
  ]);

  stage.appendChild(el('div', {}, [goalA, goalB, goalC, goalD]));
}
