import { clear, createSvgIcon, el } from './dom-safe.js';
import { filterQuestions } from './qbank-engine.js';
import { createCustomSelect } from './ui-select.js';

const FOCUSED_STEPS = [
  '1. Học trọng tâm',
  '2. Gợi nhớ',
  '3. Luyện tập',
  '4. Phản hồi',
  '5. Ôn lại'
];

function buildFocusedSessionBox({
  coreList,
  activeTopicId,
  activeStep,
  recallCards,
  qbank,
  selectedOptIdx,
  onSelectTopic,
  onSelectStep,
  onSelectAnswer,
  onToggle8020Complete,
  onStartUnitPractice,
  onOpenFullUnit,
  isDone
}) {
  const topic = coreList.find((t) => t.id === activeTopicId) || coreList[0];
  if (!topic) return null;

  const recall = (recallCards || []).find((c) => c.unitId === topic.unitId) || null;
  const topicQs = filterQuestions(qbank, { examEligibleOnly: true, unitId: topic.unitId });
  const sampleQ = topicQs[0] || null;
  const letters = ['A', 'B', 'C', 'D'];

  let stepBody = null;
  if (activeStep === 0) {
    stepBody = el('div', { style: 'margin-top:14px' }, [
      el('p', { className: 'ed-prose', text: topic.coreConcept }),
      el('p', { className: 'ed-muted', text: `Lý do ưu tiên: ${topic.whyItMatters}` }),
      el('div', { className: 'ed-actions' }, [
        el('button', { type: 'button', className: 'btn btn-sm btn-primary', text: 'Sang Bước 2: Tự gợi nhớ →', onClick: () => onSelectStep(1) })
      ])
    ]);
  } else if (activeStep === 1) {
    stepBody = el('div', { style: 'margin-top:14px' }, [
      el('strong', { text: 'Thử tự tái hiện trước khi nhìn đáp án:' }),
      el('p', { className: 'ed-prose math-expr', text: recall ? recall.prompt : `Nêu lại định nghĩa và quy tắc cốt tử của "${topic.title}".` }),
      recall?.keyCues?.length
        ? el('p', { className: 'ed-muted', text: `Từ khóa gợi ý: ${recall.keyCues.join(' · ')}` })
        : null,
      el('div', { className: 'dry-run-trace', style: 'margin-top:10px' }, [
        el('strong', { text: 'Kiến thức cần khớp: ' }),
        document.createTextNode(recall ? recall.modelAnswer : topic.mustKnowDefinitions.join(' · '))
      ]),
      el('div', { className: 'ed-actions' }, [
        el('button', { type: 'button', className: 'btn btn-sm btn-primary', text: 'Sang Bước 3: Làm câu kiểm tra ngắn →', onClick: () => onSelectStep(2) })
      ])
    ].filter(Boolean));
  } else if (activeStep === 2) {
    stepBody = el('div', { style: 'margin-top:14px' }, [
      sampleQ
        ? el('div', {}, [
            el('p', { className: 'ed-prose math-expr', style: 'font-weight:600', text: sampleQ.q }),
            el('div', { className: 'options-stack', style: 'margin-top:10px' }, sampleQ.opts.map((opt, idx) =>
              el('button', {
                type: 'button',
                className: `option-btn ${selectedOptIdx === idx ? 'is-selected' : ''}`,
                text: `${letters[idx]}. ${String(opt).replace(/<\/?(?:sub|sup|u)>/gi, '')}`,
                onClick: () => {
                  onSelectAnswer(idx);
                  onSelectStep(3);
                }
              })
            ))
          ])
        : el('p', { className: 'ed-muted', text: 'Mở bộ câu hỏi luyện tập theo bài để thực hành.' })
    ]);
  } else if (activeStep === 3) {
    const picked = selectedOptIdx !== null && selectedOptIdx !== undefined;
    const isRight = picked && sampleQ && selectedOptIdx === sampleQ.ans;
    stepBody = el('div', { style: 'margin-top:14px' }, [
      sampleQ
        ? el('div', { className: 'explanation-box' }, [
            el('div', {
              className: 'explanation-title',
              text: picked
                ? (isRight ? `Chính xác! Đáp án ${letters[sampleQ.ans]}` : `Chưa chính xác (bạn chọn ${letters[selectedOptIdx]}, đáp án đúng là ${letters[sampleQ.ans]})`)
                : `Đáp án chuẩn: ${letters[sampleQ.ans]}`
            }),
            el('p', { className: 'ed-prose', style: 'margin-top:4px;color:inherit', text: String(sampleQ.exp || '').replace(/<\/?(?:sub|sup|u)>/gi, '') })
          ])
        : null,
      el('div', { className: 'ed-actions' }, [
        el('button', { type: 'button', className: 'btn btn-sm btn-primary', text: 'Sang Bước 5: Chốt lỗi & Ôn lại →', onClick: () => onSelectStep(4) })
      ])
    ].filter(Boolean));
  } else {
    stepBody = el('div', { style: 'margin-top:14px' }, [
      el('strong', { text: 'Lỗi phổ biến cần tránh trước khi kết thúc phiên:' }),
      el('ul', { className: 'ed-list', style: 'font-size:0.9rem' }, (topic.commonTraps || []).map((t) => el('li', { text: t }))),
      el('div', { className: 'ed-actions' }, [
        el('button', {
          type: 'button',
          className: `btn btn-sm ${isDone ? 'btn-secondary' : 'btn-primary'}`,
          text: isDone ? 'Đã nắm trục này ✓' : 'Hoàn thành phiên 80/20 này',
          onClick: () => onToggle8020Complete(topic.id)
        }),
        el('button', {
          type: 'button',
          className: 'btn btn-sm',
          text: `Luyện trọn bộ ${topicQs.length} câu`,
          onClick: () => onStartUnitPractice(topic.unitId)
        }),
        el('button', {
          type: 'button',
          className: 'btn-text',
          text: 'Chưa hiểu sâu? Mở Giáo trình đầy đủ →',
          onClick: () => onOpenFullUnit(topic.relatedFullUnitId)
        })
      ])
    ]);
  }

  return el('section', { className: 'focused-session-box', 'aria-labelledby': 'focusedSessionHeading' }, [
    el('div', { className: 'ed-row-between' }, [
      el('h2', { id: 'focusedSessionHeading', className: 'ed-h2', text: 'Phiên Học Tập trung 80/20 (5 Bước)' }),
      createCustomSelect({
        id: 'focusedTopicSelect',
        maxWidth: '320px',
        ariaLabel: 'Chọn trục trọng tâm 80/20 cho phiên học tập trung',
        value: topic.id,
        options: coreList.map((t) => ({ value: t.id, label: t.title })),
        onChange: (e) => onSelectTopic(e.target.value)
      })
    ]),
    el('div', { className: 'focused-stepper', role: 'tablist', 'aria-label': 'Các bước trong phiên học 80/20' }, FOCUSED_STEPS.map((lbl, idx) =>
      el('button', {
        type: 'button',
        className: 'focused-step-btn',
        'aria-current': activeStep === idx ? 'step' : null,
        text: lbl,
        onClick: () => onSelectStep(idx)
      })
    )),
    stepBody
  ]);
}

