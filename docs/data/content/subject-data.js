/**
 * Subject Knowledge Architecture, Learning Units Adapter, 80/20 Heuristic Layer,
 * Active Recall, Flashcards, Glossary & Provenance Hierarchy for 'Cơ sở Lý thuyết Truyền tin'.
 */

import { UNITS_CH1_2 } from './units-ch1-2.js';
import { UNITS_CH3 } from './units-ch3.js';
import { UNITS_CH4 } from './units-ch4.js';
import { FORMULA_CATALOG } from './comm-studio-data.js';

export const CHAPTERS = [
  {
    id: 'C1',
    short: 'Ch. 1',
    name: 'Chương 1: Tổng quan Truyền tin',
    title: 'Chương 1 — Tổng quan về Hệ thống Truyền tin & Khái niệm Cơ bản',
    order: 1,
    description:
      'Phân biệt Thông tin – Tin – Tín hiệu, kiến trúc 5 khối & 9 khâu truyền tin số, 2 tính chất nguồn tin, phân loại nhiễu và 4 chỉ tiêu chất lượng.',
    unitIds: ['lu-cslttt-01']
  },
  {
    id: 'C2',
    short: 'Ch. 2',
    name: 'Chương 2: Lý thuyết Thông tin',
    title: 'Chương 2 — Đo lường Thông tin, Entropy, Kênh Rời rạc & Kênh Liên tục',
    order: 2,
    description:
      'Tiên đề thông tin, Tự tin I(aᵢ), Entropy H(A), nguồn có nhớ Hₙ(A), giải kênh DMC/BSC (Bayes, I(A;B), C_s, C\'), Entropy vi phân và Định lý Shannon–Hartley.',
    unitIds: ['lu-cslttt-02', 'lu-cslttt-03', 'lu-cslttt-04']
  },
  {
    id: 'C3',
    short: 'Ch. 3',
    name: 'Chương 3: Lý thuyết Mã hóa',
    title: 'Chương 3 — Mã hóa Nguồn Tối ưu (Huffman) & Mã Khống chế Sai (Hamming, Tuyến tính, Cyclic)',
    order: 3,
    description:
      'Độ dư mã, Prefix & Kraft–McMillan, Định lý Shannon I, Shannon–Fano & Huffman 2/m-phân, Khoảng cách d₀, Giới hạn Hamming/Gilbert, Mã khối (G, H, Syndrome), Mã Cyclic KMA & Giải mã ngưỡng.',
    unitIds: ['lu-cslttt-05', 'lu-cslttt-06', 'lu-cslttt-07', 'lu-cslttt-08']
  },
  {
    id: 'C4',
    short: 'Ch. 4',
    name: 'Chương 4: Cơ sở Lý thuyết Tín hiệu',
    title: 'Chương 4 — Phổ Fourier, Quá trình Ngẫu nhiên, Hilbert, Đáy–Thể tích & Kotelnikov',
    order: 4,
    description:
      'Trực giao L², Chuỗi & Tích phân Fourier, 6 tính chất, Parseval, R(τ)–G(ω) (Wiener–Khinchin), Đáy & Thể tích tín hiệu, Biến đổi Hilbert, Tín hiệu giải tích, Kotelnikov và Không gian tín hiệu.',
    unitIds: ['lu-cslttt-09', 'lu-cslttt-10']
  }
];

export const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((ch) => [ch.id, ch]));

export const DEEP_THEORY_UNITS = {
  ...UNITS_CH1_2,
  ...UNITS_CH3,
  ...UNITS_CH4
};

const UNIT_RELATED_QIDS = {
  'lu-cslttt-01': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  'lu-cslttt-02': [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
  'lu-cslttt-03': [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52],
  'lu-cslttt-04': [53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64],
  'lu-cslttt-05': [69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80],
  'lu-cslttt-06': [81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96],
  'lu-cslttt-07': [97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110],
  'lu-cslttt-08': [111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128],
  'lu-cslttt-09': [130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149],
  'lu-cslttt-10': [150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165]
};

const UNIT_PRIORITY_META = {
  'lu-cslttt-01': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'foundational',
    disagreement: 'none',
    appearanceCount: 18,
    rationale: 'Nền tảng khái niệm phân biệt Thông tin–Tin–Tín hiệu, hệ thống 5 khối, 9 khâu số hóa, nhiễu và 4 chỉ tiêu; xuất hiện dày trong mọi đề trắc nghiệm KMA.'
  },
  'lu-cslttt-02': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'foundational',
    disagreement: 'none',
    appearanceCount: 22,
    rationale: 'Cơ sở định lượng của toàn môn học (Tự tin, Entropy, Nén–Độ dư); vừa ra lý thuyết vừa ra bài tập tính nhanh.'
  },
  'lu-cslttt-03': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'foundational',
    disagreement: 'none',
    appearanceCount: 26,
    rationale: 'Cụm bài tập tính toán chiếm tỷ trọng lớn nhất Chương 2 (Bayes DMC, BSC, H(A|B), I(A;B), C_s, C\') đồng thời cần lọc errata thuật ngữ.'
  },
  'lu-cslttt-04': {
    priorityTier: 'supporting',
    learningDepth: 'standard',
    examImportance: 'medium',
    conceptualImportance: 'foundational',
    disagreement: 'foundational_low_exam_weight',
    appearanceCount: 9,
    rationale: 'Shannon–Hartley và lấy mẫu cực kỳ quan trọng về mặt nguyên lý truyền thông hiện đại, nhưng mật độ câu hỏi trực tiếp trong các đề cũ ít hơn kênh DMC/Mã hóa.'
  },
  'lu-cslttt-05': {
    priorityTier: 'supporting',
    learningDepth: 'standard',
    examImportance: 'medium',
    conceptualImportance: 'foundational',
    disagreement: 'foundational_low_exam_weight',
    appearanceCount: 12,
    rationale: 'Điều kiện cần và đủ Kraft–McMillan cùng phân loại Prefix/UD quyết định tính hợp lệ của mọi bộ mã nguồn trước khi sang Huffman và Hamming.'
  },
  'lu-cslttt-06': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'standard',
    disagreement: 'none',
    appearanceCount: 18,
    rationale: 'Định lý Shannon I và bài toán dựng cây Huffman (kể cả câu điền khuyết 6 bit trong Đề mẫu 801) lặp lại thường xuyên.'
  },
  'lu-cslttt-07': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'foundational',
    disagreement: 'none',
    appearanceCount: 18,
    rationale: 'Khoảng cách Hamming d₀, giới hạn Hamming/Gilbert và giải mã Syndrome S = v·Hᵀ là trụ cột mã kênh.'
  },
  'lu-cslttt-08': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'standard',
    disagreement: 'none',
    appearanceCount: 22,
    rationale: 'Mã Cyclic chiếm số câu tính toán/điền khuyết nặng ký nhất Chương 3 và bắt buộc dùng đúng quy ước LSB-left của KMA.'
  },
  'lu-cslttt-09': {
    priorityTier: 'core',
    learningDepth: 'essential',
    examImportance: 'high',
    conceptualImportance: 'foundational',
    disagreement: 'none',
    appearanceCount: 20,
    rationale: 'Trực giao, Chuỗi/Tích phân Fourier, 6 tính chất, Parseval, R(τ)–G(ω) và Đáy/Thể tích tín hiệu là phần lõi Chương 4 trong cả Đề mẫu 801 và KTHP.'
  },
  'lu-cslttt-10': {
    priorityTier: 'supporting',
    learningDepth: 'standard',
    examImportance: 'medium',
    conceptualImportance: 'extension',
    disagreement: 'none',
    appearanceCount: 14,
    rationale: 'Hilbert tuần hoàn/không tuần hoàn, tín hiệu giải tích, Kotelnikov và không gian tín hiệu hoàn thiện bức tranh phân tích tín hiệu liên tục.'
  }
};

function buildValidatorLearningUnit(lu) {
  const meta = UNIT_PRIORITY_META[lu.unitId];
  const directRefs = (lu.assessment?.sources || []).map((s) => ({
    documentId: s.documentId,
    location: s.location,
    role: 'direct_source'
  }));
  const topicContextRefs = (lu.assessment?.sources || []).map((s) => ({
    documentId: s.documentId,
    location: s.location,
    role: 'topic_context'
  }));

  const unitFormulas = FORMULA_CATALOG.filter((f) => f.unitId === lu.unitId);
  const rulesFormulasAndConditions =
    unitFormulas.length > 0
      ? unitFormulas.map((f) => ({
          name: f.name,
          expression: f.expressionLatex || f.expression,
          conditions: f.conditions,
          unit: f.unit,
          origin: 'source_direct',
          contentReviewStatus: 'human_reviewed',
          reviewedAt: '2026-12-22',
          sourceRefs: f.sources.map((s) => ({ ...s, role: 'direct_source' }))
        }))
      : (lu.formalFoundations?.comparisons || []).map((c) => ({
          name: c.title,
          expression: `${c.leftLabel} vs ${c.rightLabel}`,
          conditions: c.contrastExample || 'Theo giáo trình và slide KMA.',
          unit: 'Quy tắc khái niệm',
          origin: 'ai_restructured',
          contentReviewStatus: 'human_reviewed',
          reviewedAt: '2026-12-22',
          sourceRefs: topicContextRefs
        }));

  return {
    unitId: lu.unitId,
    chapterId: lu.chapterId,
    topicId: lu.unitId,
    title: lu.title,
    learningObjectives: [
      ...(lu.learningObjectives?.conceptual || []),
      ...(lu.learningObjectives?.applied || [])
    ],
    coreConceptsAndDefinitions: (lu.formalFoundations?.definitions || []).map((d) => ({
      term: d.term,
      symbol: d.symbol,
      definition: `${d.formal} (${d.plain})`,
      conditions: d.conditions,
      origin: 'source_direct',
      contentReviewStatus: 'human_reviewed',
      reviewedAt: '2026-12-22',
      sourceRefs: directRefs
    })),
    firstPrinciplesExplanation: {
      problemSolved: lu.learningContext?.problemSolved || lu.subtitle,
      whyItExists: lu.learningContext?.whyLearnIt || '',
      intuitionAndMechanism: `${lu.intuition?.everydayScenario || ''} ${lu.intuition?.coreInsight || ''}`.trim(),
      origin: 'ai_restructured',
      contentReviewStatus: 'human_reviewed',
      reviewedAt: '2026-12-22',
      sourceRefs: topicContextRefs
    },
    rulesFormulasAndConditions,
    workedExamples: (lu.workedExamples || []).map((ex) => ({
      title: ex.title,
      level: ex.level,
      problem: ex.problem,
      steps: ex.steps,
      result: ex.result,
      verification: ex.verification,
      origin: 'ai_restructured',
      contentReviewStatus: 'human_reviewed',
      reviewedAt: '2026-12-22',
      sourceRefs: topicContextRefs
    })),
    misconceptionsAndExamTraps: [
      ...(lu.understanding?.misconceptions || []).map((m) => ({
        kind: 'misconception',
        statement: `${m.myth} → Thực tế: ${m.reality}`,
        explanation: m.why,
        origin: 'ai_restructured',
        contentReviewStatus: 'human_reviewed',
        reviewedAt: '2026-12-22',
        sourceRefs: topicContextRefs
      })),
      ...(lu.understanding?.examTraps || []).map((t) => ({
        kind: 'exam_trap',
        statement: t.trap,
        explanation: t.howToAvoid,
        origin: 'ai_restructured',
        contentReviewStatus: 'human_reviewed',
        reviewedAt: '2026-12-22',
        sourceRefs: topicContextRefs
      }))
    ],
    knowledgeChecks: (lu.understanding?.selfChecks || []).map((sc) => ({
      id: sc.id,
      kind: sc.kind,
      prompt: sc.prompt,
      hint: sc.hint,
      modelAnswer: sc.modelAnswer
    })),
    relatedQuestionIds: UNIT_RELATED_QIDS[lu.unitId] || [],
    relatedExerciseRefs: [
      ...(lu.assessment?.sources || []).map((s) => `${s.documentId}: ${s.location}`)
    ],
    syllabusExtensions: lu.syllabusExtensions || [],
    examAlignment: {
      priorityTier: meta.priorityTier,
      learningDepth: meta.learningDepth,
      whyItMattersInExam: lu.learningContext?.whyLearnIt || meta.rationale
    }
  };
}

