/**
 * Course-Level 6-Part Pedagogical Explanation Engine for 'Cơ sở Lý thuyết Truyền tin'.
 * Enhances `.explanation-box` rendered by Platform Runtime (`views-practice.js`) into a
 * structured learning micro-lesson (Conclusion -> Concept Essence -> Per-Option Analysis ->
 * Worked Example -> Key Takeaway -> Unit Link & Collapsible Provenance), with full MathML.
 *
 * Strictly zero innerHTML, zero Platform Core edits, honest provenance preservation.
 */

import { renderMathText, typesetMathInElement } from './math-typesetter.js';

const LETTERS = ['A', 'B', 'C', 'D'];

function normalizeKey(str) {
  return String(str || '')
    .replace(/<\/?(?:sub|sup|u)>/gi, '')
    .replace(/\\([()[\]])/g, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function normalizeExactText(str) {
  return String(str || '')
    .replace(/<\/?(?:sub|sup|u)>/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const VALIDATION_LABELS = {
  source_verified: 'Đã đối chiếu tài liệu gốc KMA',
  independently_verified: 'Đã kiểm chứng toán học độc lập (math-solver)',
  derived: 'Tổng hợp/suy luận có căn cứ từ giáo trình',
  ambiguous: 'Câu hỏi errata / mập mờ nguồn gốc (đã cô lập)',
  unverified: 'Câu luyện tập mở rộng (không vào đề thi)'
};

export function createExplanationMatcher(allQuestions) {
  const byExactStem = new Map();
  const byLooseStem = new Map();
  const byExp = new Map();

  for (const q of allQuestions || []) {
    if (!q?.q) continue;
    byExactStem.set(normalizeExactText(q.q), q);
    byLooseStem.set(normalizeKey(q.q), q);
    if (q.exp) {
      byExp.set(normalizeExactText(q.exp), q);
    }
  }

  return function matchQuestion(cardEl, boxEl) {
    const qid = cardEl?.getAttribute?.('data-cslttt-qid');
    if (qid) {
      const found = (allQuestions || []).find((x) => String(x.id) === String(qid));
      if (found) return found;
    }
    const stemEl = cardEl?.querySelector?.('.question-stem');
    const stemText = stemEl ? (stemEl.getAttribute('data-cslttt-raw') || stemEl.textContent) : '';
    const exactMatch = byExactStem.get(normalizeExactText(stemText));
    if (exactMatch) return exactMatch;

    const looseMatch = byLooseStem.get(normalizeKey(stemText));
    if (looseMatch) return looseMatch;

    const expEl = boxEl?.querySelector?.('p.ed-prose');
    if (expEl) {
      const byOldExp = byExp.get(normalizeExactText(expEl.textContent));
      if (byOldExp) return byOldExp;
    }
    return null;
  };
}

export function mountExplanationEnhancer({ app, allQuestions, deepUnits, uiHelpers }) {
  const { el, clear } = uiHelpers;
  const matchQuestion = createExplanationMatcher(allQuestions);

  function buildEnhancedExplanationDom(q, userAns, optMapping = null) {
    const isCorrect = userAns !== undefined && userAns === q.ans;
    const isWrong = userAns !== undefined && userAns !== q.ans;
    const letters = LETTERS;
    const t = q.teaching || {};
    const unitObj = q.unitId ? deepUnits?.[q.unitId] : null;
    const order = Array.isArray(optMapping?.order) && optMapping.order.length === (q.opts?.length || 0)
      ? optMapping.order
      : (q.opts || []).map((_, idx) => idx);
    const renderedAnsIdx = order.indexOf(q.ans) >= 0 ? order.indexOf(q.ans) : q.ans;
    const renderedUserIdx = optMapping?.renderedUserIdx !== undefined
      ? optMapping.renderedUserIdx
      : (userAns !== undefined ? (order.indexOf(userAns) >= 0 ? order.indexOf(userAns) : userAns) : undefined);

    // A. Kết luận
    const verdictBadgeCls = q.validationStatus === 'ambiguous'
      ? 'cslttt-exp-badge is-warn'
      : isCorrect
        ? 'cslttt-exp-badge is-ok'
        : isWrong
          ? 'cslttt-exp-badge is-err'
          : 'cslttt-exp-badge is-info';

    const verdictBadgeTxt = q.validationStatus === 'ambiguous'
      ? 'Lưu ý học thuật (Errata nguồn)'
      : isCorrect
        ? 'Bạn trả lời chính xác'
        : isWrong
          ? 'Chưa chính xác'
          : 'Đáp án & Giải thích';

    const userPickText = renderedUserIdx !== undefined && letters[renderedUserIdx]
      ? `Bạn đã chọn: ${letters[renderedUserIdx]}`
      : 'Bạn chưa chọn đáp án';

    const secA = el('div', { className: 'cslttt-exp-section cslttt-exp-verdict' }, [
      el('div', { className: 'cslttt-exp-verdict-row' }, [
        el('span', { className: verdictBadgeCls, text: verdictBadgeTxt }),
        el('strong', { className: 'cslttt-exp-answer-chip', text: `Đáp án đúng: ${letters[renderedAnsIdx]}` }),
        el('span', { className: 'cslttt-exp-user-chip', text: userPickText })
      ])
    ]);

    // B. Giải thích bản chất
    const essenceText = t.essence || q.exp || '';
    const secBParts = [
      el('div', { className: 'cslttt-exp-heading-row' }, [
        el('h4', { className: 'cslttt-exp-heading', text: 'Giải thích bản chất' }),
        q.underlyingConcept ? el('span', { className: 'badge', text: q.underlyingConcept }) : null
      ].filter(Boolean)),
      el('p', { className: 'cslttt-exp-prose' }, [renderMathText(essenceText)])
    ];
    if (t.formulaLatex) {
      secBParts.push(
        el('div', { className: 'cslttt-exp-formula-box' }, [renderMathText(t.formulaLatex)])
      );
    }
    if (t.comparison) {
      secBParts.push(
        el('div', { className: 'cslttt-exp-subcall' }, [
          el('strong', { text: 'Phân biệt nhanh: ' }),
          el('span', {}, [renderMathText(t.comparison)])
        ])
      );
    }
    const secB = el('section', { className: 'cslttt-exp-section cslttt-exp-essence' }, secBParts);

    // C. Phân tích từng phương án A / B / C / D (theo đúng thứ tự hiển thị trên màn hình)
    const optExps = Array.isArray(q.distractorExplanations) && q.distractorExplanations.length === q.opts?.length
      ? q.distractorExplanations
      : null;

    const secC = optExps
      ? el('section', { className: 'cslttt-exp-section cslttt-exp-options' }, [
          el('h4', { className: 'cslttt-exp-heading', text: 'Phân tích từng phương án' }),
          el('ul', { className: 'cslttt-exp-opt-list' }, order.map((origIdx, dispIdx) => {
            const dExp = optExps[origIdx];
            const optRight = origIdx === q.ans;
            const optChosenWrong = userAns !== undefined && userAns !== q.ans && origIdx === userAns;
            const itemCls = optRight
              ? 'cslttt-exp-opt is-right'
              : optChosenWrong
                ? 'cslttt-exp-opt is-chosen-wrong'
                : 'cslttt-exp-opt';
            const tagText = optRight
              ? (userAns === q.ans ? 'Đáp án đúng · Bạn đã chọn' : 'Đáp án đúng')
              : optChosenWrong
                ? 'Bạn đã chọn · Chưa đúng'
                : 'Phương án nhiễu';
            return el('li', { className: itemCls }, [
              el('div', { className: 'cslttt-exp-opt-head' }, [
                el('span', { className: 'cslttt-exp-opt-letter', text: letters[dispIdx] }),
                el('span', { className: 'cslttt-exp-opt-tag', text: tagText })
              ]),
              el('p', { className: 'cslttt-exp-opt-body' }, [renderMathText(dExp)])
            ]);
          }))
        ])
      : null;

    // D. Ví dụ minh họa
    const secD = t.example
      ? el('section', { className: 'cslttt-exp-section cslttt-exp-example' }, [
          el('h4', { className: 'cslttt-exp-heading', text: 'Ví dụ minh họa' }),
          el('p', { className: 'cslttt-exp-prose' }, [renderMathText(t.example)])
        ])
      : null;

    // E. Ghi nhớ
    const secE = t.takeaway
      ? el('section', { className: 'cslttt-exp-section cslttt-exp-takeaway' }, [
          el('strong', { text: 'Ghi nhớ cốt lõi: ' }),
          el('span', {}, [renderMathText(t.takeaway)])
        ])
      : null;

    // F. Mở rộng & Nguồn tham chiếu (tách riêng khỏi nội dung giảng dạy chính)
    const srcText = (q.sourceEvidence || [])
      .map((s) => `${s.documentId}: ${s.location}${s.provenance ? ` (${s.provenance})` : ''}`)
      .join(' · ') || 'Tổng hợp từ hệ thống bài giảng KMA';
    const valLabel = VALIDATION_LABELS[q.validationStatus] || q.validationStatus || 'Chưa phân loại';

    const provenanceDetails = el('details', { className: 'cslttt-provenance-details' }, [
      el('summary', { className: 'cslttt-provenance-summary', text: 'Nguồn tham chiếu & Trạng thái kiểm định' }),
      el('div', { className: 'cslttt-provenance-body' }, [
        el('p', { className: 'cslttt-meta-line' }, [
          el('strong', { text: 'Mã câu hỏi & Chuẩn đầu ra: ' }),
          el('span', { text: `${q.stableId || `#${q.id}`} · ${q.cloCode || 'N/A'} · Độ khó: ${q.difficulty || 'tiêu chuẩn'}` })
        ]),
        el('p', { className: 'cslttt-meta-line' }, [
          el('strong', { text: 'Trạng thái kiểm định: ' }),
          el('span', { text: `${valLabel} · ${q.examEligible ? 'Đủ điều kiện đưa vào đề thi' : 'Không đưa vào đề thi chính thức'}` })
        ]),
        el('p', { className: 'cslttt-meta-line' }, [
          el('strong', { text: 'Đối chiếu tài liệu gốc: ' }),
          el('span', { text: srcText })
        ])
      ])
    ]);

    const footerActions = [
      q.unitId
        ? el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: unitObj ? `Mở bài giảng: ${unitObj.title} →` : 'Mở bài học trong Giáo trình →',
            onClick: () => {
              app.navigateTo('learn', { unitId: q.unitId });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          })
        : null,
      provenanceDetails
    ].filter(Boolean);

    const secF = el('footer', { className: 'cslttt-exp-section cslttt-exp-footer' }, footerActions);

    return [secA, secB, secC, secD, secE, secF].filter(Boolean);
  }

  function enhanceAllVisibleExplanations() {
    const main = document.getElementById('mainContent');
    if (!main) return;

    // 1. Tag every rendered question stem with its matched QBank ID BEFORE MathML transforms text
    const stems = main.querySelectorAll('.question-stem');
    for (const stem of stems) {
      const card = stem.closest('.ed-panel, .question-card, article') || stem.parentElement;
      if (!card || card.getAttribute('data-cslttt-qid')) continue;
      const box = card.querySelector('.explanation-box');
      const matched = matchQuestion(card, box);
      if (matched) {
        card.setAttribute('data-cslttt-qid', String(matched.id));
      }
    }

    // 2. Enhance every revealed `.explanation-box` belonging to Practice / Exam questions
    const boxes = main.querySelectorAll('.explanation-box');
    for (const box of boxes) {
      if (box.getAttribute('data-cslttt-enhanced') === '1') continue;
      if (box.closest('.self-check-block')) continue;
      const titleText = box.querySelector('.explanation-title')?.textContent || '';
      if (!titleText.startsWith('Giải thích (Đáp án đúng:')) continue;

      const card = box.closest('[data-cslttt-qid]') || box.closest('.ed-panel, .question-card, article') || box.parentElement;
      const matched = matchQuestion(card, box);
      if (!matched) continue;

      // Map rendered option buttons (supports shuffled Exam options too)
      let userAns;
      let optMapping = null;
      const optBtns = [...(card?.querySelectorAll?.('.options-stack .option-btn') || [])];
      if (optBtns.length === (matched.opts?.length || 0) && optBtns.length > 0) {
        const order = optBtns.map((btn, dispIdx) => {
          const textEl = btn.querySelector('.option-text') || btn;
          const rawOpt = textEl.getAttribute('data-cslttt-raw') || textEl.textContent || '';
          const normBtn = normalizeKey(rawOpt);
          const found = matched.opts.findIndex((o) => normalizeKey(o) === normBtn);
          return found >= 0 ? found : dispIdx;
        });
        const uniqueValid = new Set(order).size === matched.opts.length;
        const pressedDispIdx = optBtns.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
        if (uniqueValid) {
          optMapping = {
            order,
            renderedUserIdx: pressedDispIdx >= 0 ? pressedDispIdx : undefined
          };
          if (pressedDispIdx >= 0) userAns = order[pressedDispIdx];
        } else if (pressedDispIdx >= 0) {
          userAns = pressedDispIdx;
        }
      } else {
        const chosenWrongIdx = [...box.querySelectorAll('.distractor-list li')].findIndex((li) =>
          li.classList.contains('is-chosen-wrong')
        );
        if (chosenWrongIdx >= 0) userAns = chosenWrongIdx;
      }

      const newNodes = buildEnhancedExplanationDom(matched, userAns, optMapping);
      clear(box);
      box.classList.add('cslttt-enhanced-explanation');
      box.setAttribute('data-cslttt-enhanced', '1');
      for (const n of newNodes) {
        box.appendChild(n);
      }
      typesetMathInElement(box);
    }
  }

  return { enhanceAllVisibleExplanations };
}