export function renderFast8020View({
  main,
  curriculum8020,
  deepUnits,
  activeRecallCards,
  qbank,
  saved,
  focusedState,
  onSelectFocusedTopic,
  onSelectFocusedStep,
  onSelectFocusedAnswer,
  onToggle8020Complete,
  onOpenFullUnit,
  onStartUnitPractice,
  onStartEssentialMix
}) {
  clear(main);
  const completed8020 = new Set(saved.completed8020Ids || []);
  const coreList = curriculum8020?.coreTopics || [];
  const doneCount = coreList.filter((t) => completed8020.has(t.id)).length;

  const essentialEligibleCount = filterQuestions(qbank, {
    examEligibleOnly: true
  }).filter((q) => coreList.some((c) => c.unitId === q.unitId)).length;

  main.appendChild(
    el('header', {}, [
      el('h1', { className: 'ed-h1', text: curriculum8020.title }),
      el('p', {
        className: 'ed-muted',
        text: curriculum8020.disclaimer
      }),
      el('div', { className: 'ed-actions' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          disabled: essentialEligibleCount === 0,
          text: `Luyện nhanh câu hỏi 80/20 (${essentialEligibleCount} câu)`,
          onClick: onStartEssentialMix
        }),
        el('button', {
          type: 'button',
          className: 'btn',
          text: 'Mở Giáo trình Đầy đủ',
          onClick: () => onOpenFullUnit(coreList[0]?.unitId || '')
        })
      ])
    ])
  );

  // Interactive 5-Step Focused Study Session
  const activeTopicId = focusedState?.topicId || coreList[0]?.id;
  const focusedBox = buildFocusedSessionBox({
    coreList,
    activeTopicId,
    activeStep: focusedState?.step || 0,
    recallCards: activeRecallCards,
    qbank,
    selectedOptIdx: focusedState?.selectedOptIdx ?? null,
    onSelectTopic: onSelectFocusedTopic,
    onSelectStep: onSelectFocusedStep,
    onSelectAnswer: onSelectFocusedAnswer,
    onToggle8020Complete,
    onStartUnitPractice,
    onOpenFullUnit,
    isDone: completed8020.has(activeTopicId)
  });
  if (focusedBox) main.appendChild(focusedBox);

  // Leverage Map: Which 20% unlocks the rest
  main.appendChild(
    el('section', { style: 'margin-top:28px', 'aria-labelledby': 'leverageHeading' }, [
      el('h2', { id: 'leverageHeading', className: 'ed-h2', text: 'Bản đồ Đòn bẩy: 4 Trục Nền tảng chi phối phần lớn bài thi' }),
      el('div', { className: 'leverage-grid' }, (curriculum8020.leverageMap || []).map((lv) =>
        el('article', { className: 'ed-panel' }, [
          el('h3', { className: 'ed-h3', text: lv.title }),
          el('p', { className: 'ed-muted', text: lv.unlockScope }),
          el('p', { className: 'ed-prose', style: 'margin-top:10px' }, [
            el('strong', { text: 'Điểm chốt: ' }),
            document.createTextNode(lv.coreIdea)
          ])
        ])
      ))
    ])
  );

  // Left: 7 Core Topic Dossiers | Right: Separate 80/20 Progress & Bridges
  const primaryCol = el('div', { className: 'overview-primary' }, [
    el('h2', { className: 'ed-h2', text: `7 Hồ sơ Trọng tâm Essential (${doneCount}/${coreList.length} đã hoàn thành)` }),
    ...coreList.map((topic, idx) => {
      const isDone = completed8020.has(topic.id);
      const topicQCount = filterQuestions(qbank, {
        examEligibleOnly: true,
        unitId: topic.unitId
      }).length;
      const ex = topic.representativeWorkedExample;

      return el('article', {
        className: `fast8020-dossier ${isDone ? 'is-done' : ''}`,
        'aria-labelledby': `f8020-title-${topic.id}`
      }, [
        el('div', { className: 'ed-row-between' }, [
          el('div', {}, [
            el('h3', { id: `f8020-title-${topic.id}`, className: 'ed-h2', text: topic.title }),
            el('p', { className: 'ed-citation', text: topic.cloWeightSummary })
          ]),
          el('span', {
            className: `status-tag ${isDone ? 'is-success' : 'is-info'}`,
            text: isDone ? 'Đã xong trọng tâm' : `Chủ đề ${idx + 1}/${coreList.length}`
          })
        ]),

        el('p', { className: 'ed-prose' }, [
          el('strong', { text: 'Bản chất cốt lõi: ' }),
          document.createTextNode(topic.coreConcept)
        ]),
        el('p', { className: 'ed-muted' }, [
          el('strong', { text: 'Vì sao phải ưu tiên trước: ' }),
          document.createTextNode(topic.whyItMatters)
        ]),

        el('div', { className: 'comparison-grid', style: 'margin-top:16px' }, [
          el('div', { className: 'comparison-col' }, [
            el('strong', { text: 'Kiến thức tối thiểu phải nhớ' }),
            el('ul', { className: 'ed-list', style: 'font-size:0.9rem' }, topic.mustKnowDefinitions.map((d) => el('li', { text: d })))
          ]),
          el('div', { className: 'comparison-col' }, [
            el('strong', { text: 'Quy tắc & Dạng bài thường hỏi' }),
            el('ul', { className: 'ed-list math-expr', style: 'font-size:0.9rem' }, topic.essentialFormulasRules.map((r) => el('li', { text: r })))
          ])
        ]),

        ex
          ? el('div', { className: 'dry-run-trace', style: 'margin-top:14px' }, [
              el('strong', { text: `Ví dụ xác nhận hiểu nhanh — ${ex.title}: ` }),
              document.createTextNode(ex.problem),
              el('ol', { className: 'worked-step-list', style: 'font-size:0.9rem' }, (ex.steps || []).map((st) => el('li', { text: st }))),
              el('p', { style: 'margin:8px 0 0;font-size:0.9rem' }, [
                el('strong', { text: 'Kết quả: ' }),
                document.createTextNode(`${ex.result} (${ex.verification})`)
              ])
            ])
          : null,

        el('div', { className: 'ed-callout is-warning', style: 'margin-top:14px' }, [
          el('strong', { text: 'Lỗi thường gặp cần tránh:' }),
          el('ul', { className: 'ed-list', style: 'font-size:0.88rem;margin-top:6px' }, (topic.commonTraps || []).map((tr) => el('li', { text: tr })))
        ]),

        el('div', { className: 'ed-actions' }, [
          el('button', {
            type: 'button',
            className: `btn btn-sm ${isDone ? 'btn-secondary' : 'btn-primary'}`,
            onClick: () => onToggle8020Complete(topic.id)
          }, [
            createSvgIcon('check', 14),
            el('span', { text: isDone ? 'Đã nắm trọng tâm 80/20' : 'Đánh dấu đã nắm 80/20' })
          ]),
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            disabled: topicQCount === 0,
            text: `Luyện ${topicQCount} câu trọng tâm`,
            onClick: () => onStartUnitPractice(topic.unitId)
          }),
          el('button', {
            type: 'button',
            className: 'btn-text',
            text: 'Đọc bài giảng chi tiết từ số 0 →',
            onClick: () => onOpenFullUnit(topic.relatedFullUnitId)
          })
        ])
      ].filter(Boolean));
    })
  ]);

  const pct = coreList.length ? Math.round((doneCount / coreList.length) * 100) : 0;
  const sideCol = el('aside', { className: 'overview-ledger', 'aria-label': 'Tiến độ riêng 80/20 và phần mở rộng' }, [
    el('section', { className: 'ed-panel' }, [
      el('h2', { className: 'ed-h3', text: 'Tiến độ Lộ trình 80/20' }),
      el('div', { className: 'ledger-metric-row', style: 'margin-top:10px' }, [
        el('span', { text: 'Chủ đề cốt lõi hoàn tất' }),
        el('strong', { className: 'ledger-value tabular-nums', text: `${doneCount}/${coreList.length} (${pct}%)` })
      ]),
      el('div', { className: 'progress-track', style: 'margin-top:10px' }, [
        el('div', { className: `progress-fill ${pct === 100 ? 'is-good' : ''}`, style: `width:${pct}%` })
      ]),
      el('p', {
        className: 'ed-muted',
        text: 'Tiến độ 80/20 được lưu độc lập với tiến độ đọc 10 bài Giáo trình đầy đủ.'
      })
    ]),

    el('section', { className: 'ed-panel' }, [
      el('h2', { className: 'ed-h3', text: '3 Phần Mở rộng (Không bị ẩn)' }),
      el('p', {
        className: 'ed-muted',
        text: 'Sau khi xong 7 trục cốt lõi, mở tiếp 3 bài này trong Giáo trình để nắm trọn vẹn toàn môn:'
      }),
      el('ul', { className: 'editorial-rows' }, (curriculum8020.nonCoreBridges || []).map((b) => {
        const u = deepUnits[b.unitId];
        return el('li', { className: 'editorial-row' }, [
          el('div', { className: 'editorial-row-main' }, [
            el('span', { className: 'editorial-row-title', text: u ? u.title : b.unitId }),
            el('span', { className: 'editorial-row-sub', text: `${b.cloWeightSummary} — ${b.bridgeNote}` })
          ]),
          el('button', {
            type: 'button',
            className: 'btn btn-sm',
            text: 'Mở bài',
            onClick: () => onOpenFullUnit(b.unitId)
          })
        ]);
      }))
    ])
  ]);

  main.appendChild(el('div', { className: 'fast8020-layout' }, [primaryCol, sideCol]));
}