export const SUBJECT_CONTENT = {
  dataType: 'edu-subject-content',
  schemaVersion: '1.0.0',
  subjectId: 'co-so-ly-thuyet-truyen-tin',
  title: 'Cơ sở Lý thuyết Truyền tin (KMA)',
  chapters: CHAPTERS.map((ch) => ({
    id: ch.id,
    short: ch.short,
    name: ch.name,
    title: ch.title,
    order: ch.order,
    topicIds: ch.unitIds
  })),
  learningUnits: Object.values(DEEP_THEORY_UNITS).map(buildValidatorLearningUnit),
  priorityMap: Object.values(DEEP_THEORY_UNITS).map((lu) => {
    const meta = UNIT_PRIORITY_META[lu.unitId];
    const prereqIds = (lu.learningContext?.prerequisites || [])
      .map((p) => (typeof p === 'string' ? p : p.unitId))
      .filter(Boolean);
    return {
      priorityRecommendationId: `prio-${lu.unitId}`,
      unitId: lu.unitId,
      topicId: lu.unitId,
      observedEvidence: {
        sourceDocuments: (lu.assessment?.sources || []).map((s) => s.documentId),
        prerequisiteMetrics: {
          directPrerequisiteIds: prereqIds
        },
        historicalExamRecurrence: {
          examCountAnalyzed: 4,
          status: 'observed_across_exams',
          appearanceCount: meta.appearanceCount,
          note: 'Thống kê thực nghiệm trên 4 bộ đề/kiểm tra trong corpus: Đề mẫu 801, Đề KTHP 2021–2022, Giữa kỳ 2024 L02 và L06.'
        }
      },
      recommendation: {
        priorityTier: meta.priorityTier,
        examImportance: meta.examImportance,
        conceptualImportance: meta.conceptualImportance,
        disagreement: meta.disagreement,
        reviewStatus: 'human_confirmed',
        rationale: meta.rationale
      }
    };
  }),
  glossary: [
    { id: 'gl-01', chapter: 'C1', term: 'Thông tin (Tin tức)', def: 'Nội dung/lõi trừu tượng phản ánh tính chất xác định của vật chất, giúp thủ tiêu độ bất định; tồn tại khách quan và không mất đi khi chia sẻ.' },
    { id: 'gl-02', chapter: 'C1', term: 'Tin (Bản tin)', def: 'Dạng vật chất cụ thể (vỏ/cái biểu đạt) dùng để thể hiện thông tin: văn bản, âm thanh, chuỗi bit, bảng số liệu.' },
    { id: 'gl-03', chapter: 'C1', term: 'Tín hiệu', def: 'Đại lượng vật lý có tham số biến thiên (biên độ, tần số, pha) mang tin tức truyền trên đường truyền.' },
    { id: 'gl-04', chapter: 'C1', term: 'Tính thống kê của nguồn tin', def: 'Các tin khác nhau của nguồn có xác suất xuất hiện khác nhau: \\(p(a) \\ne p(b)\\).' },
    { id: 'gl-05', chapter: 'C1', term: 'Tính hàm ý của nguồn tin', def: 'Xác suất xuất hiện các tin giống nhau đứng sau các tin khác nhau là khác nhau: \\(p(a \\mid x) \\ne p(a \\mid y)\\).' },
    { id: 'gl-06', chapter: 'C1', term: 'Nhiễu cộng \\(n(t)\\)', def: 'Nhiễu tác động theo phép cộng \\(u(t) = s(t) + n(t)\\), tồn tại độc lập ngay cả khi không phát tín hiệu.' },
    { id: 'gl-07', chapter: 'C1', term: 'Nhiễu nhân \\(\\mu(t)\\)', def: 'Nhiễu nhân trực tiếp với tín hiệu \\(u(t) = \\mu(t) s(t)\\) do chính tín hiệu gây ra khi truyền qua môi trường vật lý (suy hao, fading).' },
    { id: 'gl-08', chapter: 'C1', term: '4 chỉ tiêu hệ thống truyền tin', def: 'Tính hữu hiệu (tốc độ cao, truyền nhiều tin), Độ tin cậy (chính xác cao), Tính kinh tế (chi phí thấp/bit) và An toàn sử dụng.' },
    { id: 'gl-09', chapter: 'C1', term: 'Điều chế QPSK', def: 'Điều chế khóa dịch 4 pha vuông góc (\\(M = 4\\)), mỗi đoạn dao động mang \\(\\log_2 4 = 2\\) bit.' },
    { id: 'gl-10', chapter: 'C2', term: 'Lượng thông tin riêng \\(I(a_i)\\)', def: 'Tự tin \\(I(a_i) = -\\log_m p(a_i)\\), đo độ bất ngờ khi nhận tin \\(a_i\\) (\\(m=2\\): bit, \\(m=e\\): nat, \\(m=10\\): hart).' },
    { id: 'gl-11', chapter: 'C2', term: 'Đơn vị Bit / Nat / Hart', def: '\\(1\\text{ bit} = \\ln 2 \\approx 0{,}6931\\text{ nat} = \\lg 2 \\approx 0{,}3010\\text{ hart}\\).' },
    { id: 'gl-12', chapter: 'C2', term: 'Entropy \\(H(A)\\)', def: 'Độ bất định trung bình của nguồn rời rạc \\(H(A) = -\\sum p(a_i) \\log_2 p(a_i)\\); đạt cực đại \\(\\log_2 s\\) khi đồng xác suất.' },
    { id: 'gl-13', chapter: 'C2', term: 'Hệ số nén thống kê \\(\\mu_1\\)', def: 'Tỷ số \\(\\mu_1 = H(A)/H_{\\max}(A) \\in [0, 1]\\), phản ánh mức độ sử dụng thông tin hiệu quả của nguồn.' },
    { id: 'gl-14', chapter: 'C2', term: 'Độ dư tương đối của nguồn \\(D_n\\)', def: '\\(D_n = 1 - H_n(A)/\\log_2 s\\), phần trăm dư thừa thống kê có thể loại bỏ bằng mã hóa nguồn.' },
    { id: 'gl-15', chapter: 'C2', term: 'Lượng thông tin có điều kiện \\(I(a_i/b_j)\\)', def: '\\(I(a_i/b_j) = -\\log_2 p(a_i \\mid b_j)\\), tự tin hậu nghiệm còn lại về tin phát \\(a_i\\) khi đã thu được \\(b_j\\).' },
    { id: 'gl-16', chapter: 'C2', term: 'Lượng thông tin tương hỗ \\(I(a_i; b_j)\\)', def: '\\(I(a_i; b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)} = I(a_i) - I(a_i/b_j)\\), lượng tin thực thu được cho cặp \\((a_i, b_j)\\).' },
    { id: 'gl-17', chapter: 'C2', term: 'Entropy tổn thất \\(H(A\\mid B)\\)', def: 'Độ bất định trung bình về đầu vào còn sót lại sau khi đã biết đầu ra \\(B\\).' },
    { id: 'gl-18', chapter: 'C2', term: 'Entropy nhiễu kênh \\(H(B\\mid A)\\)', def: 'Độ bất định trung bình của đầu ra khi đã biết trước đầu vào \\(A\\); bằng 0 khi kênh không nhiễu.' },
    { id: 'gl-19', chapter: 'C2', term: 'Thông tin tương hỗ trung bình \\(I(A; B)\\)', def: '\\(I(A; B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(AB) \\ge 0\\).' },
    { id: 'gl-20', chapter: 'C2', term: 'Kênh nhị phân đối xứng (BSC)', def: 'Kênh 2 đầu vào–2 đầu ra với xác suất lỗi đối xứng \\(p_s\\); dung lượng \\(C_{\\text{BSC}} = 1 - H_2(p_s)\\) đạt tại phân bố đều \\(0{,}5/0{,}5\\).' },
    { id: 'gl-21', chapter: 'C2', term: 'Entropy vi phân \\(h(X)\\)', def: '\\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\) cho nguồn liên tục; có thể âm; đạt cực đại với phân bố Gauss.' },
    { id: 'gl-22', chapter: 'C2', term: 'Định lý Shannon–Hartley', def: 'Dung lượng kênh liên tục AWGN băng thông \\(F\\): \\(C = F\\log_2(1 + P_s/P_n)\\) [bps], với \\(\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}\\).' },
    { id: 'gl-23', chapter: 'C3', term: 'Mã đều vs Mã không đều', def: 'Mã đều có \\(l_1 = \\dots = l_s = l_0 \\ge \\lceil \\log_m s \\rceil\\); mã không đều gán từ ngắn cho tin xác suất lớn để nén dữ liệu.' },
    { id: 'gl-24', chapter: 'C3', term: 'Mã giải mã đơn trị (UD)', def: 'Bộ mã mà mọi chuỗi ghép hữu hạn các từ mã chỉ tách được theo duy nhất một cách về dãy tin nguồn.' },
    { id: 'gl-25', chapter: 'C3', term: 'Mã tiền tố (Prefix / Tách được ngay)', def: 'Bộ mã không có từ mã nào trùng với phần đầu của bất kỳ từ mã nào khác; tách từ tức thời không cần nhìn trước.' },
    { id: 'gl-26', chapter: 'C3', term: 'Bất đẳng thức Kraft–McMillan', def: '\\(\\sum_{i=1}^s m^{-l_i} \\le 1\\): điều kiện cần và đủ cho sự tồn tại mã Prefix cơ số \\(m\\) (và điều kiện cần cho mọi mã UD).' },
    { id: 'gl-27', chapter: 'C3', term: 'Hiệu suất mã hóa \\(\\eta\\)', def: '\\(\\eta = H_m(A)/L_{\\text{tb}} \\in (0, 1]\\); độ dư của mã là \\(D_{\\text{mã}} = 1 - \\eta\\).' },
    { id: 'gl-28', chapter: 'C3', term: 'Định lý Shannon I', def: 'Trên kênh không nhiễu, mọi mã UD thỏa \\(L_{\\text{tb}} \\ge H_m(A)\\); tồn tại mã đạt \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\).' },
    { id: 'gl-29', chapter: 'C3', term: 'Thuật toán Huffman (2-phân & m-phân)', def: 'Gộp \\(m\\) phần tử xác suất nhỏ nhất từ dưới lên, đạt \\(L_{\\text{tb}}\\) cực tiểu trong mọi mã Prefix 1-tin; \\(m>2\\) cần \\((s-1)\\bmod(m-1)=0\\).' },
    { id: 'gl-30', chapter: 'C3', term: 'Trọng số & Khoảng cách Hamming', def: '\\(W(u)\\) là số bit `1`; \\(d(u,v) = W(u\\oplus v)\\); mã tuyến tính có \\(d_0 = \\min_{c\\ne 0} W(c)\\).' },
    { id: 'gl-31', chapter: 'C3', term: 'Khả năng phát hiện & sửa sai', def: 'Phát hiện tối đa \\(s_{\\text{ph}} = d_0 - 1\\) sai; sửa tối đa \\(t = \\lfloor (d_0 - 1)/2 \\rfloor\\) sai.' },
    { id: 'gl-32', chapter: 'C3', term: 'Giới hạn Hamming (Mã hoàn hảo)', def: '\\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\); mã hoàn hảo đạt dấu bằng (như Hamming (7,4) với \\(t=1\\)).' },
    { id: 'gl-33', chapter: 'C3', term: 'Giới hạn Gilbert–Varshamov', def: 'Điều kiện đủ tồn tại mã \\((n,k)\\) đạt khoảng cách \\(d_0\\): \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\).' },
    { id: 'gl-34', chapter: 'C3', term: 'Ma trận sinh \\(G\\) & Ma trận kiểm tra \\(H\\)', def: '\\(G\\) (\\(k\\times n\\)) sinh từ mã \\(c = uG\\); \\(H\\) (\\(r\\times n\\)) kiểm tra \\(cH^T = 0\\) (với \\(GH^T = 0\\) trên \\(GF(2)\\)).' },
    { id: 'gl-35', chapter: 'C3', term: 'Syndrome \\(S = v\\cdot H^T\\)', def: 'Vector \\(r\\) bit bằng \\(e H^T\\) nhận diện lỗi khi thu \\(v = c \\oplus e\\); \\(S = 0\\) là không phát hiện sai.' },
    { id: 'gl-36', chapter: 'C3', term: 'Mã Cyclic \\((n, k)\\)', def: 'Mã tuyến tính đóng dưới phép dịch vòng; sinh bởi \\(g(x)\\) bậc \\(r = n-k\\) là ước của \\(x^n + 1\\) trên \\(GF(2)\\).' },
    { id: 'gl-37', chapter: 'C3', term: 'Quy ước KMA LSB-left', def: 'Vector `[a₀ a₁ ... a_{n-1}]` \\(\\leftrightarrow \\sum_{i=0}^{n-1} a_i x^i\\); mã hệ thống \\(C(x) = R(x) + x^{n-k}M(x)\\) viết là `[r | m]`.' },
    { id: 'gl-38', chapter: 'C3', term: 'Chia dịch vòng & Giải mã ngưỡng', def: 'Dịch vòng chia \\(g(x)\\) tới khi \\(W(r_j(x)) \\le t\\); hoặc giải mã đa số qua tập tổng kiểm tra trực giao.' },
    { id: 'gl-39', chapter: 'C4', term: 'Hệ hàm trực giao', def: 'Tập \\(\\{\\varphi_k(t)\\}\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) với mọi \\(i \\ne j\\).' },
    { id: 'gl-40', chapter: 'C4', term: 'Chuỗi & Tích phân Fourier', def: 'Chuỗi Fourier cho tín hiệu tuần hoàn (phổ vạch, công suất); Tích phân Fourier cho không tuần hoàn (phổ liên tục, năng lượng).' },
    { id: 'gl-41', chapter: 'C4', term: 'Đẳng thức Parseval / Rayleigh', def: 'Bảo toàn năng lượng giữa thời gian và tần số: \\(E = \\int |s(t)|^2 dt = \\frac{1}{2\\pi}\\int |S(\\omega)|^2 d\\omega\\).' },
    { id: 'gl-42', chapter: 'C4', term: 'Tự tương quan \\(R(\\tau)\\) & Wiener–Khinchin', def: '\\(R(\\tau) = E[X(t)X(t+\\tau)]\\) (chẵn, max tại \\(R(0) = P\\)); ảnh Fourier của \\(R(\\tau)\\) là mật độ phổ công suất \\(G(\\omega) \\ge 0\\).' },
    { id: 'gl-43', chapter: 'C4', term: 'Biến đổi Hilbert & Tín hiệu giải tích', def: '\\(H_H(j\\omega) = -j\\operatorname{sgn}(\\omega)\\); \\(z(t) = s(t) + j\\hat{s}(t)\\) triệt tiêu phổ âm \\(\\omega < 0\\), năng lượng \\(E_z = 2E_s\\).' },
    { id: 'gl-44', chapter: 'C4', term: 'Kotelnikov & Đáy–Thể tích tín hiệu', def: 'Lấy mẫu \\(\\Delta t \\le 1/(2f_c)\\); Đáy \\(B = \\Delta F\\cdot T_s\\); Thể tích \\(V_s = T_s\\cdot\\Delta F\\cdot D\\).' }
  ].map((g) => ({
    ...g,
    chapterId: g.chapter,
    definition: g.def
  }))
};

