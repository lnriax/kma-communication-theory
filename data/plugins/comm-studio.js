/**
 * Course-Level Interactive Learning Studio ('Công thức & Giải bài') for CSLTTT (KMA).
 * Strictly isolated inside courses/co-so-ly-thuyet-truyen-tin/plugins/ (zero Platform Core edits).
 * Uses 100% DOM-safe rendering (zero innerHTML), native MathML via math-typesetter.js,
 * and Fluent Custom Selects.
 */

import { renderMathText, typesetMathInElement } from './math-typesetter.js';

export function mountCommStudio({ app, manifest, studioData, mathSolver, uiHelpers, diagramsPlugin = null }) {
  const { el, clear, createSvgIcon, createCustomSelect } = uiHelpers;
  const ns = manifest?.storage?.namespace || 'edu:course:co-so-ly-thuyet-truyen-tin:v2';
  const STORAGE_KEY = `${ns}:commStudio`;

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        return {
          drillResults: parsed.drillResults && typeof parsed.drillResults === 'object' ? parsed.drillResults : {},
          lastBsc: parsed.lastBsc || null,
          lastCyclic: parsed.lastCyclic || null
        };
      }
    } catch {
      // Recover cleanly
    }
    return { drillResults: {}, lastBsc: null, lastCyclic: null };
  }

  function saveStorage(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota limits
    }
  }

  const studioState = {
    active: false,
    tab: 'formulas',
    formulaChapter: 'all',
    formulaQuery: '',
    activeMethodId: studioData.PROBLEM_TAXONOMY?.[0]?.id || '',
    calcTool: 'cyclic',
    bscInputs: { pA1: '0.5', pCorrect: '0.9', vk: '1000', unit: 'bit' },
    huffInputs: { probsText: '1/2, 1/4, 1/8, 1/32, 1/32, 1/32, 1/64, 1/64', radix: '2', upperBit: '1' },
    cyclicInputs: { n: '7', msgBits: '010', gPoly: '1 + x^2 + x^3 + x^4', recvBits: '1011000', convention: 'kma_lsb_left' },
    drillChapter: 'all',
    drillDrafts: {},
    drillShowHint: {},
    persisted: loadStorage()
  };

  function mathSpan(text, className = '') {
    const span = el('span', className ? { className } : {});
    span.appendChild(renderMathText(String(text ?? '')));
    return span;
  }

  function polyToLatex(polyStr) {
    return String(polyStr || '').replace(/\^(\d+)/g, '^{$1}').replace(/\*/g, '\\cdot ');
  }

  function getNavButtons() {
    return [
      document.getElementById('navCommStudioBtn'),
      document.getElementById('mobNavCommStudioBtn')
    ].filter(Boolean);
  }

  function syncNavChrome() {
    const isExam = document.body.classList.contains('is-exam-active');
    if (isExam && studioState.active) {
      studioState.active = false;
    }
    for (const btn of getNavButtons()) {
      btn.classList.toggle('is-active', studioState.active);
      if (studioState.active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    }
    if (studioState.active) {
      document.querySelectorAll('[data-dest]').forEach((b) => {
        b.classList.remove('is-active');
        b.removeAttribute('aria-current');
      });
    }
  }

  function openUnitInCourse(unitId) {
    studioState.active = false;
    syncNavChrome();
    app.navigateTo('learn', { unitId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function injectCourseEnhancements() {
    if (studioState.active) return;

    // 1. Exam setup transparency note & blueprint honesty banner
    if (app.state?.dest === 'exam' && app.state?.practiceSubView === 'hub' && app.state?.examTab === 'setup') {
      const body = document.getElementById('examSpaceBody');
      if (body && !body.querySelector('.cslttt-exam-note')) {
        body.appendChild(
          el('div', { className: 'ed-panel ed-panel-spaced cslttt-exam-note' }, [
            el('h4', { className: 'ed-h4', text: 'Lưu ý Minh bạch Ma trận Đề thi Thực nghiệm (60 phút · 40 câu)' }),
            el('p', {
              className: 'ed-muted',
              text: 'Cấu trúc 40 câu / 60 phút được tổng hợp thực nghiệm từ Đề mẫu 801 (src-0017) và Đề KTHP 2021–2022. Do bộ môn chưa công bố file ma trận trọng số chính thức trong corpus, các mức phân bổ CLO1–CLO3 được gắn nhãn đề xuất thực nghiệm; 6 câu lỗi nguồn/mập mờ thuật ngữ được cô lập (không đưa vào đề thi).'
            })
          ])
        );
      }
    }

    // 2. Overview quick shortcut button to Comm Studio
    if (app.state?.dest === 'overview') {
      const bentoQuick = document.querySelector('#mainContent .bento-tile.bento-quick');
      if (bentoQuick && !bentoQuick.querySelector('.cslttt-overview-studio-btn')) {
        const refBtn = [...bentoQuick.querySelectorAll('button')].find((b) => /Flashcards|Thi thử|Luyện/i.test(b.textContent));
        const actionsWrap = refBtn?.parentElement;
        if (actionsWrap) {
          actionsWrap.appendChild(
            el('button', {
              type: 'button',
              className: 'btn btn-sm cslttt-overview-studio-btn',
              text: 'Công thức & Máy tính',
              onClick: () => openStudio('calculators')
            })
          );
        }
      }
    }

    // 3. Inject technical SVG diagram matching active Learning Unit inside Learn view
    if (app.state?.dest === 'learn' && diagramsPlugin?.createDiagramElement) {
      const unitDiagrams = {
        'lu-cslttt-01': 'comm-system-5blocks',
        'lu-cslttt-03': 'bsc-dmc-channel',
        'lu-cslttt-06': 'huffman-tree-8',
        'lu-cslttt-08': 'cyclic-shift-register',
        'lu-cslttt-09': 'fourier-hilbert-analytic',
        'lu-cslttt-10': 'fourier-hilbert-analytic'
      };
      const unitId = app.state?.activeUnitId;
      const diagKey = unitDiagrams[unitId];
      const article = document.querySelector('#mainContent .learn-reader, #mainContent article');
      if (diagKey && article && !article.querySelector(`[data-diagram-key="${diagKey}"]`)) {
        const svgEl = diagramsPlugin.createDiagramElement(diagKey);
        if (svgEl) {
          const card = el('section', {
            className: 'ed-panel cslttt-diagram-card',
            'data-diagram-key': diagKey
          }, [
            el('div', { className: 'cslttt-diagram-head' }, [
              el('span', { className: 'badge badge-accent', text: 'Sơ đồ trực quan kỹ thuật' }),
              el('h3', {
                className: 'ed-h4',
                text: (diagramsPlugin.diagramLabels || diagramsPlugin.DIAGRAM_LABELS || {})[diagKey] || diagKey
              })
            ]),
            el('div', { className: 'cslttt-diagram-scroll' }, [svgEl])
          ]);
          const anchorSection = article.querySelector('#sec-intuition') || article.querySelector('.theory-section, section, .ed-panel');
          if (anchorSection) anchorSection.after(card);
          else article.appendChild(card);
        }
      }
    }
  }

  function renderFormulasTab(stage) {
    const chOpts = [
      { value: 'all', label: 'Tất cả 4 Chương' },
      { value: 'C1', label: 'Chương 1 — Tổng quan & Nhiễu' },
      { value: 'C2', label: 'Chương 2 — Thông tin, DMC & Shannon–Hartley' },
      { value: 'C3', label: 'Chương 3 — Kraft, Huffman, Hamming & Cyclic' },
      { value: 'C4', label: 'Chương 4 — Fourier, QTNN, Hilbert & Kotelnikov' }
    ];

    const selectWrap = createCustomSelect({
      options: chOpts,
      value: studioState.formulaChapter,
      ariaLabel: 'Lọc công thức theo chương',
      onChange: (val) => {
        studioState.formulaChapter = val;
        renderStudio();
      }
    });

    const searchInput = el('input', {
      type: 'search',
      className: 'input cslttt-search-input',
      value: studioState.formulaQuery,
      placeholder: 'Tìm tên công thức, ký hiệu (vd: H(A), R(τ), Cyclic, Hilbert)...',
      'aria-label': 'Tìm kiếm công thức',
      onInput: (e) => {
        studioState.formulaQuery = e.target.value;
        renderFormulaList();
      }
    });

    stage.appendChild(
      el('div', { className: 'ed-panel cslttt-toolbar' }, [
        el('div', { className: 'cslttt-toolbar-col' }, [selectWrap]),
        el('div', { className: 'cslttt-toolbar-col cslttt-toolbar-grow' }, [searchInput])
      ])
    );

    const listWrap = el('div', { className: 'cslttt-formula-grid', id: 'csltttFormulaList' });
    stage.appendChild(listWrap);

    function renderFormulaList() {
      clear(listWrap);
      const q = studioState.formulaQuery.trim().toLowerCase();
      const filtered = (studioData.FORMULA_CATALOG || []).filter((f) => {
        if (studioState.formulaChapter !== 'all' && f.chapterId !== studioState.formulaChapter) return false;
        if (!q) return true;
        const hay = `${f.id} ${f.name} ${f.expression} ${f.expressionLatex || ''} ${f.intuition || ''} ${f.conditions} ${f.example}`.toLowerCase();
        return hay.includes(q);
      });

      if (!filtered.length) {
        listWrap.appendChild(
          el('div', { className: 'ed-panel' }, [
            el('p', { className: 'ed-muted', text: 'Không có công thức khớp với bộ lọc hiện tại.' })
          ])
        );
        return;
      }

      for (const f of filtered) {
        const exprSource = f.expressionLatex || `\\[${f.expression}\\]`;
        listWrap.appendChild(
          el('article', { className: 'ed-panel cslttt-formula-card' }, [
            el('div', { className: 'cslttt-formula-top' }, [
              el('span', { className: 'badge badge-accent', text: `${f.id} · ${f.chapterId}` }),
              el('span', {
                className: 'badge',
                text: f.verificationStatus === 'official_source' ? 'Nguồn slide KMA' : 'Đã kiểm chứng toán học'
              })
            ]),
            el('h3', { className: 'ed-h4 cslttt-formula-title', text: f.name }),
            el('div', { className: 'cslttt-math-box', tabindex: '0', 'aria-label': `Công thức ${f.name}` }, [
              renderMathText(exprSource)
            ]),
            f.intuition
              ? el('p', { className: 'cslttt-meta-line cslttt-intuition-line' }, [
                  el('strong', { text: 'Trực giác ý nghĩa: ' }),
                  mathSpan(f.intuition)
                ])
              : null,
            el('div', { className: 'cslttt-meta-block' }, [
              el('strong', { text: 'Ký hiệu biến số: ' }),
              el('ul', { className: 'cslttt-symbol-list' }, (f.symbols || []).map((s) =>
                el('li', {}, [
                  el('strong', { className: 'cslttt-sym-token' }, [renderMathText(s.sym)]),
                  el('span', { text: ' — ' }),
                  mathSpan(s.desc)
                ])
              ))
            ]),
            el('p', { className: 'cslttt-meta-line' }, [
              el('strong', { text: 'Điều kiện áp dụng: ' }),
              mathSpan(f.conditions)
            ]),
            el('p', { className: 'cslttt-meta-line' }, [
              el('strong', { text: 'Đơn vị: ' }),
              mathSpan(f.unit)
            ]),
            el('p', { className: 'cslttt-meta-line' }, [
              el('strong', { text: 'Ví dụ sử dụng: ' }),
              mathSpan(f.example)
            ]),
            el('div', { className: 'cslttt-card-footer' }, [
              el('span', {
                className: 'ed-citation',
                text: (f.sources || []).map((s) => `${s.documentId}: ${s.location}`).join(' · ')
              }),
              el('button', {
                type: 'button',
                className: 'btn btn-sm btn-secondary',
                text: 'Mở bài học',
                onClick: () => openUnitInCourse(f.unitId)
              })
            ])
          ].filter(Boolean))
        );
      }
      typesetMathInElement(listWrap);
    }

    renderFormulaList();
  }

  function renderNotationTab(stage) {
    stage.appendChild(
      el('div', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h3', text: 'Quản trị Quy ước Ký hiệu & Đính chính Lỗi Nguồn' }),
        el('p', {
          className: 'ed-muted',
          text: 'Môn Cơ sở Lý thuyết Truyền tin có nhiều quy ước nhạy cảm (thứ tự bit đa thức Cyclic KMA vs sách ngoài, thuật ngữ I(aᵢ/bⱼ) bị gõ nhầm ở đề cũ 2021–2022, nhánh Huffman 1/0). Bảng dưới đây khóa chặt quy ước chuẩn khi giải bài thi KMA.'
        })
      ])
    );

    for (const item of studioData.NOTATION_CONVENTIONS || []) {
      stage.appendChild(
        el('article', { className: 'ed-panel cslttt-notation-card' }, [
          el('h3', { className: 'ed-h4' }, [renderMathText(item.title)]),
          el('div', { className: 'cslttt-two-col' }, [
            el('div', { className: 'cslttt-subbox' }, [
              el('span', { className: 'badge badge-accent', text: 'Quy ước chuẩn KMA' }),
              el('p', { className: 'cslttt-preline' }, [renderMathText(item.kmaConvention)])
            ]),
            el('div', { className: 'cslttt-subbox' }, [
              el('span', { className: 'badge', text: 'Quy ước khác / Lỗi nguồn cần tránh' }),
              el('p', { className: 'cslttt-preline' }, [renderMathText(item.alternativeConvention)])
            ])
          ]),
          el('p', { className: 'cslttt-meta-line' }, [
            el('strong', { text: 'Quy tắc quy đổi / Xử lý: ' }),
            mathSpan(item.conversionRule)
          ]),
          el('p', { className: 'cslttt-meta-line' }, [
            el('strong', { text: 'Ví dụ ảnh hưởng kết quả: ' }),
            mathSpan(item.impactExample)
          ]),
          el('p', {
            className: 'ed-citation',
            text: 'Nguồn: ' + (item.sources || []).map((s) => `${s.documentId} (${s.location})`).join(' · ')
          })
        ])
      );
    }
    typesetMathInElement(stage);
  }

  function renderMethodsTab(stage) {
    const families = studioData.PROBLEM_TAXONOMY || [];
    const active = families.find((p) => p.id === studioState.activeMethodId) || families[0];

    const selectorWrap = el('div', { className: 'cslttt-method-pills', role: 'tablist', 'aria-label': '9 dạng bài tập chuẩn' },
      families.map((fam) =>
        el('button', {
          type: 'button',
          role: 'tab',
          className: `btn btn-sm ${fam.id === active?.id ? 'btn-primary' : 'btn-secondary'}`,
          'aria-selected': fam.id === active?.id ? 'true' : 'false',
          text: fam.title.split(':')[0],
          onClick: () => {
            studioState.activeMethodId = fam.id;
            renderStudio();
          }
        })
      )
    );
    stage.appendChild(selectorWrap);

    if (!active) return;

    const p = active.standardProcedure;
    const stepsRows = [
      ['1. Nhận diện dạng bài', p.recognize],
      ['2. Xác định dữ kiện', p.givens],
      ['3. Xác định yêu cầu', p.target],
      ['4. Chọn công thức', p.formula],
      ['5. Kiểm tra điều kiện', p.conditions],
      ['6. Đổi đơn vị / Biến đổi', p.transform],
      ['7. Thực hiện từng bước', p.steps],
      ['8. Kiểm chứng kết quả', p.verify],
      ['9. Kết luận chuẩn', p.conclude],
      ['10. Lỗi sai thường gặp', p.commonMistakes]
    ];

    stage.appendChild(
      el('article', { className: 'ed-panel' }, [
        el('div', { className: 'cslttt-formula-top' }, [
          el('span', { className: 'badge badge-accent', text: active.chapterId }),
          el('span', { className: 'badge', text: active.frequencyBadge })
        ]),
        el('h2', { className: 'ed-h3', text: active.title }),
        el('div', { className: 'cslttt-table-scroll' }, [
          el('table', { className: 'cslttt-step-table' }, [
            el('thead', {}, [
              el('tr', {}, [
                el('th', { text: 'Bước quy trình chuẩn' }),
                el('th', { text: 'Hướng dẫn thực hiện chi tiết' })
              ])
            ]),
            el('tbody', {}, stepsRows.map(([k, v]) =>
              el('tr', {}, [
                el('th', { scope: 'row', text: k }),
                el('td', {}, [renderMathText(v)])
              ])
            ))
          ])
        ]),
        el('div', { className: 'cslttt-example-box' }, [
          el('h3', { className: 'ed-h4', text: 'Ví dụ minh họa từng bước' }),
          el('p', { className: 'cslttt-meta-line' }, [
            el('strong', { text: 'Đề bài: ' }),
            mathSpan(active.workedExample?.problem || '')
          ]),
          el('p', { className: 'cslttt-meta-line' }, [
            el('strong', { text: 'Lời giải chuẩn: ' }),
            mathSpan(active.workedExample?.solution || '')
          ])
        ]),
        el('div', { className: 'cslttt-card-footer' }, [
          el('span', { className: 'ed-citation', text: `Công thức liên quan: ${(active.relatedFormulaIds || []).join(', ')}` }),
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: 'Xem lý thuyết gốc',
            onClick: () => openUnitInCourse(active.unitId)
          })
        ])
      ])
    );
    typesetMathInElement(stage);
  }

  function renderCalculatorsTab(stage) {
    const tools = [
      ['cyclic', 'Mã Cyclic (n, k) & Chia dịch vòng'],
      ['huffman', 'Cây mã Huffman 2-phân & m-phân'],
      ['bsc', 'Kênh BSC & Entropy nguồn']
    ];
    stage.appendChild(
      el('div', { className: 'cslttt-method-pills' }, tools.map(([k, label]) =>
        el('button', {
          type: 'button',
          className: `btn btn-sm ${studioState.calcTool === k ? 'btn-primary' : 'btn-secondary'}`,
          text: label,
          onClick: () => {
            studioState.calcTool = k;
            renderStudio();
          }
        })
      ))
    );

    if (studioState.calcTool === 'cyclic') {
      renderCyclicCalculator(stage);
    } else if (studioState.calcTool === 'huffman') {
      renderHuffmanCalculator(stage);
    } else {
      renderBscCalculator(stage);
    }
  }

  function renderCyclicCalculator(stage) {
    const resultBox = el('div', { className: 'cslttt-calc-output', id: 'csltttCyclicResult' });

    const convSelect = createCustomSelect({
      options: [
        { value: 'kma_lsb_left', label: 'KMA LSB-left [r | m]' },
        { value: 'msb_left', label: 'MSB-left [m | r]' }
      ],
      value: studioState.cyclicInputs.convention,
      ariaLabel: 'Chọn quy ước chiều bit Mã Cyclic',
      onChange: (v) => {
        studioState.cyclicInputs.convention = v;
        compute();
      }
    });

    const nInput = el('input', {
      type: 'number',
      min: '4',
      max: '15',
      className: 'input',
      value: studioState.cyclicInputs.n,
      'aria-label': 'Độ dài từ mã n',
      onInput: (e) => { studioState.cyclicInputs.n = e.target.value; }
    });
    const gInput = el('input', {
      type: 'text',
      className: 'input',
      value: studioState.cyclicInputs.gPoly,
      'aria-label': 'Đa thức sinh g(x)',
      onInput: (e) => { studioState.cyclicInputs.gPoly = e.target.value; }
    });
    const mInput = el('input', {
      type: 'text',
      className: 'input',
      value: studioState.cyclicInputs.msgBits,
      'aria-label': 'Chuỗi thông tin cần mã hóa',
      onInput: (e) => { studioState.cyclicInputs.msgBits = e.target.value; }
    });
    const vInput = el('input', {
      type: 'text',
      className: 'input',
      value: studioState.cyclicInputs.recvBits,
      'aria-label': 'Chuỗi thu cần kiểm tra và sửa 1 lỗi',
      onInput: (e) => { studioState.cyclicInputs.recvBits = e.target.value; }
    });

    function compute() {
      clear(resultBox);
      try {
        const nVal = Number(studioState.cyclicInputs.n);
        const conv = studioState.cyclicInputs.convention;
        const enc = mathSolver.cyclicEncodeSystematic(studioState.cyclicInputs.msgBits, studioState.cyclicInputs.gPoly, nVal, { convention: conv });
        const gMat = mathSolver.cyclicGeneratorMatrix(studioState.cyclicInputs.gPoly, nVal, enc.k, { convention: conv });

        const rows = [
          el('h4', { className: 'ed-h4', text: `1. Mã hóa Hệ thống (${enc.n}, ${enc.k}) · Quy ước: ${conv === 'kma_lsb_left' ? 'KMA LSB-left [r|m]' : 'MSB-left [m|r]'}` }),
          el('p', { className: 'cslttt-meta-line' }, [
            renderMathText(`• Đa thức tin: \\(M(x) = ${polyToLatex(enc.mPoly)}\\); nhân dịch: \\(x^{${enc.r}}M(x) = ${polyToLatex(enc.shiftedPoly)}\\)`)
          ]),
          el('p', { className: 'cslttt-meta-line' }, [
            renderMathText(`• Chia \\(g(x)\\): thương \\(Q(x) = ${polyToLatex(enc.quotientPoly)}\\), phần dư \\(R(x) = ${polyToLatex(enc.remainderPoly)}\\) (bit kiểm tra `),
            el('code', { text: enc.remainderBits }),
            el('span', { text: ')' })
          ]),
          el('div', { className: 'cslttt-math-box' }, [
            el('div', { className: 'cslttt-meta-line' }, [
              el('strong', { text: 'Từ mã hệ thống C: ' }),
              el('code', { className: 'cslttt-bit-output', text: enc.codewordBits })
            ]),
            renderMathText(`\\[C(x) = R(x) + x^{${enc.r}}M(x) = ${polyToLatex(enc.codewordPoly)}\\]`)
          ]),
          el('p', { className: 'cslttt-meta-line' }, [
            renderMathText(`• Ma trận sinh \\(G\\) (${enc.k}×${enc.n}): `),
            ...gMat.flatMap((row, idx) => [
              idx > 0 ? document.createTextNode(' ; ') : null,
              el('code', { text: row.join('') })
            ]).filter(Boolean)
          ])
        ];

        const recv = studioState.cyclicInputs.recvBits.trim();
        if (recv.length === nVal && /^[01]+$/.test(recv)) {
          const dec = mathSolver.cyclicDecodeSingleError(recv, studioState.cyclicInputs.gPoly, nVal, { convention: conv, t: 1 });
          rows.push(el('h4', { className: 'ed-h4 cslttt-section-gap' }, [
            document.createTextNode('2. Giải mã Chia dịch vòng cho tổ hợp thu '),
            renderMathText('\\(v =\\)'),
            document.createTextNode(' '),
            el('code', { text: recv })
          ]));
          if (!dec.hasError) {
            rows.push(el('p', { className: 'badge badge-accent' }, [
              renderMathText('\\(S(x) = v(x) \\bmod g(x) = 0\\) — Tổ hợp thu là từ mã hợp lệ!')
            ]));
          } else if (dec.valid) {
            rows.push(el('p', { className: 'cslttt-meta-line' }, [
              renderMathText(`• Số bước dịch vòng phải: \\(j = ${dec.shifts}\\)  |  Vector lỗi: `),
              el('code', { text: dec.errorBits }),
              document.createTextNode(' '),
              renderMathText(`(\\(e(x) = ${polyToLatex(dec.errorPoly)}\\))`)
            ]));
            rows.push(el('div', { className: 'cslttt-math-box' }, [
              el('strong', { text: 'Từ mã khôi phục đúng: ' }),
              el('code', { className: 'cslttt-bit-output', text: dec.correctedBits })
            ]));
            rows.push(
              el('div', { className: 'cslttt-table-scroll' }, [
                el('table', { className: 'cslttt-step-table' }, [
                  el('thead', {}, [
                    el('tr', {}, [
                      el('th', { text: 'Bước dịch j' }),
                      el('th', { text: 'Vector v_j' }),
                      el('th', { text: 'Phần dư r_j(x)' }),
                      el('th', { text: 'Trọng số W(r_j)' })
                    ])
                  ]),
                  el('tbody', {}, dec.steps.map((s) =>
                    el('tr', {}, [
                      el('td', { text: String(s.shift) }),
                      el('td', {}, [el('code', { text: s.shiftedBits })]),
                      el('td', {}, [renderMathText(`\\(${polyToLatex(s.remainderPoly)}\\)`)]),
                      el('td', {}, [renderMathText(`\\(${s.remainderWeight}\\)` + (s.remainderWeight <= 1 ? ' (\\(\\le t \\Rightarrow\\) Dừng)' : ''))])
                    ])
                  ))
                ])
              ])
            );
          } else {
            rows.push(el('p', { className: 'ed-muted', text: 'Không khử được hết lỗi với giả thiết t = 1 (có ≥ 2 lỗi trên từ thu).' }));
          }
        }

        rows.forEach((r) => resultBox.appendChild(r));
        typesetMathInElement(resultBox);
      } catch (err) {
        resultBox.appendChild(el('p', { className: 'ed-muted', text: `Lỗi nhập liệu: ${err.message}` }));
      }
    }

    stage.appendChild(
      el('div', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h3', text: 'Máy tính Kiểm chứng Mã Cyclic (n, k) & Thuật toán Chia dịch vòng' }),
        el('div', { className: 'cslttt-form-grid' }, [
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Quy ước bit' }), convSelect]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Độ dài n (4..15)' }), nInput]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Đa thức sinh g(x) (vd: 1+x+x^3 hoặc 1101)' }), gInput]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Chuỗi tin u (dài k = n − deg(g))' }), mInput]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Tổ hợp thu v kiểm tra lỗi (dài n)' }), vInput])
        ]),
        el('div', { className: 'cslttt-btn-row' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Tính & Kiểm chứng Cyclic', onClick: compute }),
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: 'Nạp Đề mẫu Q20 (7,3)',
            onClick: () => {
              studioState.cyclicInputs = { n: '7', msgBits: '010', gPoly: '1 + x^2 + x^3 + x^4', recvBits: '1110010', convention: 'kma_lsb_left' };
              nInput.value = '7'; gInput.value = '1 + x^2 + x^3 + x^4'; mInput.value = '010'; vInput.value = '1110010';
              compute();
            }
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: 'Nạp Chia dịch vòng (7,4)',
            onClick: () => {
              studioState.cyclicInputs = { n: '7', msgBits: '1010', gPoly: '1 + x + x^3', recvBits: '1011000', convention: 'kma_lsb_left' };
              nInput.value = '7'; gInput.value = '1 + x + x^3'; mInput.value = '1010'; vInput.value = '1011000';
              compute();
            }
          })
        ]),
        resultBox
      ])
    );

    compute();
  }

  function renderHuffmanCalculator(stage) {
    const resultBox = el('div', { className: 'cslttt-calc-output', id: 'csltttHuffmanResult' });
    const probsInput = el('input', {
      type: 'text',
      className: 'input',
      value: studioState.huffInputs.probsText,
      'aria-label': 'Danh sách xác suất phân tách bằng dấu phẩy',
      onInput: (e) => { studioState.huffInputs.probsText = e.target.value; }
    });
    const radixInput = el('input', {
      type: 'number',
      min: '2',
      max: '6',
      className: 'input',
      value: studioState.huffInputs.radix,
      'aria-label': 'Cơ số bảng chữ cái mã m',
      onInput: (e) => { studioState.huffInputs.radix = e.target.value; }
    });

    function parseFractionOrFloat(tok) {
      const s = tok.trim().replace(',', '.');
      if (s.includes('/')) {
        const [a, b] = s.split('/').map(Number);
        return b ? a / b : NaN;
      }
      return Number(s);
    }

    function compute() {
      clear(resultBox);
      try {
        const probs = studioState.huffInputs.probsText.split(',').map(parseFractionOrFloat).filter((v) => !Number.isNaN(v));
        const radix = Math.max(2, Math.min(6, Number(studioState.huffInputs.radix) || 2));
        const sum = probs.reduce((a, b) => a + b, 0);
        if (Math.abs(sum - 1) > 1e-4) {
          throw new Error(`Tổng xác suất phải bằng 1 (hiện tại = ${sum.toFixed(5)})`);
        }
        const syms = probs.map((_, i) => `a${i + 1}`);
        const res = mathSolver.buildHuffman(syms, probs, {
          radix,
          branchLabels: radix === 2 ? ['1', '0'] : Array.from({ length: radix }, (_, i) => String(i))
        });

        resultBox.appendChild(el('h4', {
          className: 'ed-h4',
          text: `Kết quả Huffman cơ số m = ${radix} (${radix === 2 ? 'Nhánh trên=1, dưới=0 chuẩn KMA' : 'Chêm tin giả tự động nếu cần'})`
        }));
        resultBox.appendChild(
          el('div', { className: 'cslttt-math-box' }, [
            renderMathText(
              `\\[H(A) = ${res.entropyBit.toFixed(4)}\\text{ bit/tin}, \\quad H_{${radix}}(A) = ${res.entropyBaseM.toFixed(4)}, \\quad \\bar{L} = ${res.avgLength.toFixed(5)}, \\quad \\eta = \\frac{H_{${radix}}(A)}{\\bar{L}} = ${(res.efficiency * 100).toFixed(2)}\\%, \\quad D_{\\text{mã}} = ${(res.redundancy * 100).toFixed(2)}\\%\\]`
            )
          ])
        );
        resultBox.appendChild(
          el('div', { className: 'cslttt-table-scroll' }, [
            el('table', { className: 'cslttt-step-table' }, [
              el('thead', {}, [
                el('tr', {}, [
                  el('th', { text: 'Tin nguồn' }),
                  el('th', { text: 'Xác suất p(aᵢ)' }),
                  el('th', { text: 'Từ mã' }),
                  el('th', { text: 'Độ dài lᵢ' })
                ])
              ]),
              el('tbody', {}, syms.map((sym, idx) =>
                el('tr', {}, [
                  el('td', {}, [renderMathText(`\\(a_{${idx + 1}}\\)`)]),
                  el('td', { text: probs[idx].toFixed(5) }),
                  el('td', {}, [el('code', { text: res.codes[sym] })]),
                  el('td', { text: String(res.codes[sym].length) })
                ])
              ))
            ])
          ])
        );
        typesetMathInElement(resultBox);
      } catch (err) {
        resultBox.appendChild(el('p', { className: 'ed-muted', text: `Lỗi: ${err.message}` }));
      }
    }

    stage.appendChild(
      el('div', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h3', text: 'Máy tính Lập cây mã Huffman (2-phân & m-phân)' }),
        el('div', { className: 'cslttt-form-grid' }, [
          el('label', { className: 'cslttt-field cslttt-field-wide' }, [el('span', { text: 'Phân bố xác suất (phân cách dấu phẩy, hỗ trợ phân số 1/64)' }), probsInput]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Cơ số m (2..6)' }), radixInput])
        ]),
        el('div', { className: 'cslttt-btn-row' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Dựng cây Huffman', onClick: compute }),
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: 'Nạp Đề mẫu Q38 (8 tin)',
            onClick: () => {
              studioState.huffInputs = { probsText: '1/2, 1/4, 1/8, 1/32, 1/32, 1/32, 1/64, 1/64', radix: '2', upperBit: '1' };
              probsInput.value = studioState.huffInputs.probsText; radixInput.value = '2';
              compute();
            }
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-sm btn-secondary',
            text: 'Nạp Tam phân 6 tin',
            onClick: () => {
              studioState.huffInputs = { probsText: '0.3, 0.25, 0.2, 0.12, 0.08, 0.05', radix: '3', upperBit: '1' };
              probsInput.value = studioState.huffInputs.probsText; radixInput.value = '3';
              compute();
            }
          })
        ]),
        resultBox
      ])
    );

    compute();
  }

  function renderBscCalculator(stage) {
    const resultBox = el('div', { className: 'cslttt-calc-output', id: 'csltttBscResult' });
    const pA1Input = el('input', {
      type: 'number', step: '0.05', min: '0.01', max: '0.99', className: 'input',
      value: studioState.bscInputs.pA1,
      'aria-label': 'Xác suất đầu vào p(a1)',
      onInput: (e) => { studioState.bscInputs.pA1 = e.target.value; }
    });
    const pCorrInput = el('input', {
      type: 'number', step: '0.05', min: '0.01', max: '0.9999', className: 'input',
      value: studioState.bscInputs.pCorrect,
      'aria-label': 'Xác suất truyền đúng p_đ',
      onInput: (e) => { studioState.bscInputs.pCorrect = e.target.value; }
    });
    const vkInput = el('input', {
      type: 'number', step: '100', min: '1', className: 'input',
      value: studioState.bscInputs.vk,
      'aria-label': 'Tốc độ truyền ký hiệu n0 (baud)',
      onInput: (e) => { studioState.bscInputs.vk = e.target.value; }
    });

    function compute() {
      clear(resultBox);
      try {
        const pA1 = Number(studioState.bscInputs.pA1);
        const pCorrect = Number(studioState.bscInputs.pCorrect);
        const vk = Number(studioState.bscInputs.vk) || 1;
        const r = mathSolver.solveBSC(pA1, pCorrect, 'bit', vk);
        resultBox.appendChild(el('h4', {
          className: 'ed-h4'
        }, [renderMathText(`Kênh BSC với \\(p(a_1) = ${pA1}\\), \\(p_{\\text{đ}} = ${pCorrect}\\), \\(r_k = ${vk}\\text{ dấu/s}\\)` )]));
        resultBox.appendChild(
          el('div', { className: 'cslttt-math-box' }, [
            renderMathText(
              `\\[H(A) = ${r.H_A.toFixed(4)}\\text{ bit}, \\quad H(B) = ${r.H_B.toFixed(4)}\\text{ bit}, \\quad H(A,B) = ${r.H_AB.toFixed(4)}\\text{ bit}\\]`
            ),
            renderMathText(
              `\\[H(A\\mid B) = ${r.H_A_given_B.toFixed(4)}\\text{ bit}, \\quad H(B\\mid A) = H_2(p_{\\text{đ}}) = ${r.H_B_given_A.toFixed(4)}\\text{ bit}, \\quad I(A;B) = ${r.I_AB.toFixed(4)}\\text{ bit/dấu}\\]`
            ),
            renderMathText(
              `\\[C_s = 1 - H_2(p_{\\text{đ}}) = ${r.capacityPerSymbol.toFixed(4)}\\text{ bit/dấu}, \\qquad C' = r_k \\cdot C_s = ${r.capacityRate.toFixed(1)}\\text{ bps}\\]`
            )
          ])
        );
        typesetMathInElement(resultBox);
      } catch (err) {
        resultBox.appendChild(el('p', { className: 'ed-muted', text: `Lỗi nhập liệu: ${err.message}` }));
      }
    }

    stage.appendChild(
      el('div', { className: 'ed-panel' }, [
        el('h2', { className: 'ed-h3', text: 'Máy tính Kênh Nhị phân Đối xứng BSC & Entropy' }),
        el('div', { className: 'cslttt-form-grid' }, [
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'p(a₁) ∈ (0, 1)' }), pA1Input]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Xác suất truyền đúng p_đ = 1 − p_s' }), pCorrInput]),
          el('label', { className: 'cslttt-field' }, [el('span', { text: 'Tốc độ truyền r_k (dấu/s)' }), vkInput])
        ]),
        el('div', { className: 'cslttt-btn-row' }, [
          el('button', { type: 'button', className: 'btn btn-primary', text: 'Tính thông số kênh BSC', onClick: compute })
        ]),
        resultBox
      ])
    );

    compute();
  }

  function renderDrillsTab(stage) {
    const chOpts = [
      { value: 'all', label: 'Tất cả 15 bài tập điền khuyết' },
      { value: 'C2', label: 'Chương 2 — Tự tin, Entropy, BSC & Shannon–Hartley' },
      { value: 'C3', label: 'Chương 3 — Kraft, Huffman, Hamming & Cyclic' },
      { value: 'C4', label: 'Chương 4 — QTNN R(τ) & Kotelnikov' }
    ];

    const drills = (studioData.CALC_DRILLS || []).filter((d) =>
      studioState.drillChapter === 'all' || d.chapterId === studioState.drillChapter
    );
    const totalCount = (studioData.CALC_DRILLS || []).length;
    const passedCount = Object.values(studioState.persisted.drillResults || {}).filter((r) => r?.correct).length;

    stage.appendChild(
      el('div', { className: 'ed-panel cslttt-toolbar' }, [
        el('div', { className: 'cslttt-toolbar-col' }, [
          createCustomSelect({
            options: chOpts,
            value: studioState.drillChapter,
            ariaLabel: 'Lọc bài tập điền khuyết theo chương',
            onChange: (val) => {
              studioState.drillChapter = val;
              renderStudio();
            }
          })
        ]),
        el('div', { className: 'cslttt-toolbar-grow' }, [
          el('span', {
            className: 'badge badge-accent',
            text: `Đã hoàn thành đúng: ${passedCount}/${totalCount} bài điền khuyết`
          })
        ])
      ])
    );

    function checkDrillAnswer(drill, rawVal) {
      const val = String(rawVal || '').trim().replace(/\s+/g, '');
      if (!val) return false;
      if (drill.type === 'binary') {
        const accepted = (drill.acceptableAnswers || [drill.answer]).map((a) => String(a).trim());
        return accepted.includes(val);
      }
      const norm = val.replace(',', '.').replace('%', '');
      const num = Number(norm);
      if (Number.isFinite(num) && Number.isFinite(Number(drill.answer))) {
        const tol = drill.tolerance ?? 1e-3;
        if (Math.abs(num - Number(drill.answer)) <= tol) return true;
      }
      return (drill.acceptableAnswers || []).some((a) => a.toLowerCase() === val.toLowerCase());
    }

    for (const d of drills) {
      const saved = studioState.persisted.drillResults[d.id];
      const currentDraft = studioState.drillDrafts[d.id] ?? saved?.lastInput ?? '';
      const input = el('input', {
        type: 'text',
        className: 'input cslttt-drill-input',
        value: currentDraft,
        placeholder: d.type === 'binary' ? 'Nhập chuỗi bit (vd: 1110010)...' : `Nhập số${d.unitLabel ? ` (${d.unitLabel})` : ''}...`,
        'aria-label': `Đáp án cho ${d.id}`,
        onInput: (e) => { studioState.drillDrafts[d.id] = e.target.value; }
      });

      const showHint = Boolean(studioState.drillShowHint[d.id]);

      stage.appendChild(
        el('article', { className: 'ed-panel cslttt-drill-card', id: `card-${d.id}` }, [
          el('div', { className: 'cslttt-formula-top' }, [
            el('span', { className: 'badge badge-accent', text: `${d.id} · ${d.chapterId} · ${d.type === 'binary' ? 'Điền chuỗi bit' : 'Điền giá trị số'}` }),
            saved ? el('span', {
              className: `badge ${saved.correct ? 'badge-accent' : ''}`,
              text: saved.correct ? 'Chính xác ✓' : 'Chưa đúng — xem gợi ý'
            }) : el('span', { className: 'badge', text: d.sourceRef })
          ]),
          el('p', { className: 'cslttt-drill-prompt' }, [renderMathText(d.prompt)]),
          el('div', { className: 'cslttt-drill-controls' }, [
            input,
            d.unitLabel ? el('span', { className: 'ed-muted', text: d.unitLabel }) : null,
            el('button', {
              type: 'button',
              className: 'btn btn-primary btn-sm',
              text: 'Kiểm tra',
              onClick: () => {
                const raw = input.value;
                const ok = checkDrillAnswer(d, raw);
                studioState.persisted.drillResults[d.id] = { correct: ok, lastInput: raw };
                saveStorage(studioState.persisted);
                renderStudio();
              }
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-ghost btn-sm',
              text: showHint ? 'Ẩn gợi ý' : 'Gợi ý',
              onClick: () => {
                studioState.drillShowHint[d.id] = !showHint;
                renderStudio();
              }
            })
          ].filter(Boolean)),
          showHint ? el('p', { className: 'ed-citation' }, [renderMathText(`Gợi ý: ${d.hint}`)]) : null,
          saved ? el('div', { className: 'cslttt-example-box' }, [
            el('strong', { text: `Đáp án chuẩn: ${d.answer}${d.unitLabel ? ` ${d.unitLabel}` : ''}` }),
            el('ul', { className: 'cslttt-symbol-list' }, (d.solutionSteps || []).map((st) => el('li', {}, [renderMathText(st)])))
          ]) : null
        ].filter(Boolean))
      );
    }
    typesetMathInElement(stage);
  }

  function renderStudio() {
    if (!studioState.active) return;
    syncNavChrome();
    const main = document.getElementById('mainContent');
    if (!main) return;
    main.classList.remove('is-learn-wide-shell', 'is-learn-full');
    clear(main);

    main.appendChild(
      el('header', {}, [
        el('h1', { className: 'ed-h1', text: 'Công thức, Quy ước & Giải bài Truyền tin' }),
        el('p', {
          className: 'ed-muted',
          text: `${(studioData.FORMULA_CATALOG || []).length} công thức có cấu trúc (MathML chuẩn hóa), quy ước ký hiệu KMA (LSB-left & đính chính nguồn), quy trình 10 bước cho ${(studioData.PROBLEM_TAXONOMY || []).length} dạng bài, máy tính kiểm chứng và ${(studioData.CALC_DRILLS || []).length} bài tập điền khuyết.`
        })
      ])
    );

    const tabs = [
      ['formulas', `Công thức (${(studioData.FORMULA_CATALOG || []).length})`],
      ['notation', 'Quy ước & Errata (4)'],
      ['methods', 'Giải bài 10 bước (9)'],
      ['calculators', 'Máy tính Kiểm chứng (3)'],
      ['drills', `Điền khuyết (${(studioData.CALC_DRILLS || []).length})`]
    ];

    main.appendChild(
      el('div', { className: 'subtabs-bar cslttt-studio-tabs', role: 'tablist', 'aria-label': 'Công cụ Công thức và Giải bài' }, tabs.map(([k, lbl]) =>
        el('button', {
          type: 'button',
          role: 'tab',
          className: `subtab-btn ${studioState.tab === k ? 'is-active' : ''}`,
          'aria-selected': studioState.tab === k ? 'true' : 'false',
          text: lbl,
          onClick: () => {
            studioState.tab = k;
            renderStudio();
          }
        })
      ))
    );

    const stage = el('div', { id: 'csltttStudioStage' });
    main.appendChild(stage);

    if (studioState.tab === 'formulas') renderFormulasTab(stage);
    else if (studioState.tab === 'notation') renderNotationTab(stage);
    else if (studioState.tab === 'methods') renderMethodsTab(stage);
    else if (studioState.tab === 'calculators') renderCalculatorsTab(stage);
    else renderDrillsTab(stage);
  }

  function openStudio(tab = null) {
    if (document.body.classList.contains('is-exam-active')) return;
    studioState.active = true;
    if (tab) studioState.tab = tab;
    renderStudio();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  for (const btn of getNavButtons()) {
    btn.addEventListener('click', () => openStudio());
  }

  document.querySelectorAll('[data-dest], #brandHomeBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.active = false;
      syncNavChrome();
      setTimeout(injectCourseEnhancements, 0);
    });
  });

  setTimeout(injectCourseEnhancements, 0);
  const mainEl = document.getElementById('mainContent');
  if (mainEl && typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver(() => {
      if (!studioState.active) injectCourseEnhancements();
    });
    obs.observe(mainEl, { childList: true });
  }

  return { openStudio, studioState };
}
