/**
 * Light/Dark-adaptive SVG Technical & Structural Diagrams
 * for 'Cơ sở Lý thuyết Truyền tin' (co-so-ly-thuyet-truyen-tin).
 * Uses 100% DOM createElementNS (zero innerHTML) and CSS custom properties.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

function addBox(svg, x, y, w, h, title, sub = '', fillVar = 'var(--color-surface-elevated)', strokeVar = 'var(--color-border-strong)') {
  svg.appendChild(svgEl('rect', {
    x, y, width: w, height: h, rx: 8,
    fill: fillVar, stroke: strokeVar, 'stroke-width': 1.5
  }));
  svg.appendChild(svgEl('text', {
    x: x + w / 2,
    y: sub ? y + h / 2 - 4 : y + h / 2 + 4,
    'text-anchor': 'middle',
    fill: 'var(--color-text-primary)',
    'font-size': 12.5,
    'font-weight': 700,
    'font-family': 'var(--font-sans)'
  }, title));
  if (sub) {
    svg.appendChild(svgEl('text', {
      x: x + w / 2,
      y: y + h / 2 + 13,
      'text-anchor': 'middle',
      fill: 'var(--color-text-secondary)',
      'font-size': 10.5,
      'font-family': 'var(--font-sans)'
    }, sub));
  }
}

function addArrow(svg, x1, y1, x2, y2, label = '', dy = -6) {
  svg.appendChild(svgEl('line', {
    x1, y1, x2, y2,
    stroke: 'var(--color-accent-primary)',
    'stroke-width': 1.8,
    'marker-end': 'url(#cslttt-arrow)'
  }));
  if (label) {
    svg.appendChild(svgEl('text', {
      x: (x1 + x2) / 2,
      y: (y1 + y2) / 2 + dy,
      'text-anchor': 'middle',
      fill: 'var(--color-accent-primary)',
      'font-size': 10.5,
      'font-weight': 600,
      'font-family': 'var(--font-sans)'
    }, label));
  }
}

function makeBaseSvg(titleText, w = 720, h = 250) {
  const svg = svgEl('svg', {
    viewBox: `0 0 ${w} ${h}`,
    role: 'img',
    'aria-label': titleText,
    class: 'cslttt-diagram-svg'
  });
  const defs = svgEl('defs');
  const marker = svgEl('marker', {
    id: 'cslttt-arrow',
    viewBox: '0 0 10 10',
    refX: 8,
    refY: 5,
    markerWidth: 6,
    markerHeight: 6,
    orient: 'auto-start-reverse'
  });
  marker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--color-accent-primary)' }));
  defs.appendChild(marker);
  svg.appendChild(defs);
  return svg;
}

export const SVG_DIAGRAM_KEYS = [
  'comm-system-5blocks',
  'bsc-dmc-channel',
  'huffman-tree-8',
  'cyclic-shift-register',
  'fourier-hilbert-analytic'
];

export const DIAGRAM_LABELS = {
  'comm-system-5blocks': 'Sơ đồ Hệ thống Truyền tin 5 khối & Mô hình Nhiễu u(t) = μ(t)s(t) + n(t)',
  'bsc-dmc-channel': 'Sơ đồ Kênh Nhị phân Đối xứng BSC & Quan hệ Entropy / I(A; B)',
  'huffman-tree-8': 'Cây mã Huffman 8 tin (Đề mẫu 801 Câu 38 · Nhánh trên = 1, dưới = 0)',
  'cyclic-shift-register': 'Sơ đồ Mã hóa Hệ thống [r | m] & Chia dịch vòng g(x) (KMA LSB-left)',
  'fourier-hilbert-analytic': 'Quan hệ Phổ thực S(ω), Bộ lọc Hilbert H_H(jω) & Tín hiệu Giải tích Z(ω)'
};

function drawCommSystem5Blocks() {
  const svg = makeBaseSvg(DIAGRAM_LABELS['comm-system-5blocks'], 760, 250);
  addBox(svg, 16, 48, 118, 62, '1. Nguồn tin', 'Thống kê & Hàm ý');
  addArrow(svg, 134, 79, 166, 79, 'aᵢ');
  addBox(svg, 168, 48, 122, 62, '2. Máy phát', 'Biến đổi 1–1');
  addArrow(svg, 290, 79, 322, 79, 's(t)');
  addBox(svg, 324, 48, 136, 62, '3. Đường truyền', 'Suy hao & Mất tin');
  addArrow(svg, 460, 79, 492, 79, 'u(t)');
  addBox(svg, 494, 48, 114, 62, '4. Máy thu', 'Giải mã / Khôi phục');
  addArrow(svg, 608, 79, 634, 79, 'âᵢ');
  addBox(svg, 636, 48, 110, 62, '5. Nhận tin', 'Lưu·Xử lý·Hiện');

  addBox(svg, 324, 156, 136, 62, 'Nhiễu u = μ·s + n', 'μ(t): nhân | n(t): cộng');
  addArrow(svg, 392, 156, 392, 112, 'Tác động', -6);

  svg.appendChild(svgEl('text', {
    x: 380,
    y: 238,
    'text-anchor': 'middle',
    fill: 'var(--color-text-secondary)',
    'font-size': 11.5,
    'font-family': 'var(--font-sans)'
  }, '4 Chỉ tiêu: Tính hữu hiệu · Độ tin cậy · Tính kinh tế · Tính an toàn (nhanh, bí mật, xác thực, toàn vẹn)'));
  return svg;
}

function drawBscDmcChannel() {
  const svg = makeBaseSvg(DIAGRAM_LABELS['bsc-dmc-channel'], 720, 240);
  addBox(svg, 40, 36, 130, 56, 'Phát a₁ = 0', 'p(a₁)');
  addBox(svg, 40, 148, 130, 56, 'Phát a₂ = 1', 'p(a₂) = 1 − p(a₁)');
  addBox(svg, 510, 36, 160, 56, 'Thu b₁ = 0', 'p(b₁) = ∑ p(aᵢ)p(b₁|aᵢ)');
  addBox(svg, 510, 148, 160, 56, 'Thu b₂ = 1', 'p(b₂) = 1 − p(b₁)');

  addArrow(svg, 170, 64, 506, 64, '1 − p (truyền đúng)', -8);
  addArrow(svg, 170, 176, 506, 176, '1 − p (truyền đúng)', 16);
  addArrow(svg, 170, 74, 506, 166, 'p (lật bit)', -28);
  addArrow(svg, 170, 166, 506, 74, 'p (lật bit)', 32);

  svg.appendChild(svgEl('text', {
    x: 360,
    y: 226,
    'text-anchor': 'middle',
    fill: 'var(--color-text-primary)',
    'font-size': 12,
    'font-weight': 600,
    'font-family': 'var(--font-sans)'
  }, 'I(A; B) = H(A) − H(A|B) = H(B) − H(B|A)   |   C_BSC = 1 − H(p) [bit/ký hiệu]'));
  return svg;
}

function drawHuffmanTree8() {
  const svg = makeBaseSvg(DIAGRAM_LABELS['huffman-tree-8'], 740, 260);
  const leaves = [
    ['a₁ (1/2)', '`1`', 34],
    ['a₂ (1/4)', '`01`', 64],
    ['a₃ (1/8)', '`001`', 94],
    ['a₄ (1/32)', '`00011`', 124],
    ['a₅ (1/32)', '`00010`', 154],
    ['a₆ (1/32)', '`00001`', 184],
    ['a₇ (1/64)', '`000001`', 214],
    ['a₈ (1/64)', '`000000`', 244]
  ];

  // Root box on left
  addBox(svg, 20, 102, 86, 48, 'Gốc (1,00)', 'Nhánh trên=1');
  leaves.forEach(([lbl, code, y]) => {
    svg.appendChild(svgEl('line', {
      x1: 106, y1: 126, x2: 430, y2: y - 4,
      stroke: 'var(--color-border-strong)',
      'stroke-width': 1.2
    }));
    svg.appendChild(svgEl('rect', {
      x: 432, y: y - 16, width: 140, height: 24, rx: 5,
      fill: 'var(--color-surface-elevated)',
      stroke: 'var(--color-border-strong)',
      'stroke-width': 1
    }));
    svg.appendChild(svgEl('text', {
      x: 502, y: y,
      'text-anchor': 'middle',
      fill: 'var(--color-text-primary)',
      'font-size': 11,
      'font-weight': 600,
      'font-family': 'var(--font-sans)'
    }, `${lbl} → ${code}`));
  });

  svg.appendChild(svgEl('text', {
    x: 650, y: 118, 'text-anchor': 'middle',
    fill: 'var(--color-accent-primary)', 'font-size': 12, 'font-weight': 700,
    'font-family': 'var(--font-sans)'
  }, 'L_tb = H(A)'));
  svg.appendChild(svgEl('text', {
    x: 650, y: 138, 'text-anchor': 'middle',
    fill: 'var(--color-text-primary)', 'font-size': 12, 'font-weight': 700,
    'font-family': 'var(--font-sans)'
  }, '= 2,03125 bit/tin'));
  svg.appendChild(svgEl('text', {
    x: 650, y: 158, 'text-anchor': 'middle',
    fill: 'var(--color-text-secondary)', 'font-size': 11,
    'font-family': 'var(--font-sans)'
  }, 'Hiệu suất η = 100%'));
  return svg;
}

function drawCyclicShiftRegister() {
  const svg = makeBaseSvg(DIAGRAM_LABELS['cyclic-shift-register'], 740, 240);
  addBox(svg, 20, 32, 165, 56, 'Tin u = [m₀..m_{k−1}]', 'Đa thức M(x) (LSB-left)');
  addArrow(svg, 185, 60, 232, 60, '× x^{n−k}');
  addBox(svg, 234, 32, 195, 56, 'Chia GF(2) cho g(x)', 'Tìm phần dư R(x) bậc < r');
  addArrow(svg, 429, 60, 476, 60, 'R(x) + x^r M(x)');
  addBox(svg, 478, 32, 240, 56, 'Từ mã [ r₀..r_{r−1} | m₀..m_{k−1} ]', 'r bit kiểm tra TRÁI · k bit tin PHẢI');

  addBox(svg, 20, 144, 175, 58, 'Thu v = [v₀..v_{n−1}]', 'Tính S(x) = v(x) mod g(x)');
  addArrow(svg, 195, 173, 250, 173, 'W(r_j) > t');
  addBox(svg, 252, 144, 215, 58, 'Dịch vòng phải j bước', 'Nhân x mod (x^n + 1)');
  addArrow(svg, 467, 173, 520, 173, 'W(r_j) ≤ t');
  addBox(svg, 522, 144, 196, 58, 'Sửa v_j + r_j rồi dịch trái j', 'Khôi phục từ mã c đúng');
  return svg;
}

function drawFourierHilbertAnalytic() {
  const svg = makeBaseSvg(DIAGRAM_LABELS['fourier-hilbert-analytic'], 740, 240);
  addBox(svg, 20, 46, 170, 62, 'Tín hiệu thực s(t)', 'Phổ 2 phía S(ω)');
  addArrow(svg, 190, 77, 256, 77, 'H_H(jω) = −j·sgn(ω)');
  addBox(svg, 258, 46, 184, 62, 'Liên hợp Hilbert ŝ(t)', 'Trực giao s(t) ⊥ ŝ(t)');
  addArrow(svg, 442, 77, 498, 77, 's(t) + j·ŝ(t)');
  addBox(svg, 500, 46, 220, 62, 'Giải tích z(t) = A(t)e^{jΦ(t)}', 'Z(ω) = 2S(ω) (ω>0), = 0 (ω<0)');

  addBox(svg, 40, 148, 305, 64, 'QTNN dừng ↔ Wiener–Khinchin', 'R(τ) chẵn, R(0)=P ≥ |R(τ)| ↔ G(ω) ≥ 0');
  addBox(svg, 385, 148, 325, 64, 'Định lý Lấy mẫu Kotelnikov', 'f_s ≥ 2f_max ⇔ Δt ≤ 1/(2f_max), chuỗi sinc trực giao');
  return svg;
}

export function createDiagramElement(key) {
  switch (key) {
    case 'comm-system-5blocks': return drawCommSystem5Blocks();
    case 'bsc-dmc-channel': return drawBscDmcChannel();
    case 'huffman-tree-8': return drawHuffmanTree8();
    case 'cyclic-shift-register': return drawCyclicShiftRegister();
    case 'fourier-hilbert-analytic': return drawFourierHilbertAnalytic();
    default: return null;
  }
}