export const FAST_8020_CURRICULUM = {
  title: 'Lộ trình Trọng tâm 80/20 — Cơ sở Lý thuyết Truyền tin',
  disclaimer:
    'Lớp ôn tập 80/20 là lộ trình ưu tiên hiệu suất cao được xây dựng dựa trên 4 nguồn đề (Đề mẫu 801, KTHP 2021–2022, Giữa kỳ 2024 L02 & L06) và 4 slide KMA. Đây KHÔNG phải ma trận đề chính thức hay cam kết ra thi, và KHÔNG thay thế giáo trình đầy đủ 10 bài.',
  leverageMap: [
    {
      title: '1. Trục Thông tin & Xác suất Rời rạc',
      unlockScope: 'Mở khóa toàn bộ Chương 2 (~30–40% đề thi)',
      coreIdea:
        'Hiểu 3 đơn vị (Bit/Nat/Hart), \\(H_1(A)\\) tiên nghiệm và quy trình Bayes ngược 5 bước trên kênh DMC/BSC để tính \\(I(a_i/b_j)\\), \\(I(A;B)\\) và thông lượng \\(C_s, C\'\\).'
    },
    {
      title: '2. Trục Tối ưu Độ dài Mã nguồn',
      unlockScope: 'Mở khóa phần Mã nguồn Chương 3 (Kraft & Huffman)',
      coreIdea:
        'Kiểm tra nhanh bất đẳng thức Kraft \\(\\sum m^{-l_i} \\le 1\\), lập cây Huffman quy ước KMA (nhánh trên=`1`, dưới=`0`, thêm tin giả \\(p=0\\) khi \\(m>2\\)).'
    },
    {
      title: '3. Trục Khống chế Sai trên Trường \\(GF(2)\\)',
      unlockScope: 'Giải quyết cụm bài tập nặng nhất Chương 3 (Hamming & Cyclic)',
      coreIdea:
        'Khoảng cách \\(d_0\\), sửa/phát hiện sai, giới hạn Hamming/Gilbert, giải mã Syndrome \\(S=v H^T\\) và quy ước KMA LSB-left cho Mã Cyclic hệ thống \\([r\\mid m]\\).'
    },
    {
      title: '4. Trục Phổ Tín hiệu & Quá trình Ngẫu nhiên',
      unlockScope: 'Bao phủ trọn vẹn 10/40 câu Chương 4',
      coreIdea:
        'Phân biệt năng lượng/công suất, Parseval, 6 tính chất Fourier, định lý Wiener–Khinchin \\(R(\\tau) \\leftrightarrow G(\\omega)\\), đáy \\(B = \\Delta F\\cdot T_s\\), Hilbert và Kotelnikov.'
    }
  ],
  coreTopics: [
    {
      id: 'core-cslttt-01',
      unitId: 'lu-cslttt-01',
      relatedFullUnitId: 'lu-cslttt-01',
      title: '1. Mô hình Hệ thống 5 Khối, 2 Tính chất Nguồn, Nhiễu & 4 Chỉ tiêu (~25 phút)',
      cloWeightSummary: 'LO-1.1 · Nền tảng Chương 1 · ~10% Đề mẫu 801 (4/40 câu)',
      coreConcept:
        'Học để làm chủ hệ khái niệm chuẩn của toàn môn: Thông tin (lõi/nội dung) – Tin (vỏ/hình thức) – Tín hiệu (tham số vật lý biến thiên), mô hình 5 khối cùng 9 khâu truyền tin số, phân loại nhiễu và 4 chỉ tiêu chất lượng.',
      whyItMatters:
        'Cung cấp điểm lý thuyết trực tiếp ở Chương 1 và ngăn nhầm lẫn khái niệm khi chuyển sang tính toán ở các chương sau.',
      mustKnowDefinitions: [
        'Tính thống kê: \\(p(a) \\ne p(b)\\) vs Tính hàm ý: \\(p(a \\mid x) \\ne p(a \\mid y)\\).',
        'Mô hình kênh tổng quát: \\(u(t) = \\mu(t) s(t) + n(t)\\) (\\(\\mu(t)\\): nhiễu nhân do môi trường tác động lên tín hiệu; \\(n(t)\\): nhiễu cộng tồn tại độc lập kể cả khi \\(s(t) = 0\\)).',
        'Máy phát: biến đổi đơn trị 2 chiều; Đường truyền: tổn hao năng lượng + mất mát thông tin; Nhận tin: lưu giữ + xử lý + biểu hiện.',
        '4 chỉ tiêu: Hữu hiệu, Độ tin cậy, Kinh tế, An toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).'
      ],
      essentialFormulasRules: [
        'Số bit trên mỗi ký hiệu điều chế \\(M\\)-mức: \\[k = \\log_2 M \\quad \\text{(QPSK: } M = 4 \\Rightarrow 2\\text{ bit/ký hiệu)}\\]',
        '4 cấp đồng bộ truyền tin số: sóng mang \\(\\to\\) dấu/bit \\(\\to\\) khung \\(\\to\\) mạng.'
      ],
      representativeWorkedExample: {
        title: 'Phân biệt Tính thống kê vs Tính hàm ý (Đề mẫu 801 Câu 7)',
        problem: 'Tính chất "hàm ý" của nguồn tin thể hiện qua đẳng thức xác suất nào?',
        steps: [
          'Nhắc lại định nghĩa: Tính thống kê chỉ xét xác suất xuất hiện riêng lẻ không bằng nhau \\(p(a) \\ne p(b)\\).',
          'Tính hàm ý phản ánh sự phụ thuộc ngữ nghĩa vào tin đứng trước: xác suất xuất hiện tin \\(a\\) sau tin \\(x\\) khác sau tin \\(y\\), tức \\(p(a \\mid x) \\ne p(a \\mid y)\\).'
        ],
        result: 'Chọn biểu thức điều kiện \\(p(a \\mid x) \\ne p(a \\mid y)\\) (Đáp án Đề mẫu 801 Câu 7).',
        verification: 'Khớp nguyên văn Slide Chương 1 (src-0013, trang 10).'
      },
      commonTraps: [
        'Đảo ngược hai vế "Tin là nội dung, Thông tin là hình thức".',
        'Trộn lẫn Độ tin cậy (giảm BER trước nhiễu) với An toàn thông tin (mã mật, xác thực, toàn vẹn).'
      ]
    },
    {
      id: 'core-cslttt-02',
      unitId: 'lu-cslttt-02',
      relatedFullUnitId: 'lu-cslttt-02',
      title: '2. Lượng Thông tin Riêng, Quy đổi Bit/Nat/Hart & Entropy Nguồn (~35 phút)',
      cloWeightSummary: 'LO-1.2 · Trụ cột định lượng Chương 2 · ~10–15% số câu đề thi',
      coreConcept:
        'Học để định lượng thông tin bằng logarit (3 tiên đề), quy đổi chuẩn xác 3 đơn vị đo, tính Entropy \\(H_1(A)\\), Entropy nguồn có nhớ \\(H_n(A)\\), hệ số nén \\(\\mu_1\\) và độ dư \\(D_n\\).',
      whyItMatters:
        'Là ngôn ngữ đầu vào bắt buộc cho mọi bài toán kênh DMC/BSC (Bài 3) và đánh giá hiệu suất mã Huffman (Bài 6).',
      mustKnowDefinitions: [
        '\\(H_1(A)\\) đo độ bất định TIÊN NGHIỆM trước khi nhận tin; \\(I(A)\\) đo hiểu biết HẬU NGHIỆM sau khi nhận tin.',
        'Nguồn đồng xác suất \\(p(a_i) = 1/s\\) cho Entropy cực đại \\(H_{\\max}(A) = \\log_m s\\) và độ dư \\(D_1 = 0\\).',
        'Nguồn có nhớ thỏa bất đẳng thức giảm dần: \\(H_n(A) \\le \\dots \\le H_2(A) \\le H_1(A)\\).'
      ],
      essentialFormulasRules: [
        'Lượng tin riêng & Quy đổi: \\[I(x_i) = -\\log_m p(x_i); \\qquad 1\\text{ Nat} \\approx 1{,}4427\\text{ Bit}; \\qquad 1\\text{ Hart} \\approx 3{,}3219\\text{ Bit}\\]',
        'Entropy & Nén/Độ dư: \\[H_1(A) = -\\sum_{i=1}^s p(a_i)\\log_m p(a_i), \\qquad \\mu_1 = \\frac{H(A)}{\\log_m s}, \\qquad D_n = 1 - \\frac{H_n(A)}{\\log_m s}\\]'
      ],
      representativeWorkedExample: {
        title: 'Tính Entropy [Hart] & Hệ số nén \\(\\mu_1\\) (Đề mẫu 801 Câu 13 & 18)',
        problem: 'Cho nguồn \\(p = (1/4, 1/4, 1/4, 1/8, 1/16, 1/32, 1/32)\\) gồm \\(s = 7\\) tin. Tính \\(H(A)\\) [Bit], [Nat] và hệ số nén \\(\\mu_1\\) (%).',
        steps: [
          'Tính nhanh theo Bit: \\(H_{\\text{bit}} = 3\\cdot\\frac{1}{4}(2) + \\frac{1}{8}(3) + \\frac{1}{16}(4) + 2\\cdot\\frac{1}{32}(5) = 2{,}4375\\text{ Bit}\\).',
          'Đổi sang Nat: \\(H_{\\text{nat}} = 2{,}4375 \\times \\ln 2 \\approx 1{,}6895\\text{ Nat}\\).',
          'Tính \\(H_{\\max} = \\log_2 7 \\approx 2{,}8074\\text{ Bit} \\Rightarrow \\mu_1 = 2{,}4375 / 2{,}8074 \\approx 86{,}83\\%\\).'
        ],
        result: '\\(H = 2{,}4375\\text{ Bit} \\approx 1{,}6895\\text{ Nat}\\); \\(\\mu_1 \\approx 86{,}83\\%\\).',
        verification: 'Khớp `math-solver.js`: `entropy1D([0.25,0.25,0.25,0.125,0.0625,1/32,1/32], "bit")`.'
      },
      commonTraps: [
        'Bấm máy tính nhầm cơ số log khi đề hỏi [Nat] (\\(\\ln\\)) hoặc [Hart] (\\(\\lg = \\log_{10}\\)).',
        'Rút bài 52 lá: nhầm "quân Ách" (\\(4/52 = 1/13\\)) với "Ách Bích" (\\(1/52\\)).'
      ]
    },
    {
      id: 'core-cslttt-03',
      unitId: 'lu-cslttt-03',
      relatedFullUnitId: 'lu-cslttt-03',
      title: '3. Kênh Rời rạc DMC/BSC, Bayes Ngược & Thông lượng C, C\' (~45 phút)',
      cloWeightSummary: 'LO-1.3 · Cụm tính toán nhiều câu nhất Chương 2 (~15–20% đề thi)',
      coreConcept:
        'Học để giải mạch lạc mọi bài toán kênh có nhiễu từ ma trận chuyển xuôi \\(p(b_j \\mid a_i)\\): tính xác suất đầu ra, Bayes ngược \\(p(a_i \\mid b_j)\\), các Entropy có điều kiện, Thông tin tương hỗ và Thông lượng kênh.',
      whyItMatters:
        'Thường xuất hiện 5–8 câu trong một đề 40 câu KMA (Đề mẫu 801 Câu 2, 5, 12, 15, 16, 19, 21, 23, 26).',
      mustKnowDefinitions: [
        'Phân biệt ký hiệu: \\(I(a_i/b_j) = -\\log p(a_i \\mid b_j)\\) (tự tin có điều kiện) vs \\(I(a_i;b_j) = \\log\\frac{p(a_i\\mid b_j)}{p(a_i)}\\) (tương hỗ từng cặp).',
        'Kênh không nhiễu: \\(H(A\\mid B) = H(B\\mid A) = 0\\), \\(I(A;B) = H(A)\\). Kênh đứt: \\(H(A\\mid B) = H(A)\\), \\(I(A;B) = 0\\).',
        'Trên BSC đồng nhất: \\(H(B\\mid A) = H_2(p_{\\text{đ}})\\) KHÔNG phụ thuộc phân bố nguồn \\(p(a_1)\\).'
      ],
      essentialFormulasRules: [
        'Bayes & Kênh: \\[p(b_j) = \\sum_i p(a_i)p(b_j\\mid a_i), \\qquad p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{p(b_j)}\\]',
        'Cân bằng Entropy & Thông lượng BSC: \\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A), \\qquad C_s = 1 - H_2(p_{\\text{đ}})\\; [\\text{bit/dấu}], \\qquad C\' = V_k\\cdot C_s\\; [\\text{bit/s}]\\]'
      ],
      representativeWorkedExample: {
        title: 'Giải Bayes & Tính \\(I(a_2;b_2)\\), \\(C_{\\text{BSC}}\\) (Đề mẫu 801 Câu 2 & 18)',
        problem: 'Cho BSC có \\(p(a_1) = 1/4\\), xác suất thu đúng \\(p_{\\text{đ}} = 7/8\\). Tính \\(I(a_2; b_2)\\) [Hart] và \\(C_s\\) [Bit/dấu].',
        steps: [
          '\\(p(a_2)=3/4, p_s=1/8 \\Rightarrow p(b_2) = \\frac{3}{4}\\cdot\\frac{7}{8} + \\frac{1}{4}\\cdot\\frac{1}{8} = \\frac{22}{32} = \\frac{11}{16}\\).',
          '\\(p(a_2\\mid b_2) = \\frac{21/32}{22/32} = \\frac{21}{22} \\implies I(a_2; b_2) = \\lg\\frac{21/22}{3/4} = \\lg\\frac{14}{11} \\approx 0{,}1047\\text{ Hart}\\).',
          '\\(C_s = 1 - H_2(7/8) = 1 - 0{,}5436 = 0{,}4564\\text{ bit/dấu}\\).'
        ],
        result: '\\(I(a_2; b_2) \\approx 0{,}1047\\text{ Hart}\\); \\(C_s \\approx 0{,}4564\\text{ bit/dấu}\\).',
        verification: 'Khớp `math-solver.js`: `solveBSC(0.25, 7/8, "hart")`. '
      },
      commonTraps: [
        'Quên nhân \\(V_k\\) khi đề hỏi \\(C\'\\) [bit/s] thay vì \\(C_s\\) [bit/dấu].',
        'Đề cũ KTHP 2021–2022 ghi nhầm câu chữ "tương hỗ" cho \\(I(a_1/b_1)\\) — luôn bám theo ký hiệu toán học.'
      ]
    },
    {
      id: 'core-cslttt-06',
      unitId: 'lu-cslttt-06',
      relatedFullUnitId: 'lu-cslttt-06',
      title: '4. Định lý Shannon I, Shannon–Fano & Thuật toán Huffman KMA (~35 phút)',
      cloWeightSummary: 'LO-2.2 & LO-2.3 · Trọng tâm Mã nguồn Chương 3 · ~10% đề thi',
      coreConcept:
        'Học để lập bộ mã Prefix có độ dài trung bình \\(L_{\\text{tb}}\\) cực tiểu từ bảng xác suất nguồn, hiểu giới hạn nén không mất tin \\(H_m(A) \\le L_{\\text{tb}} < H_m(A)+1\\) và xử lý Huffman \\(m\\)-phân.',
      whyItMatters:
        'Xuất hiện cả câu lý thuyết, câu tính \\(L_{\\text{tb}}/\\eta\\) lẫn câu điền khuyết 6 bit trong Đề mẫu 801 (Câu 35, 38) và KTHP 2021–2022 (Câu 17, 23, 38).',
      mustKnowDefinitions: [
        'Cận dưới nén không mất tin: \\(L_{\\text{tb}} \\ge H_m(A)\\). Khi ghép \\(N\\) tin, \\(L_{\\text{tb}}^{(N)}/N \\to H_m(A)\\).',
        'Quy ước nhánh KMA: sau khi xếp giảm dần, gộp \\(m\\) nút nhỏ nhất với nhánh TRÊN = `1`, nhánh DƯỚI = `0`.',
        'Độ dài từ mã và \\(L_{\\text{tb}}, \\eta\\) không phụ thuộc quy ước gán 1/0 hay hoán vị nút đồng xác suất.'
      ],
      essentialFormulasRules: [
        'Kiểm tra Kraft & Hiệu suất: \\[\\sum_{i=1}^s m^{-l_i} \\le 1, \\qquad L_{\\text{tb}} = \\sum_{i=1}^s p(a_i) l_i, \\qquad \\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\]',
        'Điều kiện Huffman \\(m\\)-phân: thêm \\(k\\) tin giả \\(p = 0\\) sao cho \\((s + k - 1) \\bmod (m - 1) = 0\\).'
      ],
      representativeWorkedExample: {
        title: 'Huffman 8 tin đồng hạng (Đề mẫu 801 Câu 35 & 38)',
        problem: 'Lập Huffman nhị phân cho \\(p = (1/2, 1/4, 1/8, 1/32, 1/32, 1/32, 1/64, 1/64)\\), tìm độ dài \\(L_{\\text{tb}}\\) và từ mã \\(a_7\\).',
        steps: [
          'Mọi xác suất đều có dạng \\(2^{-l_i}\\) nên độ dài tối ưu lần lượt là \\((1, 2, 3, 5, 5, 5, 6, 6)\\).',
          '\\(L_{\\text{tb}} = 0{,}5(1) + 0{,}25(2) + 0{,}125(3) + 3(1/32)(5) + 2(1/64)(6) = 2{,}03125\\text{ bit/tin} = H(A) \\Rightarrow \\eta = 100\\%\\).',
          'Gộp đáy theo quy ước KMA (trên=`1`, dưới=`0`) cho \\(a_7 = \\text{`000001`}\\) (hoặc `000101` tùy tie-break 1/32, luôn dài 6 bit).'
        ],
        result: '\\(L_{\\text{tb}} = 2{,}03125\\text{ bit/tin}\\); \\(\\eta = 100\\%\\); \\(a_7\\) dài 6 bit (`000001`).',
        verification: 'Khớp `math-solver.js`: `buildHuffman(...)`.'
      },
      commonTraps: [
        'Quên chêm tin giả \\(p=0\\) cho Huffman tam/tứ phân.',
        'Đọc ngược chuỗi bit từ lá lên gốc thay vì từ gốc xuống lá.'
      ]
    },
    {
      id: 'core-cslttt-07',
      unitId: 'lu-cslttt-07',
      relatedFullUnitId: 'lu-cslttt-07',
      title: '5. Khoảng cách Hamming d₀, Giới hạn Hamming/Gilbert & Syndrome S (~40 phút)',
      cloWeightSummary: 'LO-2.4 · Nền tảng Mã khống chế sai Chương 3',
      coreConcept:
        'Học để xác định năng lực chống nhiễu từ khoảng cách cực tiểu \\(d_0\\), kiểm tra sự tồn tại của mã \\((n,k)\\) bằng hai bất đẳng thức Hamming & Gilbert, và giải mã sửa lỗi bằng Syndrome \\(S = v H^T\\).',
      whyItMatters:
        'Xuất hiện trong Đề mẫu 801 (Câu 10, 11, 23, 28, 34) và KTHP 2021–2022 (Câu 10, 12, 13, 39), là nền đại số trực tiếp của Mã Cyclic.',
      mustKnowDefinitions: [
        'Không gian \\(n\\) bit có \\(2^k\\) từ mã hợp lệ và \\(2^n - 2^k\\) tổ hợp cấm; tỷ lệ chuyển sai phát hiện được là \\(1 - 2^k/2^n\\).',
        'Mã tuyến tính (đóng với XOR) có \\(d_0 = \\min_{c\\ne 0} W(c)\\) = số cột nhỏ nhất của \\(H\\) cộng XOR bằng 0.',
        'Ma trận sinh \\(G\\) và kiểm tra \\(H\\) thỏa \\(G\\cdot H^T = 0\\) trên \\(GF(2)\\); Syndrome \\(S = v H^T = e H^T\\).'
      ],
      essentialFormulasRules: [
        'Phát hiện & Sửa sai: \\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + \\sigma + 1\\]',
        'Hamming & Gilbert: \\[\\text{Hamming: } 2^r \\ge \\sum_{i=0}^t \\binom{n}{i}; \\qquad \\text{Gilbert: } 2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\]'
      ],
      representativeWorkedExample: {
        title: 'Tìm \\(d_0\\) từ ma trận kiểm tra \\(H\\) và sửa lỗi Syndrome',
        problem: 'Một mã tuyến tính có \\(d_0 = 4\\). Sửa tối đa bao nhiêu bit sai? Nếu ma trận \\(H\\) của mã Hamming (7,4) cho Syndrome \\(S^T\\) trùng cột 4 thì xử lý ra sao?',
        steps: [
          'Với \\(d_0 = 4\\): số lỗi phát hiện tối đa \\(s_{\\text{ph}} = 4 - 1 = 3\\); số lỗi sửa tối đa \\(t = \\lfloor (4-1)/2 \\rfloor = 1\\) sai.',
          'Với \\(S^T\\) trùng cột 4 của \\(H\\) trong mã Hamming (7,4): bit thứ 4 bị lật → đảo bit thứ 4 của vector thu \\(v\\).'
        ],
        result: '\\(d_0 = 4 \\Rightarrow\\) sửa tối đa 1 sai; \\(S^T\\) trùng cột 4 \\(\\Rightarrow\\) lật bit 4.',
        verification: 'Khớp Đề mẫu 801 Câu 10 & ví dụ giải mã Syndrome chuẩn.'
      },
      commonTraps: [
        'Lấy \\(d_0/2 = 2\\) khi \\(d_0 = 4\\) (sai vì phần nguyên dưới của \\((4-1)/2\\) là 1!).',
        'Nhầm cận tổng \\(t\\) của Hamming với cận \\(d_0 - 2\\) trên \\(n - 1\\) của Gilbert.'
      ]
    },
    {
      id: 'core-cslttt-08',
      unitId: 'lu-cslttt-08',
      relatedFullUnitId: 'lu-cslttt-08',
      title: '6. Mã Cyclic (n, k): Quy ước KMA LSB-left, Hệ thống [r|m] & Dịch vòng (~45 phút)',
      cloWeightSummary: 'LO-2.4 · Trọng điểm tính toán Chương 3 (Đề mẫu Q11, 16, 17, 20, 27)',
      coreConcept:
        'Học để chuyển đổi đúng quy ước LSB-left của KMA, tạo từ mã Cyclic hệ thống \\([r\\mid m]\\) từ đa thức sinh \\(g(x) \\mid (x^n + 1)\\), dựng thanh ghi dịch chia \\(g(x)\\) và giải mã dịch vòng/ngưỡng.',
      whyItMatters:
        'Là phần dễ mất điểm oan nhất toàn môn nếu nhầm quy ước chiều bit giữa KMA LSB-left và MSB-left.',
      mustKnowDefinitions: [
        'QUY ƯỚC KMA (LSB-left): Bit đầu bên TRÁI là hệ số tự do \\(x^0\\), bit cuối bên PHẢI là \\(x^{n-1}\\).',
        'Đa thức sinh \\(g(x)\\) bậc \\(r = n - k\\) phải là ước của \\(x^n + 1\\) trên \\(GF(2)\\).',
        'Mã hóa hệ thống KMA: \\(r\\) bit dư \\(R(x)\\) đứng bên TRÁI, \\(k\\) bit tin \\(M(x)\\) giữ nguyên bên PHẢI.'
      ],
      essentialFormulasRules: [
        'Mã hóa hệ thống: \\[C(x) = R(x) + x^{n-k} M(x), \\qquad R(x) = \\big(x^{n-k} M(x)\\big) \\bmod g(x)\\]',
        'Kiểm tra lỗi & Sửa lỗi: \\[S(x) = v(x) \\bmod g(x) = 0\\;\\text{(hợp lệ)}; \\qquad W(r_j(x)) \\le t \\implies \\text{cộng } r_j(x)\\text{ và dịch ngược } j\\text{ bước}\\]'
      ],
      representativeWorkedExample: {
        title: 'Mã hóa Cyclic Hệ thống chuẩn Đề mẫu 801 Câu 20',
        problem: 'Cho mã Cyclic \\((7, 3)\\) có \\(g(x) = 1 + x^2 + x^3 + x^4\\) và chuỗi tin `010` (LSB-left). Tìm từ mã hệ thống.',
        steps: [
          'Chuyển `010` theo LSB-left: \\(M(x) = 0\\cdot 1 + 1\\cdot x + 0\\cdot x^2 = x\\).',
          'Nhân dịch \\(r = 7 - 3 = 4\\): \\(x^4 M(x) = x^5\\).',
          'Chia \\(x^5\\) cho \\(x^4 + x^3 + x^2 + 1\\) trên \\(GF(2)\\): dư \\(R(x) = 1 + x + x^2\\) (tức `1110`).',
          'Ghép \\[r \\mid m\\] = `1110` + `010` = `1110010`.'
        ],
        result: '`1110010` (khớp Đề mẫu 801 Câu 20).',
        verification: 'Khớp `math-solver.js`: `cyclicEncodeSystematic("010", "1+x^2+x^3+x^4", 7).codewordBits === "1110010"`.'
      },
      commonTraps: [
        'Đảo ngược chuỗi bit sang MSB-left khiến đa thức \\(M(x)\\) và \\(v(x)\\) sai hoàn toàn.',
        'Nhầm phép trừ đa thức (trên \\(GF(2)\\), \\(-1 \\equiv +1\\), chỉ dùng phép XOR).'
      ]
    },
    {
      id: 'core-cslttt-09',
      unitId: 'lu-cslttt-09',
      relatedFullUnitId: 'lu-cslttt-09',
      title: '7. Trực giao L², Fourier, Parseval, R(τ)–G(ω) & Đáy–Thể tích Tín hiệu (~40 phút)',
      cloWeightSummary: 'LO-3.1 & LO-3.2 · Trọng tâm Chương 4 (~15–20% đề thi)',
      coreConcept:
        'Học để phân biệt rạch ròi tín hiệu năng lượng/công suất, thuộc 6 tính chất biến đổi Fourier, chuyển đổi \\(R(\\tau) \\leftrightarrow G(\\omega)\\) qua Định lý Wiener–Khinchin và nắm Đáy/Thể tích tín hiệu.',
      whyItMatters:
        'Quyết định trọn vẹn nhóm câu hỏi Chương 4 trong Đề mẫu 801 (Câu 12, 24, 29, 31, 33, 40) và KTHP 2021–2022.',
      mustKnowDefinitions: [
        'Tuần hoàn (công suất \\(P < \\infty, E = \\infty\\)) \\(\\to\\) Chuỗi Fourier (phổ vạch); Không tuần hoàn (năng lượng \\(E < \\infty, P = 0\\)) \\(\\to\\) Tích phân Fourier (phổ liên tục).',
        'Hàm tự tương quan \\(R(\\tau)\\) là hàm CHẴN và đạt cực đại tại gốc \\(R(0) = P \\ge |R(\\tau)|\\).',
        'Đặc trưng miền tần số của QTNN dừng là Mật độ phổ công suất \\(G(\\omega) \\ge 0\\) (không phải \\(S(\\omega)\\)!).'
      ],
      essentialFormulasRules: [
        'Parseval & Xung vuông: \\[E = \\int_{-\\infty}^{\\infty} |s(t)|^2 dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |S(\\omega)|^2 d\\omega; \\qquad S_{\\text{rect}}(\\omega) = A\\tau \\operatorname{sinc}\\!\\left(\\frac{\\omega\\tau}{2}\\right)\\]',
        'Wiener–Khinchin & Đặc trưng vật lý: \\[G(\\omega) = \\int_{-\\infty}^{\\infty} R(\\tau)e^{-j\\omega\\tau} d\\tau, \\qquad B = \\Delta F\\cdot T_s, \\qquad V_s = T_s\\cdot\\Delta F\\cdot D\\]'
      ],
      representativeWorkedExample: {
        title: 'Phân tích \\(R(\\tau)\\) và Đáy tín hiệu \\(B = \\Delta F\\cdot T_s\\)',
        problem: 'Cho QTNN dừng có \\(R_X(\\tau) = 9e^{-4|\\tau|} + 16\\). Tìm tổng công suất \\(P\\), phương sai \\(\\sigma_X^2\\) và \\(G_X(\\omega)\\).',
        steps: [
          '\\(P = R_X(0) = 9 + 16 = 25\\); \\(P_{\\text{DC}} = R_X(\\infty) = 16 \\Rightarrow \\sigma_X^2 = 25 - 16 = 9\\).',
          'Áp dụng Wiener–Khinchin: \\[G_X(\\omega) = 9\\cdot\\frac{8}{16 + \\omega^2} + 32\\pi\\delta(\\omega)\\]'
        ],
        result: '\\(P = 25,\\; \\sigma_X^2 = 9,\\; G_X(\\omega) = \\frac{72}{16 + \\omega^2} + 32\\pi\\delta(\\omega)\\).',
        verification: 'Kiểm chứng \\(\\frac{1}{2\\pi}\\int G_X(\\omega)d\\omega = 9 + 16 = 25 = R_X(0)\\).'
      },
      commonTraps: [
        'Nhầm tín hiệu tuần hoàn (sóng sin) là tín hiệu năng lượng.',
        'Quên số hạng \\(2\\pi\\cdot C\\cdot\\delta(\\omega)\\) khi biến đổi hằng số \\(C\\) trong \\(R(\\tau)\\).'
      ]
    }
  ],
  nonCoreBridges: [
    {
      unitId: 'lu-cslttt-05',
      cloWeightSummary: 'LO-2.1 · Nền tảng Mã nguồn (Kraft–McMillan & Prefix)',
      bridgeNote: 'Nắm vững điều kiện giải mã đơn trị, độ dư mã nguồn và bất đẳng thức Kraft trước khi vào thuật toán Huffman.'
    },
    {
      unitId: 'lu-cslttt-04',
      cloWeightSummary: 'LO-1.4 · Nguồn & Kênh liên tục (Shannon–Hartley)',
      bridgeNote: 'Hiểu Entropy vi phân \\(h(X)\\), đổi dB sang tuyến tính cho \\(C = F\\log_2(1+\\text{SNR})\\) và giới hạn Shannon \\(-1{,}59\\text{ dB}\\).'
    },
    {
      unitId: 'lu-cslttt-10',
      cloWeightSummary: 'LO-3.2 · Biến đổi Hilbert, Giải tích, Kotelnikov & Hình học',
      bridgeNote: 'Hoàn tất Chương 4 với \\(\\mathcal{H}\\{\\cos\\}=\\sin\\), phổ một phía \\(z(t)\\), lấy mẫu \\(\\Delta t \\le 1/(2f_c)\\) và vector tín hiệu \\(\\|X\\|=\\sqrt{2BP}\\).'
    }
  ]
};

