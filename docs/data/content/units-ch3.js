/**
 * Deep Self-Study Learning Units: Chương 3 (Mã hóa Nguồn & Mã hóa Kênh / Mã Khống chế Sai)
 * Grounded in KMA Lecture Slides (src-0015 Chương 3.pdf),
 * KMA Notes (src-0002 C2 CSLTM (CSLTTT).docx, src-0004 Câu hỏi lý thuyết CSLTTT.docx),
 * Textbook & Exercises (src-0010, src-0018, src-0019),
 * and Sample/Past Exams (src-0017 de-mau.pdf, src-0023..0081).
 *
 * Uses standardized LaTeX delimiters \(...\) (inline) and \[...\] (display) rendered to native MathML.
 */

export const UNITS_CH3 = {
  'lu-cslttt-05': {
    unitId: 'lu-cslttt-05',
    chapterId: 'C3',
    chapterTitle: 'Chương 3 — Lý thuyết Mã hóa (Mã Nguồn & Mã Khống chế Sai)',
    title: 'Bài 5: Cơ sở Mã hóa, Độ dư Mã, 4 Cách Biểu diễn, Tính Prefix & Kraft–McMillan',
    subtitle: 'Phân loại mã (đều/không đều, đơn trị, prefix, tối ưu), độ dư mã nguồn vs kênh, cây mã, vector–đa thức và định lý Kraft–McMillan',
    estimatedMinutes: 25,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Phân biệt hai hướng đối lập trong lý thuyết mã: Mã hóa nguồn (giảm độ dư \\(D_{\\text{mã}} \\to 0\\), tăng hữu hiệu) và Mã hóa kênh (chủ động tăng độ dư có kiểm soát \\(r = n - k\\) để chống nhiễu).',
        'Hiểu phân cấp 4 lớp bộ mã: Bộ mã bất kỳ \\(\\supset\\) Không suy biến \\(\\supset\\) Giải mã đơn trị (UD) \\(\\supset\\) Tiền tố (Prefix-free), và 4 cách biểu diễn bộ mã (bảng, cây, vector, đa thức \\(GF(2)\\)).',
        'Nắm vững điều kiện cần và đủ Kraft–McMillan \\(\\sum_{i=1}^s m^{-l_i} \\le 1\\), công thức \\(L_{\\text{tb}}\\), hiệu suất mã \\(\\eta\\) và độ dư mã \\(D_{\\text{mã}}\\).'
      ],
      applied: [
        'Kiểm tra nhanh một tập từ mã là Prefix hay giải mã đơn trị thông qua cây mã hoặc thử ghép chuỗi gây nhập nhằng.',
        'Xác định bộ độ dài \\(\\{l_i\\}\\) có lập được mã Prefix cơ số \\(m\\) hay không và tính chính xác \\(L_{\\text{tb}}, \\eta, D_{\\text{mã}}, K_n\\).'
      ]
    },
    learningContext: {
      problemSolved:
        'Trước khi tối ưu độ dài (Huffman) hay thêm bit sửa sai (Hamming/Cyclic), phải hiểu quy tắc biểu diễn tin thành chuỗi ký hiệu không nhập nhằng khi truyền liên tiếp không có ký tự phân cách.',
      whyLearnIt:
        'Đề mẫu 801 (Câu 22, 36), Giữa kỳ 2024 và KTHP 2021–2022 hỏi trực tiếp phân loại mã, độ dư mã, bất đẳng thức Kraft–McMillan và tính hiệu suất \\(\\eta\\).',
      placeInCourse: 'Chương 3 · Cửa ngõ dẫn vào Bài 6 (Huffman) và Bài 7–8 (Hamming, Cyclic).',
      prerequisites: [
        {
          unitId: 'lu-cslttt-02',
          concept: 'Entropy H(A) và Độ dư nguồn',
          recap: 'Entropy nguồn H_m(A) là giới hạn lý tưởng để đo hiệu suất nén η = H_m(A)/L_tb.'
        },
        {
          unitId: 'lu-cslttt-03',
          concept: 'Định lý Shannon II trên kênh có nhiễu',
          recap: 'Kênh có nhiễu đòi hỏi mã hóa kênh tăng độ tin cậy miễn H\'(A) < C\'.'
        }
      ]
    },
    intuition: {
      title: 'Tách từ mã ngay lập tức khi dòng bit không hề có dấu cách',
      everydayScenario:
        'Trên dây truyền chỉ có dãy `01011001...` nối đuôi nhau không có phím Space. Nếu quy ước `A = 0`, `B = 1`, `C = 01` thì khi thu `01`, máy thu chịu chết không biết đó là `AB` hay `C`! Còn nếu không từ mã nào là phần đầu (tiền tố) của từ mã khác (như `A = 0`, `B = 10`, `C = 11`), vừa khớp `0` máy thu xuất `A` ngay mà chẳng cần ngó bit kế tiếp.',
      coreInsight:
        'Tính Prefix đồng nghĩa với việc đặt mọi từ mã ở CÁC LÁ trên cây \\(m\\)-phân. Mỗi nút lá ở tầng sâu \\(l_i\\) chiếm đúng tỷ lệ \\(m^{-l_i}\\) của cây; tổng tỷ lệ lá không thể vượt quá 1 gốc ban đầu — đó chính là Bất đẳng thức Kraft!',
      bridgeToFormal:
        'Mục 3.1.1–3.1.4 trong Slide Chương 3 chuẩn hóa định nghĩa độ dư mã, phân loại 4 lớp bộ mã, 4 cách biểu diễn và Bất đẳng thức Kraft–McMillan.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Bộ mã, cơ số \\(m\\), mã đều vs không đều & 4 cách biểu diễn',
          symbol: '\\(C = \\{c_1, \\dots, c_s\\}\\)',
          formal:
            'Phép mã hóa gán mỗi tin \\(a_i \\in A\\) thành từ mã \\(c_i\\) gồm \\(l_i\\) ký hiệu thuộc bảng chữ cái cơ số \\(m\\) (nhị phân \\(m=2\\)). Nếu \\(l_1 = \\dots = l_s = l_0\\) gọi là MÃ ĐỀU (số từ mã tối đa \\(M_{\\max} = m^{l_0} \\Rightarrow l_0 \\ge \\lceil \\log_m s \\rceil\\)); ngược lại là MÃ KHÔNG ĐỀU.\n4 cách biểu diễn bộ mã chuẩn: (1) Bảng mã (tra ánh xạ \\(a_i \\leftrightarrow c_i\\)); (2) Cây mã \\(m\\)-phân (nhận diện trực quan Prefix); (3) Vector trong không gian \\(GF(m)^n\\); (4) Đa thức \\(c(x)\\) trên \\(GF(2)[x]\\).',
          plain: 'Mã nguồn thường không đều (tin hay gặp nhận từ ngắn); mã khống chế sai kênh thường đều dài \\(n\\) để biểu diễn bằng vector hoặc đa thức.',
          conditions: 'Slide Mục 3.1.1–3.1.4 (src-0015).'
        },
        {
          term: 'Không suy biến \\(\\supset\\) Giải mã đơn trị (UD) \\(\\supset\\) Mã Prefix',
          symbol: '\\(\\text{Prefix} \\subset \\text{UD}\\)',
          formal:
            '• Không suy biến: \\(\\forall i \\ne j \\Rightarrow c_i \\ne c_j\\).\n• Giải mã đơn trị (UD): mọi dãy ghép hữu hạn từ mã chỉ phân tích được thành duy nhất một dãy tin nguồn.\n• Mã tiền tố / tách được ngay (Prefix-free): không có từ mã \\(c_i\\) nào trùng với đoạn đầu của một từ mã \\(c_j\\) khác.',
          plain: 'Tất cả mã Prefix đều giải mã đơn trị tức thì; nhưng `{0, 01}` giải mã đơn trị được (phải đợi xem sau `0` có `1` không) dù không phải Prefix.',
          conditions: 'Đề thi hay gài bẫy đảo ngược chiều bao hàm: Prefix là tập con chặt của UD.'
        },
        {
          term: 'Bất đẳng thức Kraft–McMillan',
          symbol: '\\(\\sum_{i=1}^s m^{-l_i} \\le 1\\)',
          formal:
            'Điều kiện CẦN và ĐỦ để tồn tại một bộ mã Prefix cơ số \\(m\\) có bộ độ dài \\(l_1, \\dots, l_s\\) (Kraft), và cũng là điều kiện CẦN đối với mọi bộ mã giải mã đơn trị (McMillan):\n\\[\\sum_{i=1}^{s} m^{-l_i} \\le 1\\]',
          plain: 'Nếu tổng \\(\\sum m^{-l_i} > 1\\) thì chắc chắn không thể xây dựng mã giải mã đơn trị với bộ độ dài đó.',
          conditions: 'Kiểm tra thật kỹ cơ số \\(m\\) (nhị phân \\(2^{-l_i}\\), tam phân \\(3^{-l_i}\\)).'
        },
        {
          term: 'Độ dài trung bình, Hiệu suất mã & Độ dư mã \\(D_{\\text{mã}}\\)',
          symbol: '\\(L_{\\text{tb}},\\; \\eta,\\; D_{\\text{mã}}\\)',
          formal:
            '• Độ dài trung bình: \\[L_{\\text{tb}} = \\sum_{i=1}^s p(a_i) l_i\\]\n• Hiệu suất nén (thống kê): \\[\\eta = \\frac{H_m(A)}{L_{\\text{tb}}} = \\frac{H_2(A)}{L_{\\text{tb}} \\log_2 m} \\le 1\\]\n• Độ dư của mã nguồn: \\[D_{\\text{mã}} = 1 - \\eta = 1 - \\frac{H_m(A)}{L_{\\text{tb}}}\\]\n• Còn đối với mã khối đều \\((n, k)\\) chống nhiễu trên kênh: độ dư cấu trúc là \\[D_{\\text{kênh}} = 1 - R = 1 - \\frac{k}{n} = \\frac{r}{n}\\]',
          plain: 'Mã nguồn tìm cách kéo \\(D_{\\text{mã}} \\to 0\\); mã kênh lại cố ý tạo độ dư \\(r/n > 0\\) có quy luật để sửa lỗi.',
          conditions: 'Cả tử và mẫu của \\(\\eta\\) phải quy về cùng đơn vị (Bit hoặc ký hiệu \\(m\\)-phân).'
        }
      ],
      comparisons: [
        {
          title: 'Đối chiếu Mã hóa Nguồn vs Mã hóa Kênh',
          leftLabel: 'Mã hóa Nguồn (Nén tin)',
          leftDesc:
            '• Mục tiêu: Giảm \\(L_{\\text{tb}}\\), giảm độ dư thống kê \\(\\Rightarrow\\) tăng TÍNH HỮU HIỆU.\n• Tính chất: Không đều, phải thỏa Prefix / UD.\n• Đại diện: Shannon–Fano, Huffman, Lempel–Ziv.',
          rightLabel: 'Mã hóa Kênh (Chống nhiễu)',
          rightDesc:
            '• Mục tiêu: Thêm \\(r = n - k\\) dấu kiểm tra \\(\\Rightarrow\\) tăng ĐỘ TIN CẬY.\n• Tính chất: Thường là mã khối đều dài \\(n\\), biểu diễn vector/đa thức.\n• Đại diện: Chẵn lẻ, Hamming, Mã khối tuyến tính, Cyclic.',
          contrastExample: 'Mệnh đề đúng: Mã hóa nguồn rút gọn bit thừa trước khi Mã hóa kênh chèn bit bảo vệ.'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Thuật toán kiểm tra điều kiện Prefix & Tính đơn trị trên Cây mã',
        paragraphs: [
          'Để kiểm tra bộ mã nhị phân \\(C\\) có phải Prefix hay không, vẽ cây nhị phân từ gốc với nhánh `0` bên trái và nhánh `1` bên phải. Tập \\(C\\) là mã Prefix khi và chỉ khi mọi từ mã nằm ở nút lá (không có từ mã nào nằm trên đường đi tới từ mã dài hơn).'
        ],
        algorithmSpec: {
          input: 'Bộ từ mã \\(C = \\{c_1, \\dots, c_s\\}\\) cơ số \\(m\\) và phân bố xác suất \\(p(a_i)\\)',
          output: 'Phân loại (Prefix / UD / Suy biến), tổng Kraft \\(K\\), \\(L_{\\text{tb}}, \\eta, D_{\\text{mã}}\\)',
          steps: [
            'Bước 1: Sắp xếp độ dài \\(l_1 \\le l_2 \\le \\dots \\le l_s\\) và tính tổng Kraft \\(K = \\sum_{i=1}^s m^{-l_i}\\). Nếu \\(K > 1\\) kết luận ngay KHÔNG giải mã đơn trị.',
            'Bước 2: So sánh từng cặp \\(c_i, c_j\\) (\\(l_i \\le l_j\\)): nếu không có \\(c_i\\) nào là tiền tố của \\(c_j\\) thì kết luận là mã Prefix.',
            'Bước 3: Tính \\(L_{\\text{tb}} = \\sum p(a_i) l_i\\), \\(\\eta = H(A)/(L_{\\text{tb}}\\log_2 m)\\) và \\(D_{\\text{mã}} = 1 - \\eta\\).'
          ],
          dryRun: {
            setup: 'Kiểm tra \\(C = \\{0, 10, 110, 111\\}\\) với \\(p = (0{,}5;\\, 0{,}25;\\, 0{,}125;\\, 0{,}125)\\).',
            traceSteps: [
              'Tổng Kraft: \\(2^{-1} + 2^{-2} + 2^{-3} + 2^{-3} = 0{,}5 + 0{,}25 + 0{,}125 + 0{,}125 = 1 \\le 1\\).',
              'Không từ mã nào là phần đầu của từ mã khác \\(\\Rightarrow\\) Mã Prefix (lá đầy cây nhị phân).',
              '\\(L_{\\text{tb}} = 1(0{,}5) + 2(0{,}25) + 3(0{,}25) = 1{,}75 = H(A) \\Rightarrow \\eta = 100\\%,\\; D_{\\text{mã}} = 0\\).'
            ],
            result: 'Mã Prefix tối ưu tuyệt đối (hiệu suất 100%, độ dư bằng 0).'
          }
        },
        edgeCases: [
          'Cẩn thận bộ mã \\(\\{0, 01, 10\\}\\): Dù mọi từ mã khác nhau (không suy biến) và \\(K = 2^{-1}+2^{-2}+2^{-2} = 1 \\le 1\\), nó KHÔNG giải mã đơn trị vì chuỗi `010` tách được thành `0 + 10` hoặc `01 + 0`! Nhớ rằng tổng Kraft \\(\\le 1\\) chỉ bảo đảm TỒN TẠI ÍT NHẤT MỘT bộ mã Prefix có độ dài đó, chứ không nói MỌI bộ mã có độ dài đó đều đơn trị.'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Biểu diễn cây mã, điều kiện cây đủ & Thuật toán Sardinas–Patterson',
        definition:
          'Trên cây nhị phân đủ (khi \\(\\sum 2^{-l_i} = 1\\)), mọi nút trong đều có đúng 2 nhánh con. Nếu tổng Kraft \\(K < 1\\), cây còn nhánh lá bỏ trống — chứng tỏ vẫn còn dư địa rút ngắn ít nhất một từ mã mà vẫn giữ được tính Prefix.',
        workedExample:
          'Với \\(l = (2, 2, 3, 3, 3)\\): \\(K = 2(1/4) + 3(1/8) = 7/8 < 1\\), cây còn trống đúng 1 lá dài 3 bit (tức có thể rút bớt một từ dài 3 thành độ dài 2? Không: \\(2^{-2}-2^{-3}=1/8\\), ta có thể rút một từ dài 3 xuống 2 thành `(2,2,2,3,3)` vì \\(3/4 + 2/8 = 1\\)!).'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Kiểm tra Bất đẳng thức Kraft–McMillan',
        level: 'Nền tảng',
        problem: 'Cho 5 tin với bộ độ dài nhị phân dự kiến \\(l = (1, 2, 3, 3, 3)\\). Có tồn tại mã Prefix cho bộ độ dài này không? Nếu đổi \\(l_1 = 2\\) thành \\((2, 2, 3, 3, 3)\\) thì sao?',
        analysis: 'Tính tổng trọng số Kraft \\(K = \\sum 2^{-l_i}\\) và so sánh với 1.',
        steps: [
          'Trường hợp 1: \\[K = 2^{-1} + 2^{-2} + 3\\cdot 2^{-3} = 0{,}5 + 0{,}25 + 0{,}375 = 1{,}125 > 1\\] \\(\\Rightarrow\\) KHÔNG tồn tại bất kỳ mã Prefix hay giải mã đơn trị nào.',
          'Trường hợp 2: \\[K = 2\\cdot 2^{-2} + 3\\cdot 2^{-3} = 0{,}5 + 0{,}375 = 0{,}875 \\le 1\\] \\(\\Rightarrow\\) Tồn tại mã Prefix, ví dụ \\(\\{00, 01, 100, 101, 110\\}\\).'
        ],
        result: '\\((1,2,3,3,3)\\): vô nghiệm; \\((2,2,3,3,3)\\): hợp lệ (\\(K = 0{,}875\\)).',
        verification: 'Kiểm chứng `math-solver.js`: `checkCodeProperties(["00","01","100","101","110"], 2)` trả về `isPrefix: true`, `kraftSum: 0.875`.',
        commonMistakes: [
          'Tưởng phải có \\(K = 1\\) mới tồn tại mã Prefix (chỉ cần \\(K \\le 1\\)).'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Hễ bộ độ dài thỏa \\(\\sum 2^{-l_i} \\le 1\\) thì gán đại các chuỗi bit đúng độ dài đó đều sẽ giải mã đơn trị.',
          reality: 'Kraft chỉ khẳng định TỒN TẠI cách gán không trùng tiền tố (Prefix); nếu bạn chọn nhầm nút cha và nút con cùng làm từ mã (như `{0, 01, 10}`), vẫn không giải mã đơn trị được.',
          why: 'Nhầm lẫn giữa sự tồn tại một cấu hình hợp lệ với mọi cấu hình tùy ý.'
        }
      ],
      examTraps: [
        {
          trap: 'Mã cơ số \\(m = 3\\) hoặc \\(m = 4\\) trong câu hỏi Kraft và hiệu suất \\(\\eta\\).',
          howToAvoid: 'Dùng \\(\\sum m^{-l_i} \\le 1\\) và chia \\(L_{\\text{tb}}\\) cho đúng cơ số: \\(\\eta = H_2(A)/(L_{\\text{tb}}\\log_2 m)\\).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-05-a',
          kind: 'conceptual',
          prompt: 'Bộ mã \\(\\{0, 01, 10\\}\\) có phải mã giải mã đơn trị không? Hãy chứng minh ngắn gọn.',
          hint: 'Thử ghép chuỗi `010`.',
          modelAnswer: 'Không! Chuỗi `010` giải mã được theo 2 cách khác nhau: `0 + 10` hoặc `01 + 0`, dù mọi từ mã đôi một khác nhau.'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Mã nguồn giảm độ dư (tăng hữu hiệu); Mã kênh thêm bit kiểm tra (tăng độ tin cậy).',
        'Prefix \\(\\subset\\) Giải mã đơn trị \\(\\subset\\) Không suy biến; Điều kiện Kraft–McMillan: \\(\\sum m^{-l_i} \\le 1\\).',
        '\\(L_{\\text{tb}} = \\sum p(a_i) l_i\\), \\(\\eta = H_m(A)/L_{\\text{tb}}\\), \\(D_{\\text{mã}} = 1 - \\eta\\).'
      ],
      connectionToNext: 'Bài 6 xây dựng hai thuật toán lập mã Prefix tốt nhất theo Định lý Shannon I: Shannon–Fano và Huffman.',
      practiceRecommendation: 'Luôn kiểm tra lại tổng Kraft \\(\\le 1\\) trước khi nộp kết quả từ mã.'
    },
    assessment: {
      relatedCloCodes: ['LO-2.1'],
      practiceFocus: 'Phân loại mã, độ dư mã, biểu diễn cây mã và Kraft–McMillan.',
      sources: [
        { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 1–12' },
        { documentId: 'src-0002', location: 'C2 CSLTM (CSLTTT).docx · Mã hóa nguồn' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 22, 36' }
      ]
    }
  },

  'lu-cslttt-06': {
    unitId: 'lu-cslttt-06',
    chapterId: 'C3',
    chapterTitle: 'Chương 3 — Lý thuyết Mã hóa (Mã Nguồn & Mã Khống chế Sai)',
    title: 'Bài 6: Định lý Shannon I, Shannon–Fano & Thuật toán Huffman (2-phân và m-phân)',
    subtitle: 'Cận dưới Entropy H_m(A) ≤ L_tb < H_m(A)+1, ghép khối N tin, quy trình Top-Down Shannon–Fano và Bottom-Up Huffman theo quy ước nhánh KMA',
    estimatedMinutes: 30,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Hiểu sâu Định lý Shannon I (mã hóa nguồn không nhiễu): \\(H_m(A)\\) là giới hạn nén tuyệt đối; ghép khối \\(N\\) tin đưa \\(L_{\\text{tb}}^{(N)}/N \\to H_m(A)\\).',
        'Phân biệt tư duy Top-Down (chia đôi cân xác suất) của Shannon–Fano và Bottom-Up (gộp 2 tin nhỏ nhất liên tiếp) của Huffman (luôn tối ưu tuyệt đối).',
        'Hiểu quy tắc bổ sung tin giả \\(p = 0\\) cho Huffman \\(m\\)-phân khi \\((s - 1) \\bmod (m - 1) \\ne 0\\).'
      ],
      applied: [
        'Thực hiện đúng thuật toán Huffman nhị phân và \\(m\\)-phân theo quy ước KMA (nhánh trên = `1`, nhánh dưới = `0`).',
        'Xử lý chuẩn xác các nút đồng hạng (tie-breaking) và kiểm chứng kết quả bất biến \\(L_{\\text{tb}}, \\eta\\).'
      ]
    },
    learningContext: {
      problemSolved:
        'Làm thế nào tìm ra bộ mã Prefix có độ dài trung bình \\(L_{\\text{tb}}\\) NHỎ NHẤT có thể từ một phân bố xác suất nguồn cho trước?',
      whyLearnIt:
        'Dạng bài Huffman xuất hiện cực kỳ đều đặn trong Đề mẫu 801 (Câu 35, 38), KTHP 2021–2022 (Câu 17, 23, 38) và Giữa kỳ 2024 (Câu 27, 28, 36).',
      placeInCourse: 'Chương 3 · Thuật toán trọng tâm của phần Mã hóa nguồn.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-05',
          concept: 'Mã Prefix & Bất đẳng thức Kraft–McMillan',
          recap: 'Thuật toán Huffman tự động sinh cây mã có mọi từ mã nằm ở lá, thỏa mãn Kraft ≤ 1 và tối thiểu hóa ∑p(aᵢ)lᵢ.'
        }
      ]
    },
    intuition: {
      title: 'Đẩy tin hiếm nhất xuống đáy cây, gộp cặp nhỏ nhất từ dưới lên',
      everydayScenario:
        'Nếu bạn cần xếp các vật vào ngăn kéo có nhiều tầng từ nông (1 bit) đến sâu (6 bit), hãy chọn 2 món ÍT DÙNG NHẤT cột chung vào 1 ngăn sâu trước, coi cặp đó như 1 gói mới rồi lặp lại. Nhờ gộp từ đáy lên, tin xác suất cao nhất luôn nằm sát gốc nhất.',
      coreInsight:
        'Đổi quy ước nhánh (`1/0` thành `0/1`) hay hoán vị hai nút cùng xác suất làm chuỗi bit từng tin thay đổi, nhưng độ dài từng tin \\(l_i\\) (và \\(L_{\\text{tb}}, \\eta\\)) của mã Huffman luôn TỐI ƯU VÀ BẤT BIẾN.',
      bridgeToFormal:
        'Dưới đây là Định lý Shannon I, đặc tả từng bước của Shannon–Fano và Huffman 2/m-phân kèm quy ước tie-breaking trong KMA.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Định lý Shannon thứ nhất (Mã hóa nguồn không nhiễu)',
          symbol: '\\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\)',
          formal:
            'Với mọi nguồn rời rạc \\(A\\) có Entropy \\(H_m(A)\\) (theo cơ số mã \\(m\\)) truyền qua kênh không nhiễu, mọi mã giải mã đơn trị đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và luôn tồn tại mã Prefix đạt:\n\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\]\nNếu ghép từng khối \\(N\\) tin độc lập liên tiếp thành một siêu-tin: \\[H_m(A) \\le \\frac{L_{\\text{tb}}^{(N)}}{N} < H_m(A) + \\frac{1}{N} \\xrightarrow{N \\to \\infty} H_m(A)\\]',
          plain: 'Ghép khối \\(N\\) tin giúp chia phần dư "lẻ 1 bit" cho \\(N\\), đưa hiệu suất nén tiến sát 100%.',
          conditions: 'Áp dụng cho kênh không nhiễu.'
        },
        {
          term: 'Thuật toán Shannon–Fano (Top-Down)',
          symbol: 'Chia đôi cân xác suất',
          formal:
            '1. Xếp tin theo thứ tự giảm dần \\(p(a_1) \\ge \\dots \\ge p(a_s)\\).\n2. Chia thành 2 nhóm (nhóm trên, nhóm dưới) sao cho \\(\\left|\\sum_{\\text{trên}} p - \\sum_{\\text{dưới}} p\\right|\\) nhỏ nhất.\n3. Gán bit `1` cho nhóm trên, `0` cho nhóm dưới (hoặc ngược lại nhất quán).\n4. Lặp đệ quy cho từng nhóm đến khi mỗi nhóm còn 1 tin.',
          plain: 'Dễ chia bằng tay nhưng không đảm bảo tối ưu tuyệt đối trong mọi trường hợp.',
          conditions: 'Với một số nguồn có xác suất sát nhau, Shannon–Fano cho \\(L_{\\text{tb}}\\) lớn hơn Huffman.'
        },
        {
          term: 'Thuật toán Huffman 2-phân & m-phân (Quy ước KMA)',
          symbol: '\\((s - 1) \\bmod (m - 1) = 0\\)',
          formal:
            '• Gộp 2 nút nhỏ nhất (tổng quát \\(m\\) nút nhỏ nhất) thành nút mới có xác suất bằng tổng.\n• Với \\(m > 2\\): điều kiện bước cuối còn đúng \\(m\\) nhánh là \\((s - 1) \\bmod (m - 1) = 0\\); nếu dư \\(r \\ne 0\\), thêm \\(k = (m - 1) - r\\) tin giả \\(p = 0\\) trước bước gộp đầu tiên!\n• Gán nhãn quy ước KMA: nhánh TRÊN = `1`, nhánh DƯỚI = `0`, đọc từ GỐC cây về từng LÁ.',
          plain: 'Tin có xác suất \\(p(a_i) = 2^{-l_i}\\) luôn được Huffman gán đúng độ dài \\(l_i\\) và đạt \\(\\eta = 100\\%\\).',
          conditions: 'Đảo quy ước thành trên=`0`/dưới=`1` làm mã của `a₁` thành `0` thay vì `1`, không làm đổi \\(L_{\\text{tb}}\\).'
        }
      ],
      comparisons: [
        {
          title: 'Shannon–Fano vs Huffman',
          leftLabel: 'Shannon–Fano (Top-Down)',
          leftDesc:
            '• Chia danh sách từ trên xuống thành 2 phần tổng gần bằng nhau.\n• Đôi khi KHÔNG tối ưu (\\(L_{\\text{tb}} > L_{\\text{Huffman}}\\)).',
          rightLabel: 'Huffman (Bottom-Up)',
          rightDesc:
            '• Gộp các tin nhỏ nhất từ dưới lên.\n• CHỨNG MINH ĐƯỢC TỐI ƯU: mọi mã Prefix từng tin đều có \\(L_{\\text{tb}} \\ge L_{\\text{Huffman}}\\).',
          contrastExample: 'Với \\(p = (0{,}35;\\, 0{,}17;\\, 0{,}17;\\, 0{,}16;\\, 0{,}15)\\), Shannon–Fano ra \\(L_{\\text{tb}} = 2{,}35\\) còn Huffman đạt \\(2{,}30\\).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Đặc tả thuật toán & Chạy tay Huffman chuẩn KMA (gồm xử lý đồng hạng)',
        paragraphs: [
          'Kinh nghiệm thực tế trên Đề mẫu 801 (Câu 35, 38), KTHP 2021–2022 (Câu 17, 23, 38) và Giữa kỳ 2024 cho thấy KMA xếp xác suất giảm dần từ trên xuống dưới, đặt nút gộp mới lên cao nhất trong nhóm bằng xác suất (hoặc giữ ổn định) và gán nhánh trên = `1`, nhánh dưới = `0`.',
          'Để đối chiếu chắc chắn trong đề trắc nghiệm: hãy tính \\(L_{\\text{tb}}\\) và độ dài từng tin trước, sau đó kiểm tra tin xác suất lớn nhất \\(a_1\\) để xác định tức thì đề đang dùng nhánh trên=`1` hay trên=`0`!'
        ],
        algorithmSpec: {
          input: 'Danh sách tin \\(a_1, \\dots, a_s\\) với \\(p(a_1) \\ge \\dots \\ge p(a_s)\\), cơ số \\(m\\), quy ước nhánh (trên=`1`, dưới=`0`)',
          output: 'Cây mã, bộ từ mã \\(c(a_i)\\), \\(L_{\\text{tb}}, \\eta\\)',
          steps: [
            'Bước 1 (Tin giả nếu \\(m > 2\\)): Tính \\(r = (s - 1) \\bmod (m - 1)\\). Nếu \\(r \\ne 0\\), thêm \\((m - 1) - r\\) tin giả \\(p = 0\\) vào cuối.',
            'Bước 2 (Vòng lặp gộp): Chọn \\(m\\) nút xác suất nhỏ nhất, gộp thành nút cha \\(g\\) có xác suất bằng tổng. Gắn nhánh trên=`1` ... nhánh dưới=`0`.',
            'Bước 3 (Sắp xếp lại): Chèn \\(g\\) vào danh sách sao cho vẫn không tăng (quy ước đặt trên hay giữ ổn định phải nhất quán cả bài).',
            'Bước 4 (Đọc ngược từ gốc → lá): Lần lượt ghép các bit nhánh từ gốc đến từng lá để ra \\(c(a_i)\\), rồi tính \\(L_{\\text{tb}}\\) và \\(\\eta\\).'
          ],
          dryRun: {
            setup: 'Đề mẫu 801 Câu 35 & 38: \\(p = (1/2, 1/4, 1/8, 1/32, 1/32, 1/32, 1/64, 1/64)\\), \\(m = 2\\).',
            traceSteps: [
              'Gộp \\(a_7(1/64)\\) + \\(a_8(1/64) \\to g_1 = 1/32\\). Danh sách có 4 phần tử \\(1/32\\).',
              'Gộp cặp \\(1/32 \\to g_2 = 1/16\\); cặp \\(1/32\\) còn lại \\(\\to g_3 = 1/16\\); rồi \\(g_2 + g_3 \\to g_4 = 1/8\\).',
              'Tiếp tục: \\(a_3(1/8)+g_4 \\to 1/4\\); \\(a_2+1/4 \\to 1/2\\); \\(a_1+1/2 \\to 1\\).',
              'Độ dài chuẩn: \\(l = (1, 2, 3, 5, 5, 5, 6, 6) \\Rightarrow L_{\\text{tb}} = 2{,}03125\\text{ bit/tin} = H(A) \\Rightarrow \\eta = 100\\%\\).'
            ],
            result: '\\(c(a_7)\\) dài 6 bit dạng `000001` (nếu giữ ổn định) hoặc `000101` (nếu đặt nút gộp lên đầu nhóm đồng hạng); \\(L_{\\text{tb}} = 2{,}03125\\text{ bit/tin}\\).'
          }
        },
        edgeCases: [
          'Đừng bao giờ quên kiểm tra tin giả khi \\(m = 3, 4\\) — thiếu tin giả khiến bước cuối gộp thiếu nhánh làm \\(L_{\\text{tb}}\\) xấu đi!'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Ví dụ Huffman Tam phân (\\(m = 3\\)) cần thêm tin giả \\(p = 0\\)',
        definition:
          'Cho \\(s = 6\\) tin nguồn \\(p = (0{,}30;\\, 0{,}25;\\, 0{,}20;\\, 0{,}12;\\, 0{,}08;\\, 0{,}05)\\), lập mã tam phân \\(\\{0, 1, 2\\}\\). Vì \\((6 - 1) \\bmod (3 - 1) = 1 \\ne 0\\), cần thêm \\(k = (3-1) - 1 = 1\\) tin giả \\(p(a_7) = 0\\) để có 7 phần tử.',
        workedExample:
          'Lần 1 gộp 3 phần tử cuối (\\(0{,}08 + 0{,}05 + 0 = 0{,}13\\)), còn 5 phần tử. Lần 2 gộp (\\(0{,}12 + 0{,}13 + 0{,}20 = 0{,}45\\)), còn 3 phần tử (\\(0{,}45;\\, 0{,}30;\\, 0{,}25\\)) vừa khít gốc. Độ dài thu được \\((1, 1, 2, 2, 3, 3) \\Rightarrow L_{\\text{tb}} = 1{,}58\\text{ ký hiệu tam phân/tin}\\), hiệu suất \\(\\eta = \\frac{H_2(A)/\\log_2 3}{1{,}58} \\approx 94{,}25\\%\\).'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tính nhanh Shannon–Fano và so sánh với Huffman trên nguồn 4 tin',
        level: 'Nền tảng',
        problem: 'Cho nguồn \\(A = \\{a_1, a_2, a_3, a_4\\}\\) có xác suất \\((0{,}4;\\, 0{,}3;\\, 0{,}2;\\, 0{,}1)\\). Tính \\(L_{\\text{tb}}\\) theo thuật toán Shannon–Fano và thuật toán Huffman.',
        analysis: 'So sánh cách chia Top-Down (cân đối 0,4 vs 0,6 hoặc 0,7 vs 0,3? \\(|0{,}4 - 0{,}6| = 0{,}2 < |0{,}7 - 0{,}3| = 0{,}4\\)) với gộp đáy của Huffman.',
        steps: [
          'Shannon–Fano: Chia lần 1 thành \\(\\{a_1\\}\\) (tổng 0,4, mã `1`) và \\(\\{a_2, a_3, a_4\\}\\) (tổng 0,6, mã `0...`). Chia tiếp \\(\\{a_2\\}\\) (`01`) và \\(\\{a_3, a_4\\}\\) (`001`, `000`). Độ dài: \\((1, 2, 3, 3) \\Rightarrow L_{\\text{SF}} = 0{,}4(1) + 0{,}3(2) + 0{,}3(3) = 1{,}9\\text{ bit/tin}\\).',
          'Huffman: Gộp \\(0{,}2 + 0{,}1 = 0{,}3\\) (`g₁`), sắp xếp lại `(0,4; 0,3; 0,3)`. Gộp tiếp \\(0{,}3 + 0{,}3 = 0{,}6\\), rồi \\(0{,}4 + 0{,}6 = 1\\). Độ dài: \\((1, 2, 3, 3)\\) nếu gộp `0,3` nhỏ dưới cùng ⇒ cũng ra \\(L_{\\text{Huff}} = 1{,}9\\) hoặc gộp \\(0{,}4 + 0{,}3\\) cho `(2, 2, 2, 2)` \\(= 2{,}0\\)? Sai! `0,3+0,3=0,6` luôn nhỏ hơn `0,4+0,3`, nên \\(L_{\\text{Huff}} = 1{,}9\\) là tối ưu.'
        ],
        result: '\\(L_{\\text{SF}} = L_{\\text{Huff}} = 1{,}9\\text{ bit/tin}\\), \\(H(A) \\approx 1{,}8464\\text{ bit/tin}\\), \\(\\eta \\approx 97{,}18\\%\\).',
        verification: 'Kiểm chứng `math-solver.js`: `buildHuffman(["a1","a2","a3","a4"], [0.4,0.3,0.2,0.1]).avgLength === 1.9`.',
        commonMistakes: [
          'Trong Shannon–Fano chia lệch `0,4+0,3=0,7` vs `0,3` thay vì `0,4` vs `0,6`.'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Mã Huffman luôn đạt hiệu suất 100%.',
          reality: 'Chỉ đạt 100% khi mọi xác suất là \\(m^{-k_i}\\). Tổng quát \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\) vì độ dài từ mã phải là số nguyên.',
          why: 'Các bài mẫu KMA thường chọn phân số \\(1/2^k\\) cho số đẹp nên dễ ngộ nhận.'
        }
      ],
      examTraps: [
        {
          trap: 'Câu hỏi xác định từ mã của một tin trong Huffman khi có nhiều cặp xác suất bằng nhau (như 1/32, 1/64).',
          howToAvoid: 'Kiểm tra độ dài \\(l_i\\) trước để loại đáp án sai độ dài, rồi đối chiếu quy ước KMA (trên=`1`, dưới=`0`).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-06-a',
          kind: 'application',
          prompt: 'Với nguồn có \\(s = 8\\) tin, lập mã Huffman cơ số \\(m = 4\\) cần chêm bao nhiêu tin giả \\(p = 0\\)?',
          hint: 'Tính \\((8 - 1) \\bmod (4 - 1)\\).',
          modelAnswer: '\\(7 \\bmod 3 = 1 \\ne 0\\), cần chêm \\(k = (4 - 1) - 1 = 2\\) tin giả \\(p = 0\\) (tổng 10 nút: 10 → 7 → 4 → 1).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Định lý Shannon I: \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\); ghép khối \\(N\\) tin đưa \\(L_{\\text{tb}}/N \\to H_m(A)\\).',
        'Shannon–Fano: chia trên xuống; Huffman: gộp nhỏ nhất từ dưới lên (tối ưu tuyệt đối).',
        'Huffman \\(m\\)-phân thêm \\(k\\) tin giả \\(p = 0\\) sao cho \\((s + k - 1) \\bmod (m - 1) = 0\\).'
      ],
      connectionToNext: 'Sau khi nén tối ưu nguồn ở Bài 6, Bài 7 và Bài 8 chuyển sang bảo vệ chuỗi bit chống nhiễu trên kênh bằng Mã khống chế sai.',
      practiceRecommendation: 'Thử chạy Máy tính Huffman 2-phân và 3-phân ngay trong tab Công thức & Giải bài để quan sát cây gộp tự động.'
    },
    assessment: {
      relatedCloCodes: ['LO-2.2', 'LO-2.3'],
      practiceFocus: 'Định lý Shannon I, Shannon–Fano, Huffman nhị phân và m-phân.',
      sources: [
        { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 13–24' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 35, 38' },
        { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 17, 23, 38' }
      ]
    }
  },

  'lu-cslttt-07': {
    unitId: 'lu-cslttt-07',
    chapterId: 'C3',
    chapterTitle: 'Chương 3 — Lý thuyết Mã hóa (Mã Nguồn & Mã Khống chế Sai)',
    title: 'Bài 7: Mã Khống chế Sai, Tổ hợp Cấm, Khoảng cách d₀, Giới hạn Hamming/Gilbert & Mã Khối Tuyến tính',
    subtitle: 'Tổ hợp cho phép vs tổ hợp cấm, mô hình hình cầu Hamming, giới hạn Hamming & Gilbert–Varshamov, ma trận G, H và giải mã Syndrome S = v·Hᵀ',
    estimatedMinutes: 30,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Hiểu cơ chế phát hiện và sửa sai qua \\(2^k\\) từ mã hợp lệ (cho phép) và \\(2^n - 2^k\\) tổ hợp mã cấm (Câu 8 Đề cương KMA).',
        'Nắm vững trọng số Hamming \\(W(u)\\), khoảng cách cực tiểu \\(d_0\\) và cơ chế hình cầu Hamming quyết định số lỗi phát hiện \\(s_{\\text{ph}} = d_0 - 1\\) và số lỗi sửa \\(t = \\lfloor (d_0 - 1)/2 \\rfloor\\).',
        'Hiểu cấu trúc đại số của Mã khối tuyến tính \\((n, k)\\): \\(G \\cdot H^T = 0\\) trên \\(GF(2)\\) và ý nghĩa Syndrome \\(S = v \\cdot H^T = e \\cdot H^T\\).'
      ],
      applied: [
        'Tính \\(d_0\\) từ danh sách từ mã tuyến tính (\\(d_0 = \\min_{c\\ne 0} W(c)\\)) hoặc số cột nhỏ nhất của \\(H\\) cộng mod 2 bằng 0.',
        'Kiểm tra tồn tại mã bằng Giới hạn Hamming và Giới hạn Gilbert–Varshamov, mã hóa \\(c = u\\cdot G\\) và giải mã sửa lỗi đơn bằng Syndrome.'
      ]
    },
    learningContext: {
      problemSolved:
        'Trên kênh có nhiễu làm lật bit, làm sao thiết kế dư \\(r = n - k\\) bit kiểm tra sao cho một vài lỗi xuất hiện sẽ đẩy từ thu rơi vào "vùng cấm" thay vì trùng sang một từ mã hợp lệ khác?',
      whyLearnIt:
        'Đề mẫu 801 (Câu 10, 11, 23, 28, 34), KTHP 2021–2022 (Câu 10, 12, 13, 39) và Giữa kỳ 2024 đều có nhóm bài tập tính \\(d_0\\), sửa/phát hiện sai, biên Hamming/Gilbert và giải mã Syndrome.',
      placeInCourse: 'Chương 3 · Nền tảng chung cho mọi bộ mã sửa lỗi, dẫn thẳng sang Bài 8 (Mã Cyclic).',
      prerequisites: [
        {
          unitId: 'lu-cslttt-05',
          concept: 'Mã đều, tỷ lệ mã R = k/n và độ dư kênh',
          recap: 'Mã kênh chủ động chèn r = n − k bit kiểm tra làm tỷ lệ mã R = k/n < 1 để đổi lấy khả năng phát hiện/sửa lỗi.'
        }
      ]
    },
    intuition: {
      title: 'Những quả cầu bảo vệ quanh 2^k ốc đảo hợp lệ giữa biển 2^n tổ hợp',
      everydayScenario:
        'Trong \\(2^n\\) chuỗi \\(n\\) bit có thể xuất hiện ở đầu thu, ta chỉ chọn \\(2^k\\) chuỗi làm từ mã hợp lệ đặt cách xa nhau ít nhất \\(d_0\\) lần lật bit; \\(2^n - 2^k\\) chuỗi còn lại là tổ hợp cấm. Nếu mỗi từ mã bao bọc bởi một "hình cầu Hamming" bán kính \\(t\\) không giao nhau (đòi hỏi \\(d_0 \\ge 2t + 1\\)), mọi lỗi \\(\\le t\\) bit đều rơi gọn vào duy nhất một hình cầu và kéo được về tâm chính xác.',
      coreInsight:
        'Với MÃ TUYẾN TÍNH (đóng với phép cộng XOR), \\(d(u, v) = W(u \\oplus v)\\), mà \\(u \\oplus v\\) lại là một từ mã hợp lệ khác! Do đó tìm khoảng cách giữa mọi cặp rút gọn lại thành tìm trọng số nhỏ nhất của các từ mã khác không: \\(d_0 = \\min_{c\\ne 0} W(c)\\).',
      bridgeToFormal:
        'Mục 3.3 trong Slide Chương 3 và Câu 7–8 Đề cương lý thuyết KMA hệ thống hóa cơ chế tổ hợp cấm, các định lý khoảng cách \\(d_0\\), biên Hamming/Gilbert và giải mã Syndrome.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Tổ hợp mã cho phép, Tổ hợp mã cấm & Xác suất chuyển sai',
          symbol: '\\(N = 2^k,\\; N_0 - N = 2^n - 2^k\\)',
          formal:
            'Với bộ mã khối nhị phân độ dài \\(n\\), mang \\(k\\) bit thông tin (\\(r = n - k\\) bit kiểm tra):\n• Tổng số tổ hợp \\(n\\) bit có thể có: \\(N_0 = 2^n\\).\n• Số tổ hợp mã hợp lệ (cho phép): \\(N = 2^k\\).\n• Số tổ hợp mã cấm: \\(N_0 - N = 2^n - 2^k\\).\n• Trong \\(2^k \\cdot 2^n\\) trường hợp chuyển có thể xảy ra: có \\(2^k\\) chuyển đúng, \\(2^k(2^k - 1)\\) chuyển nhầm sang từ mã hợp lệ khác (không phát hiện được), và \\(2^k(2^n - 2^k)\\) rơi vào tổ hợp mã cấm (phát hiện được), tỷ lệ phát hiện \\(= 1 - 2^k/2^n = 1 - 2^{-r}\\).',
          plain: 'Càng tăng \\(r\\), vùng cấm \\(2^n - 2^k\\) càng phình to và tỷ lệ phát hiện sai càng sát 1.',
          conditions: 'Câu 8 Đề cương lý thuyết KMA (src-0004).'
        },
        {
          term: 'Khoảng cách cực tiểu \\(d_0\\) & 3 Định lý Sửa/Phát hiện sai',
          symbol: '\\(s_{\\text{ph}} = d_0 - 1,\\; t = \\lfloor (d_0 - 1)/2 \\rfloor\\)',
          formal:
            '• Định lý 1 (Chỉ phát hiện sai bội \\(\\le \\sigma\\)): \\[d_0 \\ge \\sigma + 1 \\iff \\sigma_{\\max} = d_0 - 1\\]\n• Định lý 2 (Chỉ sửa sai bội \\(\\le t\\)): \\[d_0 \\ge 2t + 1 \\iff t_{\\max} = \\left\\lfloor \\frac{d_0 - 1}{2} \\right\\rfloor\\]\n• Định lý 3 (Vừa sửa \\(t\\) sai vừa phát hiện \\(\\sigma > t\\) sai): \\[d_0 \\ge t + \\sigma + 1\\]',
          plain: 'Với \\(d_0 = 4\\), phát hiện tối đa 3 sai (nếu không sửa), hoặc chỉ sửa được 1 sai (vì \\(\\lfloor 3/2 \\rfloor = 1\\)), hoặc kết hợp sửa 1 sai + phát hiện 2 sai.',
          conditions: 'Chỉ áp dụng \\(d_0 = \\min_{c\\ne 0} W(c)\\) khi bộ mã là TUYẾN TÍNH.'
        },
        {
          term: 'Giới hạn Hamming (Upper Bound) & Gilbert–Varshamov (Lower Bound)',
          symbol: '\\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\)',
          formal:
            '• Bất đẳng thức Hamming (điều kiện CẦN để sửa \\(\\le t\\) sai bằng mã \\((n, k)\\) với \\(r = n-k\\)): \\[2^r \\ge \\sum_{i=0}^{t} \\binom{n}{i}\\] Khi đạt dấu bằng \\(=\\), ta có MÃ HOÀN HẢO (như Hamming (7,4) với \\(t=1\\): \\(2^3 = 1 + 7 = 8\\)).\n• Bất đẳng thức Gilbert–Varshamov (điều kiện ĐỦ tồn tại mã \\((n,k)\\) đạt khoảng cách \\(d_0\\)): \\[2^r > \\sum_{i=0}^{d_0 - 2} \\binom{n - 1}{i}\\]',
          plain: 'Hamming chặn dưới số bit kiểm tra \\(r\\) tối thiểu cần có; Gilbert bảo đảm khi \\(r\\) đủ lớn thì chắc chắn tồn tại mã đạt \\(d_0\\).',
          conditions: 'Chú ý giới hạn trên của tổng trong Gilbert dừng ở \\(d_0 - 2\\) và tổ hợp lấy trên \\(n - 1\\)!'
        },
        {
          term: 'Mã khối tuyến tính \\((n, k)\\): \\(G, H\\) & Syndrome \\(S\\)',
          symbol: '\\(c = u G,\\; S = v H^T\\)',
          formal:
            '• Mã hóa: \\[c = u \\cdot G \\pmod 2\\] Dạng hệ thống \\(G = [I_k \\mid P]\\) ứng với \\(H = [P^T \\mid I_r]\\), hoặc \\(G = [P \\mid I_k]\\) ứng với \\(H = [I_r \\mid P^T]\\); luôn thỏa \\(G \\cdot H^T = 0\\).\n• Giải mã Syndrome với vector thu \\(v = c \\oplus e\\): \\[S = v \\cdot H^T = (c \\oplus e)\\cdot H^T = e \\cdot H^T\\]\nNếu \\(S = 0\\): không có lỗi phát hiện; nếu \\(S \\ne 0\\) trùng cột thứ \\(j\\) của \\(H\\), lỗi đơn nằm ở vị trí \\(j\\).',
          plain: 'Syndrome \\(S\\) dài \\(r\\) bit chỉ phụ thuộc duy nhất vào vector lỗi \\(e\\), hoàn toàn độc lập với từ mã gốc \\(c\\).',
          conditions: 'Để sửa mọi lỗi đơn, mọi cột của \\(H\\) phải khác 0 và khác nhau đôi một.'
        }
      ],
      comparisons: [
        {
          title: 'Bảng tra nhanh \\(d_0\\) → Khả năng phát hiện & sửa sai',
          leftLabel: '\\(d_0\\) lẻ (3, 5, 7)',
          leftDesc:
            '• \\(d_0 = 3\\): phát hiện 2, sửa 1.\n• \\(d_0 = 5\\): phát hiện 4, sửa 2.\n• \\(d_0 = 7\\): phát hiện 6, sửa 3.',
          rightLabel: '\\(d_0\\) chẵn (2, 4, 6)',
          rightDesc:
            '• \\(d_0 = 2\\) (chẵn lẻ): phát hiện 1, sửa 0.\n• \\(d_0 = 4\\): phát hiện 3, sửa 1.\n• \\(d_0 = 6\\): phát hiện 5, sửa 2.',
          contrastExample: 'Đề mẫu 801 Câu 10: \\(d_0 = 4 \\Rightarrow\\) sửa tối đa 1 bit sai.'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Đặc tả Giải mã Syndrome cho Mã Hamming & Kiểm tra Ma trận H',
        paragraphs: [
          'Mã Hamming \\((n, k)\\) chuẩn đạt dấu bằng ở giới hạn Hamming với \\(t = 1\\): \\(n = 2^r - 1\\), \\(k = 2^r - 1 - r\\) (điển hình nhất là Hamming (7,4) với \\(r = 3\\)). \\(2^r - 1\\) cột của \\(H\\) chính là tất cả các vector nhị phân khác không dài \\(r\\) bit.'
        ],
        algorithmSpec: {
          input: 'Ma trận sinh \\(G\\) hoặc kiểm tra \\(H\\) (\\(r \\times n\\)) và vector thu \\(v\\) (\\(1 \\times n\\))',
          output: 'Syndrome \\(S\\), vị trí lỗi \\(j\\) và từ mã khôi phục \\(\\hat{c}\\)',
          steps: [
            'Bước 1: Nếu chỉ biết \\(G\\) dạng hệ thống \\([I_k \\mid P]\\), suy ra \\(H = [P^T \\mid I_r]\\); kiểm tra \\(G \\cdot H^T = 0\\) mod 2.',
            'Bước 2: Tính \\(S = v \\cdot H^T \\pmod 2\\) (từng thành phần \\(s_i\\) là XOR các bit của \\(v\\) ứng với hàng \\(i\\) của \\(H\\)).',
            'Bước 3: Nếu \\(S = 0\\), chấp nhận \\(\\hat{c} = v\\). Nếu \\(S \\ne 0\\), đối chiếu \\(S^T\\) với từng cột của \\(H\\).',
            'Bước 4: Khi \\(S^T\\) trùng cột thứ \\(j\\) của \\(H\\), lật bit thứ \\(j\\) của \\(v\\) để sửa về \\(\\hat{c}\\).'
          ],
          dryRun: {
            setup: 'Hamming (7,4) với \\(G = [I_4 \\mid P]\\), \\(v\' = 1011011\\).',
            traceSteps: [
              'Lập \\(H = [P^T \\mid I_3]\\): cột 4 là \\((0, 1, 1)^T\\).',
              'Tính \\(S = v\' \\cdot H^T = (0, 1, 1)\\) (bằng XOR các bit tương ứng từng hàng kiểm tra).',
              'Đối chiếu: \\(S^T = (0, 1, 1)^T\\) trùng đúng cột thứ 4 của \\(H\\).',
              'Đảo bit thứ 4 của `1011011` thu lại từ mã đúng `1010011` (ứng với tin gốc `1010`).'
            ],
            result: '\\(S = (0,1,1)\\), lỗi tại bit 4 \\(\\Rightarrow\\) sửa thành `1010011`.'
          }
        },
        tableWalkthrough: {
          title: 'Quy đổi giữa hai dạng ma trận hệ thống',
          columns: ['Cấu trúc từ mã', 'Ma trận sinh \\(G\\)', 'Ma trận kiểm tra \\(H\\)', 'Kiểm tra \\(G\\cdot H^T = 0\\)'],
          rows: [
            ['[thông tin | kiểm tra]', '\\([I_k \\mid P]\\)', '\\([P^T \\mid I_r]\\)', '\\(P \\oplus P = 0\\) trên \\(GF(2)\\)'],
            ['[kiểm tra | thông tin] (Cyclic)', '\\([P \\mid I_k]\\)', '\\([I_r \\mid P^T]\\)', '\\(P \\oplus P = 0\\) trên \\(GF(2)\\)']
          ],
          explanation: 'Trên \\(GF(2)\\), phép trừ trùng phép cộng XOR nên khối kiểm tra nằm bên nào của \\(G\\) thì \\(I_r\\) trong \\(H\\) nằm đúng về phía đó.'
        },
        edgeCases: [
          'Nếu lỗi xảy ra ở hai bit (\\(W(e) = 2\\)) trong mã chỉ sửa 1 sai (\\(d_0 = 3\\)), Syndrome \\(S\\) khác 0 nhưng sẽ chỉ nhầm sang cột tổng hai cột lỗi — dẫn đến sửa nhầm vị trí!'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Xác định \\(d_0\\) trực tiếp từ Ma trận Kiểm tra \\(H\\)',
        definition:
          'Mệnh đề đại số quan trọng: Khoảng cách cực tiểu \\(d_0\\) của mã tuyến tính có ma trận kiểm tra \\(H\\) đúng bằng số lượng ít nhất các cột của \\(H\\) phụ thuộc tuyến tính trên \\(GF(2)\\) (có tổng XOR bằng vector 0).',
        workedExample:
          'Nếu mọi cột của \\(H\\) khác vector 0 (\\(d_0 \\ge 2\\)) và không có hai cột nào giống hệt nhau (\\(d_0 \\ge 3\\)), thì \\(d_0 = 3\\) khi tồn tại ít nhất 3 cột cộng XOR bằng 0. Thêm một hàng toàn bit 1 (mở rộng chẵn lẻ tổng thể) sẽ đẩy \\(d_0\\) lên 4 (mã SEC-DED).'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tìm \\(d_0\\) và khả năng sửa sai từ ma trận \\(H\\)',
        level: 'Nền tảng',
        problem: 'Cho mã tuyến tính \\((6,3)\\) có \\(H = \\begin{bmatrix} 1 & 0 & 0 & 1 & 1 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 & 0 & 1 \\end{bmatrix}\\). Tìm \\(n, k, R, d_0\\) và khả năng sửa/phát hiện sai.',
        analysis: 'H có 3 hàng (= \\(r\\)) và 6 cột (= \\(n\\)). Kiểm tra phụ thuộc tuyến tính cột của \\(H\\).',
        steps: [
          'Từ kích thước \\(H\\): \\(n = 6, r = 3 \\Rightarrow k = 3\\), tỷ lệ mã \\(R = k/n = 3/6 = 0{,}5\\).',
          'Mọi cột đều khác 0 và đôi một khác nhau (\\(d_0 \\ge 3\\)). Cột 1 \\(\\oplus\\) Cột 3 \\(\\oplus\\) Cột 4 = \\((1,0,0)^T \\oplus (0,0,1)^T \\oplus (1,0,1)^T = 0 \\Rightarrow d_0 = 3\\).',
          'Sửa tối đa \\(t = \\lfloor (3-1)/2 \\rfloor = 1\\) sai; phát hiện tối đa \\(s_{\\text{ph}} = 3 - 1 = 2\\) sai.'
        ],
        result: '\\(n=6, k=3, R=0{,}5, d_0=3\\); sửa 1 sai, phát hiện 2 sai.',
        verification: 'Kiểm chứng bằng `math-solver.js`: mọi từ mã khác 0 có trọng số tối thiểu bằng 3.',
        commonMistakes: [
          'Nhầm số hàng của \\(H\\) là \\(k\\) thay vì \\(r = n - k\\).'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Mã có \\(d_0 = 4\\) sửa được 2 sai.',
          reality: '\\(t = \\lfloor (4 - 1)/2 \\rfloor = 1\\) sai! Nếu sai 2 bit, từ thu nằm chính giữa khoảng cách tới hai từ mã hợp lệ, không quyết định duy nhất được.',
          why: 'Nhầm công thức chia đôi \\(d_0/2\\) thay vì \\((d_0-1)/2\\).'
        }
      ],
      examTraps: [
        {
          trap: 'Nhầm cận trên của Hamming với Gilbert–Varshamov.',
          howToAvoid: 'Hamming: \\(\\sum_{i=0}^t \\binom{n}{i}\\); Gilbert: \\(\\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-07-a',
          kind: 'application',
          prompt: 'Một mã có \\(d_0 = 5\\). Tìm số sai tối đa sửa được và số sai tối đa phát hiện được.',
          hint: 'Áp dụng \\(t = \\lfloor (d_0 - 1)/2 \\rfloor\\), \\(s_{\\text{ph}} = d_0 - 1\\).',
          modelAnswer: 'Sửa tối đa \\(t = 2\\) sai; chỉ phát hiện được tối đa \\(s_{\\text{ph}} = 4\\) sai.'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Không gian \\(n\\) bit có \\(2^k\\) từ mã hợp lệ và \\(2^n - 2^k\\) tổ hợp cấm; tuyến tính có \\(d_0 = \\min_{c\\ne 0} W(c)\\).',
        'Phát hiện \\(s_{\\text{ph}} = d_0 - 1\\), sửa \\(t = \\lfloor(d_0-1)/2\\rfloor\\); Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\), Gilbert \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\).',
        'Giải mã Syndrome: \\(S = v \\cdot H^T = e \\cdot H^T\\).'
      ],
      connectionToNext: 'Bài 8 chuyển mã khối tuyến tính sang biểu diễn đa thức gọn nhẹ để thành Mã Cyclic dùng thanh ghi dịch phần cứng.',
      practiceRecommendation: 'Rèn phép cộng XOR từng cột và đọc ngay \\(d_0\\) từ ma trận \\(H\\).'
    },
    assessment: {
      relatedCloCodes: ['LO-2.4'],
      practiceFocus: 'Tổ hợp cấm, d₀, Hamming/Gilbert bounds, ma trận G/H và giải mã Syndrome.',
      sources: [
        { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 25–41' },
        { documentId: 'src-0004', location: 'Câu hỏi lý thuyết CSLTTT.docx · Câu 7–8' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 10, 11, 23, 28, 34' }
      ]
    }
  },

  'lu-cslttt-08': {
    unitId: 'lu-cslttt-08',
    chapterId: 'C3',
    chapterTitle: 'Chương 3 — Lý thuyết Mã hóa (Mã Nguồn & Mã Khống chế Sai)',
    title: 'Bài 8: Mã Cyclic (n, k): Quy ước Đa thức KMA, Mạch Tạo mã, Dịch vòng & Giải mã Ngưỡng',
    subtitle: 'Quy ước LSB-left KMA, mã hóa hệ thống C(x) = R(x) + x^r M(x), ma trận sinh G, mạch thanh ghi dịch chia g(x), giải mã dịch vòng và giải mã ngưỡng tổng kiểm tra trực giao',
    estimatedMinutes: 35,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Hiểu tính chất đóng dưới phép dịch vòng của Mã Cyclic và điều kiện \\(g(x) \\mid (x^n + 1)\\) với bậc \\(r = n - k\\), cùng đa thức kiểm tra \\(h(x) = (x^n + 1)/g(x)\\).',
        'Làm chủ QUY ƯỚC BIT KMA (LSB-left: bit đầu bên trái ứng với \\(x^0\\)) và phân biệt hai phương pháp mã hóa (hệ thống \\([r\\mid m]\\) vs ma trận \\(G\\) không hệ thống).',
        'Nắm vững cấu trúc phần cứng mạch thanh ghi dịch chia \\(g(x)\\) gồm \\(r\\) phần tử trễ, thuật toán chia dịch vòng và cơ chế giải mã ngưỡng (đa số) theo tập tổng kiểm tra trực giao.'
      ],
      applied: [
        'Tính chính xác từ mã hệ thống \\([r_0\\dots r_{r-1} \\mid m_0\\dots m_{k-1}]\\) từ \\(g(x)\\) và chuỗi tin \\(u\\) (chuẩn Đề mẫu 801 Câu 20, KTHP Câu 24).',
        'Giải mã phát hiện lỗi \\(S(x) = v(x) \\bmod g(x)\\) và sửa lỗi đơn bằng Thuật toán Chia dịch vòng Meggitt.'
      ]
    },
    learningContext: {
      problemSolved:
        'Thay thế toàn bộ ma trận \\(G, H\\) cồng kềnh bằng một đa thức sinh \\(g(x)\\) duy nhất trên \\(GF(2)\\), cho phép mã hóa và giải mã trực tiếp bằng thanh ghi dịch tốc độ cao.',
      whyLearnIt:
        'Mã Cyclic là câu tính toán CHẮC CHẮN CÓ của Chương 3 (Đề mẫu 801 Câu 11, 16, 17, 20, 27; KTHP 2021–2022 Câu 24, 36, 40; GK 2024 L02/L06). Sai quy ước LSB-left sẽ sai kết quả cả câu!',
      placeInCourse: 'Chương 3 · Phần kỹ thuật trọng điểm khép lại Chương 3.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-07',
          concept: 'Mã khối tuyến tính (n, k), ma trận G/H và Syndrome',
          recap: 'Mã Cyclic là một lớp con có cấu trúc đại số đối xứng vòng của Mã khối tuyến tính (n, k).'
        }
      ]
    },
    intuition: {
      title: 'Vành bánh xe n bit: xoay vòng 1 bước tương đương nhân thêm x modulo (x^n + 1)',
      everydayScenario:
        'Viết \\(n\\) bit từ mã lên vành tròn theo thứ tự \\(x^0, x^1, \\dots, x^{n-1}\\). Khi dịch vòng chuỗi bit sang phải 1 vị trí, bit bậc \\(n-1\\) quay vòng về vị trí \\(x^0\\) vì trên vành đa thức modulo \\(x^n + 1\\) ta có \\(x^n \\equiv 1\\). Trên trường nhị phân \\(GF(2)\\), dấu trừ giống hệt dấu cộng (\\(1 + 1 = 0\\)) nên chia đa thức chỉ toàn là phép XOR!',
      coreInsight:
        'Trong toàn bộ giáo trình và đề thi KMA, chuỗi bit `[a₀ a₁ ... a_{n-1}]` đọc TỪ TRÁI SANG PHẢI ứng với bậc TĂNG DẦN `a₀ + a₁x + ... + a_{n-1}x^{n-1}` (gọi là quy ước LSB-left).',
      bridgeToFormal:
        'Khóa chặt quy ước LSB-left ngay từ đầu để thực hiện mã hóa hệ thống, dựng thanh ghi dịch, chia dịch vòng và giải mã ngưỡng đồng nhất 100%.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'QUY ƯỚC KMA (LSB-LEFT): Vector ↔ Đa thức',
          symbol: '\\([a_0, a_1, \\dots, a_{n-1}] \\leftrightarrow \\sum_{i=0}^{n-1} a_i x^i\\)',
          formal:
            'Trong toàn bộ slide Chương 3 và ngân hàng đề KMA, bit ngoài cùng bên TRÁI là hệ số tự do \\(x^0\\), bit ngoài cùng bên PHẢI là \\(x^{n-1}\\):\n\\[u = [m_0, m_1, \\dots, m_{k-1}] \\longleftrightarrow M(x) = m_0 + m_1 x + \\dots + m_{k-1} x^{k-1}\\]\nVí dụ: Với mã \\((7, 3)\\) và \\(g(x) = 1 + x^2 + x^3 + x^4\\), từ trái sang phải có vector `[1, 0, 1, 1, 1, 0, 0]`; tin `010` ứng với \\(M(x) = 0 + 1\\cdot x + 0\\cdot x^2 = x\\).',
          plain: 'Đọc chỉ số từ trái sang phải theo đúng thứ tự \\(x^0, x^1, x^2, \\dots\\) — ngược chiều với cách viết thập phân MSB-left thông thường!',
          conditions: 'Nếu tham khảo sách dùng MSB-left (bên trái là \\(x^{n-1}\\)), phải lật ngược thứ tự vector khi quy đổi sang kết quả KMA.'
        },
        {
          term: 'Đa thức sinh \\(g(x)\\) & Đa thức kiểm tra \\(h(x)\\)',
          symbol: '\\(g(x) \\cdot h(x) = x^n + 1\\)',
          formal:
            'Đa thức sinh \\(g(x)\\) của mã Cyclic \\((n, k)\\) với \\(r = n - k\\) phải có bậc đúng bằng \\(r\\) (với \\(g_0 = g_r = 1\\)) và chia hết \\(x^n + 1\\) trên \\(GF(2)\\):\n\\[x^n + 1 = g(x) \\cdot h(x)\\]\ntrong đó \\(h(x)\\) bậc \\(k\\) là đa thức kiểm tra.',
          plain: 'Ví dụ \\(x^7 + 1 = (1 + x)(1 + x + x^3)(1 + x^2 + x^3)\\) trên \\(GF(2)\\): mã (7,4) chọn \\(g(x)\\) bậc 3 là \\(1 + x + x^3\\) hoặc \\(1 + x^2 + x^3\\); mã (7,3) chọn bậc 4 như \\((1+x)(1+x+x^3) = 1 + x^2 + x^3 + x^4\\).',
          conditions: 'Mọi từ mã hợp lệ \\(C(x)\\) đều chia hết cho \\(g(x)\\) (dư 0).'
        },
        {
          term: 'Mã hóa Hệ thống KMA (C(x) = R(x) + x^r M(x))',
          symbol: '\\([r_0\\dots r_{r-1} \\mid m_0\\dots m_{k-1}]\\)',
          formal:
            'Với \\(r = n - k\\):\n1. Chuyển tin \\(u\\) sang \\(M(x)\\) theo LSB-left.\n2. Nhân dịch lên bậc \\(r\\): \\(x^r M(x)\\) (chèn \\(r\\) bit `0` vào bên trái \\(u\\)).\n3. Chia đa thức \\(x^r M(x)\\) cho \\(g(x)\\) trên \\(GF(2)\\) lấy phần dư \\(R(x)\\) bậc \\(< r\\).\n4. Đa thức từ mã hệ thống: \\[C(x) = R(x) + x^r M(x)\\]\nViết theo vector LSB-left cho ra chuỗi \\(r\\) bit kiểm tra ở bên TRÁI, \\(k\\) bit thông tin nguyên vẹn ở bên PHẢI.',
          plain: 'Do \\(\\deg R(x) \\le r - 1\\) còn \\(x^r M(x)\\) bắt đầu từ bậc \\(r\\), hai phần không hề chồng lấn nhau khi cộng.',
          conditions: 'Dùng khi đề cho \\(g(x)\\) và chuỗi tin \\(u\\) (Đề mẫu Q20, KTHP Q24, GK Q35). Nếu đề cho ma trận \\(G = [x^i g(x)]\\) thì nhân \\(u \\cdot G\\) (không hệ thống).'
        },
        {
          term: 'Mạch Tạo mã Cyclic & Giải mã Ngưỡng Tổng Kiểm tra Trực giao (Mục 3.4.3 Slide KMA)',
          symbol: 'Thanh ghi dịch chia \\(g(x)\\) & Ngưỡng \\(J/2\\)',
          formal:
            '• Phần cứng tạo mã/chia \\(g(x)\\) dùng thanh ghi dịch gồm \\(r = n - k\\) phần tử trễ (flip-flop) và các bộ cộng mod 2 (XOR) nối phản hồi theo đúng hệ số khác 0 của đa thức sinh \\(g(x) = 1 + g_1 x + \\dots + g_{r-1} x^{r-1} + x^r\\).\n• Giải mã ngưỡng (Threshold / Majority-Logic Decoding, Mục 3.4.3 Slide cuối C3): Với vị trí bit cần giải mã \\(e_m\\), xây dựng tập \\(J\\) tổng kiểm tra ĐỒNG THỜI chứa \\(e_m\\) sao cho mỗi bit lỗi khác \\(e_k\\) (\\(k \\ne m\\)) xuất hiện TỐI ĐA 1 lần trong cả \\(J\\) tổng đó (gọi là tập tổng kiểm tra trực giao đối với \\(e_m\\)). Nếu số tổng kiểm tra bằng `1` vượt quá ngưỡng \\(\\lfloor J/2 \\rfloor\\) (quá nửa đa số), kết luận \\(e_m = 1\\) và lật sửa bit đó!',
          plain: 'Thay vì phải chia dịch vòng thử sai từng vị trí hoặc lưu bảng tra lớn, giải mã ngưỡng hỏi ý kiến \\(J\\) "người làm chứng độc lập" (tổng kiểm tra trực giao): quá bán bảo sai thì sửa ngay trong 1 nhịp đồng hồ!',
          conditions: 'Số tổng kiểm tra trực giao \\(J\\) đảm bảo sửa được tối đa \\(t = \\lfloor J/2 \\rfloor\\) sai đồng thời (áp dụng cho mã đa số như Simplex, một số lớp BCH/Reed–Muller).'
        }
      ],
      comparisons: [
        {
          title: 'Đối chiếu 2 phương thức mã hóa Cyclic thường gặp trong đề thi KMA',
          leftLabel: 'Mã hóa Hệ thống: \\(C(x) = R(x) + x^r M(x)\\)',
          leftDesc:
            '• Dùng khi đề cho \\((n, k)\\), \\(g(x)\\) và tin \\(u\\) (Đề mẫu Q20, KTHP Q24, GK Q35).\n• Ví dụ Q20 Đề mẫu: \\((7, 3)\\), \\(g(x)=1+x^2+x^3+x^4\\), tin `010`:\n  \\(M(x)=x \\Rightarrow x^4 M(x)=x^5\\).\n  Chia \\(x^5\\) cho \\(g(x)\\) dư \\(R(x)=1+x+x^2\\) \\(\\Rightarrow C(x)=1+x+x^2+x^5\\) \\(\\Rightarrow\\) `1110010`.',
          rightLabel: 'Mã hóa Ma trận \\(G = [x^i g(x)]\\) (Không hệ thống)',
          rightDesc:
            '• Dùng khi đề hỏi ma trận \\(G\\) trực tiếp từ \\(g(x)\\) (Đề mẫu Q11) hoặc ghi \\(c(x) = M(x)g(x)\\).\n• Cùng \\(g(x)=1+x^2+x^3+x^4\\), tin `010`:\n  \\(c(x) = x \\cdot g(x) = x + x^3 + x^4 + x^5\\) \\(\\Rightarrow\\) `0101110`.',
          contrastExample: 'Đề mẫu 801 Câu 20 chấm phương án đúng là `1110010` (mã hóa hệ thống).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Đặc tả & Chạy tay Thuật toán Chia Đa thức Hệ thống và Chia Dịch vòng (Meggitt)',
        paragraphs: [
          'Dưới đây là quy trình chia đa thức mod 2 giúp bạn tự kiểm chứng trên giấy cũng như đối chiếu trực tiếp với Máy tính Cyclic trong mục Công thức & Giải bài.'
        ],
        algorithmSpec: {
          input: 'Từ thu \\(v(x)\\) (độ dài \\(n\\)), đa thức sinh \\(g(x)\\) bậc \\(r\\), khả năng sửa \\(t\\) sai (với sửa lỗi đơn \\(t = 1\\))',
          output: 'Syndrome \\(r_0(x)\\) và từ mã đúng \\(\\hat{c}(x)\\)',
          steps: [
            'Bước 1: Chuyển vector thu \\(v\\) sang đa thức \\(v_0(x)\\) theo LSB-left và chia cho \\(g(x)\\) trên \\(GF(2)\\) lấy dư \\(r_0(x)\\).',
            'Bước 2: Nếu \\(r_0(x) = 0\\) \\(\\Rightarrow\\) từ mã hợp lệ, dừng ngay.',
            'Bước 3: Đếm trọng số \\(W(r_j(x))\\). Nếu \\(W(r_j(x)) \\le t\\), cộng trực tiếp phần dư vào đa thức đã dịch: \\(\\hat{v}_j(x) = v_j(x) \\oplus r_j(x)\\) rồi dịch vòng NGƯỢC \\(j\\) bước để khôi phục \\(\\hat{c}\\).',
            'Bước 4: Nếu \\(W(r_j(x)) > t\\), dịch vòng phải 1 vị trí (\\(v_{j+1}(x) = x\\cdot v_j(x) \\bmod (x^n+1)\\)), tăng \\(j \\leftarrow j + 1\\) và quay lại Bước 3.'
          ],
          dryRun: {
            setup: 'Mã (7,4), \\(g(x) = 1 + x + x^3\\), \\(t = 1\\), từ thu \\(v = \\text{`1011000`}\\) (lỗi tại bit \\(x^4\\)).',
            traceSteps: [
              '\\(j = 0\\): \\(v_0 = \\text{`1011000`}\\) (\\(1+x^2+x^3\\)) chia \\(g(x)\\) dư \\(r_0(x) = x + x^2\\), \\(W(r_0) = 2 > 1\\).',
              '\\(j = 1\\) (dịch phải): \\(v_1 = \\text{`0101100`}\\) chia \\(g(x)\\) dư \\(r_1(x) = 1 + x + x^2\\), \\(W(r_1) = 3 > 1\\).',
              '\\(j = 2\\) (dịch phải): \\(v_2 = \\text{`0010110`}\\) chia \\(g(x)\\) dư \\(r_2(x) = 1 + x^2\\), \\(W(r_2) = 2 > 1\\).',
              '\\(j = 3\\) (dịch phải): \\(v_3 = \\text{`0001011`}\\) chia \\(g(x)\\) dư \\(r_3(x) = 1\\), \\(W(r_3) = 1 \\le 1\\) \\(\\Rightarrow\\) DỪNG!',
              'Sửa: `0001011` \\(\\oplus\\) `1000000` = `1001011`. Dịch ngược (sang trái) 3 bước: `1001011` → `0010111` → `0101110` → `1011100`!'
            ],
            result: 'Khôi phục từ mã đúng `1011100` sau 3 lần dịch vòng.'
          }
        },
        edgeCases: [
          'Nhớ chiều dịch vòng ngược luôn NGƯỢC DẤU với chiều dịch vòng tiến ban đầu!'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Đối chiếu Quy ước KMA (LSB-left) vs Sách quốc tế (MSB-left)',
        definition:
          'Nếu tài liệu ngoài viết \\(a_{n-1} x^{n-1} + \\dots + a_0\\) (MSB-left) thay vì LSB-left \\(a_0 + \\dots + a_{n-1} x^{n-1}\\), chỉ cần ĐẢO NGƯỢC THỨ TỰ toàn bộ chuỗi bit đầu vào trước khi chia theo đa thức KMA, rồi đảo ngược lại chuỗi bit đầu ra.',
        workedExample:
          'Với Q20 (g = 1 + x² + x³ + x⁴, tin `010`): theo MSB-left, `010` vẫn là \\(x\\) nhưng \\(x^4\\) viết bên trái nên chuỗi [r|m] đảo thành [m|r] = `0101110` (nếu đổi thứ tự `r` thành `0111` ở đuôi). Luôn kiểm chứng bằng Đề mẫu Q20 và KTHP Q24: cả hai đều chấm quy ước LSB-left!'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Lập Ma trận sinh G và kiểm tra Syndrome S(x) (Đề mẫu 801 Câu 11 & 16)',
        level: 'Nền tảng',
        problem: 'Cho mã Cyclic (7, 4) có \\(g(x) = 1 + x + x^3\\). (a) Viết ma trận sinh \\(G\\) theo LSB-left KMA. (b) Kiểm tra xem `1011100` có hợp lệ không.',
        analysis: 'n = 7, k = 4 ⇒ G có 4 hàng ứng với \\(g(x), x g(x), x^2 g(x), x^3 g(x)\\).',
        steps: [
          '(a) \\(g(x) = 1 + x + x^3\\) \\(\\Rightarrow\\) hàng 1 LSB-left: `1 1 0 1 0 0 0`. Dịch sang phải dần để được 3 hàng kế tiếp.',
          '(b) `1011100` ứng với \\(v(x) = 1 + x^2 + x^3 + x^4\\). Chia cho \\(g(x) = x^3 + x + 1\\) trên \\(GF(2)\\): khử \\(x^4\\) bằng \\(x g(x) = x^4 + x^2 + x\\) còn \\(x^3 + x + 1 = 1 \\cdot g(x)\\) \\(\\Rightarrow\\) phần dư \\(S(x) = 0\\).'
        ],
        result: '\\(S(x) = 0 \\Rightarrow\\) `1011100` là từ mã hợp lệ.',
        verification: 'Khớp `math-solver.js`: `cyclicGeneratorMatrix` và `cyclicDecodeSingleError`.',
        commonMistakes: [
          'Đọc ngược `1011100` thành \\(x^6 + x^4 + x^3 + x^2\\) theo MSB-left khiến dư khác 0!'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Mã Cyclic chỉ có duy nhất một công thức tạo từ mã \\(C(x) = M(x)\\cdot g(x)\\).',
          reality: '\\(M(x)g(x)\\) tạo ra mã không hệ thống. Trong đề KMA khi chỉ cho \\(g(x)\\) và tin \\(u\\) thường yêu cầu mã hệ thống \\(C(x) = R(x) + x^{n-k}M(x)\\) bảo toàn nguyên dạng \\(k\\) bit tin ở cuối từ mã.',
          why: 'Cả hai đều sinh từ mã chia hết cho \\(g(x)\\), nhưng trật tự bit đầu ra hoàn toàn khác nhau!'
        }
      ],
      examTraps: [
        {
          trap: 'Nhầm bậc \\(r = n - k\\) với bậc \\(k\\) khi chèn 0 vào \\(x^r M(x)\\).',
          howToAvoid: 'Số bit kiểm tra là \\(r = n - k = \\deg g(x)\\); luôn nhân \\(M(x)\\) với \\(x^{\\deg g(x)}\\).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-08-a',
          kind: 'application',
          prompt: 'Với mã Cyclic (7, 4), \\(g(x) = 1 + x + x^3\\), tin `1010` (LSB-left), tìm từ mã hệ thống `[r | m]`.',
          hint: '\\(M(x) = 1 + x^2\\); chia \\(x^3(1 + x^2) = x^5 + x^3\\) cho \\(x^3 + x + 1\\).',
          modelAnswer: '\\((x^5 + x^3) = x^2(x^3 + x + 1) + x^2 \\Rightarrow R(x) = x^2 \\Rightarrow r = \\text{`001`}\\). Ghép hệ thống: `0011010` (khớp KTHP 2021–2022 Câu 24!).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Quy ước KMA (LSB-left): `[a₀ a₁ ... a_{n-1}]` \\(\\leftrightarrow a_0 + a_1 x + \\dots + a_{n-1}x^{n-1}\\).',
        '\\(g(x)\\) bậc \\(r = n - k\\) là ước của \\(x^n + 1\\) trên \\(GF(2)\\).',
        'Mã hệ thống: \\(C(x) = R(x) + x^{n-k}M(x)\\) \\(\\Rightarrow [r \\mid m]\\); kiểm lỗi \\(S(x) = v(x) \\bmod g(x)\\); sửa lỗi bằng chia dịch vòng hoặc giải mã ngưỡng trực giao.'
      ],
      connectionToNext: 'Hoàn tất Chương 3 (rời rạc). Chương 4 chuyển sang phân tích phổ, năng lượng–công suất và xử lý tín hiệu liên tục/ngẫu nhiên.',
      practiceRecommendation: 'Luyện chia tay và kiểm tra lại mọi bước XOR bằng Máy tính Cyclic trong tab Công thức & Giải bài.'
    },
    assessment: {
      relatedCloCodes: ['LO-2.4'],
      practiceFocus: 'LSB-left KMA, mã hệ thống, ma trận G, chia dịch vòng và giải mã ngưỡng.',
      sources: [
        { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 42–51' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 11, 16, 17, 20, 27' },
        { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 24, 36, 40' }
      ]
    }
  }
};
