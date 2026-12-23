/**
 * Deep Self-Study Learning Units: Chương 4 (Phân tích Tín hiệu Tiền định, Ngẫu nhiên & Biểu diễn Giải tích)
 * Grounded in KMA Lecture Slides (src-0016 Chương 4.pdf),
 * KMA Notes (src-0005 CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx),
 * Textbook (src-0010 BG Lý Thuyết Truyền tin.pdf),
 * and Sample/Past Exams (src-0017 de-mau.pdf, src-0023..0081).
 *
 * Uses standardized LaTeX delimiters \(...\) (inline) and \[...\] (display) rendered to native MathML.
 */

export const UNITS_CH4 = {
  'lu-cslttt-09': {
    unitId: 'lu-cslttt-09',
    chapterId: 'C4',
    chapterTitle: 'Chương 4 — Cơ sở Lý thuyết Tín hiệu (Miền Thời gian, Tần số & Thống kê)',
    title: 'Bài 9: Trực giao L², Chuỗi & Tích phân Fourier, 6 Tính chất, Parseval, R(τ)–G(ω) & Đặc trưng Vật lý',
    subtitle: 'Tín hiệu năng lượng/công suất, 6 tính chất biến đổi Fourier (gồm tích chập), Wiener–Khinchin R(τ) ↔ G(ω), Đáy tín hiệu B = ΔF·T_s, Dải động D và Thể tích tín hiệu V_s',
    estimatedMinutes: 35,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Phân biệt tín hiệu năng lượng (\\(0 < E < \\infty, P = 0\\)) vs tín hiệu công suất (\\(0 < P < \\infty, E = \\infty\\)), hệ hàm trực giao \\(L^2\\) và Đẳng thức Parseval.',
        'Nắm vững Chuỗi Fourier (tuần hoàn → phổ vạch rời rạc), Tích phân Fourier (không tuần hoàn → phổ liên tục) và ĐẦY ĐỦ 6 tính chất biến đổi Fourier.',
        'Hiểu Hàm tự tương quan \\(R(\\tau)\\), Định lý Wiener–Khinchin \\(R(\\tau) \\leftrightarrow G(\\omega)\\) và 5 đặc trưng vật lý của tín hiệu (\\(\\Delta F, T_s, B = \\Delta F\\cdot T_s, D, V_s\\)).'
      ],
      applied: [
        'Tính hệ số khai triển \\(c_k\\), năng lượng \\(E\\) (miền \\(t\\) và Parseval), công suất \\(P\\), phổ xung chữ nhật \\(A\\tau\\operatorname{sinc}(\\omega\\tau/2)\\).',
        'Áp dụng 6 tính chất Fourier và quy đổi hai chiều \\(R(\\tau) \\leftrightarrow G(\\omega)\\) (nhất là dạng \\(e^{-\\alpha|\\tau|}\\) và hằng số \\(m_X^2\\)).'
      ]
    },
    learningContext: {
      problemSolved:
        'Chuyển đổi phân tích tín hiệu từ miền thời gian sang miền tần số để biết băng thông, phân bố năng lượng/công suất, xử lý nhiễu ngẫu nhiên qua tương quan–mật độ phổ, và đo dung lượng vật lý của tín hiệu qua Đáy & Thể tích.',
      whyLearnIt:
        'Chương 4 chiếm 6–10 câu trong đề 40 câu KMA (Đề mẫu 801 Câu 12, 24, 29, 31, 33, 40; KTHP 2021–2022 Câu 1, 2, 16, 18, 28, 31, 32, 33; GK 2024). Các câu lý thuyết về trực giao, 6 tính chất Fourier, \\(R(\\tau)\\), Wiener–Khinchin và đáy/thể tích tín hiệu xuất hiện rất ổn định.',
      placeInCourse: 'Chương 4 · Nền tảng toán–vật lý của tín hiệu truyền dẫn.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-01',
          concept: 'Tín hiệu s(t) và Phân loại nhiễu phổ rộng/hẹp',
          recap: 'Hiểu khái niệm tín hiệu là tham số vật lý biến thiên và khái niệm tạp âm trắng phổ phẳng trước khi tính G(ω).'
        },
        {
          unitId: 'lu-cslttt-04',
          concept: 'Kênh băng thông F và nhiễu trắng N₀F',
          recap: 'Mật độ phổ công suất G_n(f) = N₀/2 (hai phía) liên hệ trực tiếp với công suất nhiễu P_n = N₀F trong Shannon–Hartley.'
        }
      ]
    },
    intuition: {
      title: 'Lăng kính Fourier và chiếc thước đo kích thước vật lý tín hiệu',
      everydayScenario:
        'Giống như lăng kính tách tia sáng thành phổ màu: tín hiệu tuần hoàn hiện lên các VẠCH SÁNG rời rạc (nω₀), còn xung đơn lẻ hiện DẢI MÀU liên tục. Với tín hiệu ngẫu nhiên không biết trước dạng sóng từng lúc, ta đo độ giống chính nó khi dịch đi khoảng \\(\\tau\\) là hàm \\(R(\\tau)\\) — và biến đổi Fourier của \\(R(\\tau)\\) ra ngay phổ công suất \\(G(\\omega)\\)!',
      coreInsight:
        'Tích độ rộng xung × độ rộng phổ \\(B = \\Delta F \\cdot T_s\\) gọi là ĐÁY TÍN HIỆU (đặc trưng độ phức tạp/số bậc tự do). Mở rộng thêm trục biên độ/dải động \\(D\\) ta được THỂ TÍCH TÍN HIỆU \\(V_s = T_s \\cdot \\Delta F \\cdot D\\): muốn kênh truyền đi qua trót lọt, thể tích kênh phải bao trùm được thể tích tín hiệu!',
      bridgeToFormal:
        'Bài học trình bày đầy đủ Khai triển trực giao, Chuỗi/Tích phân Fourier kèm 6 tính chất chuẩn, QTNN–Wiener–Khinchin và 5 đặc trưng vật lý KMA.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Hệ hàm trực giao \\(L^2\\) & Đẳng thức Parseval',
          symbol: '\\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\)',
          formal:
            'Trên khoảng \\([a, b]\\), họ \\(\\{\\varphi_k(t)\\}\\) TRỰC GIAO nếu với mọi \\(i \\ne j\\):\n\\[\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\]\nKhai triển MMSE \\(s(t) = \\sum_k c_k \\varphi_k(t)\\) có hệ số:\n\\[c_k = \\frac{\\int_a^b s(t)\\varphi_k^*(t)\\,dt}{\\int_a^b |\\varphi_k(t)|^2\\,dt}\\]\nĐẳng thức Parseval bảo toàn năng lượng: \\[E_s = \\int_a^b |s(t)|^2\\,dt = \\sum_k |c_k|^2 \\|\\varphi_k\\|^2\\]',
          plain: 'Khi biểu diễn bằng hệ trực giao, từng hệ số \\(c_k\\) tính riêng rẽ không phụ thuộc nhau và tổng năng lượng bằng tổng bình phương các thành phần.',
          conditions: 'Nếu 2 tín hiệu trực giao nhau thì năng lượng của tổng bằng tổng năng lượng: \\(E_{x+y} = E_x + E_y\\).'
        },
        {
          term: 'Chuỗi Fourier (Tuần hoàn chu kỳ \\(T, \\omega_0 = 2\\pi/T\\))',
          symbol: '\\(s(t) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n\\cos n\\omega_0 t + b_n\\sin n\\omega_0 t)\\)',
          formal:
            '• Hệ số lượng giác: \\(a_n = \\frac{2}{T}\\int_{-T/2}^{T/2} s(t)\\cos(n\\omega_0 t)\\,dt\\), \\(b_n = \\frac{2}{T}\\int_{-T/2}^{T/2} s(t)\\sin(n\\omega_0 t)\\,dt\\); thành phần DC \\(= a_0/2\\).\n  – \\(s(t)\\) CHẴN: \\(b_n = 0\\) (chỉ có cos & hằng số). \\(s(t)\\) LẺ: \\(a_0 = a_n = 0\\) (chỉ có sin).\n• Dạng phức: \\(C_n = \\frac{1}{T}\\int_{-T/2}^{T/2} s(t)e^{-jn\\omega_0 t}\\,dt = \\frac{a_n - j b_n}{2}\\) (\\(n > 0\\)). Với \\(s(t)\\) thực: \\(|C_{-n}| = |C_n|\\) (hàm chẵn), \\(\\arg C_{-n} = -\\arg C_n\\) (hàm lẻ).\n• Công suất Parseval: \\[P = \\left(\\frac{a_0}{2}\\right)^2 + \\frac{1}{2}\\sum_{n=1}^{\\infty}(a_n^2 + b_n^2) = \\sum_{n=-\\infty}^{\\infty} |C_n|^2\\]',
          plain: 'Tín hiệu tuần hoàn luôn có phổ VẠCH RỜI RẠC tại \\(n\\omega_0\\) và là tín hiệu CÔNG SUẤT.',
          conditions: 'Thỏa điều kiện Dirichlet trên mỗi chu kỳ \\(T\\).'
        },
        {
          term: 'Tích phân Fourier (Không tuần hoàn) & 6 Tính chất cơ bản',
          symbol: '\\(S(\\omega) = \\int_{-\\infty}^{\\infty} s(t)e^{-j\\omega t}\\,dt\\)',
          formal:
            '\\[S(\\omega) = \\int_{-\\infty}^{\\infty} s(t)e^{-j\\omega t}\\,dt, \\qquad s(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} S(\\omega)e^{j\\omega t}\\,d\\omega\\]\n6 tính chất cốt lõi (Mục 4.1.4 Slide Chương 4):\n1. Tuyến tính: \\(a s_1(t) + b s_2(t) \\leftrightarrow a S_1(\\omega) + b S_2(\\omega)\\).\n2. Co giãn trục (tỷ lệ thời gian–tần số): \\(s(at) \\leftrightarrow \\frac{1}{|a|}S\\left(\\frac{\\omega}{a}\\right)\\) (xung co hẹp \\(\\Rightarrow\\) phổ dãn rộng, \\(\\Delta F \\cdot \\tau = \\text{const}\\)).\n3. Dịch thời gian: \\(s(t - t_0) \\leftrightarrow S(\\omega)e^{-j\\omega t_0}\\) (giữ nguyên phổ biên độ \\(|S(\\omega)|\\), chỉ quay pha \\(-\\omega t_0\\)).\n4. Dịch tần số (Điều chế): \\(s(t)e^{j\\omega_0 t} \\leftrightarrow S(\\omega - \\omega_0)\\).\n5. Vi phân theo thời gian: \\(\\frac{ds(t)}{dt} \\leftrightarrow j\\omega\\,S(\\omega)\\).\n6. Tích chập thời gian ↔ Nhân phổ tần số: \\[s_1(t) * s_2(t) \\longleftrightarrow S_1(\\omega)\\cdot S_2(\\omega)\\]',
          plain: 'Tính chất 6 giải thích toàn bộ phép lọc tuyến tính: ngõ ra bộ lọc bằng tích chập trong miền thời gian nhưng chỉ là phép NHÂN ĐƠN GIẢN \\(Y(\\omega) = H(\\omega)S(\\omega)\\) trong miền tần số!',
          conditions: 'Đẳng thức Parseval năng lượng: \\(E = \\int_{-\\infty}^{\\infty} |s(t)|^2 dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |S(\\omega)|^2 d\\omega = \\int_{-\\infty}^{\\infty} |S(f)|^2 df\\).'
        },
        {
          term: 'QTNN dừng (WSS), Tự tương quan \\(R(\\tau)\\) & Wiener–Khinchin',
          symbol: '\\(R(\\tau) \\leftrightarrow G(\\omega)\\)',
          formal:
            '• \\(X(t)\\) dừng nghĩa rộng (WSS) khi \\(E[X(t)] = m = \\text{const}\\) và \\(R_X(\\tau) = E[X(t)X(t+\\tau)]\\) chỉ phụ thuộc trễ \\(\\tau\\).\n• Tính chất \\(R(\\tau)\\): chẵn (\\(R(-\\tau)=R(\\tau)\\)), đạt cực đại tại gốc: \\(R(0) = E[X^2] = P \\ge |R(\\tau)|\\).\n• Định lý Wiener–Khinchin:\n\\[G(\\omega) = \\int_{-\\infty}^{\\infty} R(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad R(\\tau) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G(\\omega)e^{j\\omega\\tau}\\,d\\omega\\]\n• Tính chất \\(G(\\omega)\\): thực, không âm (\\(G(\\omega)\\ge 0\\)), hàm chẵn (\\(G(-\\omega)=G(\\omega)\\)), và \\(P = R(0) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G(\\omega)\\,d\\omega\\).',
          plain: 'Tạp âm trắng có phổ phẳng \\(G(\\omega) = N_0/2\\) tương ứng \\(R(\\tau) = (N_0/2)\\delta(\\tau)\\) — các mẫu khác thời điểm hoàn toàn không tương quan.',
          conditions: 'Chú ý phân biệt mật độ phổ một phía \\(N_0\\) (\\(f \\ge 0\\)) với hai phía \\(N_0/2\\).'
        },
        {
          term: 'Các đặc trưng vật lý của Tín hiệu: Đáy \\(B\\), Dải động \\(D\\) & Thể tích \\(V_s\\)',
          symbol: '\\(B = \\Delta F\\cdot T_s,\\; V_s = T_s\\cdot\\Delta F\\cdot D\\)',
          formal:
            'Theo Slide Chương 4 (Mục 4.3.2 & 4.4.2 KMA):\n• Độ rộng phổ \\(\\Delta F\\) [Hz] và Thời gian tồn tại \\(T_s\\) [s].\n• Đáy của tín hiệu (Time-Bandwidth Product): \\[B = \\Delta F \\cdot T_s\\]\n  – Tín hiệu đơn giản (xung vuông hẹp \\(\\Delta F \\approx 1/T_s\\)): \\(B \\approx 1\\).\n  – Tín hiệu phức tạp / trải phổ: \\(B \\gg 1\\) (chuẩn vector tín hiệu \\(\\|X\\| = \\sqrt{2BP}\\), chống nhiễu tốt hơn!).\n• Dải động tín hiệu: \\[D = \\log_2 \\frac{P_{\\max}}{P_{\\min}}\\] (hoặc tính theo dB: \\(10\\lg(P_{\\max}/P_{\\min})\\)).\n• Thể tích tín hiệu: \\[V_s = T_s \\cdot \\Delta F \\cdot D\\]',
          plain: 'Thể tích tín hiệu \\(V_s\\) giống như "thể tích hành lý" chiếm 3 chiều (thời gian × tần số × mức công suất); kênh vật lý phải có thể tích kênh \\(V_k \\ge V_s\\) mới truyền được.',
          conditions: 'Ký hiệu trong Slide KMA trang 49: \\(B = f_c T\\), \\(\\|X\\| = \\sqrt{2BP}\\).'
        }
      ],
      comparisons: [
        {
          title: 'Tín hiệu Năng lượng vs Tín hiệu Công suất',
          leftLabel: 'Tín hiệu Năng lượng (Không tuần hoàn)',
          leftDesc:
            '• \\(0 < E = \\int_{-\\infty}^{\\infty}|s(t)|^2 dt < \\infty \\Rightarrow P = 0\\).\n• Phổ tích phân Fourier \\(S(\\omega)\\) liên tục.\n• Ví dụ: Xung vuông đơn, \\(e^{-\\alpha t}u(t)\\).',
          rightLabel: 'Tín hiệu Công suất (Tuần hoàn / QTNN dừng)',
          rightDesc:
            '• \\(0 < P < \\infty \\Rightarrow E = \\infty\\).\n• Phổ vạch rời rạc \\(C_n\\) (tuần hoàn) hoặc mật độ phổ công suất \\(G(\\omega)\\) (QTNN).\n• Ví dụ: Sóng sin bất tận, xung vuông tuần hoàn, nhiễu nhiệt.',
          contrastExample: 'Mọi tín hiệu tuần hoàn khác 0 đều là tín hiệu CÔNG SUẤT (không phải năng lượng).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Bảng tra cặp Fourier kinh điển & Quy tắc biến đổi nhanh',
        paragraphs: [
          'Trong đề thi KMA Chương 4, thay vì lấy tích phân phức tạp, chỉ cần nắm vững 6 tính chất biến đổi và bảng 6 cặp cơ bản sau để giải mọi câu trắc nghiệm và bài tập phổ–tương quan.'
        ],
        tableWalkthrough: {
          title: 'Bảng tra nhanh Cặp Fourier & Tự tương quan – Mật độ phổ',
          columns: ['Miền thời gian / trễ', 'Miền tần số / Phổ', 'Điểm chốt đi thi'],
          rows: [
            ['Xung vuông \\(A\\) trên \\(|t| \\le \\tau/2\\)', '\\(S(\\omega) = A\\tau \\operatorname{sinc}(\\omega\\tau/2)\\)', '\\(S(0) = A\\tau\\); điểm 0 đầu tiên \\(f_1 = 1/\\tau\\)'],
            ['Xung Dirac \\(\\delta(t)\\)', '\\(S(\\omega) = 1\\)', 'Phổ phẳng toàn dải tần'],
            ['Hằng số \\(C\\)', '\\(S(\\omega) = 2\\pi C\\delta(\\omega)\\)', 'Tập trung toàn bộ tại DC \\(\\omega = 0\\)'],
            ['Dịch thời gian \\(s(t - t_0)\\)', '\\(S(\\omega)e^{-j\\omega t_0}\\)', '\\(|S(\\omega)|\\) giữ nguyên; chỉ pha quay \\(-\\omega t_0\\)'],
            ['Hàm tự tương quan \\(R(\\tau)\\)', 'Mật độ phổ công suất \\(G(\\omega)\\)', '\\(R(0) = P = \\frac{1}{2\\pi}\\int G(\\omega)d\\omega \\ge |R(\\tau)|\\)'],
            ['\\(R(\\tau) = P_0 e^{-\\alpha|\\tau|}\\)', '\\(G(\\omega) = \\frac{2\\alpha P_0}{\\alpha^2 + \\omega^2}\\)', 'Dạng phổ Lorentz kinh điển']
          ],
          explanation: 'Khi tích phân theo \\(f\\) (\\(d\\omega = 2\\pi\\,df\\)) thì hệ số \\(1/(2\\pi)\\) biến mất: \\(E = \\int |S(f)|^2 df\\) và \\(P = \\int G(f)df\\).'
        },
        edgeCases: [
          'Độ rộng búp chính xung vuông rộng \\(\\tau\\) là \\(\\Delta F = 1/\\tau\\), luôn thỏa tích nghịch đảo \\(\\Delta F \\cdot \\tau = 1\\).'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Biến đổi thể tích tín hiệu trong điều chế số & trải phổ',
        definition:
          'Dù thể tích tín hiệu \\(V_s = T_s \\cdot \\Delta F \\cdot D\\) được bảo toàn tương đối qua nhiều phép truyền, kỹ sư truyền thông có thể "hoán đổi 3 cạnh của khối hộp thể tích": chẳng hạn trong trải phổ (CDMA/DSSS), ta tăng mạnh độ rộng phổ \\(\\Delta F\\) (nâng đáy \\(B = \\Delta F\\cdot T_s \\gg 1\\)) để cho phép dải động SNR nhận \\(D\\) xuống rất thấp (truyền tín hiệu chìm dưới mức nhiễu!).',
        workedExample:
          'Xung đơn hẹp băng \\(T_s = 1\\,\\mu\\text{s}, \\Delta F = 1\\text{ MHz}\\) có \\(B = 1\\). Nếu trải phổ lên \\(\\Delta F\' = 100\\text{ MHz}\\) giữ nguyên \\(T_s\\), đáy tín hiệu tăng 100 lần (tương đương độ lợi xử lý \\(20\\text{ dB}\\)).'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Phổ xung chữ nhật, Parseval và Tỉ lệ Thời gian–Tần số',
        level: 'Nền tảng',
        problem: 'Cho xung chữ nhật \\(s(t)\\) biên độ \\(A = 4\\text{ V}\\), rộng \\(\\tau = 2\\text{ ms}\\) trong \\([-1\\text{ ms}, 1\\text{ ms}]\\). Tính (a) \\(|S(0)|\\) và tần số điểm 0 đầu tiên \\(f_1\\); (b) Năng lượng \\(E\\); (c) Khi nén xung còn \\(\\tau\' = 0{,}5\\text{ ms}\\), \\(f_1\'\\) đổi thế nào?',
        analysis: 'Sử dụng \\(S(0) = A\\tau\\), \\(f_1 = 1/\\tau\\) và năng lượng \\(E = A^2\\tau\\).',
        steps: [
          '(a) \\[|S(0)| = A\\tau = 4 \\times 2\\cdot 10^{-3} = 8\\cdot 10^{-3}\\text{ V}\\cdot\\text{s}\\], \\[f_1 = \\frac{1}{\\tau} = \\frac{1}{2\\cdot 10^{-3}} = 500\\text{ Hz}\\]',
          '(b) \\[E = \\int_{-\\tau/2}^{\\tau/2} A^2\\,dt = 16 \\times 2\\cdot 10^{-3} = 0{,}032\\text{ J (hoặc V}^2\\cdot\\text{s)}\\] Theo Parseval, tích phân phổ \\(\\int |S(f)|^2 df\\) cũng đúng bằng \\(0{,}032\\).',
          '(c) Nén xung 4 lần (\\(\\tau\' = 0{,}5\\text{ ms}\\)) \\(\\Rightarrow f_1\' = 1/\\tau\' = 2000\\text{ Hz}\\) (phổ rộng ra 4 lần).'
        ],
        result: '\\(|S(0)| = 8\\cdot 10^{-3}\\text{ V}\\cdot\\text{s}\\); \\(f_1 = 500\\text{ Hz}\\); \\(E = 0{,}032\\text{ V}^2\\cdot\\text{s}\\); \\(f_1\' = 2000\\text{ Hz}\\).',
        verification: 'Thử lại bằng tích phân Parseval \\(A^2\\tau^2 (1/\\tau) = A^2\\tau = 0{,}032\\).',
        commonMistakes: [
          'Nhầm \\(\\Delta\\omega = 2\\pi/\\tau\\) với \\(\\Delta f = 1/\\tau\\) làm dư hoặc thiếu hệ số \\(2\\pi\\).'
        ]
      },
      {
        title: 'Ví dụ 2: Từ \\(R_X(\\tau)\\) suy ra Công suất, Phương sai và \\(G_X(\\omega)\\)',
        level: 'Tiêu chuẩn',
        problem: 'Cho QTNN dừng \\(X(t)\\) có \\(R_X(\\tau) = 9 e^{-4|\\tau|} + 16\\). Tìm tổng công suất \\(P\\), công suất DC, phương sai \\(\\sigma_X^2\\) và \\(G_X(\\omega)\\).',
        analysis: 'Dùng \\(P = R(0)\\), \\(P_{\\text{DC}} = R(\\infty) = m_X^2\\), \\(\\sigma_X^2 = P - P_{\\text{DC}}\\) và biến đổi Fourier của từng số hạng.',
        steps: [
          'Tổng công suất: \\(P = R_X(0) = 9(1) + 16 = 25\\).',
          'Thành phần DC: \\(P_{\\text{DC}} = \\lim_{\\tau\\to\\infty} R_X(\\tau) = 16 \\Rightarrow \\sigma_X^2 = 25 - 16 = 9\\).',
          'Biến đổi Fourier (Wiener–Khinchin): \\[G_X(\\omega) = 9 \\cdot \\frac{2\\cdot 4}{4^2 + \\omega^2} + 16 \\cdot 2\\pi\\delta(\\omega) = \\frac{72}{16 + \\omega^2} + 32\\pi\\delta(\\omega)\\]'
        ],
        result: '\\(P = 25,\\; P_{\\text{DC}} = 16,\\; \\sigma_X^2 = 9\\); \\(G_X(\\omega) = \\frac{72}{16+\\omega^2} + 32\\pi\\delta(\\omega)\\).',
        verification: 'Kiểm chứng ngược: \\(\\frac{1}{2\\pi}\\int G_X(\\omega)\\,d\\omega = \\frac{1}{2\\pi}\\cdot\\frac{72\\pi}{4} + 16 = 9 + 16 = 25 = R_X(0)\\).',
        commonMistakes: [
          'Quên số hạng xung Dirac \\(2\\pi \\cdot 16 \\cdot \\delta(\\omega)\\) ứng với thành phần hằng số 16.'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Hàm tự tương quan \\(R(\\tau)\\) có thể vượt quá \\(R(0)\\) tại một độ trễ \\(\\tau \\ne 0\\).',
          reality: 'Với mọi QTNN dừng thực, luôn có \\(R(0) \\ge |R(\\tau)|\\) (chỉ có tín hiệu tuần hoàn mới lặp lại giá trị bằng \\(R(0)\\) tại \\(\\tau = kT\\)).',
          why: 'Hệ quả trực tiếp từ bất đẳng thức \\(E[(X(t) \\pm X(t+\\tau))^2] \\ge 0\\).'
        }
      ],
      examTraps: [
        {
          trap: 'Câu hỏi KTHP: "Đặc trưng cơ bản nhất trong miền tần số của quá trình ngẫu nhiên dừng là gì?"',
          howToAvoid: 'Đáp án là Mật độ phổ công suất \\(G(\\omega)\\) (không phải \\(S(\\omega)\\) vốn chỉ tồn tại cho tín hiệu tiền định hữu hạn năng lượng).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-09-a',
          kind: 'conceptual',
          prompt: 'Nếu tín hiệu tuần hoàn \\(s(t)\\) là hàm LẺ, chuỗi Fourier lượng giác của nó chỉ còn thành phần nào?',
          hint: 'Tích phân đối xứng \\([-T/2, T/2]\\) của hàm lẻ bằng 0.',
          modelAnswer: 'Chỉ còn các thành phần sin (\\(b_n \\sin n\\omega_0 t\\)), còn \\(a_0 = 0\\) và mọi \\(a_n = 0\\).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Trực giao \\(L^2\\) + Parseval bảo toàn năng lượng qua cả miền thời gian và tần số.',
        'Tuần hoàn \\(\\leftrightarrow\\) phổ vạch \\(C_n\\) (công suất); Không tuần hoàn \\(\\leftrightarrow\\) phổ liên tục \\(S(\\omega)\\) (năng lượng, 6 tính chất gồm tích chập).',
        'Wiener–Khinchin: \\(R(\\tau) \\leftrightarrow G(\\omega)\\), \\(R(0) = P \\ge |R(\\tau)|\\).',
        'Đáy \\(B = \\Delta F\\cdot T_s\\); Dải động \\(D\\); Thể tích \\(V_s = T_s\\cdot\\Delta F\\cdot D\\).'
      ],
      connectionToNext: 'Bài 10 hoàn tất Chương 4 với Biến đổi Hilbert, Tín hiệu giải tích, Đường bao–Tần số tức thời, Chuỗi Kotelnikov và Hình học Không gian Tín hiệu.',
      practiceRecommendation: 'Nhớ bộ 3 bảng đối xứng: Chuỗi/Tuần hoàn/Công suất; Tích phân/Không tuần hoàn/Năng lượng; R(τ)/G(ω)/QTNN.'
    },
    assessment: {
      relatedCloCodes: ['LO-3.1', 'LO-3.2'],
      practiceFocus: 'Trực giao, 6 tính chất Fourier, Parseval, R(τ)–G(ω) và Đáy/Thể tích tín hiệu.',
      sources: [
        { documentId: 'src-0016', location: 'Chương 4.pdf · Mục 4.1, 4.2, 4.4' },
        { documentId: 'src-0005', location: 'CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 12, 24, 29, 31, 33, 40' }
      ]
    }
  },

  'lu-cslttt-10': {
    unitId: 'lu-cslttt-10',
    chapterId: 'C4',
    chapterTitle: 'Chương 4 — Cơ sở Lý thuyết Tín hiệu (Miền Thời gian, Tần số & Thống kê)',
    title: 'Bài 10: Biến đổi Hilbert, Tín hiệu Giải tích, Đường bao–Tần số Tức thời, Chuỗi Kotelnikov & Hình học Tín hiệu',
    subtitle: 'Hilbert tuần hoàn/không tuần hoàn/dải hẹp, triệt tiêu tần số âm trong z(t) = s(t)+jŝ(t), chuỗi lấy mẫu Kotelnikov và biểu diễn vector trong không gian N = 2FT',
    estimatedMinutes: 30,
    priorityTier: 'standard',
    learningObjectives: {
      conceptual: [
        'Hiểu bản chất Biến đổi Hilbert \\(\\hat{s}(t)\\) (dịch pha \\(-\\pi/2\\) với \\(\\omega > 0\\), \\(+\\pi/2\\) với \\(\\omega < 0\\), triệt tiêu DC) cho cả tín hiệu tuần hoàn, không tuần hoàn và dải hẹp.',
        'Hiểu Tín hiệu giải tích \\(z(t) = s(t) + j\\hat{s}(t)\\) chỉ còn phổ tần số dương (\\(Z(\\omega) = 2S(\\omega)\\) khi \\(\\omega > 0\\), \\(= 0\\) khi \\(\\omega < 0\\)), và công thức đường bao \\(A(t)\\), pha \\(\\Phi(t)\\), tần số tức thời \\(\\omega(t)\\).',
        'Hiểu Chuỗi Kotelnikov (chuỗi "Kachennhicov" trong slide KMA), công thức năng lượng chuỗi rời rạc và Không gian hình học Euclid (chuẩn \\(\\|X\\| = \\sqrt{2BP}\\), khoảng cách hai vector tín hiệu).'
      ],
      applied: [
        'Tính nhanh biến đổi Hilbert các hàm điều hòa và hàm tuần hoàn; chứng minh \\(s(t) \\perp \\hat{s}(t)\\), \\(E_{\\hat{s}} = E_s\\), \\(E_z = 2E_s\\).',
        'Xác định \\(A(t), \\Phi(t), \\omega(t)\\) của tín hiệu điều chế AM/PM/FM dải hẹp, chu kỳ lấy mẫu \\(\\Delta t_{\\max} = 1/(2f_c)\\) và khoảng cách Euclid \\(d(s_1, s_2)\\).'
      ]
    },
    learningContext: {
      problemSolved:
        'Loại bỏ nửa phổ tần số âm dư thừa bằng tín hiệu giải tích để tách rạch ròi biên độ & tần số tức thời, đồng thời chuyển tín hiệu liên tục băng thông giới hạn thành tập hữu hạn \\(N = 2f_c T\\) tọa độ vector để thu tối ưu.',
      whyLearnIt:
        'Slide Chương 4 (Mục 4.3.1–4.3.2, src-0016) và tài liệu ôn tập Chương 4 (src-0005) dành nhiều trang phân tích Hilbert tuần hoàn/không tuần hoàn, đường bao phức, chuỗi Kotelnikov và không gian tín hiệu.',
      placeInCourse: 'Chương 4 · Bài tổng kết kết nối trực tiếp với Xử lý tín hiệu số & Điều chế.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-04',
          concept: 'Rời rạc hóa & Định lý lấy mẫu f_s ≥ 2f_max',
          recap: 'Số mẫu độc lập N = 2FT là số chiều của không gian vector biểu diễn tín hiệu trong chuỗi Kotelnikov.'
        },
        {
          unitId: 'lu-cslttt-09',
          concept: 'Biến đổi Fourier & Tích chập',
          recap: 'Biến đổi Hilbert là phép tích chập với 1/(πt) nên trong miền tần số chỉ là nhân phổ S(ω) với −j·sgn(ω).'
        }
      ]
    },
    intuition: {
      title: 'Gắn thêm "bóng vuông pha" ŝ(t) để điểm tín hiệu quay tròn trong mặt phẳng phức',
      everydayScenario:
        'Quan sát dao động thực \\(s(t) = A\\cos(\\omega_0 t)\\) chỉ thấy biên độ nhấp nhô trên một đường thẳng; ghép thêm thành phần vuông pha \\(\\hat{s}(t) = A\\sin(\\omega_0 t)\\) làm thành điểm quay tròn \\(z(t) = A e^{j\\omega_0 t}\\) có bán kính chính là đường bao \\(A(t)\\) và vận tốc góc chính là tần số tức thời \\(\\omega(t)\\)!',
      coreInsight:
        'Vì bộ lọc Hilbert có độ lớn đáp ứng tần số \\(|H_H(j\\omega)| = 1\\) với mọi \\(\\omega \\ne 0\\), nó giữ nguyên hoàn toàn năng lượng và phổ biên độ, chỉ quay pha 90 độ. Tín hiệu giải tích \\(z(t)\\) triệt tiêu sạch sẽ phần tần số âm, mở đường cho điều chế đơn biên SSB.',
      bridgeToFormal:
        'Phần hình thức dưới đây trình bày đầy đủ Hilbert cho tín hiệu tuần hoàn và không tuần hoàn, tín hiệu giải tích, chuỗi Kotelnikov và hình học tín hiệu theo Slide Chương 4 KMA.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Biến đổi Hilbert (Không tuần hoàn, Tuần hoàn & Dải hẹp)',
          symbol: '\\(\\hat{s}(t) = \\frac{1}{\\pi}\\int_{-\\infty}^{\\infty} \\frac{s(\\tau)}{t - \\tau}\\,d\\tau\\)',
          formal:
            '• Tín hiệu không tuần hoàn (tích phân giá trị chính Cauchy): \\[\\hat{s}(t) = s(t) * \\frac{1}{\\pi t} = \\frac{1}{\\pi}\\int_{-\\infty}^{\\infty} \\frac{s(\\tau)}{t - \\tau}\\,d\\tau\\]\n• Miền tần số: \\(H_H(j\\omega) = -j\\operatorname{sgn}(\\omega) \\Rightarrow \\hat{S}(\\omega) = -j\\operatorname{sgn}(\\omega) S(\\omega)\\) (pha trễ \\(-\\pi/2\\) với \\(\\omega > 0\\), \\(\\hat{S}(0) = 0\\)).\n• Tín hiệu tuần hoàn (Mục 4.3.1.2 Trường hợp 1): Với \\(s(t) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n\\cos n\\omega_0 t + b_n\\sin n\\omega_0 t)\\), phần DC \\(a_0/2\\) triệt tiêu, còn lại:\n\\[\\hat{s}(t) = \\sum_{n=1}^{\\infty}(a_n\\sin n\\omega_0 t - b_n\\cos n\\omega_0 t)\\]\n• Tính chất: \\(\\mathcal{H}\\{\\cos\\omega_0 t\\} = \\sin\\omega_0 t\\), \\(\\mathcal{H}\\{\\sin\\omega_0 t\\} = -\\cos\\omega_0 t\\), \\(\\mathcal{H}\\{\\hat{s}(t)\\} = -s(t)\\), trực giao \\(\\int s(t)\\hat{s}(t)dt = 0\\), và \\(E_{\\hat{s}} = E_s\\) (nếu không có DC).',
          plain: 'Hilbert triệt tiêu thành phần một chiều không đổi và làm chậm pha mọi dao động điều hòa đi 90 độ.',
          conditions: 'Với tín hiệu dải hẹp \\(s(t) = A(t)\\cos(\\omega_0 t + \\varphi(t))\\) có \\(\\Delta\\omega \\ll \\omega_0\\), áp dụng gần đúng Bedrosian: \\(\\hat{s}(t) \\approx A(t)\\sin(\\omega_0 t + \\varphi(t))\\).'
        },
        {
          term: 'Tín hiệu giải tích \\(z(t)\\) & Đường bao–Pha–Tần số tức thời',
          symbol: '\\(z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}\\)',
          formal:
            '• Tín hiệu giải tích: \\[z(t) = s(t) + j\\hat{s}(t)\\]\n• Phổ Fourier chỉ còn tần số dương:\n\\[Z(\\omega) = [1 + \\operatorname{sgn}(\\omega)] S(\\omega) = \\begin{cases} 2S(\\omega) & \\omega > 0 \\\\ S(0) & \\omega = 0 \\\\ 0 & \\omega < 0 \\end{cases}\\]\n• Các yếu tố tức thời:\n  – Đường bao tức thời: \\[A(t) = |z(t)| = \\sqrt{s^2(t) + \\hat{s}^2(t)}\\]\n  – Pha tức thời: \\[\\Phi(t) = \\arctan \\frac{\\hat{s}(t)}{s(t)}\\]\n  – Tần số góc tức thời: \\[\\omega(t) = \\frac{d\\Phi(t)}{dt} = \\frac{s(t)\\hat{s}\'(t) - s\'(t)\\hat{s}(t)}{s^2(t) + \\hat{s}^2(t)}\\]',
          plain: 'Năng lượng tín hiệu giải tích gấp đôi tín hiệu thực ban đầu: \\(E_z = E_s + E_{\\hat{s}} = 2E_s\\).',
          conditions: 'Khi xét góc pha \\(\\Phi(t)\\) cần xác định đúng góc phần tư theo dấu của \\((s(t), \\hat{s}(t))\\).'
        },
        {
          term: 'Chuỗi Kotelnikov & Biểu diễn Hình học Không gian Tín hiệu',
          symbol: '\\(N = 2f_c T = 2B,\\; \\|X\\| = \\sqrt{2BP}\\)',
          formal:
            '• Chuỗi Kotelnikov (Mục 4.3.2.1 Slide KMA) cho tín hiệu giới hạn phổ \\(|\\omega| \\le \\omega_c = 2\\pi f_c\\) với \\(\\Delta t = \\frac{1}{2f_c} = \\frac{\\pi}{\\omega_c}\\):\n\\[s(t) = \\sum_{k=-\\infty}^{\\infty} s(k\\Delta t)\\, \\frac{\\sin[\\omega_c(t - k\\Delta t)]}{\\omega_c(t - k\\Delta t)}\\]\n• Năng lượng trên đoạn thời gian \\(T\\) (gồm \\(n = 2f_c T = 2B\\) mẫu): \\[E_s = \\frac{1}{2f_c}\\sum_{k=1}^{n} s_k^2 = T\\cdot P_s \\implies \\|X\\| = \\sqrt{\\sum_{k=1}^{n} s_k^2} = \\sqrt{2f_c T P_s} = \\sqrt{2 B P_s}\\]\n• Không gian tín hiệu Euclid \\(N\\) chiều: Tích vô hướng \\(\\langle s_1, s_2 \\rangle = \\int s_1(t)s_2^*(t)\\,dt\\); Khoảng cách Euclid: \\[d^2(s_1, s_2) = \\|s_1 - s_2\\|^2 = E_1 + E_2 - 2\\operatorname{Re}\\langle s_1, s_2\\rangle\\]',
          plain: 'Mỗi tín hiệu là một điểm/vector trong không gian \\(N = 2B\\) chiều; giải điều chế tối ưu là chọn điểm tín hiệu chuẩn gần với tín hiệu thu nhất theo khoảng cách Euclid!',
          conditions: 'Công thức chuẩn \\(\\|X\\| = \\sqrt{2BP}\\) là nền tảng chứng minh hình cầu công thức Shannon–Hartley ở Bài 4.'
        }
      ],
      comparisons: [
        {
          title: 'Phổ \\(S(\\omega)\\) vs Hilbert \\(\\hat{S}(\\omega)\\) vs Tín hiệu Giải tích \\(Z(\\omega)\\)',
          leftLabel: 'Phổ thực \\(S(\\omega)\\) & Hilbert \\(\\hat{S}(\\omega)\\)',
          leftDesc:
            '• Cả hai đều tồn tại trên trục \\((-\\infty, +\\infty)\\).\n• \\(|\\hat{S}(\\omega)| = |S(\\omega)|\\) mọi \\(\\omega \\ne 0\\), chỉ lệch pha \\(\\mp 90^\\circ\\).',
          rightLabel: 'Phổ Tín hiệu Giải tích \\(Z(\\omega)\\)',
          rightDesc:
            '• Triệt tiêu hoàn toàn miền tần số âm (\\(Z(\\omega) = 0\\) khi \\(\\omega < 0\\)).\n• Nhân đôi ở miền dương (\\(Z(\\omega) = 2S(\\omega)\\) khi \\(\\omega > 0\\)); \\(E_z = 2E_s\\).',
          contrastExample: 'Câu hỏi KMA thường kiểm tra tính chất trực giao \\(s(t)\\perp \\hat{s}(t)\\) và việc triệt tiêu phổ âm của \\(z(t)\\).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Bảng biến đổi Hilbert chuẩn & Ý nghĩa hình học của chuẩn vector \\(\\sqrt{2BP}\\)',
        paragraphs: [
          'Từ công thức \\(H_H(j\\omega) = -j\\operatorname{sgn}(\\omega)\\), mọi cặp biến đổi đối xứng suy ra tức thì: hàm chẵn qua Hilbert thành hàm lẻ và ngược lại; tích vô hướng \\(\\int s(t)\\hat{s}(t)\\,dt = \\frac{1}{2\\pi}\\int S(\\omega)[+j\\operatorname{sgn}(\\omega)S^*(\\omega)]\\,d\\omega = 0\\) (vì phần tử tích phân là hàm LẺ theo \\(\\omega\\) trên \\((-\\infty, +\\infty)\\)!).',
          'Trong không gian hình học \\(n = 2B = 2f_c T\\) chiều, hai tín hiệu trực giao nằm vuông góc với nhau tạo khoảng cách \\(d = \\sqrt{E_1 + E_2}\\); còn hai tín hiệu đối cực \\(s, -s\\) nằm ngược chiều cho khoảng cách lớn gấp đôi chuẩn \\(d = 2\\sqrt{E}\\). Tín hiệu có đáy \\(B = f_c T\\) càng lớn thì độ dài vector \\(\\|X\\| = \\sqrt{2BP}\\) càng dài nên khả năng phân biệt trước nhiễu càng cao.'
        ],
        tableWalkthrough: {
          title: 'Bảng biến đổi Hilbert cho 5 tín hiệu thường gặp',
          columns: ['Tín hiệu gốc \\(s(t)\\)', 'Liên hợp Hilbert \\(\\hat{s}(t)\\)', 'Tín hiệu giải tích \\(z(t) = s(t) + j\\hat{s}(t)\\)'],
          rows: [
            ['Hằng số \\(A\\) (DC)', '\\(0\\)', '\\(A\\)'],
            ['\\(A\\cos(\\omega_0 t + \\varphi_0)\\)', '\\(A\\sin(\\omega_0 t + \\varphi_0)\\)', '\\(A e^{j(\\omega_0 t + \\varphi_0)}\\)'],
            ['\\(A\\sin(\\omega_0 t + \\varphi_0)\\)', '\\(-A\\cos(\\omega_0 t + \\varphi_0)\\)', '\\(-jA e^{j(\\omega_0 t + \\varphi_0)}\\)'],
            ['Xung đơn vị \\(\\delta(t)\\)', '\\(\\frac{1}{\\pi t}\\)', '\\(\\delta(t) + j\\frac{1}{\\pi t}\\)'],
            ['Tuần hoàn \\(\\sum (a_n\\cos + b_n\\sin)\\)', '\\(\\sum (a_n\\sin - b_n\\cos)\\)', '\\(\\sum (a_n - jb_n)e^{jn\\omega_0 t}\\)']
          ],
          explanation: 'Mẹo nhớ: đổi cos thành +sin và đổi sin thành −cos (tức trừ góc pha đi \\(\\pi/2\\)).'
        },
        edgeCases: [
          'Nếu \\(s(t)\\) có thành phần một chiều \\(a_0/2 \\ne 0\\) thì \\(\\hat{s}(t)\\) không chứa thành phần đó, nên \\(E_{\\hat{s}} = E_s - E_{\\text{DC}}\\).'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Liên hệ hình cầu tín hiệu Không gian N = 2BT với công thức Shannon–Hartley',
        definition:
          'Xét tín hiệu thu \\(y(t) = x(t) + n(t)\\) trong băng tần \\(F\\) và thời gian \\(T\\). Do mỗi thành phần độc lập có năng lượng tỉ lệ với công suất (\\(\\|X\\|^2 = 2FT\\, P_s\\), \\(\\|N\\|^2 = 2FT\\, P_n\\)) và \\(x \\perp n\\), vector thu nằm trong hình cầu bán kính \\(\\sqrt{2FT(P_s + P_n)}\\) còn vùng nhiễu quanh mỗi điểm phát là hình cầu bán kính \\(\\sqrt{2FT\\, P_n}\\). Thể tích hình cầu \\(2FT\\) chiều tỉ lệ với lũy thừa \\(2FT\\) của bán kính!',
        workedExample:
          'Tỷ số số trạng thái phân biệt được không vượt quá \\(\\left(\\frac{\\sqrt{P_s+P_n}}{\\sqrt{P_n}}\\right)^{2FT} = \\left(1 + \\frac{P_s}{P_n}\\right)^{FT}\\). Lấy \\(\\frac{1}{T}\\log_2\\) thu lại chính xác công thức \\(C = F\\log_2(1 + P_s/P_n)\\)!'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tách Đường bao, Pha & Tần số tức thời từ tín hiệu điều chế góc',
        level: 'Tiêu chuẩn',
        problem: 'Cho tín hiệu \\(s(t) = 5\\cos(100\\pi t + 2\\sin(10\\pi t))\\) (dải hẹp). Xác định \\(\\hat{s}(t), z(t), A(t), \\Phi(t)\\), tần số tức thời \\(f(t)\\) và cực đại \\(f_{\\max}\\).',
        analysis: 'Áp dụng xấp xỉ Bedrosian dải hẹp: \\(\\hat{s}(t) \\approx 5\\sin(100\\pi t + 2\\sin(10\\pi t))\\).',
        steps: [
          '\\(z(t) = s(t) + j\\hat{s}(t) \\approx 5 e^{j(100\\pi t + 2\\sin(10\\pi t))}\\).',
          'Đường bao tức thời: \\(A(t) = |z(t)| = 5\\text{ V}\\) (không đổi vì đây là điều chế pha/tần).',
          'Pha tức thời: \\(\\Phi(t) = 100\\pi t + 2\\sin(10\\pi t)\\text{ [rad]}\\).',
          'Tần số góc tức thời: \\[\\omega(t) = \\frac{d\\Phi(t)}{dt} = 100\\pi + 20\\pi\\cos(10\\pi t)\\text{ [rad/s]}\\]',
          'Đổi sang Hz: \\[f(t) = \\frac{\\omega(t)}{2\\pi} = 50 + 10\\cos(10\\pi t) \\implies f_{\\max} = 50 + 10 = 60\\text{ Hz}\\]'
        ],
        result: '\\(A(t) = 5\\text{ V},\\; f(t) = 50 + 10\\cos(10\\pi t)\\text{ Hz},\\; f_{\\max} = 60\\text{ Hz}\\).',
        verification: 'Kiểm tra tại \\(t=0\\): đạo hàm sin cho \\(\\cos(0)=1\\), \\(f(0) = 60\\text{ Hz}\\).',
        commonMistakes: [
          'Quên chia \\(2\\pi\\) khi chuyển từ tần số góc \\(\\omega(t)\\) sang tần số \\(f(t)\\).'
        ]
      },
      {
        title: 'Ví dụ 2: Không gian Tín hiệu & Khoảng cách Euclid trong hệ trực giao',
        level: 'Nền tảng',
        problem: 'Cho hai tín hiệu trực giao năng lượng \\(E\\) trên \\([0, T]\\): \\(s_1(t) = \\sqrt{\\frac{2E}{T}}\\cos(\\omega_0 t)\\) và \\(s_2(t) = \\sqrt{\\frac{2E}{T}}\\sin(\\omega_0 t)\\) (\\(\\omega_0 T = 2\\pi k\\)). Tính \\(\\langle s_1, s_2 \\rangle\\) và khoảng cách \\(d(s_1, s_2)\\).',
        analysis: 'Dùng \\(d^2(s_1, s_2) = \\|s_1\\|^2 + \\|s_2\\|^2 - 2\\langle s_1, s_2 \\rangle\\).',
        steps: [
          '\\(\\|s_1\\|^2 = \\|s_2\\|^2 = E\\); tích vô hướng \\(\\langle s_1, s_2 \\rangle = \\frac{E}{T}\\int_0^T \\sin(2\\omega_0 t)\\,dt = 0\\).',
          '\\[d^2(s_1, s_2) = E + E - 0 = 2E \\implies d(s_1, s_2) = \\sqrt{2E}\\]'
        ],
        result: '\\(\\langle s_1, s_2 \\rangle = 0\\); khoảng cách Euclid \\(d(s_1, s_2) = \\sqrt{2E}\\).',
        verification: 'Hai vector trực giao độ dài \\(\\sqrt{E}\\) tạo cạnh huyền \\(\\sqrt{E+E} = \\sqrt{2E}\\).',
        commonMistakes: [
          'Nhầm khoảng cách cặp trực giao (\\(\\sqrt{2E}\\)) với cặp đối cực BPSK (\\(2\\sqrt{E}\\)).'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Biến đổi Hilbert làm thay đổi tần số và làm suy giảm biên độ phổ.',
          reality: 'Vì \\(|H_H(j\\omega)| = 1\\) với mọi \\(\\omega \\ne 0\\), biến đổi Hilbert KHÔNG đổi biên độ phổ và KHÔNG đổi tần số — nó chỉ quay pha \\(\\mp 90^\\circ\\) và cắt bỏ phần DC \\(\\omega = 0\\).',
          why: 'Thường bị nhầm với mạch tích phân hoặc vi phân có hệ số \\(\\omega\\).'
        }
      ],
      examTraps: [
        {
          trap: 'Câu hỏi về trực giao và năng lượng của \\(\\hat{s}(t)\\) và \\(z(t)\\).',
          howToAvoid: 'Nhớ 3 tính chất: \\(s(t) \\perp \\hat{s}(t)\\); \\(E_{\\hat{s}} = E_s\\) (không có DC); \\(E_z = 2E_s\\).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-10-a',
          kind: 'conceptual',
          prompt: 'Khi áp dụng Biến đổi Hilbert hai lần liên tiếp lên tín hiệu xoay chiều \\(s(t)\\), ta nhận được hàm gì?',
          hint: 'Tính \\((-j\\operatorname{sgn}(\\omega))^2\\).',
          modelAnswer: '\\(\\mathcal{H}\\{\\mathcal{H}\\{s(t)\\}\\} = -s(t)\\) (đảo dấu toàn bộ tín hiệu).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Hilbert: \\(H_H(j\\omega) = -j\\operatorname{sgn}(\\omega)\\); tuần hoàn đổi \\(\\cos \\to \\sin\\), \\(\\sin \\to -\\cos\\), triệt tiêu DC; \\(s \\perp \\hat{s}\\); \\(\\mathcal{H}^2\\{s\\} = -s\\).',
        'Tín hiệu giải tích \\(z(t) = s(t) + j\\hat{s}(t)\\) triệt tiêu phổ âm \\(\\omega < 0\\), nhân đôi phổ dương và \\(E_z = 2E_s\\).',
        '\\(A(t) = \\sqrt{s^2+\\hat{s}^2}\\), \\(\\omega(t) = d\\Phi/dt\\); Kotelnikov: \\(\\Delta t = 1/(2f_c)\\); Chuẩn vector \\(\\|X\\| = \\sqrt{2BP}\\).'
      ],
      connectionToNext: 'Hoàn tất trọn vẹn 4 Chương của môn Cơ sở Lý thuyết Truyền tin! Hãy chuyển sang Lộ trình 80/20, Hệ thống Công thức và Phòng Thi thử.',
      practiceRecommendation: 'Ôn lại toàn bộ 32 công thức trong Tab "Công thức & Giải bài" với chế độ MathML chuẩn hóa.'
    },
    assessment: {
      relatedCloCodes: ['LO-3.2'],
      practiceFocus: 'Biến đổi Hilbert tuần hoàn/không tuần hoàn, tín hiệu giải tích, Kotelnikov và không gian tín hiệu.',
      sources: [
        { documentId: 'src-0016', location: 'Chương 4.pdf · Mục 4.3.1 & 4.3.2' },
        { documentId: 'src-0005', location: 'CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx' },
        { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Phần Chương 4' }
      ]
    }
  }
};