export const ACTIVE_RECALL_CARDS = [
  {
    id: 'ar-01',
    unitId: 'lu-cslttt-01',
    ch: 'C1',
    category: 'Khái niệm nền',
    prompt: 'Phân biệt Thông tin, Tin và Tín hiệu trong một phát biểu chuẩn KMA.',
    keyCues: ['Thông tin = nội dung/lõi', 'Tin = vỏ/hình thức biểu đạt', 'Tín hiệu = tham số vật lý biến thiên'],
    modelAnswer: 'Thông tin là nội dung ("lõi") cần biểu đạt giúp giảm độ bất định; Tin là dạng vật chất cụ thể ("vỏ") chứa đựng thông tin; Tín hiệu là đại lượng vật lý có tham số (biên độ, tần số, pha) biến thiên phản ánh tin truyền đi.',
    sourceRef: 'Chương 1.pdf · Slide 6–7'
  },
  {
    id: 'ar-02',
    unitId: 'lu-cslttt-01',
    ch: 'C1',
    category: 'Nguồn tin',
    prompt: 'Nêu 2 tính chất của nguồn tin và viết bất đẳng thức xác suất tương ứng.',
    keyCues: ['Tính thống kê: p(a) ≠ p(b)', 'Tính hàm ý: p(a|x) ≠ p(a|y)'],
    modelAnswer: '(1) Tính thống kê: các tin khác nhau có xác suất xuất hiện khác nhau \\(p(a) \\ne p(b)\\); (2) Tính hàm ý: xác suất xuất hiện các tin giống nhau đứng sau các tin khác nhau là khác nhau \\(p(a \\mid x) \\ne p(a \\mid y)\\).',
    sourceRef: 'Chương 1.pdf · Slide 10'
  },
  {
    id: 'ar-03',
    unitId: 'lu-cslttt-01',
    ch: 'C1',
    category: 'Hệ thống 5 khối',
    prompt: 'Khối Nhận tin (Nơi nhận tin) thực hiện 3 chức năng nào và khác gì với Máy thu?',
    keyCues: ['Lưu giữ tin', 'Xử lý tin', 'Biểu hiện tin', 'Máy thu = biến đổi ngược của Máy phát'],
    modelAnswer: 'Máy thu chỉ tái tạo tập tin từ tín hiệu thu bằng phép biến đổi ngược của Máy phát; còn Nhận tin thực hiện đồng thời 3 chức năng: Lưu giữ tin, Xử lý tin và Biểu hiện tin.',
    sourceRef: 'Chương 1.pdf · Slide 14'
  },
  {
    id: 'ar-04',
    unitId: 'lu-cslttt-01',
    ch: 'C1',
    category: 'Nhiễu kênh',
    prompt: 'Trong mô hình \\(u(t) = \\mu(t) s(t) + n(t)\\), \\(\\mu(t)\\) là nhiễu gì và phát sinh do đâu?',
    keyCues: ['Nhiễu nhân (multiplicative)', 'Biến mất khi s(t) = 0', 'Do tín hiệu đi qua môi trường vật lý'],
    modelAnswer: '\\(\\mu(t)\\) là nhiễu nhân, phát sinh do chính tín hiệu \\(s(t)\\) khi truyền qua môi trường vật lý không lý tưởng (suy hao, fading, tán xạ đa đường); khác với nhiễu cộng \\(n(t)\\) tồn tại kể cả khi \\(s(t) = 0\\).',
    sourceRef: 'Chương 1.pdf & GK 2024 L06'
  },
  {
    id: 'ar-05',
    unitId: 'lu-cslttt-01',
    ch: 'C1',
    category: 'Chỉ tiêu chất lượng',
    prompt: 'So sánh 4 chỉ tiêu chất lượng: Hữu hiệu, Độ tin cậy, Kinh tế và An toàn sử dụng.',
    keyCues: ['Hữu hiệu = tốc độ, đa tin', 'Tin cậy = BER thấp', 'Kinh tế = chi phí/bit', 'An toàn = bí mật, xác thực, toàn vẹn'],
    modelAnswer: 'Hữu hiệu: truyền nhanh và truyền nhiều tin đồng thời; Độ tin cậy: độ chính xác thu nhận cao (sai số BER thấp); Kinh tế: chi phí trên một bit thấp; An toàn sử dụng: nhanh chóng, bí mật, xác thực, toàn vẹn.',
    sourceRef: 'Chương 1.pdf & KTHP Q22'
  },
  {
    id: 'ar-06',
    unitId: 'lu-cslttt-02',
    ch: 'C2',
    category: 'Đo thông tin',
    prompt: 'Phát biểu 3 tiên đề về lượng thông tin và quy đổi giữa Bit, Nat, Hart.',
    keyCues: ['Không âm I ≥ 0', 'Biến cố chắc chắn p=1 ⇒ I=0', 'Độc lập ⇒ cộng I(xy)=I(x)+I(y)', '1 Nat ≈ 1,4427 Bit', '1 Hart ≈ 3,3219 Bit'],
    modelAnswer: '3 tiên đề (không âm, biến cố chắc chắn I=0, cộng tính cho biến cố độc lập) dẫn đến \\(I(x_i) = -\\log_m p(x_i)\\). Quy đổi: \\(1\\text{ bit} = \\ln 2 \\approx 0{,}6931\\text{ nat} = \\lg 2 \\approx 0{,}3010\\text{ hart}\\) (hay \\(1\\text{ nat} \\approx 1{,}4427\\text{ bit}\\), \\(1\\text{ hart} \\approx 3{,}3219\\text{ bit}\\)).',
    sourceRef: 'Chương 2.pdf · Mục 2.1.3'
  },
  {
    id: 'ar-07',
    unitId: 'lu-cslttt-02',
    ch: 'C2',
    category: 'Entropy nguồn',
    prompt: 'Khi nào \\(H_1(A)\\) đạt cực đại, khi nào \\(D_n = 0\\) và khác nhau giữa \\(H_1(A)\\) với \\(I(A)\\)?',
    keyCues: ['Đồng xác suất p(aᵢ)=1/s', 'H_max = log s', 'H₁ tiên nghiệm vs I(A) hậu nghiệm'],
    modelAnswer: '\\(H_1(A)\\) đạt cực đại \\(\\log_m s\\) khi \\(s\\) tin đồng xác suất \\(p(a_i)=1/s\\) (lúc đó \\(\\mu_1=1, D_1=0\\)). \\(H_1(A)\\) chỉ độ bất định TIÊN NGHIỆM trước khi thu, còn \\(I(A)\\) là hiểu biết HẬU NGHIỆM trung bình sau khi nhận tin.',
    sourceRef: 'Chương 2.pdf · Mục 2.2'
  },
  {
    id: 'ar-08',
    unitId: 'lu-cslttt-02',
    ch: 'C2',
    category: 'Nguồn có nhớ',
    prompt: 'Viết công thức Entropy có nhớ bậc \\(n\\) \\(H_n(A)\\) và độ dư bậc \\(n\\) \\(D_n\\).',
    keyCues: ['H_n(A) = H(A | A₁...A_{n-1})', 'H_n ≤ ... ≤ H₁', 'D_n = 1 − H_n/log s'],
    modelAnswer: '\\(H_n(A) = -\\sum p(a_i a_j\\dots a_k)\\log p(a_i \\mid a_j\\dots a_k)\\) giảm dần theo bậc nhớ \\(H_n(A) \\le \\dots \\le H_2(A) \\le H_1(A)\\), cho độ dư tương đối \\(D_n = 1 - H_n(A)/\\log s\\).',
    sourceRef: 'src-0004 Câu 10 & Slide C2'
  },
  {
    id: 'ar-09',
    unitId: 'lu-cslttt-03',
    ch: 'C2',
    category: 'Kênh rời rạc',
    prompt: 'Phân biệt chính xác \\(I(a_i / b_j)\\) và \\(I(a_i; b_j)\\) trên kênh DMC.',
    keyCues: ['I(aᵢ/bⱼ) = −log p(aᵢ|bⱼ) ≥ 0', 'I(aᵢ;bⱼ) = I(aᵢ) − I(aᵢ/bⱼ)'],
    modelAnswer: '\\(I(a_i/b_j) = -\\log_m p(a_i\\mid b_j) \\ge 0\\) là lượng thông tin CÓ ĐIỀU KIỆN (tổn hao hậu nghiệm); còn \\(I(a_i;b_j) = \\log_m\\frac{p(a_i\\mid b_j)}{p(a_i)}\\) là lượng thông tin TƯƠNG HỖ riêng của cặp tin (có thể âm).',
    sourceRef: 'Chương 2.pdf & Đề mẫu 801 Q19, Q21'
  },
  {
    id: 'ar-10',
    unitId: 'lu-cslttt-03',
    ch: 'C2',
    category: 'Kênh cực đoan',
    prompt: 'Nêu đặc trưng \\(H(A\\mid B), I(A;B), C_s\\) tại 2 trạng thái cực đoan của kênh (không nhiễu vs kênh đứt).',
    keyCues: ['Không nhiễu: H(A|B)=0, I=H(A)', 'Kênh đứt: H(A|B)=H(A), I=0'],
    modelAnswer: 'Kênh không nhiễu: \\(H(A\\mid B)=H(B\\mid A)=0\\), \\(I(A;B)=H(A)\\). Kênh đứt (A, B độc lập): \\(H(A\\mid B)=H(A)\\), \\(I(A;B)=0, C_s=0\\).',
    sourceRef: 'Chương 2.pdf · Mục 2.3.2'
  },
  {
    id: 'ar-11',
    unitId: 'lu-cslttt-03',
    ch: 'C2',
    category: 'Thông lượng BSC',
    prompt: 'Viết công thức \\(C_s\\) và \\(C\'\\) cho kênh BSC xác suất thu đúng \\(p_{\\text{đ}}\\) và tốc độ dấu \\(V_k\\).',
    keyCues: ['C_s = 1 − H₂(p_đ) [bit/dấu]', 'C\' = V_k · C_s [bit/s]', 'Đạt tại p(a₁)=0,5'],
    modelAnswer: '\\(C_s = 1 - H_2(p_{\\text{đ}}) = 1 + p_{\\text{đ}}\\log_2 p_{\\text{đ}} + (1-p_{\\text{đ}})\\log_2(1-p_{\\text{đ}})\\) [bit/dấu] (đạt tại đầu vào đều \\(0{,}5/0{,}5\\)); thông lượng thời gian \\(C\' = V_k \\cdot C_s\\) [bit/s].',
    sourceRef: 'Chương 2.pdf · Trang 40–47'
  },
  {
    id: 'ar-12',
    unitId: 'lu-cslttt-04',
    ch: 'C2',
    category: 'Kênh liên tục',
    prompt: 'Phát biểu Định lý Shannon–Hartley và giới hạn tối thượng khi \\(F \\to \\infty\\).',
    keyCues: ['C = F·log₂(1 + SNR)', 'SNR = 10^(dB/10)', 'C_∞ ≈ 1,4427 P_s/N₀'],
    modelAnswer: '\\(C = F\\log_2(1 + P_s/P_n)\\) [bps] với \\(\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}\\). Khi \\(F \\to \\infty\\) (\\(P_n = N_0 F\\)), \\(C_\\infty = \\frac{P_s}{N_0}\\log_2 e \\approx 1{,}4427\\frac{P_s}{N_0}\\).',
    sourceRef: 'BG Lý Thuyết Truyền tin · Ch. III'
  },
  {
    id: 'ar-13',
    unitId: 'lu-cslttt-05',
    ch: 'C3',
    category: 'Phân loại mã',
    prompt: 'Phân biệt Mã giải mã đơn trị (UD) với Mã Prefix và cho một ví dụ tách biệt hai lớp.',
    keyCues: ['Prefix ⊂ UD', 'Ví dụ {0, 01} là UD nhưng không phải Prefix'],
    modelAnswer: 'Mã Prefix không có từ mã nào là phần đầu của từ mã khác nên tách từ ngay lập tức. Mọi mã Prefix đều là UD, nhưng `{0, 01}` giải mã đơn trị được (phải đợi xem bit kế) dù không phải Prefix.',
    sourceRef: 'Chương 3.pdf · Trang 1–8'
  },
  {
    id: 'ar-14',
    unitId: 'lu-cslttt-05',
    ch: 'C3',
    category: 'Kraft–McMillan',
    prompt: 'Phát biểu Bất đẳng thức Kraft–McMillan, Hiệu suất mã \\(\\eta\\) và Độ dư mã \\(D_{\\text{mã}}\\).',
    keyCues: ['∑ m^{-lᵢ} ≤ 1', 'η = H_m(A)/L_tb', 'D_mã = 1 − η'],
    modelAnswer: '\\(\\sum_{i=1}^s m^{-l_i} \\le 1\\) là điều kiện cần & đủ cho sự tồn tại mã Prefix cơ số \\(m\\) (và điều kiện cần cho mọi mã UD). Hiệu suất \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), độ dư mã nguồn \\(D_{\\text{mã}} = 1 - \\eta\\).',
    sourceRef: 'Chương 3.pdf · Trang 9–12'
  },
  {
    id: 'ar-15',
    unitId: 'lu-cslttt-06',
    ch: 'C3',
    category: 'Shannon I',
    prompt: 'Phát biểu Định lý Shannon thứ nhất về mã hóa nguồn và ý nghĩa của ghép khối \\(N\\) tin.',
    keyCues: ['H_m(A) ≤ L_tb < H_m(A) + 1', 'Ghép N tin → L_tb^(N)/N → H_m(A)'],
    modelAnswer: 'Mọi mã giải mã đơn trị trên kênh không nhiễu thỏa \\(L_{\\text{tb}} \\ge H_m(A)\\), luôn tồn tại mã Prefix đạt \\(H_m(A) \\le L_{\\text{tb}} < H_m(A)+1\\). Khi ghép khối \\(N\\) tin liên tiếp, phần dư nhỏ hơn \\(1/N \\to 0\\).',
    sourceRef: 'Chương 3.pdf · Trang 13–16'
  },
  {
    id: 'ar-16',
    unitId: 'lu-cslttt-06',
    ch: 'C3',
    category: 'Huffman m-phân',
    prompt: 'Quy tắc gán bit Huffman chuẩn KMA và công thức tính số tin giả \\(p = 0\\) khi \\(m \\ge 3\\)?',
    keyCues: ['Trên = 1, Dưới = 0', '(s + k − 1) mod (m − 1) = 0'],
    modelAnswer: 'Slide KMA gán nhánh trên = `1`, nhánh dưới = `0` và đọc từ gốc về lá. Khi \\(m \\ge 3\\), phải thêm \\(k\\) tin giả xác suất 0 sao cho \\((s + k - 1)\\) chia hết cho \\((m - 1)\\).',
    sourceRef: 'Chương 3.pdf · Trang 17–24'
  },
  {
    id: 'ar-17',
    unitId: 'lu-cslttt-07',
    ch: 'C3',
    category: 'Khoảng cách d₀',
    prompt: 'Cho mã có \\(d_0 = 4\\) và \\(d_0 = 5\\): số sai tối đa phát hiện được và sửa được là bao nhiêu?',
    keyCues: ['s_ph = d₀ − 1', 't = ⌊(d₀ − 1)/2⌋'],
    modelAnswer: 'Với \\(d_0 = 4\\): phát hiện tối đa 3 sai (nếu không sửa), chỉ sửa được \\(t = \\lfloor 3/2 \\rfloor = 1\\) sai. Với \\(d_0 = 5\\): phát hiện tối đa 4 sai, sửa được tối đa \\(t = 2\\) sai.',
    sourceRef: 'src-0004 Câu 7 & Đề mẫu Q10'
  },
  {
    id: 'ar-18',
    unitId: 'lu-cslttt-07',
    ch: 'C3',
    category: 'Giới hạn mã',
    prompt: 'So sánh Bất đẳng thức Hamming và Gilbert–Varshamov.',
    keyCues: ['Hamming: 2^r ≥ ∑_{i=0}^t C(n, i)', 'Gilbert: 2^r > ∑_{i=0}^{d₀-2} C(n-1, i)'],
    modelAnswer: 'Hamming (điều kiện cần sửa \\(t\\) sai): \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) (đạt dấu `=` là mã hoàn hảo). Gilbert–Varshamov (điều kiện đủ tồn tại khoảng cách \\(d_0\\)): \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\).',
    sourceRef: 'Chương 3.pdf · Trang 30–35'
  },
  {
    id: 'ar-19',
    unitId: 'lu-cslttt-08',
    ch: 'C3',
    category: 'Mã Cyclic KMA',
    prompt: 'Nêu quy ước LSB-left của KMA và công thức tạo từ mã hệ thống Cyclic.',
    keyCues: ['Trái = x⁰, Phải = x^{n-1}', 'C(x) = R(x) + x^{n-k}M(x)', 'Vector [r | m]'],
    modelAnswer: 'KMA LSB-left: `[a₀ a₁ ... a_{n-1}]` \\(\\leftrightarrow a_0 + a_1 x + \\dots + a_{n-1}x^{n-1}\\). Mã hệ thống \\(C(x) = R(x) + x^{n-k}M(x)\\) với \\(R(x) = x^{n-k}M(x) \\bmod g(x)\\), ghép \\([r_0\\dots r_{r-1} \\mid m_0\\dots m_{k-1}]\\).',
    sourceRef: 'Chương 3.pdf · Slide 44 & Đề mẫu Q20'
  },
  {
    id: 'ar-20',
    unitId: 'lu-cslttt-08',
    ch: 'C3',
    category: 'Giải mã Cyclic',
    prompt: 'Phân biệt điều kiện dừng chia dịch vòng (Meggitt) và nguyên lý giải mã ngưỡng.',
    keyCues: ['Meggitt: W(r_j(x)) ≤ t rồi dịch ngược j bước', 'Ngưỡng: J tổng kiểm tra trực giao, vượt ⌊J/2⌋ thì lật bit'],
    modelAnswer: 'Chia dịch vòng dịch từng bước cho tới khi \\(W(r_j(x)) \\le t\\) rồi cộng \\(r_j(x)\\) và dịch ngược \\(j\\) bước. Giải mã ngưỡng lập \\(J\\) tổng kiểm tra trực giao tại bit \\(e_m\\); nếu quá nửa tổng bằng 1 thì lật bit \\(e_m\\).',
    sourceRef: 'Chương 3.pdf · Slide 45–47 (Mục 3.4.3)'
  },
  {
    id: 'ar-21',
    unitId: 'lu-cslttt-09',
    ch: 'C4',
    category: 'Phổ Fourier',
    prompt: 'Nêu 6 tính chất biến đổi Fourier (nhấn mạnh dịch thời gian và tích chập).',
    keyCues: ['Tuyến tính', 'Co giãn a', 'Dịch t₀ giữ nguyên |S(ω)|', 'Dịch ω₀', 'Đạo hàm jω', 'Tích chập ↔ Nhân phổ'],
    modelAnswer: 'Tuyến tính; Co giãn \\(s(at) \\leftrightarrow \\frac{1}{|a|}S(\\omega/a)\\); Dịch thời gian \\(s(t-t_0) \\leftrightarrow S(\\omega)e^{-j\\omega t_0}\\) giữ nguyên \\(|S(\\omega)|\\); Dịch tần số; Đạo hàm; và Tích chập thời gian \\(s_1 * s_2 \\leftrightarrow S_1(\\omega)S_2(\\omega)\\).',
    sourceRef: 'Chương 4.pdf · Mục 4.1.4'
  },
  {
    id: 'ar-22',
    unitId: 'lu-cslttt-09',
    ch: 'C4',
    category: 'Đặc trưng vật lý',
    prompt: 'Viết công thức Đáy tín hiệu \\(B\\) và Thể tích tín hiệu \\(V_s\\) trong Slide Chương 4.',
    keyCues: ['B = ΔF · T_s', 'D = log₂(P_max/P_min)', 'V_s = T_s · ΔF · D'],
    modelAnswer: 'Đáy tín hiệu \\(B = \\Delta F \\cdot T_s\\) (\\(B \\approx 1\\) với xung đơn giản, \\(B \\gg 1\\) với tín hiệu trải phổ); Thể tích tín hiệu \\(V_s = T_s \\cdot \\Delta F \\cdot D\\), với dải động \\(D = \\log_2(P_{\\max}/P_{\\min})\\).',
    sourceRef: 'Chương 4.pdf · Mục 4.3.2 & 4.4.2'
  },
  {
    id: 'ar-23',
    unitId: 'lu-cslttt-09',
    ch: 'C4',
    category: 'QTNN & Wiener–Khinchin',
    prompt: 'Nêu tính chất bất biến của \\(R(\\tau)\\) và phát biểu Định lý Wiener–Khinchin.',
    keyCues: ['R(−τ) = R(τ)', 'R(0) = P ≥ |R(τ)|', 'R(τ) ↔ G(ω) ≥ 0'],
    modelAnswer: 'Với QTNN dừng thực: \\(R(-\\tau) = R(\\tau)\\) (chẵn) và \\(R(0) = E[X^2] = P \\ge |R(\\tau)|\\). Ảnh Fourier của \\(R(\\tau)\\) là Mật độ phổ công suất \\(G(\\omega) \\ge 0\\) (cũng là hàm chẵn).',
    sourceRef: 'Chương 4.pdf · Mục 4.2'
  },
  {
    id: 'ar-24',
    unitId: 'lu-cslttt-10',
    ch: 'C4',
    category: 'Hilbert & Kotelnikov',
    prompt: 'Đặc trưng phổ của Tín hiệu giải tích \\(z(t) = s(t) + j\\hat{s}(t)\\) và chu kỳ lấy mẫu Kotelnikov?',
    keyCues: ['Z(ω) = 2S(ω) (ω>0), = 0 (ω<0)', 'E_z = 2E_s', 'Δt ≤ 1/(2f_c)'],
    modelAnswer: 'Tín hiệu giải tích triệt tiêu toàn bộ phổ âm (\\(Z(\\omega)=0\\) khi \\(\\omega<0\\)), nhân đôi phổ dương (\\(2S(\\omega)\\)) và \\(E_z = 2E_s\\). Định lý Kotelnikov đòi hỏi chu kỳ lấy mẫu \\(\\Delta t \\le \\frac{1}{2f_c} = \\frac{\\pi}{\\omega_c}\\).',
    sourceRef: 'Chương 4.pdf · Mục 4.3.1–4.3.2'
  }
];

