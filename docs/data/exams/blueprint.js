/**
 * Empirical & Transparent Exam Blueprint for 'Cơ sở Lý thuyết Truyền tin' (KMA).
 * IMPORTANT HONESTY INVARIANT:
 *   The source corpus contains full exams/samples (co-so-ly-thuyet-truyen-tin-de-mau.pdf,
 *   KTHP 2021-2022, Giữa kỳ 2024 L02/L06) but NO official department blueprint matrix PDF.
 *   Therefore status='proposed', completeness='partial', weightSource='unspecified',
 *   weightPercent=null, points=null, interpretationStatus='needs_review'.
 */

export const ACADEMIC_BLUEPRINT = {
  dataType: 'edu-exam-blueprint',
  schemaVersion: '1.0.0',
  blueprintId: 'bp-cslttt-kma-empirical-v1',
  subjectId: 'co-so-ly-thuyet-truyen-tin',
  sourceDocumentId: 'src-0017',
  status: 'proposed',
  examScope: 'final',
  layoutFormat: 'outcome_table',
  completeness: 'partial',
  durationMinutes: 60,
  legacyDurationMinutes: 45,
  materialsAllowed: false,
  codePrefix: 'LTTT',
  totalQuestions: 40,
  totals: {
    totalQuestions: 40,
    totalPoints: null
  },
  empiricalNotes:
    'Phân bổ 40 câu / 60 phút được tổng hợp thực nghiệm từ Đề mẫu 801 (src-0017) và Đề KTHP 2021–2022 (src-0073..0081). Bộ môn không công bố ma trận trọng số chính thức trong corpus nên mọi entry giữ weightSource="unspecified", points=null, weightPercent=null.',
  entries: [
    // CLO1 — Chương 1 & Chương 2 (16/40 câu)
    {
      entryId: 'BP-C1-LO11',
      chapterRef: 'C1',
      cloGroup: 'CLO1',
      topicId: 'lu-cslttt-01',
      learningOutcomeIds: ['LO-1.1'],
      topicLabelRaw: 'Khái niệm Thông tin–Tin–Tín hiệu, Mô hình 5 khối, Nhiễu & 4 Chỉ tiêu',
      cognitiveLevel: 'comprehension',
      questionCount: 4,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q7, Q8, Q9, Q32) & src-0073 (KTHP 2021-2022: Q14, Q22, Q35)'
    },
    {
      entryId: 'BP-C2-LO12',
      chapterRef: 'C2',
      cloGroup: 'CLO1',
      topicId: 'lu-cslttt-02',
      learningOutcomeIds: ['LO-1.2'],
      topicLabelRaw: 'Tự tin I(aᵢ), Đơn vị bit/nat/hart, Entropy nguồn H(A), Hệ số nén μ & Độ dư',
      cognitiveLevel: 'application',
      questionCount: 4,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q1, Q2, Q25) & src-0073 (KTHP: Q7, Q8)'
    },
    {
      entryId: 'BP-C2-LO13',
      chapterRef: 'C2',
      cloGroup: 'CLO1',
      topicId: 'lu-cslttt-03',
      learningOutcomeIds: ['LO-1.3'],
      topicLabelRaw: 'Kênh DMC, Bayes hậu nghiệm, I(aᵢ/bⱼ), I(A; B), Kênh đối xứng BSC & C_s',
      cognitiveLevel: 'application',
      questionCount: 5,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q5, Q13, Q18, Q19, Q21, Q26) & src-0073 (KTHP: Q20, Q29, Q30)'
    },
    {
      entryId: 'BP-C2-LO14',
      chapterRef: 'C2',
      cloGroup: 'CLO1',
      topicId: 'lu-cslttt-04',
      learningOutcomeIds: ['LO-1.4'],
      topicLabelRaw: 'Nguồn & Kênh liên tục, Entropy vi phân, Lấy mẫu & Định lý Shannon–Hartley',
      cognitiveLevel: 'comprehension',
      questionCount: 3,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q30) & src-0010 / src-0007 (Shannon-Hartley)'
    },

    // CLO2 — Chương 3: Mã hóa Nguồn & Mã hóa Kênh (14/40 câu)
    {
      entryId: 'BP-C3-LO21',
      chapterRef: 'C3',
      cloGroup: 'CLO2',
      topicId: 'lu-cslttt-05',
      learningOutcomeIds: ['LO-2.1'],
      topicLabelRaw: 'Phân loại bộ mã, Tính giải mã đơn trị, Mã Prefix, Kraft–McMillan, L_tb & Hiệu suất η',
      cognitiveLevel: 'application',
      questionCount: 3,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q22, Q36) & src-0015 (Chương 3.pdf)'
    },
    {
      entryId: 'BP-C3-LO22',
      chapterRef: 'C3',
      cloGroup: 'CLO2',
      topicId: 'lu-cslttt-06',
      learningOutcomeIds: ['LO-2.2'],
      topicLabelRaw: 'Định lý Shannon I, Thuật toán Shannon–Fano & Huffman (2-phân, m-phân)',
      cognitiveLevel: 'application',
      questionCount: 4,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q15, Q35, Q38) & src-0073 (KTHP: Q17, Q23, Q38)'
    },
    {
      entryId: 'BP-C3-LO23',
      chapterRef: 'C3',
      cloGroup: 'CLO2',
      topicId: 'lu-cslttt-07',
      learningOutcomeIds: ['LO-2.3'],
      topicLabelRaw: 'Trọng số & Khoảng cách Hamming d₀, Giới hạn Hamming/Gilbert & Mã khối (G, H, Syndrome)',
      cognitiveLevel: 'application',
      questionCount: 3,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q10, Q23, Q28, Q34) & src-0073 (KTHP: Q10, Q12, Q13, Q39)'
    },
    {
      entryId: 'BP-C3-LO24',
      chapterRef: 'C3',
      cloGroup: 'CLO2',
      topicId: 'lu-cslttt-08',
      learningOutcomeIds: ['LO-2.4'],
      topicLabelRaw: 'Mã Cyclic (n, k) chuẩn KMA LSB-left: Hệ thống [r|m], Ma trận sinh G & Chia dịch vòng',
      cognitiveLevel: 'higher_order_application',
      questionCount: 4,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q11, Q16, Q17, Q20, Q27) & src-0073 (KTHP: Q24, Q36, Q40)'
    },

    // CLO3 — Chương 4: Phân tích Tín hiệu (10/40 câu)
    {
      entryId: 'BP-C4-LO31',
      chapterRef: 'C4',
      cloGroup: 'CLO3',
      topicId: 'lu-cslttt-09',
      learningOutcomeIds: ['LO-3.1'],
      topicLabelRaw: 'Khai triển trực giao, Chuỗi & Tích phân Fourier, Parseval, Tự tương quan R(τ) & G(ω)',
      cognitiveLevel: 'application',
      questionCount: 5,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0017 (Đề mẫu 801: Q12, Q24, Q29, Q31, Q33, Q40) & src-0016'
    },
    {
      entryId: 'BP-C4-LO32',
      chapterRef: 'C4',
      cloGroup: 'CLO3',
      topicId: 'lu-cslttt-10',
      learningOutcomeIds: ['LO-3.2'],
      topicLabelRaw: 'Biến đổi Hilbert, Tín hiệu giải tích, Đường bao–Pha–Tần số tức thời, Kotelnikov & Không gian tín hiệu',
      cognitiveLevel: 'comprehension',
      questionCount: 5,
      points: null,
      weightPercent: null,
      weightSource: 'unspecified',
      interpretationStatus: 'needs_review',
      sourceLocation: 'src-0016 (Chương 4.pdf) & src-0005 (CSLT Tín hiệu W.docx)'
    }
  ]
};