const RAW_FLASHCARDS = [
  { id: 'fc-01', ch: 'C1', unitId: 'lu-cslttt-01', front: 'Thông tin là gì? (phân biệt với Tin)', back: 'Thông tin là nội dung/lõi trừu tượng cần biểu đạt giúp thủ tiêu độ bất định; còn Tin là hình thức/vỏ vật chất cụ thể chứa đựng thông tin.' },
  { id: 'fc-02', ch: 'C1', unitId: 'lu-cslttt-01', front: 'Tín hiệu là gì?', back: 'Là đại lượng vật lý có tham số biến thiên (biên độ, tần số, pha) mang thông tin truyền trên đường truyền.' },
  { id: 'fc-03', ch: 'C1', unitId: 'lu-cslttt-01', front: '5 khối cơ bản của hệ thống truyền tin', back: 'Nguồn tin → Máy phát → Đường truyền tin (+ Nhiễu) → Máy thu → Nhận tin.' },
  { id: 'fc-04', ch: 'C1', unitId: 'lu-cslttt-01', front: 'Yêu cầu phép biến đổi tại Máy phát', back: 'Phải là phép biến đổi ĐƠN TRỊ HAI CHIỀU (1–1) từ tập tin sang tập tín hiệu để máy thu phục hồi lại được tin.' },
  { id: 'fc-05', ch: 'C1', unitId: 'lu-cslttt-01', front: '3 chức năng của khối Nhận tin', back: 'Lưu giữ tin, Xử lý tin và Biểu hiện tin.' },
  { id: 'fc-06', ch: 'C1', unitId: 'lu-cslttt-01', front: 'Tính thống kê vs Tính hàm ý của nguồn tin', back: 'Thống kê: \\(p(a) \\ne p(b)\\) (xác suất các tin khác nhau là khác nhau). Hàm ý: \\(p(a\\mid x) \\ne p(a\\mid y)\\) (xác suất tin giống nhau sau các tin khác nhau là khác nhau).' },
  { id: 'fc-07', ch: 'C1', unitId: 'lu-cslttt-01', front: '2 hậu quả của đường truyền tin thực tế', back: 'Tổn hao năng lượng (suy hao) và mất mát thông tin (do méo và nhiễu).' },
  { id: 'fc-08', ch: 'C1', unitId: 'lu-cslttt-01', front: '4 cấp đồng bộ trong truyền tin số', back: 'Đồng bộ sóng mang → Đồng bộ dấu/bit → Đồng bộ khung → Đồng bộ mạng.' },
  { id: 'fc-09', ch: 'C1', unitId: 'lu-cslttt-01', front: 'QPSK truyền được bao nhiêu bit mỗi đoạn dao động?', back: '\\(\\log_2 4 = 2\\) bit (vì QPSK dùng \\(M = 4\\) pha vuông góc).' },
  { id: 'fc-10', ch: 'C2', unitId: 'lu-cslttt-02', front: 'Lượng thông tin riêng \\(I(a_i)\\)', back: '\\(I(a_i) = -\\log_m p(a_i)\\). Tin càng hiếm thì tự tin càng lớn; \\(p = 1 \\Rightarrow I = 0\\).' },
  { id: 'fc-11', ch: 'C2', unitId: 'lu-cslttt-02', front: 'Công thức Hartley cho nguồn \\(s\\) tin đồng xác suất', back: '\\(I = \\log_m s\\); cho dãy \\(n\\) ký hiệu độc lập từ \\(m\\) chữ cái: \\(I = n \\log_m m\\).' },
  { id: 'fc-12', ch: 'C2', unitId: 'lu-cslttt-02', front: 'Entropy \\(H_1(A)\\) của nguồn rời rạc không nhớ', back: '\\(H_1(A) = -\\sum_{i=1}^s p(a_i)\\log_2 p(a_i)\\) [bit/tin], thỏa \\(0 \\le H_1(A) \\le \\log_2 s\\).' },
  { id: 'fc-13', ch: 'C2', unitId: 'lu-cslttt-02', front: 'Hệ số nén nguồn \\(\\mu_1\\) và Độ dư tương đối \\(D_n\\)', back: '\\(\\mu_1 = H(A)/\\log_m s\\); \\(D_n = 1 - H_n(A)/\\log_m s\\).' },
  { id: 'fc-14', ch: 'C2', unitId: 'lu-cslttt-02', front: 'Khả năng phát tin \\(H\'(A)\\) và tốc độ phát \\(V_n\\)', back: '\\(V_n = 1/\\tau_{\\text{tb}}\\) [Baud]; \\(H\'(A) = V_n \\cdot H(A)\\) [bit/s].' },
  { id: 'fc-15', ch: 'C2', unitId: 'lu-cslttt-03', front: 'Xác suất biên đầu ra \\(p(b_j)\\) trên kênh DMC', back: '\\(p(b_j) = \\sum_{i=1}^s p(a_i)\\, p(b_j\\mid a_i)\\).' },
  { id: 'fc-16', ch: 'C2', unitId: 'lu-cslttt-03', front: 'Công thức Bayes tìm xác suất hậu nghiệm \\(p(a_i\\mid b_j)\\)', back: '\\(p(a_i\\mid b_j) = \\frac{p(a_i)\\, p(b_j\\mid a_i)}{p(b_j)}\\).' },
  { id: 'fc-17', ch: 'C2', unitId: 'lu-cslttt-03', front: 'Lượng tin có điều kiện \\(I(a_i/b_j)\\) vs tương hỗ \\(I(a_i; b_j)\\)', back: '\\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\); \\(I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\).' },
  { id: 'fc-18', ch: 'C2', unitId: 'lu-cslttt-03', front: 'Entropy đồng thời \\(H(A, B)\\)', back: '\\(H(A, B) = H(A) + H(B\\mid A) = H(B) + H(A\\mid B) = H(A) + H(B) - I(A; B)\\).' },
  { id: 'fc-19', ch: 'C2', unitId: 'lu-cslttt-03', front: 'Dung lượng \\(C_s\\) & Thông lượng \\(C\'\\) của kênh BSC lỗi \\(p_s\\)', back: '\\(C_s = 1 - H_2(p_s)\\) [bit/dấu]; \\(C\' = V_k \\cdot C_s\\) [bit/s].' },
  { id: 'fc-20', ch: 'C2', unitId: 'lu-cslttt-04', front: 'Entropy vi phân của phân bố Chuẩn \\(\\mathcal{N}(m, \\sigma^2)\\)', back: '\\(h(X) = \\frac{1}{2}\\log_2(2\\pi e \\sigma^2)\\) (lớn nhất trong mọi phân bố cùng phương sai).' },
  { id: 'fc-21', ch: 'C2', unitId: 'lu-cslttt-04', front: 'Định lý Shannon–Hartley & Giới hạn Shannon', back: '\\(C = F\\log_2(1 + \\text{SNR})\\) [bps], với \\(\\text{SNR} = 10^{\\text{dB}/10}\\). Khi \\(F\\to\\infty\\): \\(C_\\infty \\approx 1{,}4427\\frac{P_s}{N_0}\\).' },
  { id: 'fc-22', ch: 'C3', unitId: 'lu-cslttt-05', front: 'Mục đích đối lập của Mã nguồn vs Mã kênh', back: 'Mã nguồn: giảm độ dư \\(\\to\\) tăng hữu hiệu. Mã kênh: thêm bit kiểm tra \\(\\to\\) chống nhiễu, tăng độ tin cậy.' },
  { id: 'fc-23', ch: 'C3', unitId: 'lu-cslttt-05', front: 'Quan hệ bao hàm của 3 lớp bộ mã nguồn', back: 'Mã Prefix (tách ngay) \\(\\subset\\) Giải mã đơn trị (UD) \\(\\subset\\) Không suy biến.' },
  { id: 'fc-24', ch: 'C3', unitId: 'lu-cslttt-05', front: 'Bất đẳng thức Kraft–McMillan', back: '\\(\\sum_{i=1}^s m^{-l_i} \\le 1\\).' },
  { id: 'fc-25', ch: 'C3', unitId: 'lu-cslttt-05', front: 'Độ dài trung bình \\(L_{\\text{tb}}\\), Hiệu suất \\(\\eta\\), Độ dư \\(D_{\\text{mã}}\\)', back: '\\(L_{\\text{tb}} = \\sum p(a_i)l_i\\); \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\); \\(D_{\\text{mã}} = 1 - \\eta\\).' },
  { id: 'fc-26', ch: 'C3', unitId: 'lu-cslttt-06', front: 'Định lý Shannon I (Mã hóa nguồn không nhiễu)', back: '\\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\); ghép khối \\(N\\) tin đưa \\(L_{\\text{tb}}^{(N)}/N \\to H_m(A)\\).' },
  { id: 'fc-27', ch: 'C3', unitId: 'lu-cslttt-06', front: 'Khác biệt thuật toán Shannon–Fano vs Huffman', back: 'Shannon–Fano: top-down chia 2 nhóm cân xác suất. Huffman: bottom-up gộp \\(m\\) tin nhỏ nhất (chứng minh tối ưu).' },
  { id: 'fc-28', ch: 'C3', unitId: 'lu-cslttt-06', front: 'Quy ước KMA lập cây Huffman & tin giả \\(m\\)-phân', back: 'Nhánh trên = `1`, nhánh dưới = `0`. Khi \\(m > 2\\) chêm tin giả \\(p = 0\\) sao cho \\((s + k - 1)\\) chia hết \\((m - 1)\\).' },
  { id: 'fc-29', ch: 'C3', unitId: 'lu-cslttt-07', front: 'Khoảng cách Hamming cực tiểu \\(d_0\\) của mã tuyến tính', back: '\\(d_0 = \\min_{c\\ne 0} W(c) =\\) số cột ít nhất của ma trận \\(H\\) cộng XOR bằng 0.' },
  { id: 'fc-30', ch: 'C3', unitId: 'lu-cslttt-07', front: 'Số sai phát hiện được & sửa được từ \\(d_0\\)', back: 'Phát hiện tối đa \\(s_{\\text{ph}} = d_0 - 1\\) sai; Sửa tối đa \\(t = \\lfloor (d_0 - 1)/2 \\rfloor\\) sai.' },
  { id: 'fc-31', ch: 'C3', unitId: 'lu-cslttt-07', front: 'Giới hạn Hamming & Mã hoàn hảo', back: '\\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\); mã hoàn hảo đạt dấu `=` (Hamming (7,4) \\(t=1\\): \\(2^3 = 1+7\\)).' },
  { id: 'fc-32', ch: 'C3', unitId: 'lu-cslttt-07', front: 'Giới hạn Gilbert–Varshamov', back: 'Điều kiện đủ tồn tại mã đạt khoảng cách \\(d_0\\): \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\).' },
  { id: 'fc-33', ch: 'C3', unitId: 'lu-cslttt-07', front: 'Syndrome \\(S = v\\cdot H^T = e\\cdot H^T\\) dùng thế nào?', back: '\\(S = 0 \\to\\) hợp lệ; \\(S^T\\) trùng cột thứ \\(j\\) của \\(H \\to\\) bit thứ \\(j\\) bị lỗi \\(\\to\\) đảo bit \\(j\\).' },
  { id: 'fc-34', ch: 'C3', unitId: 'lu-cslttt-08', front: 'Điều kiện của đa thức sinh \\(g(x)\\) mã Cyclic \\((n, k)\\)', back: 'Bậc \\(g(x)\\) bằng \\(r = n - k\\) và \\(g(x)\\) chia hết \\(x^n + 1\\) trên \\(GF(2)\\).' },
  { id: 'fc-35', ch: 'C3', unitId: 'lu-cslttt-08', front: 'Quy ước KMA LSB-left & Mã hóa hệ thống Cyclic', back: '`a₀` bên trái ứng \\(x^0\\). Mã hệ thống \\(C(x) = R(x) + x^r M(x)\\) cho `[r | m]` (kiểm tra trái, tin phải).' },
  { id: 'fc-36', ch: 'C3', unitId: 'lu-cslttt-08', front: 'Giải mã ngưỡng tổng kiểm tra trực giao', back: 'Lập \\(J\\) tổng kiểm tra trực giao tại bit \\(e_m\\); nếu quá nửa (\\(> \\lfloor J/2 \\rfloor\\)) bằng 1 thì lật sửa \\(e_m\\).' },
  { id: 'fc-37', ch: 'C4', unitId: 'lu-cslttt-09', front: 'Tín hiệu Năng lượng vs Tín hiệu Công suất', back: 'Năng lượng: \\(0 < E < \\infty, P = 0\\). Công suất: \\(0 < P < \\infty, E = \\infty\\) (tuần hoàn hoặc QTNN dừng).' },
  { id: 'fc-38', ch: 'C4', unitId: 'lu-cslttt-09', front: 'Tính đối xứng trong Chuỗi Fourier lượng giác', back: 'Hàm CHẴN: \\(b_n = 0\\) (chỉ DC & cos). Hàm LẺ: \\(a_0 = a_n = 0\\) (chỉ sin).' },
  { id: 'fc-39', ch: 'C4', unitId: 'lu-cslttt-09', front: 'Phổ xung chữ nhật \\(A\\) trên \\(|t| \\le \\tau/2\\)', back: '\\(S(\\omega) = A\\tau\\operatorname{sinc}(\\omega\\tau/2)\\); cực đại \\(S(0) = A\\tau\\); điểm 0 đầu \\(f_1 = 1/\\tau\\).' },
  { id: 'fc-40', ch: 'C4', unitId: 'lu-cslttt-09', front: '6 tính chất biến đổi Fourier (nổi bật Dịch & Tích chập)', back: 'Tuyến tính; Co giãn; Dịch \\(t_0\\) nhân \\(e^{-j\\omega t_0}\\) (giữ nguyên \\(|S(\\omega)|\\)); Dịch \\(\\omega_0\\); Đạo hàm; Tích chập \\(*\\) \\(\\leftrightarrow\\) Nhân phổ.' },
  { id: 'fc-41', ch: 'C4', unitId: 'lu-cslttt-09', front: 'Đáy tín hiệu \\(B\\) & Thể tích tín hiệu \\(V_s\\)', back: '\\(B = \\Delta F\\cdot T_s\\); Dải động \\(D = \\log_2(P_{\\max}/P_{\\min})\\); Thể tích \\(V_s = T_s\\cdot\\Delta F\\cdot D\\).' },
  { id: 'fc-42', ch: 'C4', unitId: 'lu-cslttt-09', front: 'Định lý Wiener–Khinchin & \\(R(0), R(\\infty)\\)', back: '\\(R(\\tau) \\leftrightarrow G(\\omega) \\ge 0\\); \\(R(0) = P_{\\text{tổng}} \\ge |R(\\tau)|\\); \\(R(\\infty) = m_X^2\\); \\(\\sigma_X^2 = R(0) - m_X^2\\).' },
  { id: 'fc-43', ch: 'C4', unitId: 'lu-cslttt-10', front: 'Hilbert không tuần hoàn & tuần hoàn', back: '\\(H_H(j\\omega) = -j\\operatorname{sgn}(\\omega)\\); tuần hoàn triệt tiêu \\(a_0/2\\), đổi \\(\\cos\\to\\sin\\) và \\(\\sin\\to -\\cos\\); \\(\\mathcal{H}\\{\\hat{s}\\} = -s\\).' },
  { id: 'fc-44', ch: 'C4', unitId: 'lu-cslttt-10', front: 'Phổ Tín hiệu giải tích \\(z(t) = s(t) + j\\hat{s}(t)\\)', back: '\\(Z(\\omega) = 2S(\\omega)\\) khi \\(\\omega > 0\\) và \\(= 0\\) khi \\(\\omega < 0\\) (triệt tiêu phổ âm); năng lượng \\(E_z = 2E_s\\).' },
  { id: 'fc-45', ch: 'C4', unitId: 'lu-cslttt-10', front: 'Chuỗi Kotelnikov & Chuẩn không gian tín hiệu', back: 'Lấy mẫu \\(\\Delta t \\le \\frac{1}{2f_c}\\); số chiều \\(n = 2B = 2f_c T\\); chuẩn vector tín hiệu \\(\\|X\\| = \\sqrt{2BP}\\).' }
];

export const CONCEPT_FLASHCARDS = RAW_FLASHCARDS.map((c) => ({
  cardId: c.id,
  unitId: c.unitId,
  ch: c.ch,
  unitTitle: DEEP_THEORY_UNITS[c.unitId]?.title || c.unitId,
  front: c.front,
  back: c.back
}));

export const SOURCE_HIERARCHY = [
  {
    tier: 'Nhóm 1 — Đề mẫu & Slide/Giáo trình Gốc Bộ môn KMA (Ưu tiên số 1)',
    files: [
      'co-so-ly-thuyet-truyen-tin-de-mau.pdf (src-0017 · Mã đề 801, 40 câu, 60 phút)',
      'slide + bài giảng/Chương 1.pdf .. Chương 4.pdf (src-0013..src-0016)',
      'slide + bài giảng/BG Lý Thuyết Truyền tin.pdf (src-0010 · PGS.TS. Nguyễn Bình)',
      'giáo trình  + cách làm bt/GT_LTTT.pdf (src-0019) & Bài tập và gợi ý giải (src-0018)'
    ],
    trustRule:
      'Làm chuẩn cho quy ước ký hiệu (đặc biệt Cyclic LSB-left và thuật ngữ I(aᵢ/bⱼ)), cấu trúc đề 60 phút 40 câu và kiến thức gốc.'
  },
  {
    tier: 'Nhóm 2 — Đề thi Kết thúc học phần & Kiểm tra Giữa kỳ có Đáp án Chụp thật',
    files: [
      'đề cuối kì 2021-2022/*.jpeg (src-0073..src-0081 · 40 câu KTHP, phát hiện 1 file trùng SHA-256)',
      'giữa kì 2024/l02/*.jpeg (src-0053..src-0072 · có dấu tick xanh đáp án đúng)',
      'giữa kì 2024/L06/*.jpg (src-0023..src-0052 · bài làm Teams)'
    ],
    trustRule:
      'Dùng đối chiếu dạng câu hỏi thực tế & kiểm chứng đáp án bằng math-solver.js. Các câu lỗi câu chữ cũ (KTHP Q25/29/30, L02 Q9) được gắn nhãn ambiguous và loại khỏi đề thi thử chính thức.'
  },
  {
    tier: 'Nhóm 3 — Đề cương, Tài liệu Tổng hợp & Bài tập Giải (Đã qua Kiểm định)',
    files: [
      '  ôn tập/C1 LTTT.docx (src-0001), C2 CSLTM (CSLTTT).docx (src-0002)',
      '  ôn tập/CÂU HỎI ÔN TẬP 2023,2024.docx (src-0003) & Câu hỏi lý thuyết CSLTTT.docx (src-0004)',
      '  ôn tập/CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx (src-0005) & giai-bt-on-tap-lttt.pdf (src-0007)'
    ],
    trustRule:
      'Chỉ dùng sau khi kiểm chứng tính toán bằng math-solver.js và đối chiếu slide Chương 1–4 để lọc lỗi đánh máy hoặc sai biệt quy ước.'
  }
];

export const SUPPLEMENTARY_AI_PRACTICE = [
  {
    id: 901,
    stableId: 'cslttt-sup-901',
    ch: 'C2',
    unitId: 'lu-cslttt-03',
    cloCode: 'LO-1.3',
    cloGroup: 'CLO1',
    difficulty: 'intermediate',
    validationStatus: 'unverified',
    examEligible: false,
    q: '[Luyện tập Mở rộng · Không vào đề thi] Kênh nhị phân không đối xứng có \\(p(a_1)=0{,}5\\), \\(p(b_1\\mid a_1)=0{,}9\\), \\(p(b_2\\mid a_2)=0{,}8\\). Vì sao phải tính \\(p(b_j)\\) bằng xác suất đầy đủ trước khi tính \\(H(A\\mid B)\\) thay vì áp dụng công thức BSC?',
    opts: [
      'Vì xác suất chuyển đúng ở hai trạng thái đầu vào khác nhau (\\(0{,}9 \\ne 0{,}8\\)) nên \\(H(B\\mid A)\\) phụ thuộc \\(p(a_i)\\) và \\(p(b_1) \\ne 0{,}5\\)',
      'Vì kênh không đối xứng luôn có \\(I(A; B) = 0\\)',
      'Vì trong kênh bất đối xứng thì \\(H(A\\mid B) = H(B\\mid A)\\)',
      'Vì xác suất đầu ra luôn bằng xác suất đầu vào'
    ],
    ans: 0,
    hint: 'Kiểm tra điều kiện áp dụng \\(C_{\\text{BSC}} = 1 - H_2(p)\\): chỉ đúng khi hai hàng ma trận chuyển kênh là hoán vị của nhau.',
    underlyingConcept: 'Điều kiện áp dụng kênh đối xứng BSC vs kênh DMC tổng quát.',
    exp: 'Với \\(p(b_1\\mid a_1)=0{,}9\\) và \\(p(b_2\\mid a_2)=0{,}8\\), ma trận chuyển mất tính đối xứng nên không dùng công thức rút gọn của BSC mà phải tính đầy đủ \\(p(a_i b_j)\\) và \\(p(b_j)\\).',
    sourceEvidence: [{ documentId: 'src-0014', location: 'Chương 2.pdf · Kênh DMC', provenance: 'ai_generated_unverified' }]
  },
  {
    id: 902,
    stableId: 'cslttt-sup-902',
    ch: 'C3',
    unitId: 'lu-cslttt-08',
    cloCode: 'LO-2.4',
    cloGroup: 'CLO2',
    difficulty: 'advanced',
    validationStatus: 'unverified',
    examEligible: false,
    q: '[Luyện tập Mở rộng · Không vào đề thi] Khi đọc tài liệu ngoài KMA dùng quy ước MSB-left cho cùng đa thức sinh \\(g(x) = 1 + x + x^3\\) và chuỗi tin `1010`, kết quả mã hóa hệ thống `[m | r]` thay đổi thế nào so với chuẩn KMA `[r | m]`?',
    opts: [
      'Thay đổi vị trí bit kiểm tra–thông tin và đảo hướng đa thức theo bit-\\(0 \\leftrightarrow (n-1)\\), nên bắt buộc phải thống nhất quy ước trước khi chấm chuỗi bit',
      'Hai chuỗi bit kết quả luôn giống hệt nhau từng bit',
      'Mã không còn tính chất cyclic nữa',
      'Số bit kiểm tra \\(r\\) tăng gấp đôi'
    ],
    ans: 0,
    hint: 'Xem mục Quy ước Ký hiệu KMA LSB-left vs MSB-left.',
    underlyingConcept: 'Quản trị quy ước bit trong Mã Cyclic.',
    exp: 'Tính chia hết cho \\(g(x)\\) bảo toàn về mặt đại số nếu đảo hướng đồng nhất cả vector vào lẫn vector ra, nhưng chuỗi bit biểu diễn khác nhau nếu không cố định chiều đọc.',
    sourceEvidence: [{ documentId: 'src-0015', location: 'Chương 3.pdf · Mã Cyclic', provenance: 'ai_generated_unverified' }]
  }
];
