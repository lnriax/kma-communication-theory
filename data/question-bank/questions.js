/**
 * Verified Question Bank for 'Cơ sở Lý thuyết Truyền tin' (co-so-ly-thuyet-truyen-tin).
 * Generated & verified by scripts/cslttt/build_and_validate_qbank.mjs.
 * - Grounded in KMA corpus: de-mau.pdf (src-0017), KTHP 2021-2022 (src-0073..0081),
 *   Giữa kỳ 2024 L02/L06 (src-0023..0072), Ôn tập & Slide Chương 1-4 (src-0001..0016).
 * - Legacy wording errata & tie-break notes are isolated with examEligible: false.
 * - All quantitative/coding answers are computed & verified by content/math-solver.js.
 */

import { CHAPTERS, CHAPTER_MAP } from '../content/subject-data.js';

export { CHAPTERS, CHAPTER_MAP };

export const RANDOM50_QUOTAS = {
  "C1": 4,
  "C2": 12,
  "C3": 14,
  "C4": 10
};

export const SOURCES = [
  {
    "id": "C1",
    "title": "Chương 1 — Tổng quan Truyền tin & Nhiễu (LO-1.1)",
    "desc": "Thông tin–Tin–Tín hiệu, 5 khối, 2 tính chất nguồn, phân loại nhiễu và 4 chỉ tiêu chất lượng.",
    "count": 16,
    "pairs": [
      [
        1,
        16
      ]
    ]
  },
  {
    "id": "C2",
    "title": "Chương 2 — Thông tin, Entropy, DMC/BSC & Shannon–Hartley (LO-1.2..1.4)",
    "desc": "Đo lường thông tin (bit/nat/hart), kênh DMC & Bayes, C_BSC, Entropy vi phân và Shannon–Hartley.",
    "count": 48,
    "pairs": [
      [
        17,
        64
      ]
    ]
  },
  {
    "id": "C3",
    "title": "Chương 3 — Mã nguồn Tối ưu & Mã Khống chế Sai (LO-2.1..2.4)",
    "desc": "Prefix, Kraft–McMillan, Huffman, Khoảng cách Hamming d₀, Syndrome & Mã Cyclic KMA LSB-left.",
    "count": 60,
    "pairs": [
      [
        69,
        128
      ]
    ]
  },
  {
    "id": "C4",
    "title": "Chương 4 — Fourier, QTNN, Hilbert & Kotelnikov (LO-3.1..3.2)",
    "desc": "Trực giao L², Chuỗi/Tích phân Fourier, Parseval, R(τ)–G(ω), Tín hiệu giải tích và Kotelnikov.",
    "count": 36,
    "pairs": [
      [
        130,
        165
      ]
    ]
  }
];

export const UNIFIED_QBANK = [
  {
    "id": 1,
    "stableId": "cslttt-q-0001",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong Lý thuyết Truyền tin, phát biểu nào mô tả đúng nhất mối quan hệ giữa \"Thông tin\" và \"Tin\"?",
    "opts": [
      "Tin là hình thức (vỏ) vật chất cụ thể dùng để biểu đạt; Thông tin là nội dung (lõi) cần biểu đạt",
      "Thông tin là dạng vật chất cụ thể trên đường truyền; Tin là ý nghĩa trừu tượng bên trong",
      "Tin và Thông tin là hai tên gọi hoàn toàn đồng nhất trong mọi hệ thống truyền tin",
      "Chỉ có chuỗi bit nhị phân mới gọi là Thông tin, còn âm thanh và chữ viết là Tín hiệu"
    ],
    "ans": 0,
    "hint": "Nhớ cặp đối xứng chuẩn KMA: Thông \\(tin = l\\)õi/nội dung; \\(Tin = v\\)ỏ/hình thức biểu đạt.",
    "underlyingConcept": "Phân biệt Thông tin, Tin và Tín hiệu.",
    "exp": "Slide Chương 1 khẳng định: Thông tin là nội dung (\"lõi\"), còn Tin là dạng vật chất cụ thể chứa đựng thông tin (\"vỏ\"). Một thông tin có thể thể hiện qua nhiều dạng tin khác nhau.",
    "distractorExplanations": [
      "Đúng: Trong Lý thuyết Truyền tin, Tin là hình thức vật chất cụ thể chứa đựng thông tin (\"vỏ\"), còn Thông tin là nội dung ý nghĩa (\"lõi\") truyền tới người nhận.",
      "Sai vì đảo ngược hoàn toàn vai trò nội dung – hình thức giữa Tin và Thông tin.",
      "Sai vì Lý thuyết Truyền tin tách biệt 3 khái niệm: Thông tin, Tin và Tín hiệu.",
      "Sai vì chuỗi bit, âm thanh hay chữ viết đều là các dạng Tin; tín hiệu là đại lượng vật lý biến thiên."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Slide 6–7",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Lý thuyết truyền tin phân biệt rạch ròi ba khái niệm nền tảng: Thông tin (Information) là phần NỘI DUNG (\"lõi\") giúp giảm độ bất định; Tin (Message) là HÌNH THỨC vật chất (\"vỏ\") chứa thông tin như chữ viết, âm thanh, chuỗi bit; còn Tín hiệu (Signal) là đại lượng vật lý biến thiên mang tin truyền đi trên đường truyền. Cụ thể trong bài toán này: Slide Chương 1 khẳng định: Thông tin là nội dung (\"lõi\"), còn Tin là dạng vật chất cụ thể chứa đựng thông tin (\"vỏ\"). Một thông tin có thể thể hiện qua nhiều dạng tin khác nhau.",
      "formulaLatex": "\\[\\text{Thông tin (Lõi)} \\longrightarrow \\text{Tin (Vỏ)} \\longrightarrow \\text{Tín hiệu (Vật lý biến thiên)}\\]",
      "comparison": "Đừng nhầm Tin với Thông tin: cùng một Thông tin (ví dụ \"mất điện\") có thể biểu đạt qua nhiều Tin khác nhau (giọng nói, tin nhắn chữ, đèn nháy). Một hằng số vật lý không đổi theo thời gian (dòng DC phẳng) có năng lượng nhưng KHÔNG phải tín hiệu mang tin.",
      "example": "Khi bạn gửi tin nhắn SMS \"Mai nghỉ học\", nội dung thông báo lịch nghỉ là Thông tin; dòng chữ tiếng Việt hay dãy ASCII tương ứng là Tin; dòng xung điện áp hoặc sóng cao tần truyền qua không gian là Tín hiệu.",
      "takeaway": "Thông tin = nội dung trừu tượng (lõi); Tin = hình thức biểu đạt (vỏ); Tín hiệu = đại lượng vật lý có sự biến thiên theo thời gian."
    }
  },
  {
    "id": 2,
    "stableId": "cslttt-q-0002",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Tính chất \"hàm ý\" của nguồn tin thể hiện dưới hình thức nào sau đây (Đề mẫu 801 Câu 7)?",
    "opts": [
      "Xác suất xuất hiện các tin giống nhau đứng sau các tin khác nhau là khác nhau: \\(p(a \\mid x) \\neq p(a \\mid y)\\)",
      "Xác suất xuất hiện các tin khác nhau của nguồn là khác nhau: \\(p(a) \\neq p(b)\\)",
      "Các tin mà nguồn sản sinh ra là vô hạn phần tử liên tục theo thời gian",
      "Nguồn tin luôn sinh ra các tin độc lập hoàn toàn với nhau"
    ],
    "ans": 0,
    "hint": "Tính hàm ý (phụ thuộc ngữ nghĩa) gắn với xác suất có điều kiện \\(p(a \\mid x) \\neq p(a \\mid y)\\).",
    "underlyingConcept": "Hai tính chất của nguồn tin: thống kê vs hàm ý.",
    "exp": "Nguồn tin có 2 tính chất: Tính thống kê là \\(p(a) \\neq p(b)\\), còn Tính hàm ý là xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau \\(p(a \\mid x) \\neq p(a \\mid y)\\).",
    "distractorExplanations": [
      "Đúng: Tính hàm ý (phụ thuộc) mô tả việc xác suất xuất hiện của cùng một tin \\(a\\) thay đổi khi ngữ cảnh hoặc chuỗi tin đi trước nó khác nhau, viết thành \\(p(a \\mid x) \\neq p(a \\mid y)\\).",
      "Nhầm khái niệm: \\(p(a) \\neq p(b)\\) so sánh xác suất không điều kiện giữa hai tin khác nhau, đó là định nghĩa của Tính thống kê chứ không phải Tính hàm ý.",
      "Nhầm phân loại nguồn: Việc tập tin có vô hạn phần tử liên tục theo thời gian mô tả Nguồn tin liên tục (Chương 1–2), hoàn toàn khác với tính chất hàm ý phụ thuộc ngữ cảnh.",
      "Trái ngược hoàn toàn: Nếu nguồn sinh các tin độc lập thống kê hoàn toàn (nguồn không nhớ), thì \\(p(a \\mid x) = p(a \\mid y) = p(a)\\), tức nguồn đó KHÔNG có tính hàm ý."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 7",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Nguồn tin thực tế trong tự nhiên không sinh tin hỗn loạn hoàn toàn mà mang hai tính chất thống kê đặc trưng: Tính thống kê phản ánh xác suất xuất hiện KHÔNG đều giữa các ký hiệu khác nhau \\(P(a) \\neq P(b)\\); còn Tính hàm ý (phụ thuộc) phản ánh xác suất xuất hiện của cùng một tin thay đổi tùy theo ngữ cảnh các tin đứng trước nó: \\(P(a\\mid x) \\neq P(a\\mid y)\\). Cụ thể trong bài toán này: Nguồn tin có 2 tính chất: Tính thống kê là \\(p(a) \\neq p(b)\\), còn Tính hàm ý là xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau \\(p(a \\mid x) \\neq p(a \\mid y)\\).",
      "formulaLatex": "\\[\\text{Thống kê: } P(a) \\neq P(b) \\qquad | \\qquad \\text{Hàm ý: } P(a \\mid x) \\neq P(a \\mid y)\\]",
      "comparison": "Thống kê xét xác suất TIÊN NGHIỆM (không điều kiện) giữa 2 tin khác nhau \\(a, b\\). Hàm ý xét xác suất CÓ ĐIỀU KIỆN của CÙNG 1 tin \\(a\\) khi đứng sau các tiền tố khác nhau \\(x, y\\). Tính hàm ý tạo cơ sở cho mô hình nguồn Markov và dự đoán ngữ cảnh.",
      "example": "Trong văn bản tiếng Anh: chữ \"E\" xuất hiện ~12,7% trong khi \"Z\" chỉ ~0,07% — đó là Tính thống kê. Sau chữ \"Q\", xác suất xuất hiện chữ \"U\" gần 99%, trong khi sau chữ \"T\" xác suất của \"U\" rất thấp (\\(P(U\\mid Q) \\neq P(U\\mid T)\\)) — đó là Tính hàm ý.",
      "takeaway": "Thống kê: tần suất các tin khác nhau là khác nhau \\(P(a)\\neq P(b)\\). Hàm ý: ngữ cảnh đi trước làm thay đổi xác suất tin theo sau \\(P(a\\mid x)\\neq P(a\\mid y)\\)."
    }
  },
  {
    "id": 3,
    "stableId": "cslttt-q-0003",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Tính chất \"thống kê\" của nguồn tin được biểu thị chính xác bởi mệnh đề nào?",
    "opts": [
      "Xác suất xuất hiện các tin khác nhau là khác nhau: \\(p(a) \\neq p(b)\\)",
      "Xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau",
      "Tất cả các tin do nguồn sinh ra đều có xác suất đúng bằng 1/s",
      "Các tin chỉ xuất hiện ở những thời điểm rời rạc cách đều nhau"
    ],
    "ans": 0,
    "hint": "Thống kê đề cập đến phân bố xác suất không đều \\(p(a) \\neq p(b) gi\\)ữa các tin.",
    "underlyingConcept": "Tính thống kê của nguồn tin.",
    "exp": "Tính thống kê của nguồn tin phản ánh việc trong tự nhiên các ký hiệu/tin khác nhau xuất hiện với tần suất (xác suất) không đồng đều nhau.",
    "distractorExplanations": [
      "Đúng: Tính thống kê của nguồn phản ánh việc các tin khác nhau xuất hiện với tần suất không đều nhau, biểu thị bằng \\(p(a) \\neq p(b)\\).",
      "Nhầm khái niệm: Xác suất một tin xuất hiện phụ thuộc tin đứng trước \\(p(a \\mid x) \\neq p(a \\mid y)\\) là định nghĩa của Tính hàm ý.",
      "Đồng xác suất chỉ là trường hợp đặc biệt lý tưởng, không phải tính chất chung của nguồn thực.",
      "Đây là khái niệm lấy mẫu/rời rạc hóa thời gian, không phải tính thống kê."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Slide 10",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Nguồn tin thực tế trong tự nhiên không sinh tin hỗn loạn hoàn toàn mà mang hai tính chất thống kê đặc trưng: Tính thống kê phản ánh xác suất xuất hiện KHÔNG đều giữa các ký hiệu khác nhau \\(P(a) \\neq P(b)\\); còn Tính hàm ý (phụ thuộc) phản ánh xác suất xuất hiện của cùng một tin thay đổi tùy theo ngữ cảnh các tin đứng trước nó: \\(P(a\\mid x) \\neq P(a\\mid y)\\). Cụ thể trong bài toán này: Tính thống kê của nguồn tin phản ánh việc trong tự nhiên các ký hiệu/tin khác nhau xuất hiện với tần suất (xác suất) không đồng đều nhau.",
      "formulaLatex": "\\[\\text{Thống kê: } P(a) \\neq P(b) \\qquad | \\qquad \\text{Hàm ý: } P(a \\mid x) \\neq P(a \\mid y)\\]",
      "comparison": "Thống kê xét xác suất TIÊN NGHIỆM (không điều kiện) giữa 2 tin khác nhau \\(a, b\\). Hàm ý xét xác suất CÓ ĐIỀU KIỆN của CÙNG 1 tin \\(a\\) khi đứng sau các tiền tố khác nhau \\(x, y\\). Tính hàm ý tạo cơ sở cho mô hình nguồn Markov và dự đoán ngữ cảnh.",
      "example": "Trong văn bản tiếng Anh: chữ \"E\" xuất hiện ~12,7% trong khi \"Z\" chỉ ~0,07% — đó là Tính thống kê. Sau chữ \"Q\", xác suất xuất hiện chữ \"U\" gần 99%, trong khi sau chữ \"T\" xác suất của \"U\" rất thấp (\\(P(U\\mid Q) \\neq P(U\\mid T)\\)) — đó là Tính hàm ý.",
      "takeaway": "Thống kê: tần suất các tin khác nhau là khác nhau \\(P(a)\\neq P(b)\\). Hàm ý: ngữ cảnh đi trước làm thay đổi xác suất tin theo sau \\(P(a\\mid x)\\neq P(a\\mid y)\\)."
    }
  },
  {
    "id": 4,
    "stableId": "cslttt-q-0004",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Theo mô hình 5 khối hệ thống truyền tin cơ bản KMA, phép biến đổi tại Máy phát phải thỏa mãn yêu cầu gì?",
    "opts": [
      "Là phép biến đổi đơn trị, hai chiều (1–1) từ tập tin sang tập tín hiệu",
      "Nén bỏ toàn bộ thành phần tần số cao trước khi phát không cần điều kiện ngược",
      "Là phép ánh xạ nhiều–một để rút gọn băng thông đường truyền",
      "Chỉ biến đổi được các bản tin dạng âm thanh sang dòng điện một chiều không đổi"
    ],
    "ans": 0,
    "hint": "Để Máy thu khôi phục lại đúng bản tin ban đầu, ánh xạ phát↔thu không được làm mất tính duy nhất.",
    "underlyingConcept": "Chức năng khối Máy phát & Máy thu.",
    "exp": "Slide Chương 1 quy định Máy phát thực hiện phép biến đổi đơn trị hai chiều từ tập tin sang tập tín hiệu để Máy thu có thể thực hiện phép biến đổi ngược tương ứng.",
    "distractorExplanations": [
      "Đúng: Để Máy thu có thể thực hiện phép giải điều chế/khôi phục nguyên vẹn bản tin ban đầu, phép ánh xạ từ tập tin sang tập tín hiệu tại Máy phát bắt buộc phải là đơn trị 1–1 và khả nghịch.",
      "Nén tùy tiện làm mất khả năng khôi phục bản tin.",
      "Ánh xạ nhiều–một làm hai tin khác nhau ra cùng một tín hiệu, máy thu không giải mã được.",
      "Dòng điện một chiều không đổi không truyền được tin tức."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0004",
        "location": "Câu hỏi lý thuyết CSLTTT.docx · Chương 1",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mô hình 5 khối cơ bản của một hệ thống truyền tin gồm: Nguồn tin → Máy phát → Đường truyền (chịu tác động của Nhiễu) → Máy thu → Nơi nhận tin. Để khôi phục nguyên vẹn bản tin, Máy phát phải ánh xạ đơn trị hai chiều (1–1) từ tập tin sang tín hiệu để Máy thu thực hiện ánh xạ ngược. Cụ thể trong bài toán này: Slide Chương 1 quy định Máy phát thực hiện phép biến đổi đơn trị hai chiều từ tập tin sang tập tín hiệu để Máy thu có thể thực hiện phép biến đổi ngược tương ứng.",
      "formulaLatex": "\\[\\text{Nguồn tin} \\xrightarrow{\\text{1–1}} \\text{Máy phát} \\xrightarrow{+\\text{Nhiễu}} \\text{Kênh} \\xrightarrow{\\text{ngược}} \\text{Máy thu} \\longrightarrow \\text{Nhận tin}\\]",
      "comparison": "Khối Nhận tin (đích) thực hiện 3 tác vụ với tin: Lưu giữ tin, Xử lý tin và Biểu hiện tin — khác với Máy thu làm nhiệm vụ giải điều chế/tách tín hiệu khỏi nhiễu; còn mọi khâu nối tiếp đều phải hướng tới thỏa mãn chung các chỉ tiêu chất lượng của toàn hệ thống.",
      "example": "Trong hệ thống truyền tin số 9 bước: Mã hóa nguồn (Huffman/LZ) đặt TRƯỚC để bỏ độ dư thống kê (nén), sau đó Mã hóa kênh mới chủ động thêm bit kiểm tra để chống nhiễu trên đường truyền.",
      "takeaway": "Phép biến đổi tại Máy phát phải đơn trị 1–1; Máy thu đảo ngược phép biến đổi đó; Nhận tin thực hiện lưu giữ, xử lý và biểu hiện tin."
    }
  },
  {
    "id": 5,
    "stableId": "cslttt-q-0005",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khối \"Nhận tin\" (Nơi nhận tin) trong hệ thống truyền tin thực hiện 3 chức năng chính nào?",
    "opts": [
      "Lưu giữ tin, Xử lý tin và Biểu hiện tin",
      "Điều chế tin, Khuếch đại tin và Phát xạ sóng",
      "Sinh tin, Nén nguồn và Thêm bit kiểm tra chẵn lẻ",
      "Tạo nhiễu trắng, Lọc thông thấp và Đồng bộ khung"
    ],
    "ans": 0,
    "hint": "Ba động từ chuẩn xuất hiện ở khối cuối cùng trong sơ đồ 5 khối Chương 1.",
    "underlyingConcept": "Chức năng khối Nhận tin.",
    "exp": "Theo Slide Chương 1 & Đề ôn tập 2023–2024, khối Nhận tin thực hiện đồng thời 3 chức năng: lưu giữ tin, xử lý tin và biểu hiện tin tới người/hệ thống thụ cảm.",
    "distractorExplanations": [
      "Đúng: Khối Nhận tin ở đầu cuối có ba nhiệm vụ đối với bản tin đã khôi phục là lưu giữ tin, xử lý tin theo nghiệp vụ và biểu hiện tin ra dạng người/thiết bị thụ cảm dùng được.",
      "Đây là chức năng của máy phát/tầng cao tần, không phải khối Nhận tin.",
      "Sinh tin thuộc Nguồn tin; mã hóa nguồn/kênh thuộc phía Phát.",
      "Tạp âm là yếu tố ngoài đường truyền; lọc và đồng bộ thuộc phần thu xử lý tín hiệu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0003",
        "location": "CÂU HỎI ÔN TẬP 2023,2024.docx · Chương 1",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Lý thuyết truyền tin phân biệt rạch ròi ba khái niệm nền tảng: Thông tin (Information) là phần NỘI DUNG (\"lõi\") giúp giảm độ bất định; Tin (Message) là HÌNH THỨC vật chất (\"vỏ\") chứa thông tin như chữ viết, âm thanh, chuỗi bit; còn Tín hiệu (Signal) là đại lượng vật lý biến thiên mang tin truyền đi trên đường truyền. Cụ thể trong bài toán này: Theo Slide Chương 1 & Đề ôn tập 2023–2024, khối Nhận tin thực hiện đồng thời 3 chức năng: lưu giữ tin, xử lý tin và biểu hiện tin tới người/hệ thống thụ cảm.",
      "formulaLatex": "\\[\\text{Thông tin (Lõi)} \\longrightarrow \\text{Tin (Vỏ)} \\longrightarrow \\text{Tín hiệu (Vật lý biến thiên)}\\]",
      "comparison": "Đừng nhầm Tin với Thông tin: cùng một Thông tin (ví dụ \"mất điện\") có thể biểu đạt qua nhiều Tin khác nhau (giọng nói, tin nhắn chữ, đèn nháy). Một hằng số vật lý không đổi theo thời gian (dòng DC phẳng) có năng lượng nhưng KHÔNG phải tín hiệu mang tin.",
      "example": "Khi bạn gửi tin nhắn SMS \"Mai nghỉ học\", nội dung thông báo lịch nghỉ là Thông tin; dòng chữ tiếng Việt hay dãy ASCII tương ứng là Tin; dòng xung điện áp hoặc sóng cao tần truyền qua không gian là Tín hiệu.",
      "takeaway": "Thông tin = nội dung trừu tượng (lõi); Tin = hình thức biểu đạt (vỏ); Tín hiệu = đại lượng vật lý có sự biến thiên theo thời gian."
    }
  },
  {
    "id": 6,
    "stableId": "cslttt-q-0006",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Phân loại nhiễu theo \"quy luật biến thiên theo thời gian\" (Đề mẫu 801 Câu 8) gồm những loại nào?",
    "opts": [
      "Nhiễu liên tục và nhiễu rời rạc",
      "Nhiễu trắng và nhiễu màu",
      "Nhiễu cộng và nhiễu nhân",
      "Nhiễu thụ động và nhiễu tích cực"
    ],
    "ans": 0,
    "hint": "Đối chiếu đúng tiêu chí \"theo thời gian\" trong bảng 5 tiêu chí phân loại nhiễu Chương 1.",
    "underlyingConcept": "Phân loại nhiễu theo 5 tiêu chí.",
    "exp": "Trong Slide Chương 1: theo thời gian chia làm nhiễu liên tục & nhiễu rời rạc; theo phổ là trắng/màu; theo tác động là cộng/nhân/hỗn hợp; theo bức xạ là chủ động/thụ động.",
    "distractorExplanations": [
      "Đúng: Theo quy luật biến thiên trên trục thời gian, tạp âm được chia làm hai nhóm là nhiễu liên tục (tồn tại suốt thời gian) và nhiễu rời rạc (nhiễu xung xuất hiện gián đoạn).",
      "Trắng và màu là phân loại theo bề rộng phổ tần số.",
      "Cộng và nhân là phân loại theo phương thức tác động lên tín hiệu.",
      "Thụ động và tích cực là phân loại theo cách bức xạ nhiễu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 8",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: Trong Slide Chương 1: theo thời gian chia làm nhiễu liên tục & nhiễu rời rạc; theo phổ là trắng/màu; theo tác động là cộng/nhân/hỗn hợp; theo bức xạ là chủ động/thụ động.",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 7,
    "stableId": "cslttt-q-0007",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong biểu thức mô tả tín hiệu đầu ra kênh \\(u(t) = \\mu (t)\\cdot s(t) + n(t)\\) (Giữa kỳ 2024 L06), thành phần nhiễu nhân μ(t) phát sinh do nguyên nhân nào?",
    "opts": [
      "Do chính tín hiệu \\(s(t)\\) gây ra khi truyền qua môi trường vật lý (thăng giáng kênh, fading, tán xạ)",
      "Do nguồn nhiệt nội tại trong điện trở máy thu gây ra ngay cả khi không phát tín hiệu",
      "Do nhiễu công nghiệp và sấm sét cộng trực tiếp vào dây dẫn",
      "Do bộ mã hóa Huffman làm thay đổi độ dài từ mã"
    ],
    "ans": 0,
    "hint": "Khi \\(s(t) = 0\\) thì thành phần μ(t)·\\(s(t)\\) bằng 0 — chứng tỏ nó gắn liền với sự có mặt của tín hiệu trong môi trường.",
    "underlyingConcept": "Bản chất vật lý của nhiễu nhân μ(t).",
    "exp": "Nhiễu nhân μ(t) phản ánh sự biến đổi hệ số truyền đạt của môi trường vật lý tác động trực tiếp theo phép nhân lên tín hiệu đang lan truyền.",
    "distractorExplanations": [
      "Đúng: Trong mô hình \\(u(t) = \\mu(t)\\cdot s(t) + n(t)\\), hệ số \\(\\mu(t)\\) tác động theo phép nhân gắn với sự biến đổi bất thường của môi trường khi tín hiệu \\(s(t)\\) đang lan truyền (như fading hay tán xạ đa đường).",
      "Tạp âm nhiệt là nhiễu cộng n(t) tồn tại kể cả khi \\(s(t) = 0\\).",
      "Nhiễu công nghiệp/khí quyển thường tác động dưới dạng nhiễu cộng.",
      "Mã hóa nguồn không phải là nhiễu vật lý trên đường truyền."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0045",
        "location": "Giữa kỳ 2024 L06 · Nhiễu nhân μ(t)",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: Nhiễu nhân μ(t) phản ánh sự biến đổi hệ số truyền đạt của môi trường vật lý tác động trực tiếp theo phép nhân lên tín hiệu đang lan truyền.",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 8,
    "stableId": "cslttt-q-0008",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Đường truyền tin trong thực tế luôn gây ra hai hậu quả cơ bản nào đối với quá trình truyền tin?",
    "opts": [
      "Tổn hao năng lượng (suy hao tín hiệu) và mất mát thông tin (do méo và nhiễu)",
      "Tăng vọt tốc độ sinh tin và triệt tiêu hoàn toàn độ dư của nguồn",
      "Biến đổi tin rời rạc thành tin liên tục và tự động sửa sai bit",
      "Làm tăng công suất phát và bảo mật tuyệt đối cho bản tin"
    ],
    "ans": 0,
    "hint": "Tín hiệu đi xa bị yếu đi về mặt vật lý và bị nhiễu làm sai lệch nội dung.",
    "underlyingConcept": "Hai hậu quả của đường truyền tin thực tế.",
    "exp": "Theo Slide 12 Chương 1, mọi đường truyền vật lý đều gây ra tổn hao năng lượng (suy hao) và làm mất mát/sai lệch thông tin dưới tác động của nhiễu.",
    "distractorExplanations": [
      "Đúng: Mọi kênh truyền vật lý thực tế đều gây suy hao công suất tín hiệu (tổn hao năng lượng) đồng thời làm méo/lẫn nhiễu gây mất mát thông tin.",
      "Đường truyền không làm tăng tốc độ nguồn hay giảm độ dư của nguồn tin.",
      "Đường truyền không thực hiện chức năng sửa sai tự động.",
      "Suy hao làm giảm công suất tín hiệu chứ không làm tăng công suất phát."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Slide 12",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: Theo Slide 12 Chương 1, mọi đường truyền vật lý đều gây ra tổn hao năng lượng (suy hao) và làm mất mát/sai lệch thông tin dưới tác động của nhiễu.",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 9,
    "stableId": "cslttt-q-0009",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Theo KTHP 2021–2022 (Câu 22), chỉ tiêu \"Tính an toàn\" khi khai thác, sử dụng của hệ thống truyền tin thể hiện qua các yếu tố nào?",
    "opts": [
      "Nhanh chóng, bí mật, xác thực và toàn vẹn / an toàn chống khai thác trái phép",
      "Chi phí đầu tư thiết bị và chi phí vận hành trên một bit cực tiểu",
      "Tỷ lệ lỗi bit (BER) bằng 0 trong mọi điều kiện thời tiết",
      "Băng thông kênh phải lớn hơn 1 GHz"
    ],
    "ans": 0,
    "hint": "Phân biệt Tính an toàn (bí mật, xác thực, toàn vẹn, nhanh chóng) với Tính kinh tế và Độ tin cậy.",
    "underlyingConcept": "4 chỉ tiêu đánh giá hệ thống truyền tin.",
    "exp": "Bốn chỉ tiêu chính của hệ thống truyền tin: Tính hữu hiệu, Độ tin cậy, Tính kinh tế và Tính an toàn sử dụng (gồm nhanh chóng, bí mật, xác thực, toàn vẹn/an toàn).",
    "distractorExplanations": [
      "Đúng: Chỉ tiêu Tính an toàn khi khai thác và sử dụng hệ thống đòi hỏi việc truyền tin phải đáp ứng bốn yêu cầu: nhanh chóng, bí mật, có tính xác thực và bảo toàn nội dung trước tác động trái phép.",
      "Chi phí thấp trên mỗi bit là nội dung của Tính kinh tế.",
      "Tỷ lệ lỗi bit thấp là nội dung của Độ tin cậy.",
      "Băng thông 1 GHz là thông số kỹ thuật cụ thể, không phải định nghĩa chỉ tiêu an toàn."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 22",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: Bốn chỉ tiêu chính của hệ thống truyền tin: Tính hữu hiệu, Độ tin cậy, Tính kinh tế và Tính an toàn sử dụng (gồm nhanh chóng, bí mật, xác thực, toàn vẹn/an toàn).",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 10,
    "stableId": "cslttt-q-0010",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong 4 chỉ tiêu chất lượng hệ thống truyền tin, \"Tính hữu hiệu\" phản ánh đặc trưng nào?",
    "opts": [
      "Tốc độ truyền tin cao và khả năng truyền được đồng thời nhiều tin trên một kênh/đơn vị thời gian",
      "Độ chính xác thu nhận bản tin cao dưới tác động nhiễu mạnh",
      "Khả năng chống nghe lén và giả mạo từ bên thứ ba",
      "Giá thành chế tạo bộ thu phát rẻ nhất có thể"
    ],
    "ans": 0,
    "hint": "Hữu hiệ\\(u = hi\\)ệu quả truyền tải (nhanh + nhiều tin); Tin cậ\\(y = ch\\)ính xác; Kinh tế = chi phí thấp.",
    "underlyingConcept": "Chỉ tiêu Tính hữu hiệu vs Độ tin cậy vs Tính kinh tế.",
    "exp": "Slide Chương 1 định nghĩa Tính hữu hiệu của hệ thống là khả năng truyền tải nhanh với tốc độ cao và đồng thời được nhiều luồng tin.",
    "distractorExplanations": [
      "Đúng: Tính hữu hiệu đánh giá khả năng truyền được lượng tin nhiều và nhanh trên một đơn vị thời gian cũng như ghép chung nhiều nguồn trên một kênh vật lý.",
      "Đây là định nghĩa của Độ tin cậy.",
      "Đây là nội dung của Tính an toàn sử dụng.",
      "Đây là nội dung của Tính kinh tế."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Chỉ tiêu kỹ thuật",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: Slide Chương 1 định nghĩa Tính hữu hiệu của hệ thống là khả năng truyền tải nhanh với tốc độ cao và đồng thời được nhiều luồng tin.",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 11,
    "stableId": "cslttt-q-0011",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Trong phương thức điều chế pha 4 trạng thái vuông góc QPSK (KTHP 2021–2022 Câu 14), mỗi đoạn dao động (ký hiệu điều chế) mang được bao nhiêu bit (ký hiệu nhị phân)?",
    "opts": [
      "2 bit",
      "1 bit",
      "4 bit",
      "8 bit"
    ],
    "ans": 0,
    "hint": "Số trạng thái \\(M = 4\\) ⇒ \\(k = \\log_2(M)\\).",
    "underlyingConcept": "Điều chế số QPSK.",
    "exp": "QPSK (Quadrature Phase Shift Keying) sử dụng \\(M = 4\\) mức pha lệch nhau 90°, do đó mỗi đoạn dao động mã hóa được \\(\\log_2(4) = 2\\) bit.",
    "distractorExplanations": [
      "Đúng: QPSK sử dụng \\(M = 4\\) trạng thái pha phân biệt lệch nhau \\(90^{\\circ}\\), do đó mỗi ký hiệu điều chế mang được \\(\\log_2(4) = 2\\text{ bit}\\).",
      "\\(1\\text{ bit}\\) mỗi ký hiệu ứng với điều chế \\(M = 2\\) trạng thái (như BPSK hoặc BFSK), chưa tận dụng hết 4 góc pha của QPSK.",
      "\\(4\\) là tổng số trạng thái pha \\(M\\) của QPSK chứ không phải số bit mỗi ký hiệu; muốn mang \\(4\\text{ bit}\\)/ký hiệu cần hệ \\(M = 2^4 = 16\\) trạng thái như 16-QAM.",
      "\\(8\\text{ bit}\\) mỗi ký hiệu tương ứng hệ điều chế lên tới \\(M = 2^8 = 256\\) trạng thái."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 14",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: QPSK (Quadrature Phase Shift Keying) sử dụng \\(M = 4\\) mức pha lệch nhau 90°, do đó mỗi đoạn dao động mã hóa được \\(\\log_2(4) = 2\\) bit.",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 12,
    "stableId": "cslttt-q-0012",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong sơ đồ hệ thống truyền tin số (Slide 17 Chương 1), khối nào làm nhiệm vụ loại bỏ độ dư thống kê để nâng cao tính hữu hiệu cho bản tin trước khi chống nhiễu?",
    "opts": [
      "Mã hóa nguồn (Source Coding)",
      "Mã hóa kênh (Channel Coding)",
      "Ghép kênh (Multiplexing)",
      "Đồng bộ sóng mang"
    ],
    "ans": 0,
    "hint": "Mã nguồ\\(n = n\\)én dữ liệu (giảm dư); Mã kê\\(nh = th\\)êm bit kiểm tra chống nhiễu.",
    "underlyingConcept": "Vai trò khối Mã hóa nguồn trong truyền tin số.",
    "exp": "Mã hóa nguồn nén bản tin bằng cách giảm độ dư thống kê (ví dụ Huffman, Lempel–Ziv); sau đó Mã hóa kênh mới chủ động thêm bit kiểm tra để chống nhiễu.",
    "distractorExplanations": [
      "Đúng: Ở phía phát hệ thống số, Mã hóa nguồn đứng trước để loại bỏ độ dư thống kê tự nhiên của bản tin (nén tin, tăng tính hữu hiệu), sau đó Mã hóa kênh mới chủ động thêm bit kiểm tra chống lỗi.",
      "Mã hóa kênh làm tăng độ dư có kiểm soát để tăng độ tin cậy chống sai.",
      "Ghép kênh cho phép nhiều nguồn chia sẻ chung đường truyền vật lý.",
      "Đồng bộ chỉ đảm bảo thu–phát khớp tần số, pha và ranh giới bit/khung."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Slide 17",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mô hình 5 khối cơ bản của một hệ thống truyền tin gồm: Nguồn tin → Máy phát → Đường truyền (chịu tác động của Nhiễu) → Máy thu → Nơi nhận tin. Để khôi phục nguyên vẹn bản tin, Máy phát phải ánh xạ đơn trị hai chiều (1–1) từ tập tin sang tín hiệu để Máy thu thực hiện ánh xạ ngược. Cụ thể trong bài toán này: Mã hóa nguồn nén bản tin bằng cách giảm độ dư thống kê (ví dụ Huffman, Lempel–Ziv); sau đó Mã hóa kênh mới chủ động thêm bit kiểm tra để chống nhiễu.",
      "formulaLatex": "\\[\\text{Nguồn tin} \\xrightarrow{\\text{1–1}} \\text{Máy phát} \\xrightarrow{+\\text{Nhiễu}} \\text{Kênh} \\xrightarrow{\\text{ngược}} \\text{Máy thu} \\longrightarrow \\text{Nhận tin}\\]",
      "comparison": "Khối Nhận tin (đích) thực hiện 3 tác vụ với tin: Lưu giữ tin, Xử lý tin và Biểu hiện tin — khác với Máy thu làm nhiệm vụ giải điều chế/tách tín hiệu khỏi nhiễu; còn mọi khâu nối tiếp đều phải hướng tới thỏa mãn chung các chỉ tiêu chất lượng của toàn hệ thống.",
      "example": "Trong hệ thống truyền tin số 9 bước: Mã hóa nguồn (Huffman/LZ) đặt TRƯỚC để bỏ độ dư thống kê (nén), sau đó Mã hóa kênh mới chủ động thêm bit kiểm tra để chống nhiễu trên đường truyền.",
      "takeaway": "Phép biến đổi tại Máy phát phải đơn trị 1–1; Máy thu đảo ngược phép biến đổi đó; Nhận tin thực hiện lưu giữ, xử lý và biểu hiện tin."
    }
  },
  {
    "id": 13,
    "stableId": "cslttt-q-0013",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Đặc điểm chung quan trọng nhất gắn kết mọi khâu từ Nguồn tin đến Nhận tin trong hệ thống truyền tin là gì?",
    "opts": [
      "Mỗi khâu đều tham gia quyết định và phải thỏa mãn các tiêu chí chất lượng chung của hệ thống",
      "Mọi khâu đều phải sử dụng cùng một tần số sóng mang duy nhất",
      "Mọi khâu đều phải nén tin xuống dưới giới hạn Entropy",
      "Mọi khâu đều phải hoạt động không chịu tác động của nhiễu vật lý"
    ],
    "ans": 0,
    "hint": "Câu hỏi lý thuyết trong src-0003 & src-0004 về đặc điểm chung của các khối hệ thống.",
    "underlyingConcept": "Tính thống nhất hệ thống truyền tin.",
    "exp": "Đặc điểm chung của các khâu trong hệ thống truyền tin là chúng liên kết nối tiếp để cùng hướng tới và thỏa mãn một tiêu chí chất lượng xác định của toàn hệ thống.",
    "distractorExplanations": [
      "Đúng: Điểm gắn kết mọi khâu nối tiếp từ Nguồn tin đến Nhận tin là mỗi khâu đều trực tiếp ảnh hưởng tới các chỉ tiêu chất lượng chung (hữu hiệu, tin cậy, kinh tế, an toàn) của hệ thống.",
      "Nguồn tin và đường truyền băng gốc không dùng cùng sóng mang với tầng RF.",
      "Chỉ khối mã nguồn thực hiện nén, và không thể nén không mất tin xuống dưới Entropy.",
      "Đường truyền và bộ khuếch đại máy thu luôn chịu nhiễu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0004",
        "location": "Câu hỏi lý thuyết CSLTTT.docx",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mô hình 5 khối cơ bản của một hệ thống truyền tin gồm: Nguồn tin → Máy phát → Đường truyền (chịu tác động của Nhiễu) → Máy thu → Nơi nhận tin. Để khôi phục nguyên vẹn bản tin, Máy phát phải ánh xạ đơn trị hai chiều (1–1) từ tập tin sang tín hiệu để Máy thu thực hiện ánh xạ ngược. Cụ thể trong bài toán này: Đặc điểm chung của các khâu trong hệ thống truyền tin là chúng liên kết nối tiếp để cùng hướng tới và thỏa mãn một tiêu chí chất lượng xác định của toàn hệ thống.",
      "formulaLatex": "\\[\\text{Nguồn tin} \\xrightarrow{\\text{1–1}} \\text{Máy phát} \\xrightarrow{+\\text{Nhiễu}} \\text{Kênh} \\xrightarrow{\\text{ngược}} \\text{Máy thu} \\longrightarrow \\text{Nhận tin}\\]",
      "comparison": "Khối Nhận tin (đích) thực hiện 3 tác vụ với tin: Lưu giữ tin, Xử lý tin và Biểu hiện tin — khác với Máy thu làm nhiệm vụ giải điều chế/tách tín hiệu khỏi nhiễu; còn mọi khâu nối tiếp đều phải hướng tới thỏa mãn chung các chỉ tiêu chất lượng của toàn hệ thống.",
      "example": "Trong hệ thống truyền tin số 9 bước: Mã hóa nguồn (Huffman/LZ) đặt TRƯỚC để bỏ độ dư thống kê (nén), sau đó Mã hóa kênh mới chủ động thêm bit kiểm tra để chống nhiễu trên đường truyền.",
      "takeaway": "Phép biến đổi tại Máy phát phải đơn trị 1–1; Máy thu đảo ngược phép biến đổi đó; Nhận tin thực hiện lưu giữ, xử lý và biểu hiện tin."
    }
  },
  {
    "id": 14,
    "stableId": "cslttt-q-0014",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Vì sao một dòng điện một chiều có cường độ hoàn toàn không đổi theo thời gian KHÔNG được coi là tín hiệu mang tin?",
    "opts": [
      "Vì tín hiệu chỉ mang thông tin thông qua SỰ BIẾN THIÊN tham số vật lý (biên độ, tần số hoặc pha)",
      "Vì dòng điện một chiều có công suất trung bình bằng 0",
      "Vì dòng điện một chiều không truyền được trong dây đồng",
      "Vì máy thu không đo được giá trị điện áp một chiều"
    ],
    "ans": 0,
    "hint": "Tin tức được gán vào sự thay đổi trạng thái vật lý theo thời gian.",
    "underlyingConcept": "Điều kiện biến thiên của tín hiệu.",
    "exp": "Thông tin gắn liền với độ bất ngờ/sự thay đổi. Đại lượng vật lý không biến thiên theo thời gian có thể mang năng lượng nhưng không phân biệt được các tin khác nhau.",
    "distractorExplanations": [
      "Đúng: Tin được mã hóa vào sự BIẾN THIÊN của một tham số vật lý (biên độ, tần số hoặc pha); một dòng DC phẳng lì không biến đổi theo thời gian không thể phân biệt các bản tin khác nhau.",
      "Dòng DC hằng số khác 0 vẫn có công suất hữu hạn P = \\(I^{2}R > 0\\).",
      "Dòng DC truyền tốt trong dây dẫn đồng, chỉ không truyền trực tiếp bằng bức xạ anten.",
      "Vôn kế/ADC vẫn đo được giá trị DC; vấn đề là nó không mang chuỗi tin biến thiên."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Khái niệm Tín hiệu",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Lý thuyết truyền tin phân biệt rạch ròi ba khái niệm nền tảng: Thông tin (Information) là phần NỘI DUNG (\"lõi\") giúp giảm độ bất định; Tin (Message) là HÌNH THỨC vật chất (\"vỏ\") chứa thông tin như chữ viết, âm thanh, chuỗi bit; còn Tín hiệu (Signal) là đại lượng vật lý biến thiên mang tin truyền đi trên đường truyền. Cụ thể trong bài toán này: Thông tin gắn liền với độ bất ngờ/sự thay đổi. Đại lượng vật lý không biến thiên theo thời gian có thể mang năng lượng nhưng không phân biệt được các tin khác nhau.",
      "formulaLatex": "\\[\\text{Thông tin (Lõi)} \\longrightarrow \\text{Tin (Vỏ)} \\longrightarrow \\text{Tín hiệu (Vật lý biến thiên)}\\]",
      "comparison": "Đừng nhầm Tin với Thông tin: cùng một Thông tin (ví dụ \"mất điện\") có thể biểu đạt qua nhiều Tin khác nhau (giọng nói, tin nhắn chữ, đèn nháy). Một hằng số vật lý không đổi theo thời gian (dòng DC phẳng) có năng lượng nhưng KHÔNG phải tín hiệu mang tin.",
      "example": "Khi bạn gửi tin nhắn SMS \"Mai nghỉ học\", nội dung thông báo lịch nghỉ là Thông tin; dòng chữ tiếng Việt hay dãy ASCII tương ứng là Tin; dòng xung điện áp hoặc sóng cao tần truyền qua không gian là Tín hiệu.",
      "takeaway": "Thông tin = nội dung trừu tượng (lõi); Tin = hình thức biểu đạt (vỏ); Tín hiệu = đại lượng vật lý có sự biến thiên theo thời gian."
    }
  },
  {
    "id": 15,
    "stableId": "cslttt-q-0015",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Phân loại nhiễu theo \"bề rộng phổ tần số\" chia tạp âm thành hai nhóm nào?",
    "opts": [
      "Nhiễu dải rộng (nhiễu trắng) và nhiễu dải hẹp (nhiễu màu)",
      "Nhiễu cộng và nhiễu hỗn hợp",
      "Nhiễu công nghiệp và nhiễu khí quyển",
      "Nhiễu xung đơn lẻ và nhiễu tiền định"
    ],
    "ans": 0,
    "hint": "Tạp âm trắng trải phổ rộng và đều, ngược lại tạp âm màu tập trung theo vùng tần số hẹp.",
    "underlyingConcept": "Phân loại nhiễu theo bề rộng phổ.",
    "exp": "Theo bề rộng phổ tần số trong Slide Chương 1, nhiễu gồm nhiễu dải rộng (nhiễu trắng) và nhiễu dải hẹp (nhiễu màu).",
    "distractorExplanations": [
      "Đúng: Theo bề rộng dải tần chiếm dụng trên phổ tần số, tạp âm chia thành nhiễu dải rộng (nhiễu trắng trải khắp băng) và nhiễu dải hẹp (nhiễu màu tập trung gần một vùng tần số).",
      "Nhiễu cộng và nhiễu hỗn hợp là cách phân loại theo phương thức tác động toán học lên tín hiệu, không phải theo bề rộng phổ.",
      "Nhiễu công nghiệp và nhiễu khí quyển là cách phân loại theo nguồn gốc phát sinh vật lý ngoài môi trường.",
      "Nhiễu về bản chất là quá trình ngẫu nhiên, không có \"nhiễu tiền định\" theo tiêu chí phổ."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Phân loại nhiễu",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: Theo bề rộng phổ tần số trong Slide Chương 1, nhiễu gồm nhiễu dải rộng (nhiễu trắng) và nhiễu dải hẹp (nhiễu màu).",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 16,
    "stableId": "cslttt-q-0016",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Trong ba phương thức điều chế số cơ bản ASK, FSK và PSK, điều chế khóa dịch pha PSK làm biến đổi tham số nào của sóng mang hình sin theo chuỗi bit?",
    "opts": [
      "Pha ban đầu \\(\\varphi (t)\\) của sóng mang",
      "Biên độ cực đại của sóng mang",
      "Chỉ làm thay đổi thành phần một chiều DC",
      "Độ dài từ mã Huffman"
    ],
    "ans": 0,
    "hint": "\\(P = Phase\\) (Pha), \\(F = Frequency\\) (Tần số), \\(A = Amplitude\\) (Biên độ).",
    "underlyingConcept": "Các tham số sóng mang trong điều chế số.",
    "exp": "ASK thay đổi biên độ, FSK thay đổi tần số, còn PSK thay đổi pha ban đầu của sóng mang hình sin ứng với từng ký hiệu số.",
    "distractorExplanations": [
      "Đúng: Trong PSK (Phase Shift Keying), thông tin nhị phân/M-phân điều khiển trực tiếp góc pha ban đầu \\(\\varphi(t)\\) của sóng mang hình sin.",
      "Điều chế bằng cách thay đổi biên độ sóng mang hình sin theo bản tin số gọi là ASK (Amplitude Shift Keying), không phải PSK.",
      "Dịch DC không phải nguyên lý điều chế sóng mang cao tần ASK/FSK/PSK.",
      "Độ dài từ mã thuộc khối mã hóa nguồn ở băng gốc trước khi điều chế."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Hệ thống truyền tin số",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mọi đường truyền thực tế đều gây hai hậu quả: tổn hao năng lượng (suy hao) và mất mát thông tin (do nhiễu và méo). Nhiễu được phân loại theo 4 tiêu chí độc lập: (1) Thời gian (liên tục/rời rạc), (2) Phổ tần số (dải rộng/trắng vs dải hẹp/màu), (3) Tác động lên tín hiệu (cộng \\(+n(t)\\), nhân \\(\\mu(t)s(t)\\), hỗn hợp), (4) Bức xạ (chủ động/thụ động). Cụ thể trong bài toán này: ASK thay đổi biên độ, FSK thay đổi tần số, còn PSK thay đổi pha ban đầu của sóng mang hình sin ứng với từng ký hiệu số.",
      "formulaLatex": "\\[u(t) = \\mu(t)\\cdot s(t) + n(t)\\]",
      "comparison": "Nhiễu cộng \\(n(t)\\) (tạp âm nhiệt máy thu, sấm sét) tồn tại độc lập ngay cả khi không phát tín hiệu \\(s(t)=0\\); ngược lại nhiễu nhân \\(\\mu(t)\\) (fading, thăng giáng kênh) do chính quá trình truyền tín hiệu qua môi trường gây ra. Bốn chỉ tiêu hệ thống gồm: Tính hữu hiệu (tốc độ/ghép kênh), Độ tin cậy (chống sai), Tính kinh tế (chi phí) và Tính an toàn sử dụng (nhanh chóng, bí mật, xác thực, toàn vẹn).",
      "example": "Điều chế số QPSK dùng \\(M=4\\) mức pha lệch nhau \\(90^{\\circ}\\) nên mỗi ký hiệu truyền được \\(\\log_2 4 = 2\\) bit (gấp đôi BPSK \\(M=2\\) trên cùng băng thông). ASK thay đổi biên độ, FSK thay đổi tần số, PSK thay đổi pha sóng mang.",
      "takeaway": "Cộng \\(n(t)\\): độc lập tín hiệu; Nhân \\(\\mu(t)\\): phụ thuộc kênh khi phát \\(s(t)\\). 4 chỉ tiêu: Hữu hiệu – Tin cậy – Kinh tế – An toàn."
    }
  },
  {
    "id": 17,
    "stableId": "cslttt-q-0017",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn tin rời rạc chứa tin a₁ có xác suất xuất hiện \\(p(a_{1}) = 1/16\\) (Đề mẫu 801 Câu 1). Lượng thông tin riêng chứa trong tin a₁ bằng bao nhiêu?",
    "opts": [
      "4 bit",
      "1/4 bit",
      "16 bit",
      "2 bit"
    ],
    "ans": 0,
    "hint": "\\(I(a_{1}) = -\\log_2(1/16)\\) = \\(\\log_2(16)\\).",
    "underlyingConcept": "Tự tin \\(I(a_{i}) = -\\log_2 p(a_{i})\\).",
    "exp": "Áp dụng công thức tự tin: \\(I(a_{1}) = -\\log_2(1/16)\\) = \\(\\log_2(2^{4}) = 4\\) bit (kiểm chứng \\(solver = 4\\)).",
    "distractorExplanations": [
      "Đúng: Áp dụng trực tiếp công thức tự tin Hartley–Shannon \\(I(a_1) = -\\log_2 p(a_1) = -\\log_2(1/16) = \\log_2(2^4) = 4\\text{ bit}\\).",
      "Nhầm lẫn phép tính nghịch đảo hay chia: \\(1/4\\) thậm chí nhỏ hơn \\(1\\text{ bit}\\) (trong khi \\(p=1/16 < 1/2\\) bắt buộc mang lớn hơn \\(1\\text{ bit}\\)).",
      "Lỗi quên lấy hàm \\(\\log_2\\): giá trị \\(16\\) mới là nghịch đảo xác suất \\(1/p(a_1)\\), chưa chuyển sang thang đo logarit theo bit.",
      "\\(2\\text{ bit}\\) ứng với trường hợp \\(p = 1/2^2 = 1/4\\), không phải \\(p = 1/16\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 1",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Tự tin (lượng thông tin riêng) của sự kiện \\(a_i\\) tỷ lệ nghịch với xác suất xuất hiện theo hàm logarit âm: tin càng hiếm gặp (\\(p\\) càng nhỏ), khi xảy ra sẽ mang càng nhiều bất ngờ (tự tin càng lớn). Khi biến cố chắc chắn xảy ra (\\(p=1\\)), nó không còn bất định nên tự tin bằng \\(0\\). Cụ thể trong bài toán này: Áp dụng công thức tự tin: \\(I(a_{1}) = -\\log_2(1/16)\\) = \\(\\log_2(2^{4}) = 4\\) bit (kiểm chứng \\(solver = 4\\)).",
      "formulaLatex": "\\[I(a_i) = -\\log_b p(a_i) = \\log_b\\frac{1}{p(a_i)}, \\qquad 1\\text{ bit} = \\ln(2)\\text{ nat} \\approx 0,6931\\text{ nat} \\approx 0,3010\\text{ hart}\\]",
      "comparison": "Chọn cơ số \\(b\\) quyết định đơn vị: \\(b=2\\) cho bit (dùng phổ biến nhất); \\(b=e\\) (\\(\\ln\\)) cho nat; \\(b=10\\) (\\(\\log_{10}\\)) cho hartley/dit. Cẩn thận đừng nhầm \\(1\\text{ bit} = 0,6931\\text{ nat}\\) với \\(1\\text{ nat} = 1,4427\\text{ bit}\\). Với bản tin Hartley gồm \\(n\\) ký hiệu độc lập đồng xác suất từ bộ \\(m\\) ký hiệu: \\(I = n\\log_2(m)\\).",
      "example": "Nếu \\(p(a_1) = 1/16\\) thì \\(I = -\\log_2(2^{-4}) = 4\\) bit. Quy đổi sang nat: \\(4 \\times \\ln 2 \\approx 2,773\\) nat; sang hartley: \\(4 \\times \\log_{10} 2 \\approx 1,204\\) hart.",
      "takeaway": "Cơ số logarit xác định đơn vị: \\(\\log_2 \\to\\) bit; \\(\\ln \\to\\) nat; \\(\\log_{10} \\to\\) hartley. Với \\(p=1\\) thì \\(I=0\\)."
    }
  },
  {
    "id": 18,
    "stableId": "cslttt-q-0018",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một tin có xác suất xuất hiện \\(p = 1/8\\). Lượng thông tin riêng của tin đó theo đơn vị NAT xấp xỉ bằng bao nhiêu?",
    "opts": [
      "2,079 nat",
      "3,000 nat",
      "0,903 nat",
      "0,375 nat"
    ],
    "ans": 0,
    "hint": "Tính theo bit (log₂ \\(8 = 3\\) bit) rồi nhân thêm \\(\\ln(2) \\approx 0,69315\\).",
    "underlyingConcept": "Quy đổi đơn vị đo thông tin bit ↔ nat.",
    "exp": "\\(I_nat = -\\ln(1/8)\\) = 3·\\(\\ln(2) \\approx 3\\) × \\(0,69315 \\approx 2,079\\) nat.",
    "distractorExplanations": [
      "Đúng: Theo đơn vị nat (cơ số tự nhiên \\(e\\)), \\(I_{\\text{nat}} = -\\ln(1/8) = 3\\ln 2 \\approx 3 \\times 0,69315 = 2,079\\text{ nat}\\).",
      "\\(3,000\\) là giá trị khi tính theo cơ số 2 (\\(-\\log_2(1/8) = 3\\text{ bit}\\)); chuyển sang nat phải nhân thêm \\(\\ln 2 \\approx 0,6931\\).",
      "\\(0,903 \\approx 3\\cdot \\log_{10}(2)\\) là giá trị theo đơn vị HARTLEY (dit).",
      "\\(0,375 = 3/8\\) không liên quan công thức logarit."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Đơn vị đo thông tin",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Tự tin (lượng thông tin riêng) của sự kiện \\(a_i\\) tỷ lệ nghịch với xác suất xuất hiện theo hàm logarit âm: tin càng hiếm gặp (\\(p\\) càng nhỏ), khi xảy ra sẽ mang càng nhiều bất ngờ (tự tin càng lớn). Khi biến cố chắc chắn xảy ra (\\(p=1\\)), nó không còn bất định nên tự tin bằng \\(0\\). Cụ thể trong bài toán này: \\(I_nat = -\\ln(1/8)\\) = 3·\\(\\ln(2) \\approx 3\\) × \\(0,69315 \\approx 2,079\\) nat.",
      "formulaLatex": "\\[I(a_i) = -\\log_b p(a_i) = \\log_b\\frac{1}{p(a_i)}, \\qquad 1\\text{ bit} = \\ln(2)\\text{ nat} \\approx 0,6931\\text{ nat} \\approx 0,3010\\text{ hart}\\]",
      "comparison": "Chọn cơ số \\(b\\) quyết định đơn vị: \\(b=2\\) cho bit (dùng phổ biến nhất); \\(b=e\\) (\\(\\ln\\)) cho nat; \\(b=10\\) (\\(\\log_{10}\\)) cho hartley/dit. Cẩn thận đừng nhầm \\(1\\text{ bit} = 0,6931\\text{ nat}\\) với \\(1\\text{ nat} = 1,4427\\text{ bit}\\). Với bản tin Hartley gồm \\(n\\) ký hiệu độc lập đồng xác suất từ bộ \\(m\\) ký hiệu: \\(I = n\\log_2(m)\\).",
      "example": "Nếu \\(p(a_1) = 1/16\\) thì \\(I = -\\log_2(2^{-4}) = 4\\) bit. Quy đổi sang nat: \\(4 \\times \\ln 2 \\approx 2,773\\) nat; sang hartley: \\(4 \\times \\log_{10} 2 \\approx 1,204\\) hart.",
      "takeaway": "Cơ số logarit xác định đơn vị: \\(\\log_2 \\to\\) bit; \\(\\ln \\to\\) nat; \\(\\log_{10} \\to\\) hartley. Với \\(p=1\\) thì \\(I=0\\)."
    }
  },
  {
    "id": 19,
    "stableId": "cslttt-q-0019",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Biến cố có xác suất xảy ra \\(p = 0,01\\). Lượng thông tin riêng chứa trong biến cố này tính theo đơn vị Hartley (dit) bằng bao nhiêu?",
    "opts": [
      "2 hart",
      "6,644 hart",
      "4,605 hart",
      "100 hart"
    ],
    "ans": 0,
    "hint": "Đơn vị Hartley dùng logarit cơ số 10: \\(I = -\\log_{10}(0,01)\\).",
    "underlyingConcept": "Đơn vị đo thông tin Hartley (cơ số 10).",
    "exp": "\\(I_hart = -\\log_{10}(10^{-2})\\) = 2 hart (dit). Nếu đo theo bit là −\\(\\log_2(0,01) \\approx 6,644\\) bit, theo \\(nat \\approx 4,605\\) nat.",
    "distractorExplanations": [
      "Đúng: Tính theo đơn vị hartley (dit, cơ số 10): \\(I_{\\text{hart}} = -\\log_{10}(0,01) = -\\log_{10}(10^{-2}) = 2\\text{ hart}\\).",
      "6,644 là giá trị tính theo đơn vị bit.",
      "4,605 là giá trị tính theo đơn vị nat.",
      "\\(100\\) mới là nghịch đảo xác suất \\(1/0,01\\); thiếu bước lấy \\(\\log_{10}(100) = 2\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Trang 6",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Tự tin (lượng thông tin riêng) của sự kiện \\(a_i\\) tỷ lệ nghịch với xác suất xuất hiện theo hàm logarit âm: tin càng hiếm gặp (\\(p\\) càng nhỏ), khi xảy ra sẽ mang càng nhiều bất ngờ (tự tin càng lớn). Khi biến cố chắc chắn xảy ra (\\(p=1\\)), nó không còn bất định nên tự tin bằng \\(0\\). Cụ thể trong bài toán này: \\(I_hart = -\\log_{10}(10^{-2})\\) = 2 hart (dit). Nếu đo theo bit là −\\(\\log_2(0,01) \\approx 6,644\\) bit, theo \\(nat \\approx 4,605\\) nat.",
      "formulaLatex": "\\[I(a_i) = -\\log_b p(a_i) = \\log_b\\frac{1}{p(a_i)}, \\qquad 1\\text{ bit} = \\ln(2)\\text{ nat} \\approx 0,6931\\text{ nat} \\approx 0,3010\\text{ hart}\\]",
      "comparison": "Chọn cơ số \\(b\\) quyết định đơn vị: \\(b=2\\) cho bit (dùng phổ biến nhất); \\(b=e\\) (\\(\\ln\\)) cho nat; \\(b=10\\) (\\(\\log_{10}\\)) cho hartley/dit. Cẩn thận đừng nhầm \\(1\\text{ bit} = 0,6931\\text{ nat}\\) với \\(1\\text{ nat} = 1,4427\\text{ bit}\\). Với bản tin Hartley gồm \\(n\\) ký hiệu độc lập đồng xác suất từ bộ \\(m\\) ký hiệu: \\(I = n\\log_2(m)\\).",
      "example": "Nếu \\(p(a_1) = 1/16\\) thì \\(I = -\\log_2(2^{-4}) = 4\\) bit. Quy đổi sang nat: \\(4 \\times \\ln 2 \\approx 2,773\\) nat; sang hartley: \\(4 \\times \\log_{10} 2 \\approx 1,204\\) hart.",
      "takeaway": "Cơ số logarit xác định đơn vị: \\(\\log_2 \\to\\) bit; \\(\\ln \\to\\) nat; \\(\\log_{10} \\to\\) hartley. Với \\(p=1\\) thì \\(I=0\\)."
    }
  },
  {
    "id": 20,
    "stableId": "cslttt-q-0020",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn rời rạc 4 tin có phân bố xác suất p = (1/2, 1/4, 1/8, 1/8). Độ dư tương đối \\(R_n\\) của nguồn (Đề mẫu 801 Câu 25 dạng chuẩn) bằng bao nhiêu?",
    "opts": [
      "0,125 (tức 12,5%)",
      "0,875 (tức 87,5%)",
      "0,250 (tức 25%)",
      "1,750"
    ],
    "ans": 0,
    "hint": "Tính \\(H(A) = 1,75\\) bit/tin; \\(H_{\\\\max} = \\log_2(4)\\) = 2 bit/tin; \\(R_n = 1 - H(A)/H_{\\\\max}\\).",
    "underlyingConcept": "Hệ số nén và Độ dư tương đối của nguồn.",
    "exp": "\\(H(A) = 0,5(1) + 0,25(2) + 2\\times 0,125(3)\\) = 1,75 bit/tin; \\(H_{\\\\max} = 2\\) bit/tin ⇒ \\(\\mu = 1,75/2\\) = 0,875 ⇒ \\(R_n = 1 - 0,875\\) = 0,125 (12,5%).",
    "distractorExplanations": [
      "Đúng: Tính \\(H(A) = 0,5(1) + 0,25(2) + 2\\cdot 0,125(3) = 1,75\\text{ bit/tin}\\) và \\(H_{\\max} = \\log_2 4 = 2\\); từ đó \\(\\mu = 1,75/2 = 0,875\\) và \\(R_n = 1 - \\mu = 0,125\\) (12,5%).",
      "0,875 là Hệ số nén thống kê \\(\\mu = H/H_{\\\\max}\\), dễ bị hỏi nhầm sang \\(R_n\\).",
      "\\(0,250 = 2 - 1\\),75 là độ dư TUYỆT ĐỐI Δ\\(H = H_{\\\\max} - H(A)\\), chưa chia cho \\(H_{\\\\max}\\).",
      "1,750 là Entropy \\(H(A)\\) của nguồn."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 25",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(H(A) = 0,5(1) + 0,25(2) + 2\\times 0,125(3)\\) = 1,75 bit/tin; \\(H_{\\\\max} = 2\\) bit/tin ⇒ \\(\\mu = 1,75/2\\) = 0,875 ⇒ \\(R_n = 1 - 0,875\\) = 0,125 (12,5%).",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 21,
    "stableId": "cslttt-q-0021",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn gồm 4 tin có phân bố xác suất p = (0,20; 0,30; 0,25; 0,25). Tính Entropy \\(H(A)\\) của nguồn theo đơn vị bit/tin.",
    "opts": [
      "1,9855 bit/tin",
      "2,0000 bit/tin",
      "1,5000 bit/tin",
      "1,3750 bit/tin"
    ],
    "ans": 0,
    "hint": "\\(H(A) = -(0,2 \\log_2 0,2 + 0,3 \\log_2 0,3 + 2\\times 0,25 \\log_2 0,25)\\).",
    "underlyingConcept": "Tính Entropy nguồn rời rạc tổng quát.",
    "exp": "\\(H(A) = -0,2 \\log_2(0,2) - 0,3 \\log_2(0,3) - 0,5 \\log_2(0,25)\\) = 0,4644 + 0,5211 + \\(1,0000 = 1,9855\\) bit/tin (gần sát 2 bit/tin vì xác suất tương đối đều).",
    "distractorExplanations": [
      "Đúng: Cộng bốn số hạng \\(-0,2\\log_2 0,2 - 0,3\\log_2 0,3 - 2\\cdot 0,25\\log_2 0,25 = 0,4644 + 0,5211 + 1,0000 = 1,9855\\text{ bit/tin}\\).",
      "2,0000 là Entropy cực đại \\(H_{\\\\max}\\) khi cả 4 xác suất đều 0,25.",
      "\\(1,5000\\text{ bit/tin}\\) quá nhỏ so với thực tế vì cả 4 xác suất đều xấp xỉ \\(0,25\\), do đó Entropy phải sát ngưỡng cực đại \\(2\\text{ bit/tin}\\).",
      "\\(1,3750\\text{ bit/tin}\\) thường phát sinh khi bỏ sót hạng tử hoặc bấm nhầm logarit cơ số 10 thay cho \\(\\log_2\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Ví dụ tính Entropy",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(H(A) = -0,2 \\log_2(0,2) - 0,3 \\log_2(0,3) - 0,5 \\log_2(0,25)\\) = 0,4644 + 0,5211 + \\(1,0000 = 1,9855\\) bit/tin (gần sát 2 bit/tin vì xác suất tương đối đều).",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 22,
    "stableId": "cslttt-q-0022",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một nguồn tin sinh ra 8 tin đồng xác suất (\\(p = 1/8 m\\)ỗi tin) với tốc độ 100 tin/giây. Tốc độ lập tin (sinh thông tin) \\(V_A\\) của nguồn bằng bao nhiêu?",
    "opts": [
      "300 bit/s",
      "800 bit/s",
      "100 bit/s",
      "2400 bit/s"
    ],
    "ans": 0,
    "hint": "Tính \\(H(A) = \\log_2(8)\\) = 3 bit/tin rồi nhân với 100 tin/giây.",
    "underlyingConcept": "Tốc độ lập tin \\(V_A = H(A)/\\tau _tb\\).",
    "exp": "Vì đồng xác suất 8 tin nên \\(H(A) = \\log_2(8)\\) = 3 bit/tin. Với \\(\\tau _tb = 1/100\\) s ⇒ \\(V_A = 3 \\times 100\\) = 300 bit/s.",
    "distractorExplanations": [
      "Đúng: Với 8 tin đồng xác suất, \\(H(A) = \\log_2(8) = 3\\text{ bit/tin}\\); nhân với tốc độ phát \\(100\\text{ tin/s}\\) thu được \\(V_A = 3 \\times 100 = 300\\text{ bit/s}\\).",
      "Lỗi hay gặp: nhân thẳng số lượng tin \\(s = 8\\) với \\(100\\) mà quên chuyển \\(s\\) thành Entropy \\(\\log_2(8) = 3\\text{ bit/tin}\\).",
      "Quên nhân thêm lượng tin trung bình \\(H(A) = 3\\text{ bit/tin}\\) trên mỗi tin phát ra.",
      "Nhầm nhân cả số tin \\(s=8\\) lẫn Entropy \\(H=3\\) thành \\(8\\times 3\\times 100 = 2400\\text{ bit/s}\\); mỗi lần phát 1 tin chỉ mang trung bình \\(3\\text{ bit}\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tốc độ nguồn",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: Vì đồng xác suất 8 tin nên \\(H(A) = \\log_2(8)\\) = 3 bit/tin. Với \\(\\tau _tb = 1/100\\) s ⇒ \\(V_A = 3 \\times 100\\) = 300 bit/s.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 23,
    "stableId": "cslttt-q-0023",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Entropy \\(H(A)\\) của một nguồn rời rạc gồm s tin đạt giá trị CỰC ĐẠI bằng \\(\\log_2(s)\\) khi nào?",
    "opts": [
      "Khi tất cả các tin xuất hiện đồng xác suất \\(p(a_{1}) = p(a_{2})\\) = ... = \\(p(a_{s}) = 1/s\\)",
      "Khi có một tin xác suất bằng 1 và các tin còn lại bằng 0",
      "Khi xác suất các tin giảm dần theo cấp số nhân 1/2, 1/4, 1/8...",
      "Khi các tin phụ thuộc chặt chẽ với nhau theo tính hàm ý"
    ],
    "ans": 0,
    "hint": "Độ bất định lớn nhất khi không thể đoán trước tin nào xuất hiện thường xuyên hơn tin nào.",
    "underlyingConcept": "Tính chất cực đại của Entropy.",
    "exp": "Theo bất đẳng thức Jensen/logarit, \\(0 \\le H(A) \\le \\log_2(s)\\); dấu bằng cực đại đạt được khi và chỉ khi mọi tin đều đồng xác suất 1/s.",
    "distractorExplanations": [
      "Đúng: Hàm Entropy \\(H(A)\\) đạt cực đại duy nhất bằng \\(\\log_2(s)\\) khi phân bố hoàn toàn đều (độ bất định cao nhất, mọi tin đều bất ngờ ngang nhau với xác suất \\(1/s\\)).",
      "Trường hợp \\(p(a_{1}) = 1 cho H(A)\\) = 0 (cực tiểu — không còn bất định).",
      "Phân bố không đều luôn làm giảm \\(H(A)\\) xuống thấp hơn \\(\\log_2(s)\\).",
      "Sự phụ thuộc giữa các tin làm giảm entropy điều kiện chứ không tối đa hóa \\(H(A)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tính chất Entropy",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: Theo bất đẳng thức Jensen/logarit, \\(0 \\le H(A) \\le \\log_2(s)\\); dấu bằng cực đại đạt được khi và chỉ khi mọi tin đều đồng xác suất 1/s.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 24,
    "stableId": "cslttt-q-0024",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khi độ dư tương đối của một nguồn rời rạc bằng 0 (\\(R_n = 0\\)), phát biểu nào sau đây chắc chắn đúng?",
    "opts": [
      "Các tin của nguồn đồng xác suất và \\(H(A) = H_{\\\\max}\\) = \\(\\log_2(s)\\)",
      "Không có tin nào xuất hiện được",
      "Không thể mã hóa được nguồn bằng mã nhị phân",
      "Lượng thông tin riêng của mỗi tin đều bằng 0"
    ],
    "ans": 0,
    "hint": "\\(R_n = 1 - H(A)/H_{\\\\max}\\) = 0 ⇔ \\(H(A) = H_{\\\\max}\\).",
    "underlyingConcept": "Ý nghĩa \\(R_n = 0\\).",
    "exp": "\\(R_n = 0 ngh\\)ĩa là hệ số sử dụng thông tin \\(\\mu = 1\\) hay \\(H(A) = \\log_2(s)\\), xảy ra khi mọi tin đều đồng xác suất.",
    "distractorExplanations": [
      "Đúng: Vì \\(R_n = 1 - H(A)/H_{\\max} = 0\\), ta có \\(H(A) = H_{\\max} = \\log_2(s)\\), điều này chỉ xảy ra khi cả \\(s\\) tin đều có xác suất bằng nhau \\(1/s\\).",
      "Nguồn vẫn phát sinh s tin bình thường.",
      "Nguồn đồng xác suất vẫn mã hóa rất tốt bằng mã đều dài \\(\\lceil \\log_2 s\\rceil\\).",
      "Nếu \\(s \\ge 2\\) thì mỗi tin mang I = \\(\\log_2(s) > 0\\) bit."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Trang 16",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(R_n = 0 ngh\\)ĩa là hệ số sử dụng thông tin \\(\\mu = 1\\) hay \\(H(A) = \\log_2(s)\\), xảy ra khi mọi tin đều đồng xác suất.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 25,
    "stableId": "cslttt-q-0025",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn tin 4 ký hiệu có phân bố xác suất p = (0,40; 0,25; 0,20; 0,15). Tính Entropy \\(H(A)\\) và độ dư tương đối \\(R_n\\) của nguồn.",
    "opts": [
      "\\(H(A) \\approx 1,9037\\) bit/tin; \\(R_n \\approx 4,81\\)%",
      "\\(H(A) \\approx 2,0000\\) bit/tin; \\(R_n = 0\\)%",
      "\\(H(A) \\approx 1,2500\\) bit/tin; \\(R_n = 37,50\\)%",
      "\\(H(A) \\approx 1,8962\\) bit/tin; \\(R_n = 5,19\\)%"
    ],
    "ans": 0,
    "hint": "Tính từng số hạng −p log₂ p rồi chia tổng cho \\(H_{\\\\max} = 2\\) để tìm 1 − H/2.",
    "underlyingConcept": "Tính \\(H(A)\\) và \\(R_n\\) nguồn 4 tin (tương ứng KTHP 2021–2022 Câu 8).",
    "exp": "\\(H(A) = -(0,4 \\log_2 0,4 + 0,25 \\log_2 0,25 + 0,2 \\log_2 0,2 + 0,15 \\log_2 0,15)\\) \\(\\approx\\) 0,5288 + 0,5000 + 0,4644 + \\(0,4105 = 1,9037\\) bit/tin; \\(R_n = 1 - 1,9037/2\\) \\(\\approx\\) 4,81%.",
    "distractorExplanations": [
      "Đúng: \\(H(A) = -(0,4\\log_2 0,4 + 0,25\\log_2 0,25 + 0,2\\log_2 0,2 + 0,15\\log_2 0,15) \\approx 1,9037\\text{ bit/tin}\\) và \\(R_n = 1 - 1,9037/2 \\approx 4,81\\%\\).",
      "2 bit là giá trị cực đại khi 4 tin đều bằng 0,25.",
      "1,25 bit quá nhỏ cho nguồn phân bố tương đối trải đều này.",
      "\\(1,8962\\text{ bit/tin}\\) và \\(5,19\\%\\) là kết quả lệch khi nhập sai xác suất hoặc làm tròn thô các giá trị \\(\\log_2 p_i\\) ở bước trung gian."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 8 (chuẩn hóa số chữ số)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(H(A) = -(0,4 \\log_2 0,4 + 0,25 \\log_2 0,25 + 0,2 \\log_2 0,2 + 0,15 \\log_2 0,15)\\) \\(\\approx\\) 0,5288 + 0,5000 + 0,4644 + \\(0,4105 = 1,9037\\) bit/tin; \\(R_n = 1 - 1,9037/2\\) \\(\\approx\\) 4,81%.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 26,
    "stableId": "cslttt-q-0026",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nguồn nhị phân không nhớ phát bit `1` với xác suất \\(p = 0,2 v\\)à bit `0` với xác suất 0,8. Tính Entropy của nguồn.",
    "opts": [
      "0,7219 bit/bit",
      "0,5000 bit/bit",
      "1,0000 bit/bit",
      "0,3219 bit/bit"
    ],
    "ans": 0,
    "hint": "\\(H(0,2) = -0,2 \\log_2(0,2) - 0,8 \\log_2(0,8)\\).",
    "underlyingConcept": "Hàm Entropy nhị phân \\(H(p)\\).",
    "exp": "\\(H(0,2) = 0,2 \\times 2,32193 + 0,8 \\times 0,32193\\) = 0,7219 bit/ký hiệu.",
    "distractorExplanations": [
      "Đúng: Dùng công thức Entropy nhị phân \\(H(0,2) = -0,2\\log_2(0,2) - 0,8\\log_2(0,8) \\approx 0,4644 + 0,2575 = 0,7219\\text{ bit/bit}\\).",
      "\\(0,5000\\) là giá trị trung bình thô không tuân theo công thức đường cong lõm \\(-p\\log_2 p - (1-p)\\log_2(1-p)\\).",
      "1,0000 chỉ đạt được khi \\(p = 0,5\\).",
      "0,3219 chỉ là phần \\(-\\log_2(0,8)\\), thiếu hạng tử 0,2·\\(\\log_2(0,2)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Hàm Entropy nhị phân",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(H(0,2) = 0,2 \\times 2,32193 + 0,8 \\times 0,32193\\) = 0,7219 bit/ký hiệu.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 27,
    "stableId": "cslttt-q-0027",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo công thức Hartley, một bản tin gồm \\(n = 5\\) ký hiệu lấy độc lập và đồng xác suất từ bảng chữ cái \\(m = 4\\) ký hiệu mang lượng thông tin bằng bao nhiêu?",
    "opts": [
      "10 bit",
      "20 bit",
      "8 bit",
      "5 bit"
    ],
    "ans": 0,
    "hint": "\\(I = n \\cdot \\log_2(m)\\) (tổng số trạng thái là 4⁵ = \\(1024 = 2\\)¹⁰).",
    "underlyingConcept": "Công thức Hartley \\(I = n\\cdot \\log_2(m)\\).",
    "exp": "Áp dụng công thức Hartley: \\(I = 5 \\times \\log_2(4)\\) = 5 × \\(2 = 10\\) bit.",
    "distractorExplanations": [
      "Đúng: Tổng số bản tin dài 5 từ bộ 4 ký hiệu là \\(4^5\\), suy ra theo Hartley \\(I = \\log_2(4^5) = 5\\log_2(4) = 10\\text{ bit}\\).",
      "Nhầm lấy 5 × \\(4 = 20\\) mà quên lấy \\(\\log_2(4)\\).",
      "\\(8\\text{ bit}\\) là kết quả nhầm phép mũ/nhân thành \\(2^3\\) hoặc \\(4+4\\) thay vì \\(5\\times\\log_2 4 = 10\\text{ bit}\\).",
      "\\(5\\text{ bit}\\) chỉ đúng khi dùng bảng chữ cái nhị phân \\(m = 2\\) (khi đó \\(\\log_2 2 = 1\\)), không đúng cho \\(m = 4\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Đo thông tin Hartley",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Tự tin (lượng thông tin riêng) của sự kiện \\(a_i\\) tỷ lệ nghịch với xác suất xuất hiện theo hàm logarit âm: tin càng hiếm gặp (\\(p\\) càng nhỏ), khi xảy ra sẽ mang càng nhiều bất ngờ (tự tin càng lớn). Khi biến cố chắc chắn xảy ra (\\(p=1\\)), nó không còn bất định nên tự tin bằng \\(0\\). Cụ thể trong bài toán này: Áp dụng công thức Hartley: \\(I = 5 \\times \\log_2(4)\\) = 5 × \\(2 = 10\\) bit.",
      "formulaLatex": "\\[I(a_i) = -\\log_b p(a_i) = \\log_b\\frac{1}{p(a_i)}, \\qquad 1\\text{ bit} = \\ln(2)\\text{ nat} \\approx 0,6931\\text{ nat} \\approx 0,3010\\text{ hart}\\]",
      "comparison": "Chọn cơ số \\(b\\) quyết định đơn vị: \\(b=2\\) cho bit (dùng phổ biến nhất); \\(b=e\\) (\\(\\ln\\)) cho nat; \\(b=10\\) (\\(\\log_{10}\\)) cho hartley/dit. Cẩn thận đừng nhầm \\(1\\text{ bit} = 0,6931\\text{ nat}\\) với \\(1\\text{ nat} = 1,4427\\text{ bit}\\). Với bản tin Hartley gồm \\(n\\) ký hiệu độc lập đồng xác suất từ bộ \\(m\\) ký hiệu: \\(I = n\\log_2(m)\\).",
      "example": "Nếu \\(p(a_1) = 1/16\\) thì \\(I = -\\log_2(2^{-4}) = 4\\) bit. Quy đổi sang nat: \\(4 \\times \\ln 2 \\approx 2,773\\) nat; sang hartley: \\(4 \\times \\log_{10} 2 \\approx 1,204\\) hart.",
      "takeaway": "Cơ số logarit xác định đơn vị: \\(\\log_2 \\to\\) bit; \\(\\ln \\to\\) nat; \\(\\log_{10} \\to\\) hartley. Với \\(p=1\\) thì \\(I=0\\)."
    }
  },
  {
    "id": 28,
    "stableId": "cslttt-q-0028",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Giả sử A và B là hai nguồn tin ĐỘC LẬP thống kê. Khi xét nguồn hợp thành (A, B), hệ thức nào sau đây đúng?",
    "opts": [
      "\\(H(A, B) = H(A) + H(B)\\)",
      "\\(H(A, B) = H(A) \\cdot H(B)\\)",
      "\\(H(A, B) = H(A) - H(B)\\)",
      "\\(H(A, B) = \\max\\)(\\(H(A)\\), \\(H(B)\\))"
    ],
    "ans": 0,
    "hint": "Với hai biến cố độc lập \\(p(a,b) = p(a)\\cdot p(b)\\), tính cộng của hàm logarit giúp Entropy cộng trực tiếp.",
    "underlyingConcept": "Tính cộng của Entropy cho nguồn độc lập.",
    "exp": "Trong mọi trường hợp \\(H(A, B) = H(A) + H(B \\mid A)\\); khi A và B độc lập thì \\(H(B \\mid A) = H(B)\\), nên \\(H(A, B) = H(A) + H(B)\\).",
    "distractorExplanations": [
      "Đúng: Từ công thức tổng quát \\(H(A,B)=H(A)+H(B\\mid A)\\), khi hai nguồn độc lập thống kê ta có \\(H(B\\mid A)=H(B)\\), dẫn tới tính chất cộng tính \\(H(A,B)=H(A)+H(B)\\).",
      "Xác suất thì nhân nhau, còn Entropy (đo theo logarit) thì cộng nhau.",
      "Entropy đồng thời không bao giờ nhỏ hơn từng thành phần.",
      "Chỉ bằng max khi biến này là hàm tất định của biến kia, không phải khi độc lập."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tính chất Entropy",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: Trong mọi trường hợp \\(H(A, B) = H(A) + H(B \\mid A)\\); khi A và B độc lập thì \\(H(B \\mid A) = H(B)\\), nên \\(H(A, B) = H(A) + H(B)\\).",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 29,
    "stableId": "cslttt-q-0029",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Quy đổi lượng thông tin từ đơn vị bit sang nat và hartley: 1 bit tương đương với cặp giá trị nào?",
    "opts": [
      "≈ 0,6931 nat và \\(\\approx\\) 0,3010 hart",
      "≈ 1,4427 nat và \\(\\approx\\) 3,3219 hart",
      "≈ 0,3010 nat và \\(\\approx\\) 0,6931 hart",
      "≈ 2,3026 nat và \\(\\approx\\) 0,6931 hart"
    ],
    "ans": 0,
    "hint": "\\(I_nat = \\ln(2)\\cdot I_bit\\) và \\(I_hart = \\log_{10}(2)\\cdot I_bit\\).",
    "underlyingConcept": "Hệ số chuyển đổi đơn vị thông tin.",
    "exp": "Từ đẳng thức biến cố \\(p = 1/2\\): \\(I = 1\\) \\(bit = -\\ln(1/2)\\) = \\(\\ln(2) \\approx 0,6931\\) \\(nat = -\\log_{10}(1/2)\\) = \\(\\log_{10}(2) \\approx 0,3010\\) hart.",
    "distractorExplanations": [
      "Đúng: Vì \\(1\\text{ bit}\\) ứng với \\(p=1/2\\), đổi sang logarit cơ số \\(e\\) cho \\(-\\ln(1/2) = \\ln 2 \\approx 0,6931\\text{ nat}\\) và sang cơ số \\(10\\) cho \\(-\\log_{10}(1/2) = \\log_{10} 2 \\approx 0,3010\\text{ hart}\\).",
      "Đây là số bit trong 1 nat (1/ln \\(2 \\approx 1,4427\\)) và 1 hart (1/log₁₀ \\(2 \\approx 3,3219\\)) — bị đảo ngược.",
      "Đảo nhầm giá trị của nat và hart với nhau.",
      "\\(2,3026 = \\ln 10\\) là hệ số đổi từ \\(1\\text{ hartley}\\) sang \\(\\text{nat}\\), còn \\(0,6931\\) lại là số \\(\\text{nat}\\) trong \\(1\\text{ bit}\\); cặp này bị ghép chéo đơn vị."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Đơn vị đo thông tin",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Tự tin (lượng thông tin riêng) của sự kiện \\(a_i\\) tỷ lệ nghịch với xác suất xuất hiện theo hàm logarit âm: tin càng hiếm gặp (\\(p\\) càng nhỏ), khi xảy ra sẽ mang càng nhiều bất ngờ (tự tin càng lớn). Khi biến cố chắc chắn xảy ra (\\(p=1\\)), nó không còn bất định nên tự tin bằng \\(0\\). Cụ thể trong bài toán này: Từ đẳng thức biến cố \\(p = 1/2\\): \\(I = 1\\) \\(bit = -\\ln(1/2)\\) = \\(\\ln(2) \\approx 0,6931\\) \\(nat = -\\log_{10}(1/2)\\) = \\(\\log_{10}(2) \\approx 0,3010\\) hart.",
      "formulaLatex": "\\[I(a_i) = -\\log_b p(a_i) = \\log_b\\frac{1}{p(a_i)}, \\qquad 1\\text{ bit} = \\ln(2)\\text{ nat} \\approx 0,6931\\text{ nat} \\approx 0,3010\\text{ hart}\\]",
      "comparison": "Chọn cơ số \\(b\\) quyết định đơn vị: \\(b=2\\) cho bit (dùng phổ biến nhất); \\(b=e\\) (\\(\\ln\\)) cho nat; \\(b=10\\) (\\(\\log_{10}\\)) cho hartley/dit. Cẩn thận đừng nhầm \\(1\\text{ bit} = 0,6931\\text{ nat}\\) với \\(1\\text{ nat} = 1,4427\\text{ bit}\\). Với bản tin Hartley gồm \\(n\\) ký hiệu độc lập đồng xác suất từ bộ \\(m\\) ký hiệu: \\(I = n\\log_2(m)\\).",
      "example": "Nếu \\(p(a_1) = 1/16\\) thì \\(I = -\\log_2(2^{-4}) = 4\\) bit. Quy đổi sang nat: \\(4 \\times \\ln 2 \\approx 2,773\\) nat; sang hartley: \\(4 \\times \\log_{10} 2 \\approx 1,204\\) hart.",
      "takeaway": "Cơ số logarit xác định đơn vị: \\(\\log_2 \\to\\) bit; \\(\\ln \\to\\) nat; \\(\\log_{10} \\to\\) hartley. Với \\(p=1\\) thì \\(I=0\\)."
    }
  },
  {
    "id": 30,
    "stableId": "cslttt-q-0030",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nguồn 6 tin có xác suất (1/2, 1/4, 1/16, 1/16, 1/16, 1/16). Entropy \\(H(A)\\) bằng bao nhiêu bit/tin?",
    "opts": [
      "2 bit/tin",
      "2,50 bit/tin",
      "3,00 bit/tin",
      "1,75 bit/tin"
    ],
    "ans": 0,
    "hint": "0,5×1 + 0,25×2 + 4×(1/16)×4.",
    "underlyingConcept": "Tính nhanh Entropy nguồn 6 tin lũy thừa âm của 2.",
    "exp": "\\(H(A) = 0,5(1) + 0,25(2) + 4\\times (1/16)\\)(4) = 0,5 + 0,5 + \\(1,0 = 2\\) bit/tin.",
    "distractorExplanations": [
      "Đúng: Cộng tích từng xác suất với tự tin tương ứng: \\(0,5\\cdot 1 + 0,25\\cdot 2 + 4\\cdot(1/16)\\cdot 4 = 0,5 + 0,5 + 1,0 = 2\\text{ bit/tin}\\).",
      "\\(2,50\\text{ bit/tin}\\) là sai số khi gán nhầm tự tin của \\(1/16\\) thành \\(5\\) hoặc \\(6\\text{ bit}\\) (thực tế \\(-\\log_2(1/16)=4\\text{ bit}\\)).",
      "3,00 là \\(\\log_2(8)\\), lớn hơn cả \\(H_{\\\\max} = \\log_2(6)\\) \\(\\approx\\) 2,585.",
      "1,75 thiếu phần đóng góp của các tin 1/16."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0018",
        "location": "Bài tập & gợi ý giải LTTT · Chương 2",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(H(A) = 0,5(1) + 0,25(2) + 4\\times (1/16)\\)(4) = 0,5 + 0,5 + \\(1,0 = 2\\) bit/tin.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 31,
    "stableId": "cslttt-q-0031",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Tự tin riêng \\(I(a_{i}) = -\\log_2 p(a_{i}) nh\\)ận giá trị bằng 0 trong trường hợp nào?",
    "opts": [
      "Khi sự kiện aᵢ chắc chắn xảy ra với \\(p(a_{i}) = 1\\)",
      "Khi nguồn gồm 2 tin đồng xác suất 0,5",
      "Khi xác suất tin tiến về 0",
      "Khi đơn vị chuyển từ bit sang nat"
    ],
    "ans": 0,
    "hint": "Điều gì không có chút bất ngờ nào thì không mang thông tin mới.",
    "underlyingConcept": "Giá trị biên của tự tin riêng.",
    "exp": "Với \\(p = 1\\): −\\(\\log(1) = 0\\) ở mọi cơ số logarit. Sự kiện hiển nhiên chắc chắn xảy ra không mang thông tin nào.",
    "distractorExplanations": [
      "Đúng: Khi \\(p(a_i)=1\\), biến cố chắc chắn xảy ra và không mang bất ngờ nào nên \\(I(a_i) = -\\log_2(1) = 0\\text{ bit}\\).",
      "Khi \\(p = 0,5\\), biến cố có 2 khả năng ngang nhau nên mang đúng \\(I = -\\log_2(0,5) = 1\\text{ bit}\\).",
      "Khi xác suất \\(p \\to 0^+\\), biến cố càng cực hiếm nên lượng thông tin tiến về vô cùng dương (\\(I \\to +\\infty\\)), hoàn toàn không bằng \\(0\\).",
      "Việc đổi cơ số logarit chỉ nhân tự tin với một hằng số tỷ lệ dương; tại \\(p = 1\\), \\(\\ln(1) = \\log_{10}(1) = \\log_2(1) = 0\\) nên giá trị vẫn luôn bằng \\(0\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tính chất tự tin",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Tự tin (lượng thông tin riêng) của sự kiện \\(a_i\\) tỷ lệ nghịch với xác suất xuất hiện theo hàm logarit âm: tin càng hiếm gặp (\\(p\\) càng nhỏ), khi xảy ra sẽ mang càng nhiều bất ngờ (tự tin càng lớn). Khi biến cố chắc chắn xảy ra (\\(p=1\\)), nó không còn bất định nên tự tin bằng \\(0\\). Cụ thể trong bài toán này: Với \\(p = 1\\): −\\(\\log(1) = 0\\) ở mọi cơ số logarit. Sự kiện hiển nhiên chắc chắn xảy ra không mang thông tin nào.",
      "formulaLatex": "\\[I(a_i) = -\\log_b p(a_i) = \\log_b\\frac{1}{p(a_i)}, \\qquad 1\\text{ bit} = \\ln(2)\\text{ nat} \\approx 0,6931\\text{ nat} \\approx 0,3010\\text{ hart}\\]",
      "comparison": "Chọn cơ số \\(b\\) quyết định đơn vị: \\(b=2\\) cho bit (dùng phổ biến nhất); \\(b=e\\) (\\(\\ln\\)) cho nat; \\(b=10\\) (\\(\\log_{10}\\)) cho hartley/dit. Cẩn thận đừng nhầm \\(1\\text{ bit} = 0,6931\\text{ nat}\\) với \\(1\\text{ nat} = 1,4427\\text{ bit}\\). Với bản tin Hartley gồm \\(n\\) ký hiệu độc lập đồng xác suất từ bộ \\(m\\) ký hiệu: \\(I = n\\log_2(m)\\).",
      "example": "Nếu \\(p(a_1) = 1/16\\) thì \\(I = -\\log_2(2^{-4}) = 4\\) bit. Quy đổi sang nat: \\(4 \\times \\ln 2 \\approx 2,773\\) nat; sang hartley: \\(4 \\times \\log_{10} 2 \\approx 1,204\\) hart.",
      "takeaway": "Cơ số logarit xác định đơn vị: \\(\\log_2 \\to\\) bit; \\(\\ln \\to\\) nat; \\(\\log_{10} \\to\\) hartley. Với \\(p=1\\) thì \\(I=0\\)."
    }
  },
  {
    "id": 32,
    "stableId": "cslttt-q-0032",
    "ch": "C2",
    "unitId": "lu-cslttt-02",
    "cloEntryId": "BP-C2-LO12",
    "cloCode": "LO-1.2",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một nguồn rời rạc gồm \\(s = 16\\) tin phát với tốc độ 1000 tin/giây và hệ số nén thống kê \\(\\mu = H(A)\\)/\\(H_{\\\\max} = 0,75\\). Tốc độ lập tin của nguồn là bao nhiêu?",
    "opts": [
      "3000 bit/s",
      "4000 bit/s",
      "16000 bit/s",
      "750 bit/s"
    ],
    "ans": 0,
    "hint": "\\(H_{\\\\max} = \\log_2(16)\\) = 4 bit/tin ⇒ \\(H(A) = 0,75 \\times 4\\) = 3 bit/tin.",
    "underlyingConcept": "Liên hệ \\(\\mu\\), \\(H(A)\\), \\(H_{\\\\max}\\) và tốc độ nguồn \\(V_A\\).",
    "exp": "\\(H_{\\\\max} = \\log_2(16)\\) = 4 bit/tin ⇒ \\(H(A) = 0,75 \\times 4\\) = 3 bit/tin ⇒ \\(V_A = 3 \\times 1000\\) = 3000 bit/s.",
    "distractorExplanations": [
      "Đúng: Ta có \\(H_{\\max}=\\log_2(16)=4\\text{ bit/tin}\\), suy ra \\(H(A)=\\mu H_{\\max}=0,75\\times 4 = 3\\text{ bit/tin}\\) và tốc độ sinh tin \\(V_A = 3\\times 1000 = 3000\\text{ bit/s}\\).",
      "4000 bit/s là tốc độ cực đại khi \\(\\mu = 1\\) (đồng xác suất).",
      "Nhầm lấy \\(s = 16\\) thay vì \\(\\log_2(16) = 4\\).",
      "Quên nhân với \\(H_{\\\\max} = 4\\) bit/tin."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tốc độ nguồn",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Entropy \\(H(A)\\) là kỳ vọng toán học của tự tin trên toàn nguồn tin — đo độ bất định trung bình trước khi quan sát tin, đồng thời là cận dưới lý thuyết của độ dài nén tin không mất mát. Entropy đạt cực đại \\(H_{\\max} = \\log_2(s)\\) khi và chỉ khi \\(s\\) tin đồng xác suất \\(1/s\\). Cụ thể trong bài toán này: \\(H_{\\\\max} = \\log_2(16)\\) = 4 bit/tin ⇒ \\(H(A) = 0,75 \\times 4\\) = 3 bit/tin ⇒ \\(V_A = 3 \\times 1000\\) = 3000 bit/s.",
      "formulaLatex": "\\[H(A) = -\\sum_{i=1}^{s} p(a_i)\\log_2 p(a_i), \\qquad \\mu = \\frac{H(A)}{H_{\\max}}, \\qquad R_n = 1 - \\mu, \\qquad V_A = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]",
      "comparison": "Phân biệt ba đại lượng rất dễ bị hỏi tráo nhau: Độ dư TUYỆT ĐỐI \\(\\Delta H = H_{\\max} - H(A)\\) (bit/tin); Hệ số sử dụng thông tin \\(\\mu = H(A)/H_{\\max}\\); và Độ dư TƯƠNG ĐỐI \\(R_n = 1 - \\mu = (H_{\\max}-H(A))/H_{\\max}\\). Nếu hai nguồn \\(A, B\\) độc lập thống kê thì \\(H(A,B) = H(A) + H(B)\\) (cộng tính).",
      "example": "Với \\(p=(1/2, 1/4, 1/8, 1/8)\\): \\(H(A)=1,75\\) bit/tin, \\(H_{\\max}=\\log_2 4 = 2\\), suy ra hệ số \\(\\mu = 0,875\\) còn độ dư \\(R_n = 1 - 0,875 = 0,125\\) (12,5%).",
      "takeaway": "Cực đại \\(H_{\\max}=\\log_2 s\\) tại phân bố đều (\\(R_n=0\\)); \\(R_n = 1 - H(A)/H_{\\max}\\); tốc độ lập tin \\(V_A = H(A)\\cdot(\\text{số tin/s})\\)."
    }
  },
  {
    "id": 33,
    "stableId": "cslttt-q-0033",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho kênh DMC 2 đầu vào–2 đầu ra với \\(p(a_{1}) = 0,6\\); \\(p(a_{2}) = 0,4\\); ma trận chuyển \\(p(b_{1} \\mid a_{1}) = 0,8\\); \\(p(b_{2} \\mid a_{1}) = 0,2\\); \\(p(b_{1} \\mid a_{2}) = 0,1\\); \\(p(b_{2} \\mid a_{2}) = 0,9\\). Tính lượng thông tin tương hỗ trung bình \\(I(A; B)\\) qua kênh.",
    "opts": [
      "0,3781 bit/tin",
      "0,971 bit/tin",
      "0,6208 bit/tin",
      "0,5000 bit/tin"
    ],
    "ans": 0,
    "hint": "Tính \\(p(b_{1}) = 0,52\\); \\(p(b_{2}) = 0,48\\) ⇒ \\(H(B)\\); rồi trừ \\(H(B \\mid A) = 0,6\\cdot H(0,8) + 0,4\\cdot H(0,1)\\).",
    "underlyingConcept": "Tính \\(I(A; B)\\) kênh DMC bất đối xứng.",
    "exp": "\\(p(b_{1})=0,52\\), \\(p(b_{2})=0,48\\) ⇒ \\(H(B)=0,9988\\); \\(H(B \\mid A)=0,6208\\) ⇒ \\(I(A;B) = H(B) - H(B \\mid A)\\) = 0,3781 bit/tin.",
    "distractorExplanations": [
      "Đúng: Tính xác suất biên đầu ra \\(p(b_1)=0,6\\cdot 0,8+0,4\\cdot 0,1=0,52\\) và \\(p(b_2)=0,48 \\Rightarrow H(B)\\approx 0,9988\\text{ bit}\\); cộng với \\(H(B\\mid A)=0,6 H(0,8)+0,4 H(0,9)\\approx 0,6208\\text{ bit}\\), suy ra \\(I(A;B)=H(B)-H(B\\mid A)=0,3781\\text{ bit/tin}\\).",
      "\\(0,971\\text{ bit/tin}\\) mới là Entropy nguồn đầu vào \\(H(A)=H(0,6)\\), chưa trừ đi lượng thông tin tổn thất \\(H(A\\mid B)\\) do kênh nhiễu gây ra.",
      "\\(0,6208\\text{ bit/tin}\\) là Entropy nhiễu kênh \\(H(B\\mid A)\\), tức phần bất định phát sinh trên đường truyền chứ không phải lượng tin hữu ích thu được \\(I(A;B)\\).",
      "\\(0,5000\\text{ bit/tin}\\) chỉ là ước lượng cảm tính không dựa trên công thức xác suất biên và entropy điều kiện của ma trận DMC."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Kênh DMC",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(p(b_{1})=0,52\\), \\(p(b_{2})=0,48\\) ⇒ \\(H(B)=0,9988\\); \\(H(B \\mid A)=0,6208\\) ⇒ \\(I(A;B) = H(B) - H(B \\mid A)\\) = 0,3781 bit/tin.",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 34,
    "stableId": "cslttt-q-0034",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho kênh DMC 3×3 có \\(p(A)\\) = (0,5; 0,3; 0,2) và ma trận chuyển \\(P(B \\mid A)\\) với các hàng: a₁→(0,8; 0,1; 0,1), a₂→(0,2; 0,7; 0,1), a₃→(0,1; 0,2; 0,7). Tính Entropy tổn thất \\(H(A \\mid B)\\) và \\(I(A; B)\\).",
    "opts": [
      "\\(H(A \\mid B) \\approx 1,0149\\); \\(I(A; B) \\approx 0,4706\\) bit/tin",
      "\\(H(A \\mid B) \\approx 0,4706\\); \\(I(A; B) \\approx 1,0149\\) bit/tin",
      "\\(H(A \\mid B) \\approx 1,4855\\); \\(I(A; B) \\approx 0,1000\\) bit/tin",
      "\\(H(A \\mid B) \\approx 0,2500\\); \\(I(A; B) \\approx 1,2500\\) bit/tin"
    ],
    "ans": 0,
    "hint": "Tính bảng đồng thời \\(p(a_{i}, b_{j})\\), tính \\(H(B)\\) và \\(H(B \\mid A)\\) → \\(I(A; B) = H(B) - H(B \\mid A)\\) → \\(H(A \\mid B) = H(A) - I(A; B)\\).",
    "underlyingConcept": "Giải kênh DMC 3×3 (tương đương cấu trúc Đề mẫu Q5).",
    "exp": "\\(H(A)=1,4855\\), \\(H(B)=1,5099\\), \\(H(B \\mid A)=1,0394\\) ⇒ \\(I(A;B)=0,4706\\) ⇒ \\(H(A \\mid B) = H(A) - I(A;B)\\) = 1,0149 bit/tin.",
    "distractorExplanations": [
      "Đúng: Từ \\(p(A)\\) và \\(P(B\\mid A)\\) tính được \\(H(A)\\approx 1,4855\\), \\(H(B)\\approx 1,5099\\) và \\(H(B\\mid A)\\approx 1,0394\\text{ bit/tin}\\); suy ra \\(I(A;B)=H(B)-H(B\\mid A)\\approx 0,4706\\text{ bit/tin}\\) và \\(H(A\\mid B)=H(A)-I(A;B)\\approx 1,0149\\text{ bit/tin}\\).",
      "Cẩn thận đảo cặp giá trị: \\(0,4706\\) là lượng thông tin tương hỗ \\(I(A;B)\\) truyền qua được, còn phần bị nhiễu làm mất \\(H(A\\mid B)\\) lớn hơn là \\(1,0149\\text{ bit/tin}\\).",
      "\\(H(A) \\approx 1,4855 l\\)à Entropy đầu vào, không phải \\(H(A \\mid B)\\).",
      "Sai vì \\(H(A\\mid B)+I(A;B)\\) phải bằng đúng \\(H(A)\\approx 1,4855\\text{ bit/tin}\\), đồng thời cả hai thành phần phải được tính từng bước từ ma trận xác suất đồng thời \\(P(A,B)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Cấu trúc Câu 5",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(H(A)=1,4855\\), \\(H(B)=1,5099\\), \\(H(B \\mid A)=1,0394\\) ⇒ \\(I(A;B)=0,4706\\) ⇒ \\(H(A \\mid B) = H(A) - I(A;B)\\) = 1,0149 bit/tin.",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 35,
    "stableId": "cslttt-q-0035",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho kênh nhị phân đối xứng (BSC) có xác suất truyền đúng một dấu là 0,9 (xác suất lỗi bit \\(p = 0,1\\)) (Đề mẫu 801 Câu 18). Khả năng thông qua \\(C_s\\) của kênh gần nhất với giá trị nào?",
    "opts": [
      "0,531 bit/ký hiệu",
      "0,469 bit/ký hiệu",
      "0,900 bit/ký hiệu",
      "0,800 bit/ký hiệu"
    ],
    "ans": 0,
    "hint": "\\(C_BSC = 1\\) − \\(H(p) = 1 + 0,1\\cdot \\log_2(0,1) + 0,9\\cdot \\log_2(0,9)\\).",
    "underlyingConcept": "Dung lượng kênh nhị phân đối xứng BSC.",
    "exp": "\\(H(0,1) = -0,1 \\log_2(0,1) - 0,9 \\log_2(0,9)\\) \\(\\approx\\) 0,4690 ⇒ \\(C_s = 1 - 0,4690\\) \\(\\approx\\) 0,531 bit/ký hiệu.",
    "distractorExplanations": [
      "Đúng: Kênh BSC có xác suất lỗi bit \\(p = 1 - 0,9 = 0,1\\); entropy nhiễu \\(H(0,1) = -0,1\\log_2(0,1) - 0,9\\log_2(0,9) \\approx 0,4690\\), nên khả năng thông qua \\(C_s = 1 - H(0,1) \\approx 0,531\\text{ bit/ký hiệu}\\).",
      "0,469 là Entropy nhiễu kênh \\(H(0,1)\\), quên lấy 1 trừ đi!",
      "0,900 là xác suất truyền đúng chứ không phải khả năng thông qua.",
      "\\(0,800 = 1 - 2p\\) chỉ là phép trừ tuyến tính thô, không dùng đường cong Entropy \\(H(p)\\) của kênh nhị phân đối xứng."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 18",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: \\(H(0,1) = -0,1 \\log_2(0,1) - 0,9 \\log_2(0,9)\\) \\(\\approx\\) 0,4690 ⇒ \\(C_s = 1 - 0,4690\\) \\(\\approx\\) 0,531 bit/ký hiệu.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 36,
    "stableId": "cslttt-q-0036",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho \\(p(a_{1}) = 0,4\\); \\(p(a_{2}) = 0,6\\); ma trận chuyển \\(p(b_{1} \\mid a_{1}) = 0,85\\); \\(p(b_{2} \\mid a_{1}) = 0,15\\); \\(p(b_{1} \\mid a_{2}) = 0,1\\); \\(p(b_{2} \\mid a_{2}) = 0,9\\). Khi thu được b₁, xác suất hậu nghiệm \\(p(a_{1} \\mid b_{1})\\) và lượng tin CÓ ĐIỀU KIỆN \\(I(a_{1}/b_{1})\\) bằng bao nhiêu?",
    "opts": [
      "\\(p(a_{1} \\mid b_{1}) = 0,85\\); \\(I(a_{1}/b_{1}) \\approx 0,2345\\) bit",
      "\\(p(a_{1} \\mid b_{1}) = 0,4000\\); \\(I(a_{1}/b_{1}) \\approx 1,3219\\) bit",
      "\\(p(a_{1} \\mid b_{1}) = 0,3400\\); \\(I(a_{1}/b_{1}) \\approx 1,5564\\) bit",
      "\\(p(a_{1} \\mid b_{1}) = 0,85\\); \\(I(a_{1}/b_{1}) \\approx 1,0875\\) bit"
    ],
    "ans": 0,
    "hint": "Tính \\(p(b_{1}) = p(a_{1})p(b_{1} \\mid a_{1}) + p(a_{2})p(b_{1} \\mid a_{2})\\) = 0,4×0,85 + 0,6×\\(0,1 = 0,40\\); sau đó suy ra \\(p(a_{1} \\mid b_{1}) = 0,34 / 0,40\\) = 0,85 và \\(I(a_{1}/b_{1}) = -\\log_2 p(a_{1} \\mid b_{1})\\).",
    "underlyingConcept": "Tính xác suất hậu nghiệm Bayes và \\(I(a_{i}/b_{j}) = -\\log_2 p(a_{i} \\mid b_{j})\\).",
    "exp": "\\(p(a_{1},b_{1}) = 0,4\\times 0,85\\) = 0,34; \\(p(b_{1}) = 0,34 + 0,06\\) = 0,40 ⇒ \\(p(a_{1} \\mid b_{1}) = 0,34/0,40\\) = 0,85 ⇒ \\(I(a_{1}/b_{1}) = -\\log_2(0,85)\\) \\(\\approx\\) 0,2345 bit.",
    "distractorExplanations": [
      "Đúng: Áp dụng Bayes: \\(p(a_1,b_1) = 0,4\\times 0,85 = 0,34\\), \\(p(b_1) = 0,34 + 0,6\\times 0,1 = 0,40 \\Rightarrow p(a_1\\mid b_1) = 0,34/0,40 = 0,85\\); từ đó tự tin có điều kiện \\(I(a_1/b_1) = -\\log_2(0,85) \\approx 0,2345\\text{ bit}\\).",
      "\\(0,4000\\) là xác suất biên đầu ra \\(p(b_1)\\), còn \\(1,3219\\) mới là tự tin tiên nghiệm \\(I(a_1)=-\\log_2(0,4)\\), chưa sử dụng quy tắc Bayes.",
      "\\(0,3400\\) mới là xác suất đồng thời \\(p(a_1,b_1)\\), chưa chia cho \\(p(b_1)=0,40\\) để ra xác suất hậu nghiệm \\(p(a_1\\mid b_1)\\).",
      "\\(1,0875\\text{ bit}\\) là Lượng thông tin TƯƠNG HỖ riêng \\(I(a_1;b_1) = \\log_2[p(a_1\\mid b_1)/p(a_1)]\\), không phải tự tin có điều kiện \\(I(a_1/b_1) = -\\log_2 p(a_1\\mid b_1)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Cấu trúc Câu 19/21/26",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(p(a_{1},b_{1}) = 0,4\\times 0,85\\) = 0,34; \\(p(b_{1}) = 0,34 + 0,06\\) = 0,40 ⇒ \\(p(a_{1} \\mid b_{1}) = 0,34/0,40\\) = 0,85 ⇒ \\(I(a_{1}/b_{1}) = -\\log_2(0,85)\\) \\(\\approx\\) 0,2345 bit.",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 37,
    "stableId": "cslttt-q-0037",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho \\(p(a_{1}) = p(a_{2})\\) = 0,5; ma trận chuyển \\(p(b_{1} \\mid a_{1}) = 0,9\\); \\(p(b_{1} \\mid a_{2}) = 0,2\\). Tính lượng thông tin TƯƠNG HỖ riêng \\(I(a_{1}; b_{1}) = \\log_2[p(a_{1} \\mid b_{1})/p(a_{1})]\\).",
    "opts": [
      "0,7105 bit",
      "0,2895 bit",
      "0,9000 bit",
      "0,5000 bit"
    ],
    "ans": 0,
    "hint": "\\(p(b_{1}) = 0,5\\times 0,9 + 0,5\\times 0,2\\) = 0,55; \\(p(a_{1} \\mid b_{1}) = 0,45/0,55\\) \\(\\approx\\) 0,8182; \\(I(a_{1}; b_{1}) = \\log_2(0,8182 / 0,5)\\).",
    "underlyingConcept": "Phân biệt \\(I(a_{1}; b_{1})\\) (tương hỗ) với \\(I(a_{1}/b_{1})\\) (có điều kiện).",
    "exp": "\\(p(b_{1}) = 0,55\\) ⇒ \\(p(a_{1} \\mid b_{1}) = 0,45/0,55\\) = 9/11 ⇒ \\(I(a_{1}; b_{1}) = \\log_2\\)((9/11)/0,5) = \\(\\log_2(18/11) \\approx 0,7105\\) bit.",
    "distractorExplanations": [
      "Đúng: Tính \\(p(b_1)=0,5\\cdot 0,9 + 0,5\\cdot 0,2 = 0,55 \\Rightarrow p(a_1\\mid b_1)=0,45/0,55=9/11\\), suy ra \\(I(a_1;b_1) = \\log_2[(9/11)/0,5] = \\log_2(18/11) \\approx 0,7105\\text{ bit}\\).",
      "\\(0,2895\\text{ bit}\\) là giá trị của \\(I(a_1/b_1) = -\\log_2(9/11)\\), dễ nhầm nếu không chia tỷ lệ hậu nghiệm cho tiên nghiệm \\(p(a_1)\\).",
      "\\(0,9000\\) là xác suất chuyển kênh thuận \\(p(b_1\\mid a_1)\\) cho sẵn ở đề bài, không phải thông tin tương hỗ.",
      "\\(0,5000\\) là xác suất tiên nghiệm \\(p(a_1)\\) trước khi truyền."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Thông tin tương hỗ từng cặp",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(p(b_{1}) = 0,55\\) ⇒ \\(p(a_{1} \\mid b_{1}) = 0,45/0,55\\) = 9/11 ⇒ \\(I(a_{1}; b_{1}) = \\log_2\\)((9/11)/0,5) = \\(\\log_2(18/11) \\approx 0,7105\\) bit.",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 38,
    "stableId": "cslttt-q-0038",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Hệ thức nào sau đây là ĐÚNG cho mọi kênh rời rạc không nhớ (DMC)?",
    "opts": [
      "\\(I(A; B) = H(A) - H(A \\mid B)\\) = \\(H(B)\\) − \\(H(B \\mid A) = H(A) + H(B) - H(A, B)\\)",
      "\\(I(A; B) = H(A) + H(A \\mid B)\\)",
      "\\(H(A, B) = H(A) - H(B \\mid A)\\)",
      "\\(H(A \\mid B)\\) luôn bằng \\(H(B \\mid A)\\) trên mọi kênh"
    ],
    "ans": 0,
    "hint": "Thông tin tương hỗ bằng Entropy gốc trừ Entropy còn thiếu sau khi quan sát đầu kia.",
    "underlyingConcept": "Quan hệ Entropy đồng thời, có điều kiện và thông tin tương hỗ.",
    "exp": "Biểu đồ Venn của Entropy cho biết \\(I(A; B) = H(A) - H(A \\mid B)\\) = \\(H(B)\\) − \\(H(B \\mid A)\\) và \\(H(A, B) = H(A) + H(B \\mid A)\\) = \\(H(B)\\) + \\(H(A \\mid B)\\).",
    "distractorExplanations": [
      "Đúng: Theo quan hệ biểu đồ Venn thông tin, \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A) = H(A)+H(B)-H(A,B)\\).",
      "Sai dấu: cộng \\(H(A \\mid B)\\) sẽ vượt quá \\(H(A)\\).",
      "\\(H(A, B) = H(A) + H(B \\mid A)\\), không phải phép trừ.",
      "\\(H(A \\mid B) = H(B \\mid A) ch\\)ỉ đúng khi \\(H(A) = H(B)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Quan hệ Entropy",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Biểu đồ Venn của Entropy cho biết \\(I(A; B) = H(A) - H(A \\mid B)\\) = \\(H(B)\\) − \\(H(B \\mid A)\\) và \\(H(A, B) = H(A) + H(B \\mid A)\\) = \\(H(B)\\) + \\(H(A \\mid B)\\).",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 39,
    "stableId": "cslttt-q-0039",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Khi một kênh nhị phân đối xứng hoàn toàn KHÔNG CÓ NHIỄU (xác suất truyền đú\\(ng = 1\\), \\(p = 0\\)), giá trị \\(H(B \\mid A)\\) và khả năng thông qua \\(C_s\\) lần lượt bằng:",
    "opts": [
      "\\(H(B \\mid A) = 0\\); \\(C_s = 1\\) bit/ký hiệu",
      "\\(H(B \\mid A) = 1\\); \\(C_s = 0\\) bit/ký hiệu",
      "\\(H(B \\mid A) = 0,5\\); \\(C_s = 0,5\\) bit/ký hiệu",
      "\\(H(B \\mid A) = 1\\); \\(C_s = 1\\) bit/ký hiệu"
    ],
    "ans": 0,
    "hint": "Không có nhiễu thì biết đầu vào A là biết chắc chắn 100% đầu ra B.",
    "underlyingConcept": "Kênh không nhiễu lý tưởng.",
    "exp": "Khi \\(p = 0\\): \\(H(0) = 0 n\\)ên \\(H(B \\mid A) = 0 v\\)à \\(C_s = 1 - 0\\) = 1 bit/ký hiệu.",
    "distractorExplanations": [
      "Đúng: Kênh không có lỗi (\\(p=0\\)) thì \\(H(0)=0\\) nên độ bất định nhiễu \\(H(B\\mid A)=0\\) và toàn bộ 1 bit phát đi truyền nguyên vẹn: \\(C_s = 1 - 0 = 1\\text{ bit/ký hiệu}\\).",
      "Đây là trường hợp kênh hoàn toàn mù \\(p = 0,5\\).",
      "Trên kênh BSC luôn phải thỏa mãn định luật bảo toàn \\(C_s + H(B\\mid A) = 1\\text{ bit/ký hiệu}\\) và \\(H(0) = 0\\), nên cặp giá trị \\(0,5; 0,5\\) không ứng với \\(p=0\\) (kể cả tại \\(p=0,5\\) cũng cho \\(H=1, C_s=0\\)).",
      "\\(H(B \\mid A)\\) và \\(C_s\\) không thể đồng thời bằng 1 trên kênh nhị phân vì \\(C_s\\) + \\(H(B \\mid A) = 1\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Kênh không nhiễu",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Khi \\(p = 0\\): \\(H(0) = 0 n\\)ên \\(H(B \\mid A) = 0 v\\)à \\(C_s = 1 - 0\\) = 1 bit/ký hiệu.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 40,
    "stableId": "cslttt-q-0040",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu kênh nhị phân đối xứng (BSC) có xác suất lật bit \\(p = 0,5 th\\)ì khả năng thông qua \\(C_s\\) bằng bao nhiêu?",
    "opts": [
      "0 bit/ký hiệu",
      "0,5 bit/ký hiệu",
      "1 bit/ký hiệu",
      "−1 bit/ký hiệu"
    ],
    "ans": 0,
    "hint": "\\(p = 0,5 ngh\\)ĩa là thu được `0` hay `1` hoàn toàn ngẫu nhiên bất kể phát gì.",
    "underlyingConcept": "Trường hợp suy biến \\(C_BSC = 0\\) tại \\(p = 0,5\\).",
    "exp": "\\(C_BSC = 1\\) − \\(H(0,5) = 1 - 1\\) = 0 bit/ký hiệu: đầu ra B độc lập thống kê với đầu vào A.",
    "distractorExplanations": [
      "Đúng: Khi \\(p=0,5\\), đầu ra nhận `0` hay `1` với xác suất \\(50\\%-50\\%\\) bất kể đầu vào là gì, nên \\(H(0,5)=1\\) và \\(C_{\\text{BSC}} = 1 - 1 = 0\\text{ bit/ký hiệu}\\).",
      "Lỗi phổ biến: lấy thẳng \\(1-p=0,5\\) thay vì \\(1-H(p)\\); với \\(p=0,5\\), độ bất định nhiễu đạt cực đại \\(1\\text{ bit}\\) làm mất sạch thông tin.",
      "1 bit/ký hiệu xảy ra khi \\(p = 0 ho\\)ặc \\(p = 1\\) (đảo toàn bộ nhưng vẫn khôi phục 100%).",
      "Dung lượng kênh không bao giờ âm."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · BSC p=0.5",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: \\(C_BSC = 1\\) − \\(H(0,5) = 1 - 1\\) = 0 bit/ký hiệu: đầu ra B độc lập thống kê với đầu vào A.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 41,
    "stableId": "cslttt-q-0041",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một kênh BSC truyền với tốc độ ký hiệu \\(n_{0} = 10\\).000 ký hiệu/giây và xác suất sai bit \\(p = 0,01\\) (đúng 0,99). Dung lượng kênh theo bit/giây xấp xỉ bằng:",
    "opts": [
      "9192 bps",
      "9900 bps",
      "808 bps",
      "10000 bps"
    ],
    "ans": 0,
    "hint": "Tính \\(C_s = 1 - H(0,01)\\) \\(\\approx\\) 0,9192 bit/ký hiệu rồi nhân với 10.000.",
    "underlyingConcept": "Tính tốc độ thông qua cực đại \\(C = n_{0} \\cdot C_s\\) [bps].",
    "exp": "\\(H(0,01) \\approx 0,0808\\) ⇒ \\(C_s \\approx 0,9192\\) bit/ký hiệu ⇒ \\(C = 10\\).000 × \\(0,9192 \\approx 9192\\) bps.",
    "distractorExplanations": [
      "Đúng: Với \\(p=0,01\\), \\(H(0,01)\\approx 0,0808\\text{ bit/ký hiệu}\\), nên khả năng thông qua mỗi dấu là \\(C_s \\approx 0,9192\\), nhân với \\(10.000\\text{ ký hiệu/s}\\) ra \\(C \\approx 9192\\text{ bps}\\).",
      "Sai vì bỏ qua hàm Entropy \\(H(p)\\) mà nhân thẳng xác suất truyền đúng \\(0,99 \\times 10.000 = 9900\\text{ bps}\\).",
      "808 bps là lượng tốc độ bị tổn thất n₀·\\(H(0,01)\\).",
      "10.000 bps là tốc độ truyền thô khi kênh không nhiễu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0007",
        "location": "giai-bt-on-tap-lttt.pdf · Bài tập kênh BSC",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: \\(H(0,01) \\approx 0,0808\\) ⇒ \\(C_s \\approx 0,9192\\) bit/ký hiệu ⇒ \\(C = 10\\).000 × \\(0,9192 \\approx 9192\\) bps.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 42,
    "stableId": "cslttt-q-0042",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho \\(p(a_{1}) = 0,3\\); \\(p(a_{2}) = 0,7\\); xác suất chuyển \\(p(b_{1} \\mid a_{1}) = 0,9 v\\)à \\(p(b_{1} \\mid a_{2}) = 0,2\\). Xác suất biên đầu ra thu được b₁ là bao nhiêu?",
    "opts": [
      "0,41",
      "0,55",
      "0,27",
      "0,14"
    ],
    "ans": 0,
    "hint": "\\(p(b_{1}) = p(a_{1})p(b_{1} \\mid a_{1}) + p(a_{2})p(b_{1} \\mid a_{2})\\).",
    "underlyingConcept": "Công thức xác suất đầy đủ trên kênh DMC.",
    "exp": "\\(p(b_{1}) = 0,3\\times 0,9 + 0,7\\times 0,2\\) = 0,27 + \\(0,14 = 0,41\\).",
    "distractorExplanations": [
      "Đúng: Theo công thức xác suất đầy đủ, \\(p(b_1) = p(a_1)p(b_1\\mid a_1) + p(a_2)p(b_1\\mid a_2) = 0,3\\times 0,9 + 0,7\\times 0,2 = 0,27 + 0,14 = 0,41\\).",
      "0,55 chỉ đúng khi đầu vào đều 0,5/0,5.",
      "0,27 mới chỉ là số hạng \\(p(a_{1}, b_{1})\\).",
      "0,14 mới chỉ là số hạng \\(p(a_{2}, b_{1})\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Xác suất biên p(bⱼ)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(p(b_{1}) = 0,3\\times 0,9 + 0,7\\times 0,2\\) = 0,27 + \\(0,14 = 0,41\\).",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 43,
    "stableId": "cslttt-q-0043",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu mọi hàng của ma trận chuyển kênh \\(P(B \\mid A)\\) chỉ gồm một số `1` và các số `0` nằm ở các cột khác nhau (kênh tất định ánh xạ 1–1), khi đó \\(H(A, B)\\) bằng đại lượng nào?",
    "opts": [
      "\\(H(A, B) = H(A)\\) = \\(H(B)\\)",
      "\\(H(A, B) = 2\\cdot H(A)\\)",
      "\\(H(A, B) = 0\\)",
      "\\(H(A, B) = H(A) + \\log_2(t)\\)"
    ],
    "ans": 0,
    "hint": "\\(H(B \\mid A) = 0 v\\)à \\(H(A \\mid B) = 0\\); thay vào \\(H(A, B) = H(A) + H(B \\mid A)\\).",
    "underlyingConcept": "Kênh không nhiễu 1–1.",
    "exp": "Trên kênh tất định 1–1, \\(H(B \\mid A) = 0 n\\)ên \\(H(A, B) = H(A) + 0\\) = \\(H(A) = H(B)\\) (xác nhận với solveDMC: 1).",
    "distractorExplanations": [
      "Đúng: Kênh tất định 1–1 không sinh bất kỳ sự mơ hồ nào ở đầu ra khi biết đầu vào (\\(H(B\\mid A)=0\\)) và cho phép ánh xạ ngược duy nhất (\\(H(A\\mid B)=0\\)), nên \\(H(A,B)=H(A)+0=H(A)=H(B)\\).",
      "2·\\(H(A)\\) chỉ đúng khi A và B hoàn toàn ĐỘC LẬP và cùng entropy.",
      "\\(H(A, B) = 0 ch\\)ỉ khi nguồn đầu vào hằng số.",
      "Phép cộng \\(\\log_2(t)\\) không đúng vì với kênh ánh xạ 1–1 đơn trị, phân bố của \\(B\\) chỉ là phép hoán vị vị trí của phân bố \\(A\\), giữ nguyên toàn bộ Entropy."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Quan hệ H(A,B)",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Trên kênh tất định 1–1, \\(H(B \\mid A) = 0 n\\)ên \\(H(A, B) = H(A) + 0\\) = \\(H(A) = H(B)\\) (xác nhận với solveDMC: 1).",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 44,
    "stableId": "cslttt-q-0044",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khả năng thông qua \\(C_s\\) của một kênh rời rạc tổng quát được định nghĩa là gì?",
    "opts": [
      "Giá trị cực đại của lượng thông tin tương hỗ trung bình \\(I(A; B)\\) theo mọi phân bố xác suất đầu vào \\(p(A)\\) hợp lệ",
      "Giá trị nhỏ nhất của Entropy đầu ra \\(H(B)\\)",
      "Tổng xác suất các phần tử trên đường chéo chính của ma trận chuyển kênh",
      "Tỷ số giữa số ký hiệu đầu ra và số ký hiệu đầu vào"
    ],
    "ans": 0,
    "hint": "\\(C_s = max_{p(a_{i})\\)} \\(I(A; B)\\).",
    "underlyingConcept": "Định nghĩa Dung lượng kênh rời rạc \\(C_s\\).",
    "exp": "Khả năng thông qua của kênh là cận trên cực đại \\(I(A; B)\\) đạt được khi tối ưu phân bố nguồn đầu vào \\(p(a_{i})\\) sao cho phù hợp với đặc tính kênh.",
    "distractorExplanations": [
      "Đúng: Theo định nghĩa của Shannon, khả năng thông qua \\(C_s\\) là cực đại của lượng tin tương hỗ trung bình \\(I(A;B)\\) lấy trên mọi phân bố xác suất đầu vào \\(p(A)\\) hợp lệ (với tổng xác suất bằng 1).",
      "Cực tiểu \\(H(B)\\) cho lượng tin truyền qua nhỏ nhất, không phải dung lượng.",
      "Tổng đường chéo phụ thuộc định dạng ma trận chứ không phải đại lượng thông tin.",
      "Số ký hiệu ra/vào không phản ánh độ nhiễu kênh."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Dung lượng kênh",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Khả năng thông qua của kênh là cận trên cực đại \\(I(A; B)\\) đạt được khi tối ưu phân bố nguồn đầu vào \\(p(a_{i})\\) sao cho phù hợp với đặc tính kênh.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 45,
    "stableId": "cslttt-q-0045",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho kênh xóa nhị phân (BEC) đầu vào đều \\(p(0)=p(1)\\)=0,5 với xác suất bị xóa (ra ký hiệu `?`) bằng \\(\\varepsilon = 0,2\\) (tức truyền đúng 0,8). Giá trị \\(I(A; B)\\) bằng bao nhiêu?",
    "opts": [
      "0,8 bit/ký hiệu",
      "0,2 bit/ký hiệu",
      "0,278 bit/ký hiệu",
      "1,0 bit/ký hiệu"
    ],
    "ans": 0,
    "hint": "Nếu thu được `0` hoặc `1` thì biết chắc 100% đầu vào; chỉ khi thu `?` (xác suất 0,2) mới mất 1 bit bất định ⇒ \\(H(A \\mid B) = 0,2\\).",
    "underlyingConcept": "Giải kênh xóa nhị phân BEC.",
    "exp": "Trong kênh xóa BEC xác suất xóa \\(\\varepsilon = 0,2\\): \\(H(A \\mid B) = \\varepsilon\\) = 0,2 ⇒ \\(I(A; B) = H(A) - H(A \\mid B)\\) = 1 − \\(0,2 = 0,8\\) bit/ký hiệu.",
    "distractorExplanations": [
      "Đúng: Trên kênh xóa nhị phân BEC với xác suất xóa \\(\\varepsilon = 0,2\\), khi thu được `?` ta mất toàn bộ bit đó (độ bất định \\(1\\text{ bit}\\)) còn khi thu được `0` hoặc `1` thì đúng tuyệt đối (bất định \\(0\\)), nên \\(H(A\\mid B)=\\varepsilon=0,2\\) và \\(I(A;B)=1-0,2=0,8\\text{ bit/ký hiệu}\\).",
      "0,2 là độ bất định tổn thất \\(H(A \\mid B)\\), không phải \\(I(A; B)\\).",
      "0,278 là dùng nhầm công thức BSC 1 − \\(H(0,2)\\) cho kênh xóa!",
      "\\(1,0\\text{ bit/ký hiệu}\\) chỉ đạt được khi kênh không xóa bit nào (\\(\\varepsilon = 0\\)), còn tại \\(\\varepsilon = 0,2\\) đã có 20% số ký hiệu bị xóa."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Kênh xóa",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Trong kênh xóa BEC xác suất xóa \\(\\varepsilon = 0,2\\): \\(H(A \\mid B) = \\varepsilon\\) = 0,2 ⇒ \\(I(A; B) = H(A) - H(A \\mid B)\\) = 1 − \\(0,2 = 0,8\\) bit/ký hiệu.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 46,
    "stableId": "cslttt-q-0046",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho kênh BSC có \\(p(a_{1}) = p(a_{2})\\) = 0,5 và \\(p(b_{1} \\mid a_{1}) = p(b_{2} \\mid a_{2})\\) = 0,9. Tính Entropy đồng thời \\(H(A, B)\\) của hệ thống.",
    "opts": [
      "1,469 bit/tin",
      "1,0000 bit/tin",
      "0,4690 bit/tin",
      "2,0000 bit/tin"
    ],
    "ans": 0,
    "hint": "\\(H(A, B) = H(A) + H(B \\mid A)\\) = 1 + \\(H(0,1)\\).",
    "underlyingConcept": "Tính \\(H(A, B)\\) trên kênh BSC.",
    "exp": "\\(H(A) = 1\\) bit; \\(H(B \\mid A) = H(0,1)\\) = 0,469 bit ⇒ \\(H(A, B) = 1 + 0,469\\) = 1,469 bit/tin.",
    "distractorExplanations": [
      "Đúng: Vì đầu vào đều nên \\(H(A)=1\\text{ bit}\\); cộng với entropy nhiễu của BSC sai suất \\(0,1\\) là \\(H(B\\mid A)=H(0,1)=0,469\\text{ bit}\\), thu được \\(H(A,B)=H(A)+H(B\\mid A)=1,469\\text{ bit/tin}\\).",
      "1,0000 chỉ là \\(H(A)\\) (hoặc \\(H(B)\\)).",
      "\\(0,4690\\) mới chỉ là Entropy điều kiện của nhiễu \\(H(B\\mid A)\\), thiếu Entropy nguồn \\(H(A)=1\\text{ bit}\\).",
      "2,0000 chỉ xảy ra khi \\(p = 0,5\\) (A và B độc lập)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 20",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: \\(H(A) = 1\\) bit; \\(H(B \\mid A) = H(0,1)\\) = 0,469 bit ⇒ \\(H(A, B) = 1 + 0,469\\) = 1,469 bit/tin.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 47,
    "stableId": "cslttt-q-0047",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Độ bất định tổn thất \\(H(A \\mid B)\\) trên một kênh rời rạc phản ánh đại lượng nào?",
    "opts": [
      "Lượng thông tin trung bình bị mất đi do nhiễu kênh (độ bất định còn lại về đầu vào A sau khi đã quan sát đầu ra B)",
      "Độ bất định của tín hiệu đầu vào trước khi đưa lên kênh",
      "Thông tin hữu ích thu được ở máy thu sau khi loại bỏ nhiễu",
      "Tốc độ phát ký hiệu cực đại của nguồn tin"
    ],
    "ans": 0,
    "hint": "\\(I(A; B) = H(A) - H(A \\mid B)\\): phần trừ đi chính là lượng bị mất mát/tổn thất.",
    "underlyingConcept": "Ý nghĩa vật lý của \\(H(A \\mid B)\\) vs \\(H(B \\mid A)\\).",
    "exp": "\\(H(A \\mid B)\\) gọi là entropy tổn thất (equivocation) — đo độ bất định còn sót lại về tin phát A sau khi đã biết tin thu B. Khi kênh không nhiễu ánh xạ 1–1 thì \\(H(A \\mid B) = 0\\).",
    "distractorExplanations": [
      "Đúng: \\(H(A\\mid B)\\) được gọi là độ bất định tổn thất (equivocation), đo độ mơ hồ còn lại về tin phát \\(A\\) sau khi máy thu đã quan sát \\(B\\); kênh hoàn hảo 1–1 thì \\(H(A\\mid B)=0\\).",
      "Độ bất định trước khi truyền là \\(H(A)\\).",
      "Thông tin thu được là \\(I(A; B)\\).",
      "Sai vì \\(H(A\\mid B)\\) là đại lượng thông tin trung bình trên mỗi tin (bit/tin), không phản ánh tốc độ phát hay tốc độ truyền nếu chưa gắn với khoảng thời gian mỗi ký hiệu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Trang 26",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: \\(H(A \\mid B)\\) gọi là entropy tổn thất (equivocation) — đo độ bất định còn sót lại về tin phát A sau khi đã biết tin thu B. Khi kênh không nhiễu ánh xạ 1–1 thì \\(H(A \\mid B) = 0\\).",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 48,
    "stableId": "cslttt-q-0048",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho \\(p(a_{1}) = 0,25\\); \\(p(a_{2}) = 0,75\\); ma trận chuyển \\(p(b_{1} \\mid a_{1}) = 0,8\\); \\(p(b_{1} \\mid a_{2}) = 0,4\\). Tính xác suất hậu nghiệm \\(p(a_{2} \\mid b_{1})\\).",
    "opts": [
      "0,6 (3/5)",
      "0,4000 (2/5)",
      "0,7500 (3/4)",
      "0,3000"
    ],
    "ans": 0,
    "hint": "\\(p(b_{1}) = 0,25\\times 0,8 + 0,75\\times 0,4\\) = 0,50; \\(p(a_{2}, b_{1}) = 0,75\\times 0,4\\) = 0,30.",
    "underlyingConcept": "Tính xác suất hậu nghiệm Bayes \\(p(a_{2} \\mid b_{1})\\).",
    "exp": "\\(p(a_{1}, b_{1}) = 0,20\\); \\(p(a_{2}, b_{1}) = 0,30\\) ⇒ \\(p(b_{1}) = 0,50\\) ⇒ \\(p(a_{2} \\mid b_{1}) = 0,30 / 0,50\\) = 0,6.",
    "distractorExplanations": [
      "Đúng: Theo Bayes, \\(p(a_1,b_1)=0,25\\cdot 0,8=0,20\\) và \\(p(a_2,b_1)=0,75\\cdot 0,4=0,30 \\Rightarrow p(b_1)=0,50\\), do đó \\(p(a_2\\mid b_1) = 0,30 / 0,50 = 0,6\\).",
      "\\(0,4000\\) là xác suất hậu nghiệm của tin kia \\(p(a_1\\mid b_1) = 0,20/0,50\\) (cũng tình cờ bằng \\(p(b_1\\mid a_2)\\)), không phải \\(p(a_2\\mid b_1)\\).",
      "0,7500 là \\(p(a_{2})\\) tiên nghiệm.",
      "0,3000 là \\(p(a_{2}, b_{1})\\), chưa chia cho \\(p(b_{1}) = 0,50\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Bayes trên kênh",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(p(a_{1}, b_{1}) = 0,20\\); \\(p(a_{2}, b_{1}) = 0,30\\) ⇒ \\(p(b_{1}) = 0,50\\) ⇒ \\(p(a_{2} \\mid b_{1}) = 0,30 / 0,50\\) = 0,6.",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 49,
    "stableId": "cslttt-q-0049",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho kênh 2×2 có cả hai hàng ma trận chuyển đều giống hệt nhau: \\(P(B \\mid A)\\) = [[0,7; 0,3], [0,7; 0,3]]. Không cần biết \\(p(A)\\), lượng thông tin tương hỗ \\(I(A; B)\\) chắc chắn bằng:",
    "opts": [
      "0 bit/tin",
      "1 bit/tin",
      "0,8813 bit/tin",
      "0,1187 bit/tin"
    ],
    "ans": 0,
    "hint": "Hai hàng giống nhau nghĩa là phân bố đầu ra không phụ thuộc gì vào tin đã phát ở đầu vào!",
    "underlyingConcept": "Nhận diện kênh độc lập (zero-capacity channel).",
    "exp": "Khi mọi hàng của \\(P(B \\mid A)\\) bằng nhau, \\(p(b_{j} \\mid a_{i}) = p(b_{j})\\) ∀i ⇒ B độc lập thống kê hoàn toàn với A ⇒ \\(H(B \\mid A) = H(B)\\) ⇒ \\(I(A; B) = 0\\).",
    "distractorExplanations": [
      "Đúng: Vì mọi hàng của ma trận chuyển đều bằng \\([0,7; 0,3]\\), xác suất ra `b₁` luôn là \\(0,7\\) bất kể phát `a₁` hay `a₂`; đầu ra độc lập hoàn toàn với đầu vào nên \\(H(B\\mid A)=H(B)\\) và \\(I(A;B)=0\\).",
      "1 bit là \\(H(A)\\) nếu đầu vào đều, không phải lượng tin truyền qua kênh.",
      "\\(0,8813\\text{ bit/tin}\\) là giá trị \\(H(0,7) = H(B) = H(B\\mid A)\\); lấy hiệu hai đại lượng này bằng \\(0\\).",
      "\\(0,1187 = 1 - H(0,7)\\) sai vì kênh này không phải BSC (hàng 2 không phải [0,3; 0,7])."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tính chất I(A;B)=0",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Khi mọi hàng của \\(P(B \\mid A)\\) bằng nhau, \\(p(b_{j} \\mid a_{i}) = p(b_{j})\\) ∀i ⇒ B độc lập thống kê hoàn toàn với A ⇒ \\(H(B \\mid A) = H(B)\\) ⇒ \\(I(A; B) = 0\\).",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 50,
    "stableId": "cslttt-q-0050",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Tính đối xứng của lượng thông tin tương hỗ được phát biểu bởi đẳng thức nào sau đây?",
    "opts": [
      "\\(I(A; B) = I(B; A) v\\)à \\(I(A; B) \\ge 0\\)",
      "\\(I(A; B) = -I(B; A)\\)",
      "\\(H(A \\mid B) = H(B \\mid A) lu\\)ôn đúng",
      "\\(I(a_{i}/b_{j}) = I(b_{j}/a_{i}) lu\\)ôn đúng với mọi cặp (i, j)"
    ],
    "ans": 0,
    "hint": "Xem biểu thức đối xứng \\(I(A;B)\\) = ∑∑ \\(p(a_{i},b_{j})\\) log[\\(p(a_{i},b_{j})\\)/(\\(p(a_{i})\\)\\(p(b_{j})\\))].",
    "underlyingConcept": "Tính đối xứng và không âm của \\(I(A; B)\\).",
    "exp": "Biểu thức \\(I(A; B)\\) hoàn toàn đối xứng theo A và B nên \\(I(A; B)\\) = \\(I(B; A) \\ge 0\\). Lưu ý \\(I(a_{i}; b_{j})\\) đối xứng nhưng \\(I(a_{i}/b_{j}) \\neq I(b_{j}/a_{i}) n\\)ói chung.",
    "distractorExplanations": [
      "Đúng: Trong biểu thức \\(I(A;B)=H(A)+H(B)-H(A,B)\\), vai trò \\(A\\) và \\(B\\) hoàn toàn đối xứng nên \\(I(A;B)=I(B;A)\\); hơn nữa do bất đẳng thức Log-sum ta luôn có \\(I(A;B) \\ge 0\\).",
      "Thông tin tương hỗ trung bình không âm và không đổi dấu khi hoán đổi A, B.",
      "\\(H(A \\mid B)\\) − \\(H(B \\mid A) = H(A) - H(B)\\), không bằng 0 nói chung.",
      "Lượng tin có điều kiện −log \\(p(a_{i} \\mid b_{j})\\) khác −log \\(p(b_{j} \\mid a_{i})\\) khi \\(p(a_{i}) \\neq p(b_{j})\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Tính chất I(A;B)",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Biểu thức \\(I(A; B)\\) hoàn toàn đối xứng theo A và B nên \\(I(A; B)\\) = \\(I(B; A) \\ge 0\\). Lưu ý \\(I(a_{i}; b_{j})\\) đối xứng nhưng \\(I(a_{i}/b_{j}) \\neq I(b_{j}/a_{i}) n\\)ói chung.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 51,
    "stableId": "cslttt-q-0051",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Kênh BSC có xác suất truyền đúng \\(p_{\\text{đúng}} = 0,8 v\\)à đầu vào \\(p(a_{1}) = p(a_{2})\\) = 0,5. Tính \\(H(A \\mid B)\\) và \\(I(A; B)\\).",
    "opts": [
      "\\(H(A \\mid B) \\approx 0,7219\\) bit; \\(I(A; B) \\approx 0,2781\\) bit",
      "\\(H(A \\mid B) = 0,2000\\) bit; \\(I(A; B) = 0,8000\\) bit",
      "\\(H(A \\mid B) = 0,8000\\) bit; \\(I(A; B) = 0,2000\\) bit",
      "\\(H(A \\mid B) = 0,5000\\) bit; \\(I(A; B) = 0,5000\\) bit"
    ],
    "ans": 0,
    "hint": "\\(H(0,2) = -0,8 \\log_2 0,8 - 0,2 \\log_2 0,2\\) \\(\\approx\\) 0,7219 bit.",
    "underlyingConcept": "Tính \\(H(A \\mid B)\\) và \\(I(A; B)\\) trên BSC \\(p=0,2\\).",
    "exp": "Vì \\(p(a_{1})=p(a_{2})\\)=0,5 nên \\(H(A \\mid B) = H(B \\mid A)\\) = \\(H(0,2) = 0,7219\\) bit ⇒ \\(I(A; B) = 1 - 0,7219\\) = 0,2781 bit.",
    "distractorExplanations": [
      "Đúng: Với BSC đối xứng và đầu vào đều \\(0,5/0,5\\), ta có \\(H(A\\mid B)=H(B\\mid A)=H(0,2)=0,7219\\text{ bit/tin}\\), suy ra \\(I(A;B)=1-0,7219=0,2781\\text{ bit/tin}\\).",
      "Nhầm lấy trực tiếp \\(p = 0,2 thay cho H(0,2)\\).",
      "Nhầm lấy 0,8 thay cho 1 − \\(H(0,2)\\).",
      "\\(0,5000\\) không đúng với công thức \\(H(p)\\) của kênh BSC tại \\(p = 0,2\\) (tại \\(p=0,2\\), \\(H(0,2)\\approx 0,7219\\), còn \\(H(p)=0,5\\) ứng với \\(p\\approx 0,11\\))."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · Kênh BSC",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Ở mức trung bình toàn bộ kênh DMC, lượng thông tin tương hỗ trung bình \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\) đo đúng phần thông tin thực sự truyền qua được nhiễu. Đây là đại lượng không âm và đối xứng (\\(I(A;B)=I(B;A)\\ge 0\\)). Khả năng thông qua \\(C_s = \\max_{p(A)} I(A;B)\\) là cực đại theo mọi phân bố đầu vào. Cụ thể trong bài toán này: Vì \\(p(a_{1})=p(a_{2})\\)=0,5 nên \\(H(A \\mid B) = H(B \\mid A)\\) = \\(H(0,2) = 0,7219\\) bit ⇒ \\(I(A; B) = 1 - 0,7219\\) = 0,2781 bit.",
      "formulaLatex": "\\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(A,B) \\ge 0\\]",
      "comparison": "\\(H(A\\mid B)\\) là Entropy TỔN THẤT (độ bất định về đầu vào sau khi thu được đầu ra), còn \\(H(B\\mid A)\\) là Entropy NHIỄU (độ bất định đầu ra do kênh gây ra). Kênh 1–1 không nhiễu: \\(H(B\\mid A)=0\\Rightarrow H(A,B)=H(A)=H(B)\\). Kênh mù các hàng giống nhau: \\(B\\) độc lập \\(A\\Rightarrow I(A;B)=0\\).",
      "example": "Trên kênh nhị phân đối xứng BSC sai suất \\(p\\): \\(H(B\\mid A)=H(p)\\), nên \\(C_{\\text{BSC}} = 1 - H(p)\\) bit/ký hiệu (tại \\(p=0,5\\) thì \\(C_{\\text{BSC}}=0\\)). Trên kênh xóa BEC xóa suất \\(\\varepsilon\\): \\(H(A\\mid B)=\\varepsilon\\) (hoàn toàn không sai hàm ý bit đã thu), nên \\(C_{\\text{BEC}} = 1 - \\varepsilon\\) (KHÔNG dùng \\(1 - H(\\varepsilon)\\)!).",
      "takeaway": "BSC: \\(C_s = 1 - H(p)\\); BEC: \\(C_s = 1 - \\varepsilon\\); Tốc độ bit cực đại \\(C = n_0 \\cdot C_s\\); \\(I(A;B) = H(A)-H(A\\mid B) = H(B)-H(B\\mid A)\\)."
    }
  },
  {
    "id": 52,
    "stableId": "cslttt-q-0052",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho \\(p(a_{1}) = 0,4\\); \\(p(a_{2}) = 0,6 v\\)à \\(p(b_{1} \\mid a_{1}) = 0,9\\); \\(p(b_{1} \\mid a_{2}) = 0,2\\). Tính Entropy nhiễu kênh \\(H(B \\mid A)\\).",
    "opts": [
      "0,6208 bit",
      "0,6490 bit",
      "0,9988 bit",
      "0,4690 bit"
    ],
    "ans": 0,
    "hint": "\\(H(B \\mid A) = p(a_{1})\\cdot H(0,9) + p(a_{2})\\cdot H(0,2)\\).",
    "underlyingConcept": "Tính Entropy nhiễu kênh \\(H(B \\mid A)\\).",
    "exp": "\\(H(B \\mid A) = 0,4\\cdot H(0,9) + 0,6\\cdot H(0,2)\\) = 0,4×0,4690 + 0,6×\\(0,7219 = 0,6208\\) bit.",
    "distractorExplanations": [
      "Đúng: Tính trung bình có trọng số entropy từng hàng: \\(H(B\\mid A) = 0,4\\cdot H(0,9) + 0,6\\cdot H(0,2) = 0,4\\times 0,4690 + 0,6\\times 0,7219 = 0,6208\\text{ bit}\\).",
      "\\(0,6490\\) là kết quả sai trọng số hàng khi tính \\(H(B\\mid A)\\); cần nhân \\(p(a_1)=0,4\\) với \\(H(0,9)\\) và \\(p(a_2)=0,6\\) với \\(H(0,2)\\).",
      "\\(0,9988\\text{ bit}\\) là Entropy biên đầu ra \\(H(B)\\) (vì \\(p(b_1)=0,48\\)), chứ không phải Entropy nhiễu kênh \\(H(B\\mid A)\\).",
      "\\(0,4690\\text{ bit}\\) mới là entropy riêng của hàng đầu tiên \\(H(0,9)\\), chưa cộng phần đóng góp của hàng thứ hai \\(0,6\\cdot H(0,2)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0014",
        "location": "Chương 2.pdf · H(B|A)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trên kênh rời rạc có nhiễu (DMC), do tạp âm nên khi thu được ký hiệu \\(b_j\\) ta chưa chắc chắn 100% đầu phát đã gửi \\(a_i\\). Định lý Bayes cập nhật xác suất hậu nghiệm \\(p(a_i\\mid b_j) = p(a_i,b_j)/p(b_j)\\). Từ đó phân biệt hai khái niệm ở mức từng cặp sự kiện: tự tin có điều kiện \\(I(a_i/b_j)\\) và lượng thông tin tương hỗ \\(I(a_i;b_j)\\). Cụ thể trong bài toán này: \\(H(B \\mid A) = 0,4\\cdot H(0,9) + 0,6\\cdot H(0,2)\\) = 0,4×0,4690 + 0,6×\\(0,7219 = 0,6208\\) bit.",
      "formulaLatex": "\\[p(a_i\\mid b_j) = \\frac{p(a_i)p(b_j\\mid a_i)}{\\sum_k p(a_k)p(b_j\\mid a_k)}, \\qquad I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j), \\qquad I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Tuyệt đối phân biệt ký hiệu dấu gạch chéo và dấu chấm phẩy: \\(I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j)\\) luôn \\(\\ge 0\\) (đo độ bất định CÒN LẠI về \\(a_i\\) khi đã biết \\(b_j\\)), còn \\(I(a_i;b_j) = \\log_2[p(a_i\\mid b_j)/p(a_i)] = I(a_i) - I(a_i/b_j)\\) đo lượng tin THỰC THU được (có thể âm khi nhiễu đánh lừa làm \\(p(a_i\\mid b_j) < p(a_i)\\)).",
      "example": "Trong phép tính DMC 2×2: trước hết tính xác suất đồng thời \\(p(a_i,b_j) = p(a_i)p(b_j\\mid a_i)\\), cộng theo cột ra biên \\(p(b_j)\\), rồi mới chia ngược ra \\(p(a_i\\mid b_j)\\) để tránh nhầm với \\(p(b_j\\mid a_i)\\) cho sẵn.",
      "takeaway": "Thứ tự vàng: Tiên nghiệm \\(p(A)\\) → Đồng thời \\(p(a_i,b_j)\\) → Biên \\(p(b_j)\\) → Hậu nghiệm \\(p(a_i\\mid b_j)\\) → Tự tin có điều kiện hoặc Tương hỗ."
    }
  },
  {
    "id": 53,
    "stableId": "cslttt-q-0053",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Nguồn tin liên tục là những nguồn tin nào dưới đây (Đề mẫu 801 Câu 30)?",
    "opts": [
      "Cả 3 mô tả: nguồn sinh vô hạn các tin; nguồn sinh ra các tin liên tục; và nguồn tin nguyên thủy chưa qua phép biến đổi nào",
      "Chỉ là nguồn tin đã được mã hóa thành dãy bit nhị phân đều",
      "Chỉ là nguồn tin có đúng 2 trạng thái phát ra ngẫu nhiên",
      "Chỉ là tín hiệu có chu kỳ lặp lại hữu hạn"
    ],
    "ans": 0,
    "hint": "Khớp nguyên văn 3 ý mô tả nguồn liên tục trong Slide Chương 1–2 và Đề mẫu 801 Câu 30.",
    "underlyingConcept": "Định nghĩa nguồn tin liên tục.",
    "exp": "Trong Đề mẫu 801 Câu 30, cả 3 phát biểu (vô hạn tin, sinh tin liên tục, nguồn nguyên thủy chưa qua rời rạc hóa) đều là đặc điểm của nguồn liên tục.",
    "distractorExplanations": [
      "Đúng: Theo tài liệu KMA Chương 1–2 và Đề mẫu 801 Câu 30, nguồn tin liên tục bao hàm cả ba khía cạnh: sinh ra vô hạn phần tử tin, mang giá trị liên tục theo thời gian/trạng thái, và là nguồn nguyên thủy chưa rời rạc hóa.",
      "Chuỗi bit nhị phân là nguồn rời rạc đã qua số hóa.",
      "Nguồn 2 trạng thái là nguồn rời rạc nhị phân.",
      "Tuần hoàn không phải tiêu chí định nghĩa nguồn liên tục."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 30",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Trong Đề mẫu 801 Câu 30, cả 3 phát biểu (vô hạn tin, sinh tin liên tục, nguồn nguyên thủy chưa qua rời rạc hóa) đều là đặc điểm của nguồn liên tục.",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 54,
    "stableId": "cslttt-q-0054",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một đường dây thoại có dải thông \\(F = 3100\\) Hz và tỷ số tín hiệu/nhiễu \\(SNR = 30 dB\\). Theo định lý Shannon–Hartley, dung lượng cực đại C của kênh xấp xỉ bao nhiêu?",
    "opts": [
      "≈ 30,9 kbps (30.898 bps)",
      "≈ 15,36 kbps",
      "≈ 93,0 kbps",
      "≈ 3,1 kbps"
    ],
    "ans": 0,
    "hint": "Đổi 30 \\(dB = 10\\)^(30/10) = 1000 lần trước khi thay vào \\(C = F\\cdot \\log_2(1 + SNR)\\).",
    "underlyingConcept": "Áp dụng Định lý Shannon–Hartley có đổi dB.",
    "exp": "\\(SNR = 10\\)^(30/10) = 1000 ⇒ \\(C = 3100 \\times \\log_2(1001)\\) \\(\\approx\\) 30898 \\(bps \\approx 30,9\\) kbps.",
    "distractorExplanations": [
      "Đúng: Trước hết đổi \\(\\text{SNR}_{\\text{dB}} = 30\\text{ dB}\\) sang tỷ số tuyến tính \\(\\text{SNR} = 10^{30/10} = 1000\\), sau đó áp dụng Shannon–Hartley: \\(C = 3100 \\log_2(1 + 1000) \\approx 30.898\\text{ bps} \\approx 30,9\\text{ kbps}\\).",
      "Bẫy phổ biến: thay trực tiếp số \\(30\\text{ dB}\\) vào \\(3100\\log_2(1+30)\\approx 15,36\\text{ kbps}\\) mà quên bước đổi dB sang thang tuyến tính \\(10^{30/10}=1000\\).",
      "93 kbps là nhầm nhân thẳng 3100 × 30.",
      "3,1 kbps là lấy nhầm F khi \\(SNR = 1\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0007",
        "location": "giai-bt-on-tap-lttt.pdf · Bài tập Shannon-Hartley",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: \\(SNR = 10\\)^(30/10) = 1000 ⇒ \\(C = 3100 \\times \\log_2(1001)\\) \\(\\approx\\) 30898 \\(bps \\approx 30,9\\) kbps.",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 55,
    "stableId": "cslttt-q-0055",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Kênh AWGN có băng thông \\(F = 4\\) kHz và tỷ số công suất tín hiệu trên nhiễu tuyến tính P_s/\\(P_n = 15\\). Dung lượng kênh C bằng bao nhiêu?",
    "opts": [
      "16 kbps",
      "60 kbps",
      "15 kbps",
      "32 kbps"
    ],
    "ans": 0,
    "hint": "\\(C = F \\cdot \\log_2(1 + 15)\\) = 4000 · \\(\\log_2(16)\\).",
    "underlyingConcept": "Tính nhanh Shannon–Hartley với SNR tuyến tính.",
    "exp": "\\(C = 4\\) kHz × \\(\\log_2(1 + 15) = 4\\) × \\(4 = 16\\) kbps (16.000 bps).",
    "distractorExplanations": [
      "Đúng: Vì đề đã cho sẵn tỷ số tuyến tính \\(P_s/P_n = 15\\) (không phải dB), thay thẳng vào \\(C = 4\\text{ kHz}\\cdot\\log_2(1 + 15) = 4\\times 4 = 16\\text{ kbps}\\).",
      "60 \\(kbps = 4\\) × 15 (quên log₂).",
      "\\(15\\text{ kbps}\\) nhầm lấy thẳng tỷ số công suất \\(P_s/P_n = 15\\) làm kết quả dung lượng, bỏ qua cả hệ số băng thông \\(F = 4\\text{ kHz}\\) lẫn hàm \\(\\log_2(1+\\text{SNR})\\).",
      "32 kbps tương ứng \\(SNR = 255 ho\\)ặc băng thông 8 kHz."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Shannon-Hartley",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: \\(C = 4\\) kHz × \\(\\log_2(1 + 15) = 4\\) × \\(4 = 16\\) kbps (16.000 bps).",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 56,
    "stableId": "cslttt-q-0056",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một kênh vô tuyến băng rộng có \\(F = 5\\) MHz và \\(SNR = 20 dB\\). Dung lượng lý thuyết cực đại C bằng khoảng bao nhiêu?",
    "opts": [
      "≈ 33,29 Mbps",
      "≈ 21,96 Mbps",
      "≈ 100 Mbps",
      "≈ 50 Mbps"
    ],
    "ans": 0,
    "hint": "20 \\(dB = 10\\)^(20/10) = 100 ⇒ \\(\\log_2(101) \\approx 6,6582\\).",
    "underlyingConcept": "Tính dung lượng kênh MHz bằng Shannon–Hartley.",
    "exp": "\\(SNR = 100\\) ⇒ \\(C = 5 \\times \\log_2(101)\\) \\(\\approx\\) 5 × \\(6,6582 = 33,29\\) Mbps.",
    "distractorExplanations": [
      "Đúng: Đổi \\(\\text{SNR} = 20\\text{ dB} = 10^{20/10} = 100\\), suy ra \\(C = 5\\text{ MHz}\\cdot\\log_2(101) \\approx 5 \\times 6,6582 = 33,29\\text{ Mbps}\\).",
      "21,96 Mbps là lỗi thay thẳng 20 thay vì 100 (5·\\(\\log_2(21)\\)).",
      "\\(100\\text{ Mbps}\\) là do lấy nhầm \\(F \\times \\text{SNR}_{\\text{dB}} = 5 \\times 20\\) thay vì tính theo công thức \\(\\log_2(1+100)\\).",
      "\\(50\\text{ Mbps}\\) là ước lượng/tính sai giá trị \\(\\log_2(101)\\) (giá trị thực chỉ là \\(\\approx 6,658\\), không thể lên tới \\(10\\))."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Chương III",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: \\(SNR = 100\\) ⇒ \\(C = 5 \\times \\log_2(101)\\) \\(\\approx\\) 5 × \\(6,6582 = 33,29\\) Mbps.",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 57,
    "stableId": "cslttt-q-0057",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Với công suất tín hiệu P_s cố định truyền trên nền tạp âm trắng có mật độ phổ công suất N₀ không đổi (\\(P_n = N_{0}\\cdot F\\)), khi tăng băng thông F → ∞ thì dung lượng kênh C biến thiên thế nào?",
    "opts": [
      "Tiến tới giới hạn hữu hạn C_∞ = (P_s / N₀)·\\(\\log_2(e) \\approx 1,4427\\)·(P_s / N₀)",
      "Tăng vọt ra vô cùng C → +∞ tỷ lệ thuận với F",
      "Giảm dần về 0 vì nhiễu tăng vô hạn làm mất sạch tín hiệu",
      "Đạt cực đại rồi đổi dấu âm"
    ],
    "ans": 0,
    "hint": "Đặt \\(x = P_s/(N_{0}F)\\) → 0 và dùng giới hạn ln(1 + x)/x → 1.",
    "underlyingConcept": "Giới hạn Shannon khi băng thông tiến ra vô hạn.",
    "exp": "Khi F → ∞, công suất nhiễu \\(P_n = N_{0}F\\) cũng tăng tỷ lệ thuận với F. Do \\(\\lim_{x\\to 0} \\log_2(1+x)/x = \\log_2(e)\\), dung lượng hội tụ về giá trị hữu hạn 1,4427·P_s/N₀.",
    "distractorExplanations": [
      "Đúng: Khi tăng băng thông \\(F \\to \\infty\\) với công suất phát \\(P_s\\) giữ nguyên, nhiễu \\(P_n = N_0 F\\) cũng tăng tương ứng; áp dụng giới hạn \\(\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}=1\\), dung lượng tiến về cận hữu hạn \\(C_{\\infty} = (P_s/N_0)\\log_2 e \\approx 1,4427\\,P_s/N_0\\).",
      "Chỉ tăng vô cùng nếu giữ P_n cố định (phi thực tế với tạp âm trắng).",
      "Tuy P_n tăng nhưng băng thông rộng bù lại vừa đủ để giữ I hữu hạn dương.",
      "Dung lượng kênh luôn không âm."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Giới hạn Shannon",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Khi F → ∞, công suất nhiễu \\(P_n = N_{0}F\\) cũng tăng tỷ lệ thuận với F. Do \\(\\lim_{x\\to 0} \\log_2(1+x)/x = \\log_2(e)\\), dung lượng hội tụ về giá trị hữu hạn 1,4427·P_s/N₀.",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 58,
    "stableId": "cslttt-q-0058",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một biến ngẫu nhiên liên tục X phân bố đều trên đoạn [−3, 5] (tức \\(W(x) = 1/8\\) trong [−3, 5] và = 0 ngoài đoạn). Entropy vi phân h(X) bằng bao nhiêu?",
    "opts": [
      "3 bit",
      "0,125 bit",
      "8 bit",
      "−3 bit"
    ],
    "ans": 0,
    "hint": "Với phân bố đều trên đoạn độ dài \\(\\Delta = b - a\\): \\(h(X) = \\log_2(b - a)\\).",
    "underlyingConcept": "Entropy vi phân phân bố đều.",
    "exp": "Độ dài khoảng hỗ trợ \\(\\Delta = 5\\) − (−3) = 8 ⇒ \\(W(x) = 1/8\\) ⇒ \\(h(X) = -\\)\\(\\int_{-3}^5 (1/8)\\log_2(1/8) dx = \\log_2(8) = 3 bit\\).",
    "distractorExplanations": [
      "Đúng: Độ rộng khoảng đồng đều là \\(\\Delta = 5 - (-3) = 8\\), suy ra hàm mật độ \\(W(x)=1/8\\) và \\(h(X) = \\log_2(\\Delta) = \\log_2(8) = 3\\text{ bit}\\).",
      "0,125 là giá trị hàm mật độ W(x).",
      "8 là độ dài khoảng \\(\\Delta\\) trước khi lấy log₂.",
      "\\(-3\\) là lỗi quên dấu trừ đứng trước tích phân của công thức định nghĩa \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\) (giá trị \\(\\log_2(1/8) = -3\\))."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Entropy vi phân",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Độ dài khoảng hỗ trợ \\(\\Delta = 5\\) − (−3) = 8 ⇒ \\(W(x) = 1/8\\) ⇒ \\(h(X) = -\\)\\(\\int_{-3}^5 (1/8)\\log_2(1/8) dx = \\log_2(8) = 3 bit\\).",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 59,
    "stableId": "cslttt-q-0059",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong các phân bố xác suất liên tục có CÙNG phương sai \\(\\sigma ^{2}\\) (hay cùng công suất trung bình P), phân bố nào cho Entropy vi phân h(X) ĐẠT CỰC ĐẠI?",
    "opts": [
      "Phân bố Chuẩn (Gaussian) với h_max(X) = ½·\\(\\log_2(2\\pi e\\cdot \\sigma ^{2})\\)",
      "Phân bố Đều với \\(h(X) = \\log_2(b - a)\\)",
      "Phân bố Hàm mũ một phía",
      "Phân bố Xung Dirac"
    ],
    "ans": 0,
    "hint": "Đây là lý do tạp âm trắng Gauss là dạng tạp âm bất định nhất với cùng công suất.",
    "underlyingConcept": "Tính cực đại Entropy vi phân của phân bố Chuẩn.",
    "exp": "Định lý tối ưu biến phân chứng minh phân bố chuẩn N(m, \\(\\sigma ^{2}\\)) tối đa hóa h(X) với ràng buộc phương sai cố định, đạt h = ½ \\(\\log_2(2\\pi e\\cdot \\sigma ^{2})\\).",
    "distractorExplanations": [
      "Đúng: Bài toán tối ưu biến phân kinh điển chứng minh khi cố định phương sai \\(\\sigma^2\\) (tức công suất AC cố định), phân bố Chuẩn (Gaussian) đạt Entropy vi phân cực đại \\(h_{\\max}(X) = \\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\).",
      "Phân bố đều chỉ tối đa hóa h(X) khi cố định KHOẢNG HỖ TRỢ [a, b], không phải cố định \\(\\sigma ^{2}\\).",
      "Hàm mũ tối đa hóa h(X) trên (0, ∞) khi cố định kỳ vọng E[X].",
      "Xung Dirac suy biến cho h(X) → −∞."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Cực đại Entropy liên tục",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Định lý tối ưu biến phân chứng minh phân bố chuẩn N(m, \\(\\sigma ^{2}\\)) tối đa hóa h(X) với ràng buộc phương sai cố định, đạt h = ½ \\(\\log_2(2\\pi e\\cdot \\sigma ^{2})\\).",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 60,
    "stableId": "cslttt-q-0060",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khác biệt quan trọng nhất về miền giá trị giữa Entropy vi phân h(X) (liên tục) và Entropy rời rạc \\(H(A)\\) là gì?",
    "opts": [
      "\\(H(A)\\) luôn không âm (≥ 0), còn Entropy vi phân h(X) CÓ THỂ ÂM (tùy thang đo và độ hẹp phân bố)",
      "h(X) luôn không âm, còn \\(H(A)\\) có thể âm",
      "Cả hai đều luôn nằm trong khoảng [0, 1]",
      "h(X) không phụ thuộc vào phép đổi đơn vị đo trục x"
    ],
    "ans": 0,
    "hint": "Ví dụ X phân bố đều trên [0; 0,25] có \\(h(X) = \\log_2(0,25)\\) = −\\(2 < 0\\)!",
    "underlyingConcept": "Tính chất đặc thù của Entropy vi phân.",
    "exp": "Entropy vi phân bỏ qua số hạng vô hạn +\\(\\log_2(1/\\Delta x)\\) nên không bất biến theo tỷ lệ thang đo và hoàn toàn có thể nhận giá trị âm (ví dụ \\(\\Delta\\) < 1).",
    "distractorExplanations": [
      "Đúng: Vì công thức \\(h(X)\\) thiếu hạng tử vô hạn \\(-\\log_2(\\Delta x)\\), giá trị \\(h(X)\\) phụ thuộc đơn vị đo và CÓ THỂ ÂM (chẳng hạn biến đều trên \\([0; 0,25]\\) cho \\(h(X)=\\log_2(0,25)=-2\\)), trái với \\(H(A) \\ge 0\\).",
      "Ngược hoàn toàn: \\(H(A)\\) = ∑ p \\(\\log(1/p) \\ge 0\\) vì \\(0 \\le p \\le 1\\).",
      "Cả hai đều có thể lớn hơn 1.",
      "Khi nhân X với hệ số k, \\(h(kX) = h(X) + \\log_2\\)|k| thay đổi theo thang đo."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Tính chất h(X)",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Entropy vi phân bỏ qua số hạng vô hạn +\\(\\log_2(1/\\Delta x)\\) nên không bất biến theo tỷ lệ thang đo và hoàn toàn có thể nhận giá trị âm (ví dụ \\(\\Delta\\) < 1).",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 61,
    "stableId": "cslttt-q-0061",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu cần truyền dữ liệu ở tốc độ \\(R_b = 12\\) kbps qua một kênh AWGN có băng thông \\(F = 3\\) kHz, tỷ số SNR tối thiểu (tuyến tính) phải đạt ít nhất bao nhiêu?",
    "opts": [
      "\\(SNR \\ge 15\\)",
      "\\(SNR \\ge 4\\)",
      "\\(SNR \\ge 16\\)",
      "\\(SNR \\ge 7\\)"
    ],
    "ans": 0,
    "hint": "Để \\(R_b \\le C = F\\)·\\(\\log_2(1 + SNR)\\): \\(12 \\le 3\\cdot \\log_2(1 + SNR)\\) ⇔ \\(\\log_2(1 + SNR) \\ge 4\\).",
    "underlyingConcept": "Bài toán ngược tìm SNR tối thiểu từ Shannon–Hartley.",
    "exp": "\\(C \\ge R_b\\) ⇒ \\(3\\cdot \\log_2(1 + SNR) \\ge 12\\) ⇒ \\(\\log_2(1 + SNR) \\ge 4\\) ⇒ 1 + \\(SNR \\ge 16\\) ⇒ \\(SNR \\ge 15\\) (tương đươ\\(ng \\approx 11,76\\) dB).",
    "distractorExplanations": [
      "Đúng: Yêu cầu \\(F\\log_2(1+\\text{SNR}) \\ge R_b \\Rightarrow \\log_2(1+\\text{SNR}) \\ge 12/3 = 4 \\Rightarrow 1+\\text{SNR} \\ge 2^4 = 16 \\Rightarrow \\text{SNR} \\ge 15\\).",
      "4 là giá trị của tỷ số R_b/\\(F = \\log_2(1 + SNR)\\), chưa mũ 2 trừ 1.",
      "16 là giá trị của (1 + SNR), quên trừ đi 1.",
      "\\(SNR = 7 ch\\)ỉ cho \\(C = 3\\times 3\\) = 9 \\(kbps < 12\\) kbps."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0007",
        "location": "giai-bt-on-tap-lttt.pdf · Bài tập kênh liên tục",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: \\(C \\ge R_b\\) ⇒ \\(3\\cdot \\log_2(1 + SNR) \\ge 12\\) ⇒ \\(\\log_2(1 + SNR) \\ge 4\\) ⇒ 1 + \\(SNR \\ge 16\\) ⇒ \\(SNR \\ge 15\\) (tương đươ\\(ng \\approx 11,76\\) dB).",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 62,
    "stableId": "cslttt-q-0062",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo điều kiện lấy mẫu không mất thông tin (Nyquist–Kotelnikov) để rời rạc hóa nguồn liên tục có phổ giới hạn tới \\(f_{\\\\max} = 3,4\\) kHz (thoại chuẩn), tần số lấy mẫu \\(f_s\\) tối thiểu phải thỏa mãn:",
    "opts": [
      "\\(f_s \\ge 6\\),8 kHz (6800 mẫu/giây)",
      "\\(f_s \\ge 3\\),4 kHz",
      "\\(f_s \\le 1\\),7 kHz",
      "\\(f_s \\ge 1\\),7 kHz"
    ],
    "ans": 0,
    "hint": "\\(f_s \\ge 2\\cdot f_{\\\\max}\\).",
    "underlyingConcept": "Điều kiện lấy mẫu \\(f_s \\ge 2\\) \\(f_{\\\\max}\\).",
    "exp": "Để không bị chồng phổ (aliasing) khi chuyển nguồn liên tục sang chuỗi mẫu rời rạc, phải lấy mẫu với tần số \\(f_s \\ge 2\\cdot f_{\\\\max} = 2\\) × \\(3,4 = 6,8\\) kHz (thực tế điện thoại chọn 8 kHz).",
    "distractorExplanations": [
      "Đúng: Định lý lấy mẫu Nyquist–Kotelnikov đòi hỏi tốc độ lấy mẫu tối thiểu bằng hai lần tần số cực đại: \\(f_s \\ge 2 f_{\\max} = 2\\times 3,4 = 6,8\\text{ kHz}\\).",
      "Lấy bằng \\(f_{\\\\max}\\) sẽ bị chồng phổ nặng nề.",
      "Ngược dấu hoàn toàn: nếu lấy mẫu chậm hơn giới hạn (\\(f_s \\le 1,7\\text{ kHz}\\)), các bản sao phổ sẽ đè chồng lên nhau gây méo aliasing không thể khôi phục.",
      "\\(1,7\\text{ kHz} = f_{\\max}/2\\) bị chia đôi thay vì nhân đôi; theo Kotelnikov phải nhân 2 lên thành \\(6,8\\text{ kHz}\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Rời rạc hóa nguồn liên tục",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Để không bị chồng phổ (aliasing) khi chuyển nguồn liên tục sang chuỗi mẫu rời rạc, phải lấy mẫu với tần số \\(f_s \\ge 2\\cdot f_{\\\\max} = 2\\) × \\(3,4 = 6,8\\) kHz (thực tế điện thoại chọn 8 kHz).",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 63,
    "stableId": "cslttt-q-0063",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Ý nghĩa định lý mã hóa kênh của Shannon khi truyền ở tốc độ R so với khả năng thông qua C của kênh có nhiễu là gì?",
    "opts": [
      "Nếu \\(R < C\\), tồn tại hệ thống mã hóa kênh cho phép truyền tin với xác suất sai nhỏ tùy ý \\(\\varepsilon\\) > 0; nếu \\(R > C\\) thì không thể có phép truyền tin tin cậy",
      "Nếu \\(R = 0 th\\)ì mới không có lỗi",
      "Tăng R vượt quá C vẫn làm lỗi bằng 0 nếu kéo dài từ mã",
      "Khả năng thông qua C là tốc độ truyền thực tế mặc định không cần mã hóa"
    ],
    "ans": 0,
    "hint": "C là ngưỡng phân chia rạch ròi miền truyền tin tin cậy được (\\(R < C\\)) và miền chắc chắn có lỗi không khống chế nổi (\\(R > C\\)).",
    "underlyingConcept": "Định lý Shannon II (Kênh có nhiễu).",
    "exp": "Định lý Shannon II khẳng định: mọi tốc độ \\(R < C\\) đều có thể đạt xác suất lỗi P_e → 0 nhờ mã hóa kênh phù hợp, còn khi \\(R > C\\) mọi hệ thống đều không thể khử hết lỗi.",
    "distractorExplanations": [
      "Đúng: Định lý mã hóa kênh (Shannon II) khẳng định \\(C\\) là ngưỡng tới hạn: mọi tốc độ \\(R < C\\) đều có bộ mã đưa xác suất lỗi \\(P_e \\to 0\\) khi chiều dài khối đủ lớn, còn \\(R > C\\) thì không thể truyền tin cậy.",
      "Không cần \\(R = 0\\); miễn \\(R < C\\) vẫn truyền tin cậy được.",
      "Mâu thuẫn với Định lý Shannon II.",
      "Muốn tiệm cận C cần bộ mã kênh chiều dài lớn chứ không tự đạt được khi truyền thô."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0010",
        "location": "BG Lý Thuyết Truyền tin.pdf · Định lý Shannon II",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: Định lý Shannon II khẳng định: mọi tốc độ \\(R < C\\) đều có thể đạt xác suất lỗi P_e → 0 nhờ mã hóa kênh phù hợp, còn khi \\(R > C\\) mọi hệ thống đều không thể khử hết lỗi.",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 64,
    "stableId": "cslttt-q-0064",
    "ch": "C2",
    "unitId": "lu-cslttt-04",
    "cloEntryId": "BP-C2-LO14",
    "cloCode": "LO-1.4",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một kênh truyền có công suất tín hiệu thu \\(P_s = 70\\) mW và công suất nhiễu tạp âm trắng trong dải thông \\(F = 1000\\) Hz là \\(P_n = 10\\) mW. Tính dung lượng C.",
    "opts": [
      "3000 bit/s",
      "7000 bit/s",
      "1000 bit/s",
      "8000 bit/s"
    ],
    "ans": 0,
    "hint": "\\(SNR = P_s / P_n\\) = 70 / \\(10 = 7\\) ⇒ \\(C = 1000 \\cdot \\log_2(1 + 7)\\).",
    "underlyingConcept": "Tính C từ P_s và P_n trực tiếp.",
    "exp": "\\(SNR = P_s / P_n\\) = 70/\\(10 = 7\\) (tỷ số tuyến tính) ⇒ \\(C = 1000 \\times \\log_2(1 + 7)\\) = 1000 × \\(3 = 3000\\) bit/s.",
    "distractorExplanations": [
      "Đúng: Vì \\(P_s = 70\\text{ mW}\\) và \\(P_n = 10\\text{ mW}\\), tỷ số tuyến tính \\(\\text{SNR} = 70/10 = 7\\); thay vào Shannon–Hartley được \\(C = 1000\\log_2(1+7) = 1000\\times 3 = 3000\\text{ bit/s}\\).",
      "Sai vì bỏ qua \\(\\log_2(1+\\text{SNR})\\), nhân thẳng băng thông \\(1000\\) với \\(\\text{SNR}=7\\).",
      "Sai vì không tính đúng \\(1+7=8\\) và \\(\\log_2(8)=3\\) (kết quả \\(1000\\text{ bit/s}\\) chỉ đúng nếu \\(\\text{SNR} = 1\\)).",
      "\\(8000\\text{ bit/s}\\) do tính ra \\(1 + \\text{SNR} = 8\\) rồi nhân thẳng với \\(1000\\text{ Hz}\\) mà quên lấy \\(\\log_2(8) = 3\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0007",
        "location": "giai-bt-on-tap-lttt.pdf · Shannon–Hartley",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Với nguồn và kênh liên tục chịu nhiễu trắng cộng Gaussian (AWGN), Entropy rời rạc nhường chỗ cho Entropy vi phân \\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\). Định lý Shannon–Hartley liên kết băng thông \\(F\\) và tỷ số công suất tín hiệu trên nhiễu (SNR tuyến tính) thành dung lượng truyền dẫn lý tưởng \\(C = F\\log_2(1 + \\text{SNR})\\); đồng thời Định lý Shannon II khẳng định chỉ khi tốc độ truyền \\(R < C\\) mới có thể thiết kế mã kênh đưa xác suất sai về \\(0\\). Cụ thể trong bài toán này: \\(SNR = P_s / P_n\\) = 70/\\(10 = 7\\) (tỷ số tuyến tính) ⇒ \\(C = 1000 \\times \\log_2(1 + 7)\\) = 1000 × \\(3 = 3000\\) bit/s.",
      "formulaLatex": "\\[C = F\\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right), \\qquad \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}, \\qquad C_{\\infty} = \\frac{P_s}{N_0}\\log_2(e) \\approx 1,4427\\frac{P_s}{N_0}\\]",
      "comparison": "Bẫy hay sai nhất là thay thẳng \\(\\text{SNR}_{\\text{dB}}\\) vào \\(\\log_2(1+\\text{SNR})\\) mà quên đổi \\(10^{\\text{dB}/10}\\)! Ngoài ra, khác với \\(H(A)\\ge 0\\), Entropy vi phân \\(h(X)\\) CÓ THỂ ÂM khi phân bố hẹp (\\(\\Delta < 1\\)); trong lớp cùng phương sai \\(\\sigma^2\\), phân bố Chuẩn đạt \\(h_{\\max}(X)=\\frac{1}{2}\\log_2(2\\pi e\\sigma^2)\\); khi lấy mẫu nguồn hạn băng \\(f_{\\max}\\), điều kiện Nyquist–Kotelnikov bắt buộc \\(f_s \\ge 2f_{\\max}\\).",
      "example": "Với \\(F = 3100\\) Hz và \\(\\text{SNR} = 30\\) dB: đổi \\(\\text{SNR} = 10^{30/10} = 1000\\), rồi tính \\(C = 3100\\log_2(1001) \\approx 30.898\\) bps (nếu quên đổi dB thay số \\(30\\) sẽ sai thảm xuống \\(15,36\\) kbps).",
      "takeaway": "Luôn đổi dB sang tuyến tính \\(10^{\\text{dB}/10}\\) trước khi dùng Shannon–Hartley; khi \\(F\\to\\infty\\) dung lượng không ra vô cùng mà hội tụ về \\(1,4427\\,P_s/N_0\\)."
    }
  },
  {
    "id": 65,
    "stableId": "cslttt-errata-kthp25",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "supplementary_unverified",
    "validationStatus": "ambiguous",
    "examEligible": false,
    "q": "[Cô lập Errata Nguồn · Không vào đề thi] Trong ảnh đề KTHP 2021–2022 Câu 25 & Giữa kỳ L02 Câu 9, đề hỏi \"Tính lượng thông tin tương hỗ \\(I(a_{i}/b_{j})\\)\" nhưng đáp án lại chấm bằng công thức \\(-\\log_2 p(a_{i} \\mid b_{j})\\). Đâu là đánh giá học thuật chính xác?",
    "opts": [
      "Đề gốc ghi nhầm tên gọi \"tương hỗ\" cho ký hiệu \\(I(a_{i}/b_{j})\\) vốn là Lượng thông tin CÓ ĐIỀU KIỆN \\(-\\log_2 p(a_{i} \\mid b_{j})\\); Đề mẫu 801 mới đã đính chính tên gọi cho ký hiệu này",
      "\\(I(a_{i}/b_{j})\\) và \\(I(a_{i}; b_{j})\\) hoàn toàn bằng nhau trong mọi trường hợp",
      "\\(-\\log_2 p(a_{i} \\mid b_{j})\\) đúng là định nghĩa chuẩn của lượng tin tương hỗ",
      "Cả 4 đáp án đều sai"
    ],
    "ans": 0,
    "hint": "Xem mục Quy ước Ký hiệu & Đính chính nguồn.",
    "underlyingConcept": "Đối chiếu lỗi thuật ngữ KTHP 2021–2022 & L02 vs Đề mẫu 801.",
    "exp": "Trong KTHP 2021–2022 (Q25, Q29, Q30) và GK L02 (Q9), người biên soạn gõ nhầm \"tương hỗ\" nhưng vẫn chấm theo công thức \\(I(a_{i}/b_{j}) = -\\log_2 p(a_{i} \\mid b_{j})\\). Đề mẫu 801 (Q19/21/26) đã chuẩn hóa lại thành \"lượng thông tin có điều kiện\".",
    "distractorExplanations": [
      "Đúng về mặt đối chiếu học thuật: Ký hiệu \\(I(a_i/b_j)\\) là lượng thông tin có điều kiện (\\(-\\log_2 p(a_i\\mid b_j)\\)), không phải tương hỗ; bản Đề mẫu 801 mới đã đính chính lại câu chữ chuẩn.",
      "\\(I(a_{i}/b_{j}) = -\\log p(a_{i} \\mid b_{j}) c\\)òn \\(I(a_{i}; b_{j}) = \\log[p(a_{i} \\mid b_{j})/p(a_{i})]\\) — khác nhau rõ rệt.",
      "\\(-\\log_2 p(a_{i} \\mid b_{j})\\) là tự tin hậu nghiệm (có điều kiện), không phải tương hỗ.",
      "Không đúng vì phương án đầu tiên giải thích chính xác nguyên nhân lỗi đánh máy và sự khác biệt giữa hai ký hiệu trong đề cũ và đề mẫu mới."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 25, 29, 30",
        "provenance": "ambiguous"
      },
      {
        "documentId": "src-0053",
        "location": "Giữa kỳ 2024 L02 · Câu 9",
        "provenance": "ambiguous"
      }
    ],
    "teaching": {
      "essence": "Mục này giải thích minh bạch một lỗi câu chữ/quy ước được phát hiện trong tài liệu nguồn lịch sử (KTHP 2021–2022, Giữa kỳ 2024 hoặc Đề mẫu 801) và đã được cô lập khỏi ngân hàng đề thi tự động (examEligible = false) để bảo toàn tính chính xác học thuật. Cụ thể trong bài toán này: Trong KTHP 2021–2022 (Q25, Q29, Q30) và GK L02 (Q9), người biên soạn gõ nhầm \"tương hỗ\" nhưng vẫn chấm theo công thức \\(I(a_{i}/b_{j}) = -\\log_2 p(a_{i} \\mid b_{j})\\). Đề mẫu 801 (Q19/21/26) đã chuẩn hóa lại thành \"lượng thông tin có điều kiện\".",
      "formulaLatex": "\\[I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j) \\neq I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Phân biệt rạch ròi nguồn lỗi: (a) Đề thi cũ viết nhầm chữ \"tương hỗ\" bên cạnh ký hiệu có điều kiện \\(I(a_i/b_j)\\) nhưng đáp án vẫn chấm theo công thức \\(-\\log_2 p(a_i\\mid b_j)\\); (b) Câu chữ thêm từ phủ định \"KHÔNG\" nhưng giữ nguyên phương án \"Cả ba đều đúng\"; (c) Nhánh đồng xác suất Huffman đổi vị trí làm đổi chuỗi bit cụ thể nhưng bảo toàn \\(L_{\\text{tb}}\\).",
      "example": "Đối chiếu Đề mẫu 801 Câu 19/21 đã đính chính tên gọi cho \\(I(a_i/b_j)\\) thành \"lượng thông tin có điều kiện\", tách biệt hẳn với \"lượng thông tin tương hỗ\" \\(I(a_i;b_j)\\).",
      "takeaway": "Hệ thống giữ nguyên chứng cứ gốc trong mục Nguồn tham chiếu, giải thích sai sót của bản cũ và không đưa các câu mập mờ này vào đề thi chính thức."
    }
  },
  {
    "id": 66,
    "stableId": "cslttt-errata-kthp29",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "supplementary_unverified",
    "validationStatus": "ambiguous",
    "examEligible": false,
    "q": "[Cô lập Errata Nguồn · Không vào đề thi] KTHP 2021–2022 Câu 29 lặp lại câu chữ \"tính lượng thông tin tương hỗ \\(I(a_{2}/b_{1})\\)\" với \\(p(a_{1})=0,6\\); \\(p(a_{2})=0,4\\); \\(p(b_{1} \\mid a_{1})=0,8\\); \\(p(b_{1} \\mid a_{2})=0,1\\). Theo đúng công thức có điều kiện \\(-\\log_2 p(a_{2} \\mid b_{1})\\) thì giá trị gần nhất là bao nhiêu?",
    "opts": [
      "−\\(\\log_2(0,04/0,52) \\approx 3,7004\\) bit (đúng bản chất ký hiệu \\(I(a_{2}/b_{1})\\))",
      "0,5200 bit",
      "−\\(\\log_2(0,4) \\approx 1,3219\\) bit",
      "−2,3785 bit (lấy log₂[\\(p(a_{2} \\mid b_{1})\\)/\\(p(a_{2})\\)])"
    ],
    "ans": 0,
    "hint": "\\(p(b_{1}) = 0,6\\times 0,8 + 0,4\\times 0,1\\) = 0,52; \\(p(a_{2} \\mid b_{1}) = 0,04/0,52\\) = 1/13.",
    "underlyingConcept": "Cô lập câu đề cũ có từ ngữ mâu thuẫn ký hiệu.",
    "exp": "Với \\(p(a_{2} \\mid b_{1}) = 1/13\\): −\\(\\log_2(1/13) = \\log_2(13)\\) \\(\\approx\\) 3,7004 bit (tin có điều kiện). Nếu tính tin tương hỗ \\(I(a_{2}; b_{1})\\) sẽ ra log₂((1/13)/0,4) \\(\\approx\\) −2,3785 bit.",
    "distractorExplanations": [
      "Đúng theo định nghĩa toán học của ký hiệu \\(I(a_2/b_1)\\): từ \\(p(a_2,b_1)=0,4\\cdot 0,1=0,04\\) và \\(p(b_1)=0,6\\cdot 0,8+0,04=0,52\\), suy ra \\(I(a_2/b_1) = -\\log_2(0,04/0,52) = \\log_2(13) \\approx 3,7004\\text{ bit}\\).",
      "0,52 là xác suất biên \\(p(b_{1})\\).",
      "\\(-\\log_2(0,4) \\approx 1,3219\\text{ bit}\\) là tự tin tiên nghiệm \\(I(a_2)\\) trước khi quan sát đầu ra kênh, chưa cập nhật xác suất hậu nghiệm khi thu được `b₁`.",
      "\\(-2,3785\\text{ bit}\\) là giá trị của Lượng thông tin TƯƠNG HỖ riêng \\(I(a_2;b_1) = \\log_2[p(a_2\\mid b_1)/p(a_2)]\\) (bị âm vì sau khi thu `b₁`, khả năng phát `a₂` giảm từ \\(0,4\\) xuống \\(1/13\\))."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0075",
        "location": "Đề cuối kỳ 2021–2022 · Câu 29",
        "provenance": "ambiguous"
      }
    ],
    "teaching": {
      "essence": "Mục này giải thích minh bạch một lỗi câu chữ/quy ước được phát hiện trong tài liệu nguồn lịch sử (KTHP 2021–2022, Giữa kỳ 2024 hoặc Đề mẫu 801) và đã được cô lập khỏi ngân hàng đề thi tự động (examEligible = false) để bảo toàn tính chính xác học thuật. Cụ thể trong bài toán này: Với \\(p(a_{2} \\mid b_{1}) = 1/13\\): −\\(\\log_2(1/13) = \\log_2(13)\\) \\(\\approx\\) 3,7004 bit (tin có điều kiện). Nếu tính tin tương hỗ \\(I(a_{2}; b_{1})\\) sẽ ra log₂((1/13)/0,4) \\(\\approx\\) −2,3785 bit.",
      "formulaLatex": "\\[I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j) \\neq I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Phân biệt rạch ròi nguồn lỗi: (a) Đề thi cũ viết nhầm chữ \"tương hỗ\" bên cạnh ký hiệu có điều kiện \\(I(a_i/b_j)\\) nhưng đáp án vẫn chấm theo công thức \\(-\\log_2 p(a_i\\mid b_j)\\); (b) Câu chữ thêm từ phủ định \"KHÔNG\" nhưng giữ nguyên phương án \"Cả ba đều đúng\"; (c) Nhánh đồng xác suất Huffman đổi vị trí làm đổi chuỗi bit cụ thể nhưng bảo toàn \\(L_{\\text{tb}}\\).",
      "example": "Đối chiếu Đề mẫu 801 Câu 19/21 đã đính chính tên gọi cho \\(I(a_i/b_j)\\) thành \"lượng thông tin có điều kiện\", tách biệt hẳn với \"lượng thông tin tương hỗ\" \\(I(a_i;b_j)\\).",
      "takeaway": "Hệ thống giữ nguyên chứng cứ gốc trong mục Nguồn tham chiếu, giải thích sai sót của bản cũ và không đưa các câu mập mờ này vào đề thi chính thức."
    }
  },
  {
    "id": 67,
    "stableId": "cslttt-errata-kthp30",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "supplementary_unverified",
    "validationStatus": "ambiguous",
    "examEligible": false,
    "q": "[Cô lập Errata Nguồn · Không vào đề thi] Theo KTHP 2021–2022 Câu 30 cùng ma trận \\(p(a_{1})=0,6\\); \\(p(a_{2})=0,4\\); \\(p(b_{1} \\mid a_{1})=0,8\\); \\(p(b_{1} \\mid a_{2})=0,1\\), ký hiệu \\(I(a_{1}/b_{1})\\) (lượng tin có điều kiện, dù đề cũ viết \"tương hỗ\") cho giá trị đúng là bao nhiêu?",
    "opts": [
      "−\\(\\log_2(0,48/0,52) \\approx 0,1155\\) bit",
      "0,4800 bit",
      "0,6208 bit",
      "−\\(\\log_2(0,6) \\approx 0,7370\\) bit"
    ],
    "ans": 0,
    "hint": "\\(p(a_{1}, b_{1}) = 0,48\\); \\(p(b_{1}) = 0,52\\) ⇒ \\(p(a_{1} \\mid b_{1}) = 12/13\\).",
    "underlyingConcept": "Cô lập câu đề cũ KTHP Q30.",
    "exp": "\\(p(a_{1} \\mid b_{1}) = 0,48/0,52\\) = 12/13 ⇒ \\(I(a_{1}/b_{1}) = -\\log_2(12/13)\\) \\(\\approx\\) 0,1155 bit.",
    "distractorExplanations": [
      "Đúng theo công thức của ký hiệu \\(I(a_1/b_1)\\): từ \\(p(a_1,b_1)=0,6\\cdot 0,8=0,48\\) và \\(p(b_1)=0,52\\), có \\(p(a_1\\mid b_1)=12/13\\), suy ra \\(I(a_1/b_1)=-\\log_2(12/13)\\approx 0,1155\\text{ bit}\\).",
      "0,48 là xác suất đồng thời \\(p(a_{1}, b_{1})\\).",
      "\\(0,6208\\text{ bit}\\) là Entropy nhiễu trung bình toàn kênh \\(H(B\\mid A) = 0,6 H(0,8) + 0,4 H(0,9)\\), không phải tự tin của riêng cặp sự kiện \\((a_1, b_1)\\).",
      "0,7370 là lượng tin tiên nghiệm \\(I(a_{1})\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0075",
        "location": "Đề cuối kỳ 2021–2022 · Câu 30",
        "provenance": "ambiguous"
      }
    ],
    "teaching": {
      "essence": "Mục này giải thích minh bạch một lỗi câu chữ/quy ước được phát hiện trong tài liệu nguồn lịch sử (KTHP 2021–2022, Giữa kỳ 2024 hoặc Đề mẫu 801) và đã được cô lập khỏi ngân hàng đề thi tự động (examEligible = false) để bảo toàn tính chính xác học thuật. Cụ thể trong bài toán này: \\(p(a_{1} \\mid b_{1}) = 0,48/0,52\\) = 12/13 ⇒ \\(I(a_{1}/b_{1}) = -\\log_2(12/13)\\) \\(\\approx\\) 0,1155 bit.",
      "formulaLatex": "\\[I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j) \\neq I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Phân biệt rạch ròi nguồn lỗi: (a) Đề thi cũ viết nhầm chữ \"tương hỗ\" bên cạnh ký hiệu có điều kiện \\(I(a_i/b_j)\\) nhưng đáp án vẫn chấm theo công thức \\(-\\log_2 p(a_i\\mid b_j)\\); (b) Câu chữ thêm từ phủ định \"KHÔNG\" nhưng giữ nguyên phương án \"Cả ba đều đúng\"; (c) Nhánh đồng xác suất Huffman đổi vị trí làm đổi chuỗi bit cụ thể nhưng bảo toàn \\(L_{\\text{tb}}\\).",
      "example": "Đối chiếu Đề mẫu 801 Câu 19/21 đã đính chính tên gọi cho \\(I(a_i/b_j)\\) thành \"lượng thông tin có điều kiện\", tách biệt hẳn với \"lượng thông tin tương hỗ\" \\(I(a_i;b_j)\\).",
      "takeaway": "Hệ thống giữ nguyên chứng cứ gốc trong mục Nguồn tham chiếu, giải thích sai sót của bản cũ và không đưa các câu mập mờ này vào đề thi chính thức."
    }
  },
  {
    "id": 68,
    "stableId": "cslttt-errata-demau32",
    "ch": "C1",
    "unitId": "lu-cslttt-01",
    "cloEntryId": "BP-C1-LO11",
    "cloCode": "LO-1.1",
    "cloGroup": "CLO1",
    "difficulty": "basic",
    "cognitiveLevel": "analyze",
    "poolTier": "supplementary_unverified",
    "validationStatus": "ambiguous",
    "examEligible": false,
    "q": "[Cô lập Errata Đề mẫu 801 Câu 32 · Không vào đề thi] Ở Đề mẫu 801 Câu 32, câu hỏi ghi \"Yếu tố KHÔNG xác đáng nói lên mối quan hệ giữa tin và thông tin là:\" trong khi A (Tin là hình thức, TT là nội dung), B (Tin là vỏ, TT là lõi), C (Tin là cái biểu đạt, TT là điều cần biểu đạt) đều ĐÚNG, còn D lại là \"Cả ba phương án trên\". Vì sao câu này bị đánh dấu ambiguous?",
    "opts": [
      "Vì có sự mâu thuẫn giữa chữ phủ định \"KHÔNG xác đáng\" với phương án D \"Cả ba phương án trên\" (vốn thuộc bản câu hỏi khẳng định KTHP Câu 35: \"Yếu tố xác đáng...\")",
      "Vì Tin và Thông tin hoàn toàn là một khái niệm",
      "Vì phương án A và B mâu thuẫn với nhau",
      "Vì không có câu nào nói về Tin và Thông tin trong Chương 1"
    ],
    "ans": 0,
    "hint": "So sánh nguyên văn Đề mẫu 801 Câu 32 với KTHP 2021–2022 Câu 35.",
    "underlyingConcept": "Đối chiếu câu hỏi mâu thuẫn khẳng định/phủ định giữa hai kỳ thi.",
    "exp": "Ở KTHP 2021–2022 Câu 35, đề hỏi khẳng định (\"Yếu tố xác đáng...\") nên D (\"Cả ba phương án trên\") hoàn toàn hợp lệ. Sang Đề mẫu 801 Câu 32 khi gõ nhầm thêm chữ \"KHÔNG\" mà giữ nguyên 4 phương án khiến cả A, B, C đều đúng dẫn đến mất tính đơn nghiệm.",
    "distractorExplanations": [
      "Đúng theo phân tích tài liệu nguồn: Ở KTHP 2021–2022 Câu 35 là câu hỏi khẳng định (\"Yếu tố xác đáng...\"), còn Đề mẫu 801 Câu 32 thêm nhầm chữ \"KHÔNG\" khiến cả 3 mệnh đề A, B, C đều đúng dẫn đến mất tính đơn nghiệm của phương án D.",
      "Tin và Thông tin là 2 khái niệm phân biệt rõ.",
      "Cả 3 ví von nội dung–hình thức, lõi–vỏ, biểu đạt–cần biểu đạt đều đồng nhất đúng.",
      "Bài 1 Chương 1 định nghĩa rất rõ cặp khái niệm này."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 32",
        "provenance": "ambiguous"
      },
      {
        "documentId": "src-0076",
        "location": "Đề cuối kỳ 2021–2022 · Câu 35",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mục này giải thích minh bạch một lỗi câu chữ/quy ước được phát hiện trong tài liệu nguồn lịch sử (KTHP 2021–2022, Giữa kỳ 2024 hoặc Đề mẫu 801) và đã được cô lập khỏi ngân hàng đề thi tự động (examEligible = false) để bảo toàn tính chính xác học thuật. Cụ thể trong bài toán này: Ở KTHP 2021–2022 Câu 35, đề hỏi khẳng định (\"Yếu tố xác đáng...\") nên D (\"Cả ba phương án trên\") hoàn toàn hợp lệ. Sang Đề mẫu 801 Câu 32 khi gõ nhầm thêm chữ \"KHÔNG\" mà giữ nguyên 4 phương án khiến cả A, B, C đều đúng dẫn đến mất tính đơn nghiệm.",
      "formulaLatex": "\\[I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j) \\neq I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Phân biệt rạch ròi nguồn lỗi: (a) Đề thi cũ viết nhầm chữ \"tương hỗ\" bên cạnh ký hiệu có điều kiện \\(I(a_i/b_j)\\) nhưng đáp án vẫn chấm theo công thức \\(-\\log_2 p(a_i\\mid b_j)\\); (b) Câu chữ thêm từ phủ định \"KHÔNG\" nhưng giữ nguyên phương án \"Cả ba đều đúng\"; (c) Nhánh đồng xác suất Huffman đổi vị trí làm đổi chuỗi bit cụ thể nhưng bảo toàn \\(L_{\\text{tb}}\\).",
      "example": "Đối chiếu Đề mẫu 801 Câu 19/21 đã đính chính tên gọi cho \\(I(a_i/b_j)\\) thành \"lượng thông tin có điều kiện\", tách biệt hẳn với \"lượng thông tin tương hỗ\" \\(I(a_i;b_j)\\).",
      "takeaway": "Hệ thống giữ nguyên chứng cứ gốc trong mục Nguồn tham chiếu, giải thích sai sót của bản cũ và không đưa các câu mập mờ này vào đề thi chính thức."
    }
  },
  {
    "id": 69,
    "stableId": "cslttt-q-0069",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Mục đích chính của Mã hóa nguồn (Source Coding) khác với Mã hóa kênh (Channel Coding) ở điểm nào?",
    "opts": [
      "Mã hóa nguồn giảm độ dư thống kê để tăng tính hữu hiệu (nén tin); Mã hóa kênh chủ động thêm bit kiểm tra có quy luật để chống nhiễu tăng độ tin cậy",
      "Mã hóa nguồn thêm càng nhiều bit dư càng tốt; Mã hóa kênh xóa bỏ hoàn toàn bit dư",
      "Cả hai đều có mục đích duy nhất là mật mã hóa bảo mật bản tin",
      "Mã hóa nguồn chỉ dùng cho tín hiệu liên tục, không dùng cho nguồn rời rạc"
    ],
    "ans": 0,
    "hint": "Nhớ cặp mục tiêu đối lập: Nén nguồn (hữu hiệu) vs Thêm dư có kiểm soát ở kênh (độ tin cậy).",
    "underlyingConcept": "Phân biệt mục đích Mã hóa nguồn vs Mã hóa kênh.",
    "exp": "Mã hóa nguồn tìm cách đưa \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\) để tiết kiệm kênh; Mã hóa kênh thêm \\(r = n - k\\) bit kiểm tra để tạo khoảng cách Hamming d₀ phát hiện và sửa sai trên đường truyền.",
    "distractorExplanations": [
      "Đúng: Mã hóa nguồn rút gọn độ dư thống kê để nén độ dài bản tin xuống gần Entropy (tăng tính hữu hiệu); trái lại Mã hóa kênh chủ động thêm bit dư kiểm tra có quy luật để phát hiện/sửa sai (tăng độ tin cậy).",
      "Đảo ngược mục tiêu của hai bước mã hóa.",
      "Bảo mật là vai trò của khối Mã mật (Cryptography), không phải mục tiêu chung của nén tin/chống nhiễu.",
      "Huffman, Shannon–Fano là mã hóa nguồn cho nguồn rời rạc."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Trang 1–4",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Mã hóa nguồn tìm cách đưa \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\) để tiết kiệm kênh; Mã hóa kênh thêm \\(r = n - k\\) bit kiểm tra để tạo khoảng cách Hamming d₀ phát hiện và sửa sai trên đường truyền.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 70,
    "stableId": "cslttt-q-0070",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho tập từ mã nhị phân \\(C = {\\)0, 10, 110, 111}. Bộ mã C thuộc loại nào?",
    "opts": [
      "Mã không đều, giải mã đơn trị và là mã tiền tố (Prefix / tách được ngay)",
      "Mã đều vì mọi từ mã đều dùng chung bảng chữ cái {0, 1}",
      "Không phải mã giải mã đơn trị vì có từ mã chứa nhiều bit `1`",
      "Vi phạm bất đẳng thức Kraft nên không thể tách từ ở đầu thu"
    ],
    "ans": 0,
    "hint": "Kiểm tra không có từ mã nào là phần đầu của từ mã khác và ∑ \\(2^{-l_{i}}\\) = 1.",
    "underlyingConcept": "Nhận diện mã Prefix (Instantaneous code).",
    "exp": "Các độ dài (1, 2, 3, 3) khác nhau nên là mã không đều; không từ mã nào nằm ở đầu từ mã khác nên là mã Prefix (tách ngay không cần nhìn trước).",
    "distractorExplanations": [
      "Đúng: Độ dài các từ mã khác nhau \\((1,2,3,3)\\) nên là mã không đều; không có từ mã nào đứng làm tiền tố của từ mã khác (ví dụ `0` không mở đầu `10, 110, 111`) nên là mã Prefix giải mã tức thì.",
      "Mã đều đòi hỏi TẤT CẢ từ mã có cùng độ dài.",
      "Chứa nhiều bit `1` không vi phạm tính đơn trị miễn sao không làm tiền tố của nhau.",
      "Tổng \\(Kraft = 1/2 + 1/4 + 1/8 + 1/8\\) = \\(1 \\le 1\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Phân loại mã",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Các độ dài (1, 2, 3, 3) khác nhau nên là mã không đều; không từ mã nào nằm ở đầu từ mã khác nên là mã Prefix (tách ngay không cần nhìn trước).",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 71,
    "stableId": "cslttt-q-0071",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Bộ độ dài từ mã nhị phân dự kiến nào sau đây KHÔNG THỂ lập thành một bộ mã giải mã đơn trị?",
    "opts": [
      "l = (1, 2, 2, 3)",
      "l = (1, 2, 3, 3)",
      "l = (2, 2, 2, 2)",
      "l = (1, 3, 3, 3, 3)"
    ],
    "ans": 0,
    "hint": "Tính tổng Kraft ∑ \\(2^{-l_{i}}\\); bộ nào lớn hơn 1 thì vi phạm định lý Kraft–McMillan.",
    "underlyingConcept": "Áp dụng Bất đẳng thức Kraft–McMillan ∑ \\(m^{-l_{i}}\\) \\(\\le\\) 1.",
    "exp": "Với l = (1, 2, 2, 3): ∑ \\(2^{-l_{i}}\\) = 1/2 + 1/4 + 1/4 + 1/\\(8 = 1\\),\\(125 > 1\\) ⇒ vi phạm McMillan nên không tồn tại bất kỳ mã giải mã đơn trị nào! Ba bộ còn lại có tổng lần lượt là 1, 1 và 1.",
    "distractorExplanations": [
      "Đúng: Tính tổng Kraft của \\(l=(1,2,2,3)\\): \\(2^{-1}+2^{-2}+2^{-2}+2^{-3}=0,5+0,25+0,25+0,125=1,125 > 1\\). Vì vượt quá \\(1\\), theo định lý McMillan không tồn tại bất kỳ bộ mã giải mã đơn trị nào có bộ độ dài này.",
      "Tổ\\(ng = 1/2 + 1/4 + 1/8 + 1/8\\) = \\(1 \\le 1\\) ⇒ lập được.",
      "Tổ\\(ng = 4\\)×1/4 = \\(1 \\le 1\\) ⇒ lập được (mã đều 2 bit).",
      "Tổ\\(ng = 1/2 + 4\\)×1/8 = \\(1 \\le 1\\) ⇒ lập được."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Kraft–McMillan",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Với l = (1, 2, 2, 3): ∑ \\(2^{-l_{i}}\\) = 1/2 + 1/4 + 1/4 + 1/\\(8 = 1\\),\\(125 > 1\\) ⇒ vi phạm McMillan nên không tồn tại bất kỳ mã giải mã đơn trị nào! Ba bộ còn lại có tổng lần lượt là 1, 1 và 1.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 72,
    "stableId": "cslttt-q-0072",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Xét quan hệ bao hàm chuẩn giữa các lớp mã nguồn rời rạc (Đề mẫu 801 Câu 22/36). Phát biểu nào sau đây đúng?",
    "opts": [
      "Mọi mã Prefix (tách được ngay) đều là mã giải mã đơn trị, nhưng có những mã giải mã đơn trị lại không phải mã Prefix",
      "Mọi mã giải mã đơn trị đều bắt buộc phải là mã Prefix",
      "Mọi mã không suy biến (từ mã khác nhau đôi một) đều giải mã được đơn trị",
      "Chỉ mã đều mới giải mã được đơn trị"
    ],
    "ans": 0,
    "hint": "Ví dụ kinh điển {0, 01, 011, 111} vẫn giải mã đơn trị (chờ bit kế tiếp) dù `0` là tiền tố của `01`.",
    "underlyingConcept": "Hệ phân cấp lớp mã: Prefix ⊂ Giải mã đơn trị ⊂ Không suy biến.",
    "exp": "Quan hệ chặt: Mã Prefix ⊂ Mã giải mã đơn trị (UD) ⊂ Mã không suy biến. Mã {0, 01} là UD nhưng không phải Prefix; mã {0, 1, 01} không suy biến nhưng `01` nhập nhằng với `0 + 1`.",
    "distractorExplanations": [
      "Đúng: Tập mã Prefix nằm lọt bên trong tập mã giải mã đơn trị (UD): mọi mã Prefix đều giải mã đơn trị (và tức thì), nhưng tồn tại mã giải mã đơn trị như \\(\\{0, 01\\}\\) không phải là mã Prefix.",
      "Ngược chiều bao hàm: UD rộng hơn Prefix.",
      "{0, 1, 01} có 3 từ mã khác nhau nhưng giải mã nhập nhằng `01`.",
      "Mã không đều Prefix (Huffman) vẫn giải mã đơn trị hoàn hảo."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 22, 36",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Quan hệ chặt: Mã Prefix ⊂ Mã giải mã đơn trị (UD) ⊂ Mã không suy biến. Mã {0, 01} là UD nhưng không phải Prefix; mã {0, 1, 01} không suy biến nhưng `01` nhập nhằng với `0 + 1`.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 73,
    "stableId": "cslttt-q-0073",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho tập từ mã \\(C = {\\)0, 01, 10}. Chuỗi nhị phân nào sau đây chứng minh C KHÔNG phải mã giải mã đơn trị?",
    "opts": [
      "Chuỗi `010` (tách được thành `0 + 10` hoặc `01 + 0`)",
      "Chuỗi `00`",
      "Chuỗi `101`",
      "Chuỗi `011`"
    ],
    "ans": 0,
    "hint": "Tìm chuỗi ngắn nhất tách được thành 2 dãy tin khác nhau từ {0, 01, 10}.",
    "underlyingConcept": "Phản ví dụ tính giải mã đơn trị.",
    "exp": "Chuỗi `010` vừa tách được thành `0` + `10` (tin 1 rồi tin 3), vừa tách được thành `01` + `0` (tin 2 rồi tin 1) nên không giải mã đơn trị.",
    "distractorExplanations": [
      "Đúng: Chuỗi `010` có hai cách phân tích khác nhau hợp lệ từ \\(C\\): `0` + `10` (từ mã 1 rồi từ mã 3) hoặc `01` + `0` (từ mã 2 rồi từ mã 1), do đó không giải mã đơn trị.",
      "`00` chỉ tách duy nhất thành `0 + 0`.",
      "`101` thậm chí không ghép trọn vẹn hết ký tự cuối từ từ mã nào trong C.",
      "Chuỗi `011` không phải phản ví dụ nhập nhằng vì thậm chí không thể ghép thành một dãy từ mã hợp lệ nào từ bộ \\(C = \\{0, 01, 10\\}\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Điều kiện đơn trị",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Chuỗi `010` vừa tách được thành `0` + `10` (tin 1 rồi tin 3), vừa tách được thành `01` + `0` (tin 2 rồi tin 1) nên không giải mã đơn trị.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 74,
    "stableId": "cslttt-q-0074",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Khi sử dụng bảng chữ cái TAM PHÂN \\(m = 3\\) để mã hóa 5 tin với bộ độ dài l = (1, 2, 2, 2, 3), tổng Kraft ∑ \\(3^{-l_{i}}\\) bằng bao nhiêu và có lập được mã Prefix không?",
    "opts": [
      "Tổ\\(ng = 0,7037\\) \\(\\approx\\) 0,\\(7037 \\le 1\\) → Có thể lập mã Prefix",
      "Tổ\\(ng = 1\\),\\(2500 > 1\\) → Không thể lập mã Prefix",
      "Tổ\\(ng = 1,0000\\) → Vừa khít cây tam phân",
      "Bất đẳng thức Kraft chỉ áp dụng cho \\(m = 2\\)"
    ],
    "ans": 0,
    "hint": "Tính 3⁻¹ + 3·3⁻² + \\(3^{-3} = 1/3 + 3/9 + 1/27\\).",
    "underlyingConcept": "Bất đẳng thức Kraft tổng quát cho cơ số \\(m > 2\\).",
    "exp": "Với \\(m = 3\\): 3⁻¹ + 3×3⁻² + \\(3^{-3} = 9/27 + 9/27 + 1/27\\) = 19/\\(27 \\approx 0\\),\\(7037 \\le 1\\) ⇒ hoàn toàn lập được mã Prefix tam phân.",
    "distractorExplanations": [
      "Đúng: Với bảng mã tam phân \\(m=3\\), tổng Kraft bằng \\(3^{-1}+3\\cdot 3^{-2}+3^{-3}=9/27+9/27+1/27=19/27 \\approx 0,7037 \\le 1\\), đủ điều kiện để dựng mã Prefix tam phân.",
      "1,25 là tính nhầm bằng cơ số \\(m = 2\\): 1/2 + 3/4 + 1/8.",
      "Chưa bằng 1 (vì còn dư tới 8 nhánh độ dài 3).",
      "Định lý Kraft đúng với mọi cơ số nguyên \\(m \\ge 2\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Kraft m-phân",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Với \\(m = 3\\): 3⁻¹ + 3×3⁻² + \\(3^{-3} = 9/27 + 9/27 + 1/27\\) = 19/\\(27 \\approx 0\\),\\(7037 \\le 1\\) ⇒ hoàn toàn lập được mã Prefix tam phân.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 75,
    "stableId": "cslttt-q-0075",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn 4 tin p = (0,4; 0,3; 0,2; 0,1) được mã hóa nhị phân với độ dài l = (1, 2, 3, 3). Độ dài trung bình \\(L_{\\text{tb}}\\) và hiệu suất mã hóa \\(\\eta\\) lần lượt bằng:",
    "opts": [
      "\\(L_{\\text{tb}} = 1,9\\) bit/tin; \\(\\eta \\approx 97,18\\)%",
      "\\(L_{\\text{tb}} = 2,25\\) bit/tin; \\(\\eta \\approx 82,07\\)%",
      "\\(L_{\\text{tb}} = 1,90\\) bit/tin; \\(\\eta = 100,00\\)%",
      "\\(L_{\\text{tb}} = 2,00\\) bit/tin; \\(\\eta \\approx 92,32\\)%"
    ],
    "ans": 0,
    "hint": "\\(L_{\\text{tb}} = 0,4\\times 1 + 0,3\\times 2 + 0,2\\times 3 + 0,1\\times 3\\) = 1,9; \\(\\eta = H(A)/L_{\\text{tb}}\\).",
    "underlyingConcept": "Tính \\(L_{\\text{tb}}\\) và hiệu suất mã \\(\\eta\\).",
    "exp": "\\(L_{\\text{tb}} = 0,4 + 0,6 + 0,6 + 0,3\\) = 1,90 bit/tin. \\(H(A) = 1,8464\\) bit/tin ⇒ \\(\\eta = H(A)/1\\),\\(90 \\approx 97,18\\)%.",
    "distractorExplanations": [
      "Đúng: \\(L_{\\text{tb}} = 0,4(1)+0,3(2)+0,2(3)+0,1(3) = 1,9\\text{ bit/tin}\\); với \\(H(A)\\approx 1,8464\\text{ bit/tin}\\), hiệu suất đạt \\(\\eta = 1,8464/1,90 \\approx 97,18\\%\\).",
      "2,25 là trung bình cộng giản đơn (1+2+3+3)/4 không nhân với xác suất.",
      "Không đạt 100% vì 0,4 và 0,3 không phải \\(2^{-k}\\).",
      "\\(2,00\\text{ bit/tin}\\) là độ dài của bộ mã ĐỀU 4 tin \\((2,2,2,2)\\), không phải độ dài trung bình của bộ mã không đều đã cho."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Độ dài trung bình & Hiệu suất",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: \\(L_{\\text{tb}} = 0,4 + 0,6 + 0,6 + 0,3\\) = 1,90 bit/tin. \\(H(A) = 1,8464\\) bit/tin ⇒ \\(\\eta = H(A)/1\\),\\(90 \\approx 97,18\\)%.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 76,
    "stableId": "cslttt-q-0076",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu cần mã hóa đều (cùng độ dài l₀) bằng bảng chữ cái nhị phân cho một nguồn gồm \\(s = 29\\) tin phân biệt, độ dài từ mã tối thiểu l₀ phải bằng bao nhiêu bit?",
    "opts": [
      "5 bit",
      "4 bit",
      "29 bit",
      "6 bit"
    ],
    "ans": 0,
    "hint": "Điều kiện mã đều: \\(2^{l_{0}}\\) \\(\\ge\\) \\(s = 29\\).",
    "underlyingConcept": "Độ dài từ mã đều tối thiểu \\(l_{0} = \\lceil log_m s\\rceil\\).",
    "exp": "Với \\(l_{0} = 4 th\\)ì \\(2^{4}\\) = \\(16 < 29\\) (không đủ); với \\(l_{0} = 5 th\\)ì \\(2^{5}\\) = \\(32 \\ge 29\\) (đủ) ⇒ tối thiểu cần 5 bit.",
    "distractorExplanations": [
      "Đúng: Bộ mã đều \\(l_0\\) bit biểu diễn tối đa \\(2^{l_0}\\) tin phân biệt. Vì \\(2^4 = 16 < 29 \\le 32 = 2^5\\), cần tối thiểu \\(l_0 = 5\\text{ bit}\\).",
      "4 bit chỉ biểu diễn được tối đa 16 tin.",
      "29 bit chỉ dùng cho mã one-hot, quá lãng phí.",
      "6 bit thừa so với mức tối thiểu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Mã đều",
        "provenance": "derived"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Với \\(l_{0} = 4 th\\)ì \\(2^{4}\\) = \\(16 < 29\\) (không đủ); với \\(l_{0} = 5 th\\)ì \\(2^{5}\\) = \\(32 \\ge 29\\) (đủ) ⇒ tối thiểu cần 5 bit.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 77,
    "stableId": "cslttt-q-0077",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Nếu một bộ mã nhị phân không đều đạt hiệu suất \\(\\eta = 100\\)% (tức \\(L_{\\text{tb}} = H(A)\\)) trên nguồn không nhớ, điều kiện nào về xác suất \\(p(a_{i})\\) phải thỏa mãn?",
    "opts": [
      "Mọi xác suất đều có dạng lũy thừa nguyên âm của 2: \\(p(a_{i}) = 2^{-l_{i}\\)}",
      "Các tin phải đồng xác suất bất kể số lượng s",
      "Bộ mã không cần thỏa mãn bất đẳng thức Kraft",
      "Nguồn chỉ có tối đa 2 tin"
    ],
    "ans": 0,
    "hint": "\\(\\eta = 1\\) ⇔ \\(L_{\\text{tb}} = H(A)\\) ⇔ \\(l_{i} = -\\log_2\\) \\(p(a_{i})\\) đều là số nguyên dương.",
    "underlyingConcept": "Điều kiện đạt hiệu suất mã 100%.",
    "exp": "Vì lᵢ nguyên và ∑ \\(2^{-l_{i}}\\) = 1 khi cây đầy, muốn \\(L_{\\text{tb}}\\) = ∑ \\(p(a_{i})\\)lᵢ trùng khớp ∑ −\\(p(a_{i})\\)\\(\\log_2 p(a_{i})\\) thì mọi tin phải thỏa \\(l_{i} = -\\log_2\\) \\(p(a_{i})\\) ⇔ \\(p(a_{i}) = 2^{-l_{i}\\)}.",
    "distractorExplanations": [
      "Đúng: Do \\(\\eta = H(A)/L_{\\text{tb}} = 1 \\Leftrightarrow \\sum p_i (l_i + \\log_2 p_i) = 0\\) kết hợp cây đầy \\(\\sum 2^{-l_i}=1\\), dấu bằng xảy ra khi và chỉ khi \\(p(a_i) = 2^{-l_i}\\) với mọi \\(i\\).",
      "Nếu \\(s = 3\\) đồng xác suất \\(p = 1/3\\), \\(H = 1\\),\\(585 < L_Huffman = 1\\),667 nên không đạt 100%.",
      "Mọi bộ mã giải mã đơn trị đều phải thỏa Kraft.",
      "Ví dụ bộ 4 tin hay 8 tin lũy thừa âm của 2 đều đạt 100%."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Điều kiện tối ưu",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Vì lᵢ nguyên và ∑ \\(2^{-l_{i}}\\) = 1 khi cây đầy, muốn \\(L_{\\text{tb}}\\) = ∑ \\(p(a_{i})\\)lᵢ trùng khớp ∑ −\\(p(a_{i})\\)\\(\\log_2 p(a_{i})\\) thì mọi tin phải thỏa \\(l_{i} = -\\log_2\\) \\(p(a_{i})\\) ⇔ \\(p(a_{i}) = 2^{-l_{i}\\)}.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 78,
    "stableId": "cslttt-q-0078",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Khi bộ mã có cơ số \\(m = 3\\) cho hiệu suất \\(\\eta = 94,25\\)%, độ dư tương đối R_mã của bộ mã bằng bao nhiêu?",
    "opts": [
      "5,75%",
      "94,25%",
      "31,42%",
      "0%"
    ],
    "ans": 0,
    "hint": "R_mã = 1 − \\(\\eta\\).",
    "underlyingConcept": "Tính độ dư bộ mã R_mã = 1 − \\(\\eta\\).",
    "exp": "Theo công thức R_mã = 1 − \\(\\eta = 100\\)% − 94,25% = 5,75%.",
    "distractorExplanations": [
      "Đúng: Theo định nghĩa, độ dư tương đối của bộ mã liên hệ trực tiếp với hiệu suất qua \\(R_{\\text{mã}} = 1 - \\eta = 100\\% - 94,25\\% = 5,75\\%\\).",
      "\\(94,25\\%\\) là hiệu suất mã hóa \\(\\eta\\) mà đề bài đã cho, không phải độ dư tương đối \\(R_{\\text{mã}}\\).",
      "Cơ số \\(m = 3\\) đã được tính vào công thức hiệu suất \\(\\eta = H(A)/(L_{\\text{tb}}\\log_2 3)\\) rồi, không chia thêm 3 khi suy ra \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "Chỉ bằng 0% khi hiệu suất đạt 100%."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Độ dư mã",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Theo công thức R_mã = 1 − \\(\\eta = 100\\)% − 94,25% = 5,75%.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 79,
    "stableId": "cslttt-q-0079",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một nguồn tin có Entropy \\(H(A) = 2,1\\) bit/tin được mã hóa bằng bảng mã TAM PHÂN (\\(m = 3\\)) có độ dài trung bình \\(L_{\\text{tb}} = 1,5 k\\)ý hiệu/tin. Hiệu suất mã \\(\\eta\\) bằng khoảng bao nhiêu?",
    "opts": [
      "88,33%",
      "140,00%",
      "71,43%",
      "46,67%"
    ],
    "ans": 0,
    "hint": "Đừng quên nhân \\(L_{\\text{tb}}\\) với \\(\\log_2(m) = \\log_2(3)\\) \\(\\approx\\) 1,585: \\(\\eta = H(A)\\) / (\\(L_{\\text{tb}}\\) · log₂ 3)!",
    "underlyingConcept": "Hiệu suất mã hóa m-phân \\(\\eta = H(A)\\)/(\\(L_{\\text{tb}}\\)·log₂ m).",
    "exp": "\\(\\eta = H(A)\\) / (\\(L_{\\text{tb}}\\) · log₂ 3) = 2,1 / (1,5 × 1,58496) = 2,1 / \\(2,3774 \\approx 88,33\\)%.",
    "distractorExplanations": [
      "Đúng: Khi mã hóa bằng cơ số \\(m = 3\\), một ký hiệu mã mang tối đa \\(\\log_2(3) \\approx 1,585\\text{ bit}\\), do đó \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\cdot\\log_2 3} = \\frac{2,1}{1,5\\times 1,58496} \\approx 88,33\\%\\).",
      "140% (>100% vô lý!) do quên nhân \\(\\log_2(3)\\) ở mẫu số!",
      "71,43% là lấy nghịch đảo 1,5/2,1.",
      "46,67% là chia nhầm thêm cho 3 thay vì \\(\\log_2(3)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Hiệu suất mã cơ số m",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: \\(\\eta = H(A)\\) / (\\(L_{\\text{tb}}\\) · log₂ 3) = 2,1 / (1,5 × 1,58496) = 2,1 / \\(2,3774 \\approx 88,33\\)%.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 80,
    "stableId": "cslttt-q-0080",
    "ch": "C3",
    "unitId": "lu-cslttt-05",
    "cloEntryId": "BP-C3-LO21",
    "cloCode": "LO-2.1",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Bộ mã nhị phân \\(C = {\\)10, 01, 11, 00} không cần dấu cách vẫn tách từ được ở phía thu vì sao?",
    "opts": [
      "Vì C là mã đều độ dài \\(l_{0} = 2\\) bit (và tự động là mã Prefix không trùng đầu nhau)",
      "Vì tổng xác suất các tin bằng 0,5",
      "Vì trong C có từ mã chứa cả `0` và `1`",
      "Vì C không thỏa mãn bất đẳng thức Kraft"
    ],
    "ans": 0,
    "hint": "Mọi mã đều phân biệt đôi một đều là mã tách được ngay.",
    "underlyingConcept": "Tính tự đồng bộ độ dài của mã đều.",
    "exp": "Mã đều với các từ mã khác nhau đôi một thì không thể có từ mã nào là tiền tố thật sự của từ mã khác, nên luôn tách cứ 2 bit một từ mã.",
    "distractorExplanations": [
      "Đúng: Bộ mã có mọi từ mã đều dài đúng \\(l_0 = 2\\text{ bit}\\) và đôi một khác nhau, nên hai từ mã bất kỳ không thể trùng phần đầu của nhau — luôn tự động là mã Prefix tách cứ 2 bit một lần.",
      "Tổng xác suất luôn phải bằng 1.",
      "Việc chứa `0` và `1` không tự đảm bảo tách từ nếu độ dài khác nhau và vi phạm Prefix.",
      "Tổng \\(Kraft = 4\\)×(1/4) = 1 thỏa hoàn hảo Kraft."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Mã đều vs Prefix",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã hóa nguồn nén tin bằng cách rút gọn độ dư thống kê (làm giảm \\(L_{\\text{tb}}\\) tiến sát \\(H(A)\\)), trái ngược với Mã hóa kênh thêm bit kiểm tra để chống nhiễu. Một bộ mã không đều chỉ dùng được thực tế nếu tách được từ mã đơn trị khi nối liền không dấu cách, trong đó mã Tiền tố (Prefix — không từ mã nào là phần đầu của từ mã khác) giải mã tức thì mà không cần đợi đọc các bit phía sau. Cụ thể trong bài toán này: Mã đều với các từ mã khác nhau đôi một thì không thể có từ mã nào là tiền tố thật sự của từ mã khác, nên luôn tách cứ 2 bit một từ mã.",
      "formulaLatex": "\\[\\text{Prefix} \\subset \\text{Giải mã đơn trị (UD)} \\subset \\text{Không suy biến}, \\qquad \\sum_{i=1}^s m^{-l_i} \\le 1 \\text{ (Kraft–McMillan)}\\]",
      "comparison": "Bất đẳng thức Kraft–McMillan \\(\\sum m^{-l_i} \\le 1\\) là điều kiện CẦN VÀ ĐỦ để tồn tại mã Prefix (và mọi mã UD) với bộ độ dài \\(\\{l_i\\}\\) ở cơ số \\(m\\). Khi bộ mã đều có chiều dài \\(l_0\\), cần \\(m^{l_0} \\ge s\\); hiệu suất mã cơ số \\(m\\) bắt buộc chia cho \\(\\log_2 m\\): \\(\\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}\\), và độ dư mã hóa là \\(R_{\\text{mã}} = 1 - \\eta\\).",
      "example": "Bộ độ dài \\(l=(1,2,2,3)\\) cho tổng Kraft \\(1/2 + 1/4 + 1/4 + 1/8 = 1,125 > 1\\) nên chắc chắn KHÔNG lập được bất kỳ bộ mã giải mã đơn trị nào. Còn bộ mã \\(\\{0, 01\\}\\) tuy giải mã đơn trị (nối tiếp luôn phân tách được dựa vào bit `0` khởi đầu) nhưng KHÔNG phải Prefix vì `0` là đầu của `01`.",
      "takeaway": "Luôn kiểm tra tổng Kraft \\(\\sum m^{-l_i}\\le 1\\) trước tiên; tính hiệu suất \\(\\eta\\) ở cơ số \\(m\\neq 2\\) phải chia mẫu cho \\(\\log_2 m\\)."
    }
  },
  {
    "id": 81,
    "stableId": "cslttt-q-0081",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Theo Định lý Shannon thứ nhất về mã hóa nguồn trên kênh không nhiễu, độ dài trung bình \\(L_{\\text{tb}}\\) của một bộ mã tối ưu cơ số m luôn thỏa mãn bất đẳng thức nào?",
    "opts": [
      "\\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\)",
      "\\(0 \\le L_{\\text{tb}} < H_m(A)\\)",
      "\\(L_{\\text{tb}} = H_m(A) - 1\\)",
      "\\(L_{\\text{tb}} \\ge 2\\cdot H_m(A)\\)"
    ],
    "ans": 0,
    "hint": "Không thể nén dưới Entropy H_m(A), và với mã tối ưu 1 tin chỉ dư tối đa nhỏ hơn 1 ký hiệu.",
    "underlyingConcept": "Định lý Shannon thứ I (Mã hóa nguồn không nhiễu).",
    "exp": "Định lý Shannon I khẳng định: mọi mã giải mã đơn trị đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã Prefix đạt \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\).",
    "distractorExplanations": [
      "Đúng: Định lý mã hóa nguồn trên kênh không nhiễu (Shannon I) khẳng định không thể nén dưới Entropy \\(H_m(A)\\) và luôn tồn tại mã Prefix thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\).",
      "Không có mã giải mã đơn trị nào đạt \\(L_{\\text{tb}} < H_m(A)\\).",
      "\\(L_{\\text{tb}}\\) không bao giờ nhỏ hơn H_m(A).",
      "Cận trên của Định lý Shannon I cho mỗi tin chỉ cộng thêm tối đa \\(1\\) ký hiệu so với \\(H_m(A)\\), không nhân hệ số \\(2\\) lên \\(2 H_m(A)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Định lý Shannon I",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Định lý Shannon I khẳng định: mọi mã giải mã đơn trị đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã Prefix đạt \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 82,
    "stableId": "cslttt-q-0082",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn 8 tin có xác suất (1/2, 1/4, 1/8, 1/32, 1/32, 1/32, 1/64, 1/64) (Đề mẫu 801 Câu 38). Dùng mã Huffman nhị phân chuẩn KMA (trê\\(n=1\\), dướ\\(i=0\\), giữ ổn định khi đồng hạng), độ dài từ mã của tin a₇ và độ dài trung bình \\(L_{\\text{tb}}\\) là:",
    "opts": [
      "Từ mã `000001` (dài 6 bit); \\(L_{\\text{tb}} = 2,03125\\) bit/tin",
      "Từ mã `00001` (dài 5 bit); \\(L_{\\text{tb}} = 2,0000\\) bit/tin",
      "Từ mã `111110` (dài 6 bit); \\(L_{\\text{tb}} = 2,5000\\) bit/tin",
      "Từ mã `000001` (dài 6 bit); \\(L_{\\text{tb}} = 3,0000\\) bit/tin"
    ],
    "ans": 0,
    "hint": "Mọi \\(p(a_{i})\\) đều là \\(2^{-k}\\) nên \\(l(a_{7}) = -\\log_2(1/64)\\) = 6 bit và \\(L_{\\text{tb}} = H(A)\\).",
    "underlyingConcept": "Thuật toán Huffman 8 tin Đề mẫu 801 Q38.",
    "exp": "a₁(1/2)→`1`, a₂(1/4)→`01`, a₃(1/8)→`001`, 3 tin 1/32 dài 5 bit, a₇(1/64)→`000001`, a₈(1/64)→`000000`. \\(L_{\\text{tb}} = 0,5(1)+0,25(2)+0,125(3)+3/32(5)+2/64(6)\\) = 2,03125 bit/tin.",
    "distractorExplanations": [
      "Đúng: Sắp 8 xác suất giảm dần và gộp theo quy ước KMA (trên = `1`, dưới = `0`): \\(a_1(1/2)\\) dài 1 bit, \\(a_2(1/4)\\) dài 2 bit, \\(a_3(1/8)\\) dài 3 bit, nhóm \\(1/32\\) dài 5 bit, \\(a_7, a_8 (1/64)\\) dài 6 bit (`000001`, `000000`), cho \\(L_{\\text{tb}} = 2,03125\\text{ bit/tin}\\).",
      "5 bit là độ dài của nhóm xác suất 1/32, không phải 1/64.",
      "Nhầm quy ước nhánh trên/dưới (cho a₁=`0`) và sai \\(L_{\\text{tb}}\\).",
      "3,0000 là mã đều 8 tin, chưa nén."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 38",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: a₁(1/2)→`1`, a₂(1/4)→`01`, a₃(1/8)→`001`, 3 tin 1/32 dài 5 bit, a₇(1/64)→`000001`, a₈(1/64)→`000000`. \\(L_{\\text{tb}} = 0,5(1)+0,25(2)+0,125(3)+3/32(5)+2/64(6)\\) = 2,03125 bit/tin.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 83,
    "stableId": "cslttt-q-0083",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Lập mã Huffman nhị phân cho nguồn 5 tin có xác suất (0,4; 0,2; 0,2; 0,1; 0,1). Độ dài từ mã trung bình \\(L_{\\text{tb}}\\) và hiệu suất mã \\(\\eta\\) đạt được bằng bao nhiêu?",
    "opts": [
      "\\(L_{\\text{tb}} = 2,2\\) bit/tin; \\(\\eta \\approx 96,45\\)%",
      "\\(L_{\\text{tb}} = 2,40\\) bit/tin; \\(\\eta \\approx 88,41\\)%",
      "\\(L_{\\text{tb}} = 2,00\\) bit/tin; \\(\\eta = 100,00\\)%",
      "\\(L_{\\text{tb}} = 2,50\\) bit/tin; \\(\\eta \\approx 84,88\\)%"
    ],
    "ans": 0,
    "hint": "Các độ dài thu được sau khi gộp cây Huffman là (1, 2, 3, 3, 3) hay (2, 2, 2, 3, 3) đều cho \\(L_{\\text{tb}} = 2,2\\) bit/tin!",
    "underlyingConcept": "Tính \\(L_{\\text{tb}}\\) và hiệu suất mã Huffman bất biến.",
    "exp": "Khi gộp 0,1+\\(0,1=0,2\\) → gộp 0,2+\\(0,2=0,4\\) → hai nút 0,4, 0,4, 0,2 tạo bộ độ dài {1, 2, 3, 3, 3} hoặc {2, 2, 2, 3, 3} đều cho \\(L_{\\text{tb}} = 2,2\\) bit/tin, \\(H = 2,1219\\), \\(\\eta = 96,45\\)%.",
    "distractorExplanations": [
      "Đúng: Gộp cặp nhỏ nhất \\((0,1+0,1)=0,2 \\to (0,2+0,2)=0,4\\); cây kết thúc có các độ dài \\(\\{1,2,3,3,3\\}\\) hoặc \\(\\{2,2,2,3,3\\}\\), đều cho \\(L_{\\text{tb}} = 2,2\\text{ bit/tin}\\) và \\(\\eta = 2,1219/2,2 \\approx 96,45\\%\\).",
      "2,40 kém tối ưu hơn Huffman.",
      "Không có mã Prefix nào đạt \\(L_{\\text{tb}} = 2\\),\\(00 < H(A) = 2\\),1219!",
      "\\(2,50\\text{ bit/tin}\\) lớn hơn giá trị tối ưu Huffman (lỗi khi gộp nút không ưu tiên chọn hai xác suất nhỏ nhất ở mỗi bước)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Cấu trúc Huffman 5 tin",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Khi gộp 0,1+\\(0,1=0,2\\) → gộp 0,2+\\(0,2=0,4\\) → hai nút 0,4, 0,4, 0,2 tạo bộ độ dài {1, 2, 3, 3, 3} hoặc {2, 2, 2, 3, 3} đều cho \\(L_{\\text{tb}} = 2,2\\) bit/tin, \\(H = 2,1219\\), \\(\\eta = 96,45\\)%.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 84,
    "stableId": "cslttt-q-0084",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Khi lập mã Huffman TAM PHÂN (cơ số \\(m = 3\\)) cho nguồn gồm 6 tin p = (0,30; 0,25; 0,20; 0,12; 0,08; 0,05), ta phải bổ sung bao nhiêu tin giả xác suất 0 và độ dài trung bình \\(L_{\\text{tb}}\\) thu được là:",
    "opts": [
      "Thêm 1 tin giả (\\(p=0\\)); \\(L_{\\text{tb}} = 1,58 k\\)ý hiệu/tin",
      "Không cần thêm tin giả; \\(L_{\\text{tb}} = 1,75 k\\)ý hiệu/tin",
      "Thêm 2 tin giả (\\(p=0\\)); \\(L_{\\text{tb}} = 1,90 k\\)ý hiệu/tin",
      "Thêm 1 tin giả; \\(L_{\\text{tb}} = 2,36 k\\)ý hiệu/tin"
    ],
    "ans": 0,
    "hint": "(6 − 1) mod (3 − 1) = \\(1 \\neq 0\\) ⇒ cần thêm \\(k = 1\\) tin giả để thành 7 nhánh.",
    "underlyingConcept": "Huffman m-phân có bổ sung tin giả \\(p = 0\\).",
    "exp": "Thêm 1 tin giả \\(p=0\\) ở đáy: bước 1 gộp (0,08+0,05+0)=0,13; bước 2 gộp (0,12+0,13+0,20)=0,45; bước 3 gộp (0,45+0,30+0,25)=1 ⇒ độ dài thật (1, 1, 2, 2, 3, 3) ⇒ \\(L_{\\text{tb}} = 1,58 k\\)ý hiệu/tin.",
    "distractorExplanations": [
      "Đúng: Với \\(m=3, s=6\\), kiểm tra \\((6-1)\\bmod(3-1)=1\\), suy ra cần bổ sung \\(k = 1\\) tin giả xác suất 0 ở đáy bảng; cây tam phân thu được độ dài thật \\((1,1,2,2,3,3)\\) cho \\(L_{\\text{tb}} = 1,58\\text{ ký hiệu/tin}\\).",
      "Nếu không thêm tin giả thì bước cuối chỉ còn 2 nhánh thay vì 3, mất tối ưu.",
      "Chỉ cần 1 tin giả là đủ (7 − 1 chia hết cho 2).",
      "2,36 là Entropy theo bit chứ không phải \\(L_{\\text{tb}}\\) tam phân."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Huffman m-phân",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Thêm 1 tin giả \\(p=0\\) ở đáy: bước 1 gộp (0,08+0,05+0)=0,13; bước 2 gộp (0,12+0,13+0,20)=0,45; bước 3 gộp (0,45+0,30+0,25)=1 ⇒ độ dài thật (1, 1, 2, 2, 3, 3) ⇒ \\(L_{\\text{tb}} = 1,58 k\\)ý hiệu/tin.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 85,
    "stableId": "cslttt-q-0085",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu cần dựng cây mã Huffman cơ số \\(m = 5\\) cho một nguồn gồm \\(s = 11\\) tin thật thì phải thêm bao nhiêu tin giả xác suất 0 trước khi gộp?",
    "opts": [
      "2 tin giả",
      "0 tin giả",
      "1 tin giả",
      "3 tin giả"
    ],
    "ans": 0,
    "hint": "Tìm k nhỏ nhấ\\(t \\ge 0\\) sao cho (11 + k − 1) chia hết cho (5 − 1) = 4.",
    "underlyingConcept": "Công thức kiểm tra số tin giả Huffman m-phân.",
    "exp": "(11 − 1) mod (5 − 1) = 10 mod \\(4 = 2\\) ⇒ cần thêm \\(k = 4 - 2\\) = 2 tin giả (tổng 13 nhánh: 13 → 9 → 5 → 1).",
    "distractorExplanations": [
      "Đúng: Mỗi bước gộp 5 nhánh thành 1 nhánh làm giảm \\(m-1 = 4\\) nút. Để dãy nút giảm khít về 1 ở gốc, \\((s+k-1)\\) phải chia hết cho 4; với \\(s=11\\), \\(11+2-1=12\\) chia hết cho 4 nên cần thêm \\(k = 2\\) tin giả.",
      "Nếu \\(k=0\\), ta chỉ có \\(11\\) tin; \\(11 - 1 = 10\\) không chia hết cho \\(4\\), bước gộp cuối cùng sẽ chỉ còn \\(3\\) nhánh thay vì \\(5\\).",
      "Với \\(k=1\\), tổng số nút là \\(12\\), khi đó \\(12 - 1 = 11\\) vẫn không chia hết cho \\(4\\).",
      "Với \\(k=3\\), tổng số nút là \\(14\\), mà \\(14 - 1 = 13\\) chia \\(4\\) dư \\(1\\); chỉ cần thêm đúng \\(2\\) tin giả là vừa đủ."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Điều kiện Huffman m-phân",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: (11 − 1) mod (5 − 1) = 10 mod \\(4 = 2\\) ⇒ cần thêm \\(k = 4 - 2\\) = 2 tin giả (tổng 13 nhánh: 13 → 9 → 5 → 1).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 86,
    "stableId": "cslttt-q-0086",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "So sánh nguyên lý thuật toán Shannon–Fano và thuật toán Huffman, điểm khác biệt cốt lõi nào làm Huffman tối ưu hơn?",
    "opts": [
      "Shannon–Fano chia nhóm cân bằng từ trên xuống (top-down) nên đôi khi chỉ gần tối ưu; Huffman gộp các xác suất nhỏ nhất từ dưới lên (bottom-up) chứng minh đạt \\(L_{\\text{tb}}\\) nhỏ nhất trong các mã Prefix 1-tin",
      "Huffman luôn đạt hiệu suất 100% còn Shannon–Fano luô\\(n < 50\\)%",
      "Shannon–Fano tạo ra mã không giải mã đơn trị",
      "Huffman chỉ dùng được cho các tin đồng xác suất"
    ],
    "ans": 0,
    "hint": "Top-down heuristic vs Bottom-up optimal.",
    "underlyingConcept": "So sánh Shannon–Fano vs Huffman.",
    "exp": "Huffman xây cây từ lá nhỏ nhất lên gốc nên đảm bảo luôn có \\(L_{\\text{tb}}\\) cực tiểu; Shannon–Fano chia đôi tổng xác suất từ gốc xuống nên đôi khi tạo ra \\(L_{\\text{tb}}\\) lớn hơn Huffman trên cùng phân bố.",
    "distractorExplanations": [
      "Đúng: Shannon–Fano chia từ gốc xuống (tham lam cục bộ), đôi khi không tối ưu toàn cục; trong khi Huffman gộp dần các xác suất nhỏ nhất từ lá lên gốc nên được chứng minh đạt \\(L_{\\text{tb}}\\) cực tiểu.",
      "Huffman không nhất thiết đạt 100% nếu \\(p(a_{i}) \\neq 2^{-k}\\), chỉ đạt cực tiểu khả thi.",
      "Cả Shannon–Fano và Huffman đều sinh ra mã Prefix (giải mã đơn trị).",
      "Huffman phát huy hiệu quả nhất khi xác suất KHÔNG đều."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Shannon–Fano & Huffman",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Huffman xây cây từ lá nhỏ nhất lên gốc nên đảm bảo luôn có \\(L_{\\text{tb}}\\) cực tiểu; Shannon–Fano chia đôi tổng xác suất từ gốc xuống nên đôi khi tạo ra \\(L_{\\text{tb}}\\) lớn hơn Huffman trên cùng phân bố.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 87,
    "stableId": "cslttt-q-0087",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Theo Định lý Shannon I, làm thế nào để giảm phần dư (\\(L_{\\text{tb}}\\)/tin − \\(H(A)\\)) xuống nhỏ tùy ý đối với một nguồn rời rạc bất kỳ có phân bố xác suất không phải lũy thừa của 2?",
    "opts": [
      "Mã hóa đồng thời từng khối (siêu-tin) gồm N tin liên tiếp nhau sao cho N đủ lớn (\\(L_{\\text{tb}}\\)^(N)\\(/N < H(A) + 1/N\\))",
      "Đổi sang dùng mã đều dài hơn",
      "Loại bỏ các tin có xác suất nhỏ khỏi bảng tin nguồn",
      "Đảo ngược bit 0 thành 1 trong bảng mã Huffman"
    ],
    "ans": 0,
    "hint": "Chia phần lẻ \"< 1 bit\" cho kích thước khối N: 1/N → 0 khi N → ∞.",
    "underlyingConcept": "Kỹ thuật ghép khối N tin trong Định lý Shannon I.",
    "exp": "Theo Định lý Shannon I, với khối N tin độc lập: \\(H_m(A) \\le L_{\\text{tb}}^(N)\\)\\(/N < H_m(A) + 1/N\\). Khi tăng N, phần dư trên mỗi tin tiến về 0.",
    "distractorExplanations": [
      "Đúng: Áp dụng Định lý Shannon I cho siêu-nguồn khối \\(N\\) tin liên tiếp cho \\(H_m(A) \\le L_{\\text{tb}}^{(N)}/N < H_m(A) + 1/N\\); tăng \\(N\\) đủ lớn sẽ ép phần dư \\(1/N\\) nhỏ tùy ý.",
      "Mã đều làm tăng \\(L_{\\text{tb}}\\) lên \\(\\lceil \\log_2 s\\rceil\\), khiến dư nhiều hơn.",
      "Xóa bớt tin nguồn là nén có mất thông tin/hỏng bản tin.",
      "Đảo bit không làm thay đổi độ dài trung bình."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Ghép khối N tin",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Theo Định lý Shannon I, với khối N tin độc lập: \\(H_m(A) \\le L_{\\text{tb}}^(N)\\)\\(/N < H_m(A) + 1/N\\). Khi tăng N, phần dư trên mỗi tin tiến về 0.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 88,
    "stableId": "cslttt-q-0088",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho 4 tin a₁..a₄ với xác suất (0,45; 0,30; 0,15; 0,10). Lập mã Huffman nhị phân theo quy ước KMA (nhánh trê\\(n=1\\), dướ\\(i=0\\)), bộ từ mã đúng là:",
    "opts": [
      "\\(a_{1}=0\\), \\(a_{2}=11\\), \\(a_{3}=101\\), \\(a_{4}=100\\)",
      "\\(a_{1}=0\\), \\(a_{2}=10\\), \\(a_{3}=111\\), \\(a_{4}=110\\)",
      "\\(a_{1}=11\\), \\(a_{2}=10\\), \\(a_{3}=01\\), \\(a_{4}=00\\)",
      "\\(a_{1}=1\\), \\(a_{2}=10\\), \\(a_{3}=100\\), \\(a_{4}=1000\\)"
    ],
    "ans": 0,
    "hint": "Gộp 0,15+\\(0,10=0,25\\) → gộp 0,30+\\(0,25=0,55\\) (đứng trên 0,45) → a₁ ở nhánh dướ\\(i=0\\) hay nhánh trên? Kiểm tra theo math-solver!",
    "underlyingConcept": "Thực hành từng bước cây Huffman KMA 4 tin.",
    "exp": "Gộp a₃(0,15)+\\(a_{4}(0,10)=g_{1}(0,25)\\); gộp a₂(0,30)+\\(g_{1}(0,25)=g_{2}(0,55)\\). Vì \\(g_{2}(0,55) > a_{1}(0,45)\\), bước cuối xếp g₂ lên nhánh trên ('1') và a₁ xuống nhánh dưới ('0'): thu được \\(a_{1}=0\\), \\(a_{2}=11\\), \\(a_{3}=101\\), \\(a_{4}=100\\) (\\(L_{\\text{tb}} = 1,8\\) bit/tin).",
    "distractorExplanations": [
      "Đúng: Gộp \\(0,15+0,10=0,25\\); sau đó \\(0,30+0,25=0,55\\). Ở bước cuối \\(0,55 > a_1(0,45)\\) nên theo quy ước KMA đưa nhánh tổng \\(0,55\\) lên trên (bit `1`) và \\(a_1\\) xuống dưới (bit `0`), thu được `0, 11, 101, 100`.",
      "Thay thế \\(a_{1}=0,55\\) nhầm quy ước/hoán vị.",
      "Mã đều 2 bit cho \\(L_{\\text{tb}} = 2\\),\\(00 > L_Huffman = 1\\),80.",
      "Bộ mã {1, 10, ...} KHÔNG phải mã Prefix (`1` làm tiền tố của `10`)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Ví dụ Huffman",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Gộp a₃(0,15)+\\(a_{4}(0,10)=g_{1}(0,25)\\); gộp a₂(0,30)+\\(g_{1}(0,25)=g_{2}(0,55)\\). Vì \\(g_{2}(0,55) > a_{1}(0,45)\\), bước cuối xếp g₂ lên nhánh trên ('1') và a₁ xuống nhánh dưới ('0'): thu được \\(a_{1}=0\\), \\(a_{2}=11\\), \\(a_{3}=101\\), \\(a_{4}=100\\) (\\(L_{\\text{tb}} = 1,8\\) bit/tin).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 89,
    "stableId": "cslttt-q-0089",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo phương pháp Shannon–Fano cho 4 tin với xác suất p = (0,45; 0,30; 0,15; 0,10) (gán nhóm trên=`1`, nhóm dưới=`0`), phép chia đôi ĐẦU TIÊN đặt đường phân chia vào vị trí nào?",
    "opts": [
      "Giữa a₁ (0,45) và nhóm {a₂, a₃, a₄} (0,55) vì |0,45 − 0,55| = 0,10 nhỏ nhất",
      "Giữa {a₁, a₂} (0,75) và {a₃, a₄} (0,25) vì chia đều số lượng 2–2",
      "Giữa {a₁, a₂, a₃} (0,90) và a₄ (0,10)",
      "Đặt tùy ý miễn tổng hai nhóm bằng 1"
    ],
    "ans": 0,
    "hint": "Shannon–Fano cực tiểu hóa độ chênh lệch TỔNG XÁC SUẤT giữa hai nhóm, không phải số lượng tin.",
    "underlyingConcept": "Quy tắc chia đôi cân bằng xác suất Shannon–Fano.",
    "exp": "So sánh 3 vết cắt: (0,45 | 0,55) lệch 0,10; (0,75 | 0,25) lệch 0,50; (0,90 | 0,10) lệch 0,80. Chọn vết cắt lệch ít nhất (0,45 | 0,55).",
    "distractorExplanations": [
      "Đúng: Nguyên tắc Shannon–Fano đòi hỏi đặt vết cắt sao cho tổng xác suất hai nhóm cân bằng nhất: cắt giữa \\(a_1(0,45)\\) và \\(\\{a_2,a_3,a_4\\}(0,55)\\) chỉ lệch \\(|0,45-0,55|=0,10\\), nhỏ hơn nhiều so với \\(0,50\\) và \\(0,80\\).",
      "Sai vì chênh lệch xác suất 0,50 quá lớn.",
      "Chênh lệch 0,80 cực kỳ mất cân đối.",
      "Tổng hai nhóm luôn bằng 1 nhưng phải tối thiểu hóa hiệu xác suất."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Thuật toán Shannon–Fano",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: So sánh 3 vết cắt: (0,45 | 0,55) lệch 0,10; (0,75 | 0,25) lệch 0,50; (0,90 | 0,10) lệch 0,80. Chọn vết cắt lệch ít nhất (0,45 | 0,55).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 90,
    "stableId": "cslttt-q-0090",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn 6 tin xác suất p = (0,35; 0,25; 0,15; 0,12; 0,08; 0,05). Tính độ dài trung bình \\(L_{\\text{tb}}\\) và độ dư mã hóa R_mã của mã Huffman nhị phân.",
    "opts": [
      "\\(L_{\\text{tb}} = 2,38\\) bit/tin; R_mã \\(\\approx\\) 2,72%",
      "\\(L_{\\text{tb}} = 2,50\\) bit/tin; R_mã = 8,20%",
      "\\(L_{\\text{tb}} = 3,00\\) bit/tin; R_mã = 25,10%",
      "\\(L_{\\text{tb}} = 2,15\\) bit/tin; R_mã = 0,00%"
    ],
    "ans": 0,
    "hint": "Gộp tuần tự 0,08+\\(0,05=0,13\\) → 0,12+\\(0,13=0,25\\) → 0,15+\\(0,25=0,40\\) → 0,25+\\(0,35=0,60\\) → 0,40+\\(0,60=1\\).",
    "underlyingConcept": "Huffman 6 tin không đều.",
    "exp": "Tổng hợp bước gộp cho độ dài (2, 2, 3, 3, 4, 4) với tổng độ dài \\(L_{\\text{tb}} = 0,35(2)+0,25(2)+0,15(3)+0,12(3)+0,08(4)+0,05(4)\\) = 2,38 bit/tin; \\(H(A) = 2,3153\\) ⇒ R_mã = 1 − H/\\(L_{\\text{tb}} \\approx 2,72\\)%.",
    "distractorExplanations": [
      "Đúng: Quy trình gộp Huffman cho vector độ dài \\((2,2,3,3,4,4)\\), từ đó \\(L_{\\text{tb}} = 2,38\\text{ bit/tin}\\), với \\(H(A)=2,3153\\text{ bit/tin}\\) dẫn tới độ dư mã hóa \\(R_{\\text{mã}} = 1 - 2,3153/2,38 \\approx 2,72\\%\\).",
      "2,50 lớn hơn giá trị tối ưu Huffman.",
      "3,00 là độ dài mã đều cho 6 tin.",
      "\\(L_{\\text{tb}} < H(A) = 2\\),295 bit/tin là bất khả thi."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Dạng Huffman 6 tin",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Tổng hợp bước gộp cho độ dài (2, 2, 3, 3, 4, 4) với tổng độ dài \\(L_{\\text{tb}} = 0,35(2)+0,25(2)+0,15(3)+0,12(3)+0,08(4)+0,05(4)\\) = 2,38 bit/tin; \\(H(A) = 2,3153\\) ⇒ R_mã = 1 − H/\\(L_{\\text{tb}} \\approx 2,72\\)%.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 91,
    "stableId": "cslttt-q-0091",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khi lập cây mã Huffman nhị phân, nếu ta đổi quy ước gán bit từ (nhánh trên = `1`, dưới = `0`) sang (nhánh trên = `0`, dưới = `1`), đại lượng nào KHÔNG BAO GIỜ thay đổi?",
    "opts": [
      "Độ dài từ mã từng tin lᵢ, độ dài trung bình \\(L_{\\text{tb}}\\) và hiệu suất mã \\(\\eta\\)",
      "Chuỗi bit cụ thể của từng từ mã cᵢ giữ nguyên từng vị trí",
      "Bit đầu tiên của từ mã a₁ vẫn luôn là `1`",
      "Từ mã dài nhất trở thành từ mã ngắn nhất"
    ],
    "ans": 0,
    "hint": "Đổi nhãn 0↔1 chỉ lật màu hai nhánh cây mà không đổi hình dáng cây.",
    "underlyingConcept": "Tính bất biến về độ dài & hiệu suất dưới các quy ước gán bit Huffman.",
    "exp": "Mọi quy ước gán 1/0 hay hoán vị nút đồng xác suất vẫn giữ nguyên độ sâu các lá (độ dài lᵢ), nên \\(L_{\\text{tb}}\\), \\(\\eta\\) và R_mã luôn bất biến.",
    "distractorExplanations": [
      "Đúng: Đổi nhãn nhánh trên↔dưới chỉ đảo các ký hiệu `0`/`1` dọc đường đi từ gốc tới lá chứ hoàn toàn giữ nguyên cấu trúc độ sâu \\(l_i\\) của từng tin, nên \\(L_{\\text{tb}}, \\eta\\) và \\(R_{\\text{mã}}\\) không đổi.",
      "Đổi 1↔0 đảo toàn bộ bit trong chuỗi từ mã.",
      "Ngược lại: khi đổi quy ước nhánh trên thành `0`, bit đầu tiên của mọi tin nằm trên nhánh trên cũng đổi từ `1` sang `0` (trừ trường hợp từ mã nằm ở nhánh dưới).",
      "Tin xác suất nhỏ nhất vẫn nằm ở lá sâu nhất nên vẫn có từ mã dài nhất."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Quy ước cây Huffman",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Mọi quy ước gán 1/0 hay hoán vị nút đồng xác suất vẫn giữ nguyên độ sâu các lá (độ dài lᵢ), nên \\(L_{\\text{tb}}\\), \\(\\eta\\) và R_mã luôn bất biến.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 92,
    "stableId": "cslttt-q-0092",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Độ dài trung bình \\(L_{\\text{tb}}\\) của một bộ mã Huffman nhị phân cho nguồn 3 tin đồng xác suất (1/3, 1/3, 1/3) bằng bao nhiêu?",
    "opts": [
      "5/\\(3 \\approx 1,667\\) bit/tin",
      "1,585 bit/tin",
      "2,000 bit/tin",
      "1,333 bit/tin"
    ],
    "ans": 0,
    "hint": "Cây Huffman 3 tin bắt buộc gán độ dài (1, 2, 2).",
    "underlyingConcept": "Giới hạn thực tế của Huffman 1-tin trên nguồn 3 tin đều.",
    "exp": "Độ dài cây Huffman 3 tin là l = (1, 2, 2) ⇒ \\(L_{\\text{tb}}\\) = (1 + 2 + 2)/\\(3 = 5/3\\) \\(\\approx\\) 1,667 bit/tin (lớn hơn một chút so với \\(H = \\log_2 3\\) \\(\\approx\\) 1,585 bit/tin).",
    "distractorExplanations": [
      "Đúng: Cây Huffman nhị phân cho 3 tin đồng xác suất tất yếu phải gộp 2 tin bất kỳ trước, tạo bộ độ dài \\((1,2,2)\\), nên \\(L_{\\text{tb}} = (1+2+2)/3 = 5/3 \\approx 1,667\\text{ bit/tin}\\).",
      "1,585 là Entropy \\(H(A)\\), không thể đạt được với 1 tin đơn lẻ.",
      "\\(2,000\\text{ bit/tin}\\) là độ dài trung bình của bộ mã ĐỀU 2 bit cho 3 tin (như `{00, 01, 10}`), chưa tận dụng được việc rút ngắn một từ mã còn 1 bit như Huffman.",
      "1,\\(333 < H(A)\\) vi phạm Định lý Shannon I."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Ví dụ nguồn đều 3 tin",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Độ dài cây Huffman 3 tin là l = (1, 2, 2) ⇒ \\(L_{\\text{tb}}\\) = (1 + 2 + 2)/\\(3 = 5/3\\) \\(\\approx\\) 1,667 bit/tin (lớn hơn một chút so với \\(H = \\log_2 3\\) \\(\\approx\\) 1,585 bit/tin).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 93,
    "stableId": "cslttt-q-0093",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Với nguồn có phân bố p = (0,35; 0,17; 0,17; 0,16; 0,15), tại sao Shannon–Fano có thể ra bộ độ dài (2, 2, 3, 3, 3) kém hơn Huffman?",
    "opts": [
      "Vì vết cắt đầu tiên (0,35 | 0,65) hay (0,52 | 0,48) không nhìn thấy sự kết hợp tối ưu ở các mức gộp đáy (0,16+\\(0,15=0,31\\))",
      "Vì Shannon–Fano không phải mã Prefix",
      "Vì nguồn có tổng xác suất khác 1",
      "Vì thuật toán Huffman tạo ra mã có từ mã trùng nhau"
    ],
    "ans": 0,
    "hint": "Xem đối chiếu Top-Down vs Bottom-Up trong Bài 6.",
    "underlyingConcept": "Hạn chế của chiến lược chia đôi tham lam Top-Down ở Shannon–Fano.",
    "exp": "Với p=(0,35;0,17;0,17;0,16;0,15): Shannon–Fano chia (0,35+\\(0,17=0,52\\) | 0,48) tạo bộ độ dài cho \\(L_{\\text{tb}}\\) lớn hơn Huffman (\\(L_Huffman = 2\\),\\(30 < L_SF = 2\\),35).",
    "distractorExplanations": [
      "Đúng: Vết cắt trên–xuống của Shannon–Fano cân bằng hai nửa ở đỉnh (0,35+\\(0,17=0,52\\) | 0,48) nên tách rời các cặp nhỏ đáy, còn Huffman nhìn trực tiếp từ đáy gộp (0,16+\\(0,15=0,31\\)) giúp \\(L_{\\text{Huffman}}=2,30 < L_{\\text{SF}}=2,35\\).",
      "Shannon–Fano luôn sinh mã Prefix.",
      "Tổ\\(ng = 0,35+0\\),17+0,17+0,16+\\(0,15 = 1\\).",
      "Huffman luôn tạo từ mã đôi một phân biệt."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · So sánh SF và Huffman",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Với p=(0,35;0,17;0,17;0,16;0,15): Shannon–Fano chia (0,35+\\(0,17=0,52\\) | 0,48) tạo bộ độ dài cho \\(L_{\\text{tb}}\\) lớn hơn Huffman (\\(L_Huffman = 2\\),\\(30 < L_SF = 2\\),35).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 94,
    "stableId": "cslttt-q-0094",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Ngoài mã thống kê Huffman và Shannon–Fano (biết trước xác suất \\(p(a_{i})\\)), slide Chương 1 & Chương 3 còn nhắc tới họ mã hóa nguồn từ điển nào không cần biết trước phân bố xác suất?",
    "opts": [
      "Mã Lempel–Ziv (LZ77/LZ78/LZW)",
      "Mã Cyclic (n, k)",
      "Mã Hamming (7, 4)",
      "Mã BPSK"
    ],
    "ans": 0,
    "hint": "Thuật toán nén thích nghi phổ biến dùng trong ZIP/PNG.",
    "underlyingConcept": "Mã từ điển Lempel–Ziv trong phân loại mã nguồn.",
    "exp": "Thuật toán Lempel–Ziv xây dựng từ điển các cụm ký hiệu lặp lại trực tiếp trên luồng dữ liệu mà không cần bảng xác suất tiên nghiệm.",
    "distractorExplanations": [
      "Đúng: Lempel–Ziv (LZ77/LZ78/LZW) là họ mã hóa nguồn phổ quát dựa trên từ điển cụm lặp động, nén dữ liệu hiệu quả mà không cần biết trước phân bố xác suất nguồn.",
      "Mã Cyclic là mã kênh sửa sai.",
      "Mã Hamming là mã kênh sửa sai.",
      "BPSK là kỹ thuật điều chế sóng mang."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0013",
        "location": "Chương 1.pdf · Slide 17",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Thuật toán Lempel–Ziv xây dựng từ điển các cụm ký hiệu lặp lại trực tiếp trên luồng dữ liệu mà không cần bảng xác suất tiên nghiệm.",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 95,
    "stableId": "cslttt-q-0095",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Hệ số nén \\(K_n\\) (tỉ số giữa độ dài mã đều tối thiểu l₀ và độ dài trung bình \\(L_{\\text{tb}}\\)) khi mã hóa Huffman nguồn 8 tin trong Đề mẫu Câu 38 (\\(l_{0} = 3\\) bit, \\(L_{\\text{tb}} = 2,03125\\) bit) gần nhất bằng bao nhiêu?",
    "opts": [
      "1,4769 (tiết kiệ\\(m \\approx 32,3\\)% số bit)",
      "0,6771",
      "2,0313",
      "3,0000"
    ],
    "ans": 0,
    "hint": "\\(K_n = l_{0} / L_{\\text{tb}}\\) = 3 / 2,03125.",
    "underlyingConcept": "Hệ số nén dữ liệu \\(K_n\\).",
    "exp": "Mã đều cho 8 tin cần 3 bit/tin; Huffman chỉ dùng 2,03125 bit/tin ⇒ Hệ số nén \\(K_n = 3 / 2,03125\\) \\(\\approx\\) 1,4769 (tiết kiệm 32,29%).",
    "distractorExplanations": [
      "Đúng: Hệ số nén so với mã đều tối thiểu \\(l_0 = \\lceil\\log_2 8\\rceil = 3\\text{ bit}\\) là \\(K_n = l_0 / L_{\\text{tb}} = 3 / 2,03125 \\approx 1,4769\\) (tức tiết kiệm \\((1 - 2,03125/3) \\approx 32,3\\%\\) bit).",
      "0,6771 là tỉ lệ nghịch \\(L_{\\text{tb}}\\) / l₀.",
      "2,0313 là độ dài trung bình \\(L_{\\text{tb}}\\).",
      "3,0000 là độ dài mã đều chưa nén."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Hệ số nén",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Mã đều cho 8 tin cần 3 bit/tin; Huffman chỉ dùng 2,03125 bit/tin ⇒ Hệ số nén \\(K_n = 3 / 2,03125\\) \\(\\approx\\) 1,4769 (tiết kiệm 32,29%).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 96,
    "stableId": "cslttt-q-0096",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho nguồn chỉ có 2 tin với xác suất p = (0,9; 0,1) (\\(H(A) = 0,469\\) bit/tin). Nếu dùng Huffman cho từng tin một, độ dài trung bình \\(L_{\\text{tb}}\\) và hướng cải thiện hiệu suất là:",
    "opts": [
      "\\(L_{\\text{tb}} = 1\\) bit/tin (\\(\\eta = 46,9\\)%); muốn nén sát \\(H(A)\\) phải GHÉP KHỐI N tin liên tiếp",
      "\\(L_{\\text{tb}} = 0,469\\) bit/tin (\\(\\eta = 100\\)%)",
      "\\(L_{\\text{tb}} = 0,500\\) bit/tin",
      "Không có cách nào cải thiện được vượt 50%"
    ],
    "ans": 0,
    "hint": "Hai tin rời rạc chỉ có thể gán mã tối thiểu 1 bit/tin (`1` và `0`).",
    "underlyingConcept": "Hạn chế mã hóa từng tin khi \\(Entropy < 1\\) và giải pháp ghép khối.",
    "exp": "Với chỉ 2 tin mã hóa đơn lẻ, bộ mã tối ưu là {1, 0} có \\(L_{\\text{tb}} = 1\\) bit/tin (gấp hơn 2 lần Entropy 0,469). Muốn giảm bit thừa phải ghép khối N tin (vd \\(N = 2 cho 4 c\\)ặp tin!).",
    "distractorExplanations": [
      "Đúng: Khi mã hóa từng tin lẻ cho nguồn chỉ gồm 2 tin, mọi bộ mã Prefix nhị phân đều phải dùng ít nhất 1 bit mỗi tin (`0` và `1`), nên \\(L_{\\text{tb}}=1\\text{ bit/tin}\\) và \\(\\eta = 46,9\\%\\); để đẩy hiệu suất lên gần \\(100\\%\\) bắt buộc phải ghép khối \\(N\\) tin.",
      "Độ dài từ mã từng tin tối thiểu là 1 bit.",
      "Không có từ mã độ dài 0,5 bit.",
      "Ghép khối \\(N = 2 ho\\)ặc 3 lập tức tăng hiệu suất lên trên 70–85%."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Ý nghĩa ghép khối N tin",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Định lý Shannon I khẳng định mọi mã giải mã đơn trị cơ số \\(m\\) đều có \\(L_{\\text{tb}} \\ge H_m(A)\\), và tồn tại mã tối ưu thỏa \\(H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1\\). Thuật toán Huffman gộp từ dưới lên (bottom-up: luôn gộp \\(m\\) nút xác suất nhỏ nhất) được chứng minh đạt cực tiểu toàn cục \\(L_{\\text{tb}}\\) trong mọi mã Prefix 1-tin, vượt trội hơn cách chia nhóm trên-xuống (top-down) của Shannon–Fano. Cụ thể trong bài toán này: Với chỉ 2 tin mã hóa đơn lẻ, bộ mã tối ưu là {1, 0} có \\(L_{\\text{tb}} = 1\\) bit/tin (gấp hơn 2 lần Entropy 0,469). Muốn giảm bit thừa phải ghép khối N tin (vd \\(N = 2 cho 4 c\\)ặp tin!).",
      "formulaLatex": "\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad k = (m-1) - [(s-1)\\bmod(m-1)] \\text{ (tin giả, 0 nếu chia hết)}\\]",
      "comparison": "Theo quy ước KMA: tại mỗi nút phân nhánh Huffman gán `1` cho nhánh trên (lớn hơn hoặc nút xếp trên) và `0` cho nhánh dưới. Đổi nhãn 1↔0 hay đảo thứ tự các nút đồng xác suất làm đổi hình thức từng chuỗi bit từ mã, nhưng độ sâu các lá, \\(L_{\\text{tb}}\\) và \\(\\eta\\) luôn BẤT BIẾN. Chỉ khi nguồn là chuỗi \\(p(a_i)=m^{-l_i}\\) mới đạt \\(\\eta=100\\%\\); với xác suất lẻ (ví dụ nguồn 2 tin \\(0,9; 0,1\\)), muốn nâng hiệu suất lên sát Entropy phải GHÉP KHỐI \\(N\\) tin liên tiếp.",
      "example": "Khi dựng mã Huffman cơ số \\(m=3\\) cho \\(s=6\\) tin: \\((6-1)\\bmod(3-1) = 1\\) nên phải chèn thêm \\(k = 2 - 1 = 1\\) tin giả xác suất \\(0\\) ở đáy bảng trước bước gộp đầu tiên để các nhánh cuối chập đúng 3 nhánh vào gốc.",
      "takeaway": "Huffman gộp nhỏ nhất từ dưới lên (KMA: trên=1, dưới=0); với \\(m>2\\) phải kiểm tra điều kiện chia hết \\((s+k-1)\\equiv 0 \\pmod{m-1}\\)."
    }
  },
  {
    "id": 97,
    "stableId": "cslttt-q-0097",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho bộ mã có khoảng cách Hamming cực tiểu \\(d_{0} = 4\\) (Đề mẫu 801 Câu 10). Số bit sai tối đa mà bộ mã này có thể SỬA được là bao nhiêu?",
    "opts": [
      "1 bit sai",
      "2 bit sai",
      "3 bit sai",
      "4 bit sai"
    ],
    "ans": 0,
    "hint": "\\(t = \\lfloor (d_{0} - 1)/2\\rfloor\\).",
    "underlyingConcept": "Quan hệ giữa d₀ và số sai sửa được.",
    "exp": "Theo công thức \\(t = \\lfloor (d_{0} - 1)/2\\rfloor\\): với \\(d_{0} = 4\\) ⇒ \\(t = \\lfloor 3/2\\rfloor\\) = 1 bit sai (tối đa phát hiện khi chỉ phát hiện là d₀ − \\(1 = 3\\)).",
    "distractorExplanations": [
      "Đúng: Theo công thức giới hạn sửa sai \\(t = \\lfloor(d_0-1)/2\\rfloor\\), với \\(d_0=4\\) ta được \\(t = \\lfloor 3/2\\rfloor = 1\\text{ bit sai}\\).",
      "Lỗi hay gặp: chia đôi 4/\\(2 = 2\\)! Nếu có 2 lỗi, từ thu đứng cách đều cả 2 từ mã nên không sửa được.",
      "3 là số lỗi tối đa PHÁT HIỆN được (d₀ − 1), không phải sửa được.",
      "\\(4\\) là giá trị khoảng cách Hamming cực tiểu \\(d_0\\) chứ không phải số bit lỗi sửa được; một bộ mã chỉ phát hiện tối đa \\(d_0-1=3\\) sai và sửa tối đa \\(1\\) sai."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 10",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Theo công thức \\(t = \\lfloor (d_{0} - 1)/2\\rfloor\\): với \\(d_{0} = 4\\) ⇒ \\(t = \\lfloor 3/2\\rfloor\\) = 1 bit sai (tối đa phát hiện khi chỉ phát hiện là d₀ − \\(1 = 3\\)).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 98,
    "stableId": "cslttt-q-0098",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một bộ mã cần vừa SỬA được tối đa \\(t = 2 sai ho\\)ặc PHÁT HIỆN tối đa bao nhiêu sai khi chỉ dùng ở chế độ phát hiện, nếu khoảng cách cực tiểu là \\(d_{0} = 5\\)?",
    "opts": [
      "Sửa tối đa 2 sai; phát hiện tối đa 4 sai",
      "Sửa tối đa 1 sai; phát hiện tối đa 5 sai",
      "Sửa tối đa 3 sai; phát hiện tối đa 4 sai",
      "Sửa tối đa 2 sai; phát hiện tối đa 2 sai"
    ],
    "ans": 0,
    "hint": "\\(s_{\\text{ph}} = d_{0} - 1\\); \\(t = \\lfloor (d_{0} - 1)/2\\rfloor\\).",
    "underlyingConcept": "Quan hệ \\(s_{\\text{ph}} = d_{0} - 1 v\\)à \\(t = \\lfloor (d_{0} - 1)/2\\rfloor\\).",
    "exp": "Với \\(d_{0} = 5\\): sửa \\(t = \\lfloor (5-1)/2\\rfloor\\) = 2 sai; khi chỉ dùng phát hiện sai: \\(s_{\\text{ph}} = 5 - 1\\) = 4 sai.",
    "distractorExplanations": [
      "Đúng: Với \\(d_0 = 5\\): khả năng sửa sai tối đa là \\(t = \\lfloor(5-1)/2\\rfloor = 2\\) lỗi; nếu chỉ dùng ở chế độ phát hiện sai thì phát hiện được tối đa \\(s_{\\text{ph}} = 5-1 = 4\\) lỗi.",
      "Sai cả hai thông số vì nhầm công thức với \\(d_0 = 3\\) (chỉ sửa được 1 sai) lại gán nhầm số lỗi phát hiện bằng \\(d_0 = 5\\).",
      "Muốn sửa được tối đa \\(t = 3\\) sai thì khoảng cách cực tiểu phải đạt ít nhất \\(d_0 \\ge 2t + 1 = 7\\), trong khi đề bài chỉ cho \\(d_0 = 5\\).",
      "Chế độ chỉ phát hiện sai không cần chia đôi như sửa sai nên luôn đạt tới \\(s_{\\text{ph}} = d_0 - 1 = 4 > t = 2\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 23",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Với \\(d_{0} = 5\\): sửa \\(t = \\lfloor (5-1)/2\\rfloor\\) = 2 sai; khi chỉ dùng phát hiện sai: \\(s_{\\text{ph}} = 5 - 1\\) = 4 sai.",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 99,
    "stableId": "cslttt-q-0099",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Tính khoảng cách Hamming d(u, v) giữa hai tổ hợp mã u = `1011010` và v = `1101001`.",
    "opts": [
      "4",
      "3",
      "5",
      "2"
    ],
    "ans": 0,
    "hint": "Thực hiện \\(u \\oplus v\\) rồi đếm số bit `1` (trọng số Hamming W(\\(u \\oplus v\\))).",
    "underlyingConcept": "Khoảng cách Hamming \\(d(u, v) = W(u \\oplus v)\\).",
    "exp": "\\(u \\oplus v\\) = `1011010` \\(\\oplus\\) `1101001` = `0110011` có 4 bit `1` ⇒ \\(d(u, v) = 4\\) (kiểm chứng solver).",
    "distractorExplanations": [
      "Đúng: Cộng XOR từng bit giữa `1011010` và `1101001` cho vector khác biệt `0110011` gồm đúng \\(4\\) vị trí có bit `1`, tức \\(d(u,v)=4\\).",
      "Đếm thiếu 1 vị trí sai khác.",
      "Đếm thừa 1 vị trí giống nhau.",
      "Cần đối chiếu lần lượt đủ 7 cặp bit (khác nhau ở các vị trí 2, 3, 6, 7), kết quả XOR bằng `0110011` có trọng số \\(4\\) chứ không phải \\(2\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Trọng số & Khoảng cách Hamming",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: \\(u \\oplus v\\) = `1011010` \\(\\oplus\\) `1101001` = `0110011` có 4 bit `1` ⇒ \\(d(u, v) = 4\\) (kiểm chứng solver).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 100,
    "stableId": "cslttt-q-0100",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Đối với một MÃ KHỐI TUYẾN TÍNH bất kỳ, cách nhanh nhất và chính xác để xác định khoảng cách cực tiểu d₀ của bộ mã là:",
    "opts": [
      "Tìm trọng số Hamming nhỏ nhất trong số các từ mã khác không: \\(d_{0} = min_{c\\)≠0} W(c)",
      "Lấy số bit kiểm tra \\(r = n - k\\)",
      "Lấy trung bình cộng trọng số của mọi từ mã",
      "Lấy trọng số lớn nhất của một từ mã trong tập mã"
    ],
    "ans": 0,
    "hint": "Tính chất đóng với phép cộng modulo 2: \\(d(c_{1}, c_{2}) = W(c_{1} \\oplus c_{2})\\), mà \\(c_{1} \\oplus c_{2}\\) lại là một từ mã khác 0!",
    "underlyingConcept": "Tính chất tuyến tính \\(d_{0} = min_{c\\)≠0} W(c).",
    "exp": "Vì hiệu (tổng mod 2) của hai từ mã khác nhau luôn là một từ mã khác 0 trong mã tuyến tính, nên \\(d_{0} = min_{c\\)≠0} W(c).",
    "distractorExplanations": [
      "Đúng: Nhờ tính chất khép kín của không gian vector tuyến tính (hiệu hai từ mã cũng là một từ mã), khoảng cách nhỏ nhất giữa hai từ mã bất kỳ quy gọn về trọng số nhỏ nhất trong số các từ mã khác không: \\(d_0 = \\min_{c\\neq 0} W(c)\\).",
      "Số bit kiểm tra r không luôn bằng d₀ (ví dụ Hamming (7,4) có \\(r = 3\\), \\(d_{0} = 3\\), nhưng (15,11) có \\(r = 4\\) còn d₀ vẫ\\(n = 3\\)!).",
      "Trung bình cộng không đo được cận dưới.",
      "Trọng số lớn nhất có thể bằng n, không phải d₀."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Mã khối tuyến tính",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Vì hiệu (tổng mod 2) của hai từ mã khác nhau luôn là một từ mã khác 0 trong mã tuyến tính, nên \\(d_{0} = min_{c\\)≠0} W(c).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 101,
    "stableId": "cslttt-q-0101",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo Giới hạn Hamming, muốn xây dựng mã khối (\\(n = 11\\), k) sửa được tối đa \\(t = 1 sai\\) đơn thì số bit kiểm tra \\(r = n - k\\) tối thiểu phải thỏa mãn:",
    "opts": [
      "\\(r \\ge 4\\) bit (vì \\(2^{3}\\) = \\(8 < 1 + 11 = 12\\) \\(\\le\\) \\(2^{4} = 16\\))",
      "\\(r \\ge 3\\) bit",
      "\\(r \\ge 2\\) bit",
      "\\(r \\ge 5\\) bit"
    ],
    "ans": 0,
    "hint": "Áp dụng Bất đẳng thức Hamming với \\(t = 1\\): 2^\\(r \\ge 1\\) + \\(C(n, 1) = 1 + n\\).",
    "underlyingConcept": "Áp dụng Giới hạn Hamming cho \\(t = 1\\).",
    "exp": "Với \\(n = 11\\), \\(t = 1\\): \\(2^r \\ge 1 + 11 = 12\\) ⇒ \\(r_{\\min} = 4\\) (tức \\(k \\le 11\\) − \\(4 = 7\\)).",
    "distractorExplanations": [
      "Đúng: Thay \\(n=11, t=1\\) vào bất đẳng thức Hamming \\(2^r \\ge 1 + n = 12\\). Ta có \\(2^3=8 < 12 \\le 16=2^4\\), do đó cần tối thiểu \\(r=4\\text{ bit kiểm tra}\\).",
      "\\(r = 3\\) chỉ cho \\(2^{3}\\) = \\(8 < 12\\), không đủ chứa hết 11 vị trí lỗi đơn + trạng thái không lỗi.",
      "Với \\(r = 2\\), chỉ có \\(2^2 = 4\\) giá trị Syndrome phân biệt, nhỏ hơn nhiều so với \\(1 + 11 = 12\\) trạng thái (1 trạng thái đúng + 11 vị trí sai đơn).",
      "\\(r = 5\\) (\\(2^{5}\\) = 32) đủ nhưng không phải giá trị tối thiểu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 12, 39",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Với \\(n = 11\\), \\(t = 1\\): \\(2^r \\ge 1 + 11 = 12\\) ⇒ \\(r_{\\min} = 4\\) (tức \\(k \\le 11\\) − \\(4 = 7\\)).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 102,
    "stableId": "cslttt-q-0102",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khác biệt đúng giữa Bất đẳng thức Hamming và Bất đẳng thức Gilbert–Varshamov là gì?",
    "opts": [
      "Hamming là điều kiện CẦN (chặn trên): \\(2^r\\) \\(\\ge\\) \\(\\sum_{i=0}^t C(n,i)\\); Gilbert là điều kiện ĐỦ tồn tại mã đạt d₀: \\(2^r\\) > \\(\\sum_{i=0}^{d_{0}-2} C(n-1, i)\\)",
      "Hai bất đẳng thức hoàn toàn giống hệt công thức nhau",
      "Gilbert dùng C(n, i) đến \\(i = t\\) còn Hamming dùng C(n−1, i)",
      "Cả hai đều chỉ áp dụng được khi \\(k = 1\\)"
    ],
    "ans": 0,
    "hint": "Phân biệt chỉ số cận trên của tổng (t vs d₀−2) và phần tử chọn (n vs n−1).",
    "underlyingConcept": "So sánh Giới hạn Hamming vs Gilbert–Varshamov.",
    "exp": "Slide Chương 3 phân biệt rõ: Bất đẳng thức Hamming \\(2^r\\) \\(\\ge\\) ∑_{\\(i=0\\)}^t C(n, i) chặn giới hạn tồn tại; Gilbert–Varshamov \\(2^r\\) > ∑_{\\(i=0\\)}^{d₀−2} C(n−1, i) đảm bảo luôn tồn tại mã tuyến tính đạt d₀.",
    "distractorExplanations": [
      "Đúng: Bất đẳng thức Hamming cho điều kiện CẦN (chặn trên dung lượng quả cầu sai) với \\(\\sum_{i=0}^t \\binom{n}{i}\\); còn Gilbert–Varshamov cho điều kiện ĐỦ để khẳng định luôn tồn tại mã tuyến tính đạt khoảng cách \\(d_0\\).",
      "Biểu thức và vai trò (cần vs đủ) khác nhau.",
      "Đảo ngược tên của hai bất đẳng thức.",
      "Cả hai bất đẳng thức này đúng cho mọi mã khối độ dài \\(n\\) và số bit tin \\(k\\) bất kỳ (kể cả \\(k > 1\\)), không riêng gì \\(k = 1\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Trang 30–35",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Slide Chương 3 phân biệt rõ: Bất đẳng thức Hamming \\(2^r\\) \\(\\ge\\) ∑_{\\(i=0\\)}^t C(n, i) chặn giới hạn tồn tại; Gilbert–Varshamov \\(2^r\\) > ∑_{\\(i=0\\)}^{d₀−2} C(n−1, i) đảm bảo luôn tồn tại mã tuyến tính đạt d₀.",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 103,
    "stableId": "cslttt-q-0103",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã khối tuyến tính (7, 4) với các hàng ma trận sinh G là: \\(g_{1}=1000101\\), \\(g_{2}=0100111\\), \\(g_{3}=0010110\\), \\(g_{4}=0001011\\). Từ mã sinh ra từ chuỗi tin u = `1011` bằng bao nhiêu?",
    "opts": [
      "`1011000`",
      "`1011100`",
      "`1011011`",
      "`0100111`"
    ],
    "ans": 0,
    "hint": "u = `1011` ⇒ \\(c = g_{1}\\) \\(\\oplus\\) \\(g_{3} \\oplus g_{4}\\) (mod 2).",
    "underlyingConcept": "Mã hóa bằng ma trận sinh \\(c = u\\cdot G\\) trên GF(2).",
    "exp": "Cộng XOR các hàng 1, 3, 4 của G: `1000101` \\(\\oplus\\) `0010110` \\(\\oplus\\) `0001011` = `1011000` (kiểm chứng encodeLinearBlock = \"1011000\").",
    "distractorExplanations": [
      "Đúng: Với \\(u=\\) `1011`, từ mã \\(c = u\\cdot G\\) bằng tổ hợp XOR các hàng 1, 3, 4 của \\(G\\): `1000101` \\(\\oplus\\) `0010110` \\(\\oplus\\) `0001011` \\(=\\) `1011000`.",
      "Sai XOR phần bit kiểm tra cuối.",
      "Vector `1011011` bị sai phần 3 bit kiểm tra cuối do cộng nhầm hàng \\(g_2\\) hoặc sai phép XOR ở hai cột cuối.",
      "`0100111` chính là hàng thứ hai \\(g_2\\) (ứng với tin `0100`), không phải kết quả của tin `1011`."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Mã khối tuyến tính",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã khối tuyến tính \\((n, k)\\) sử dụng ma trận sinh \\(G_{k\\times n}\\) để ánh xạ tin \\(u\\) thành từ mã \\(c = u\\cdot G\\) trên trường \\(\\text{GF}(2)\\) (phép cộng là XOR), và dùng ma trận kiểm tra \\(H_{r\\times n}\\) (\\(r=n-k\\)) trực giao với \\(G\\): \\(G\\cdot H^T = 0\\). Ở dạng hệ thống, \\(G = [P\\mid I_k] \\leftrightarrow H = [I_r\\mid P^T]\\) (hoặc \\([I_k\\mid P]\\leftrightarrow [P^T\\mid I_r]\\)). Cụ thể trong bài toán này: Cộng XOR các hàng 1, 3, 4 của G: `1000101` \\(\\oplus\\) `0010110` \\(\\oplus\\) `0001011` = `1011000` (kiểm chứng encodeLinearBlock = \"1011000\").",
      "formulaLatex": "\\[c = u\\cdot G \\pmod{2}, \\qquad G\\cdot H^T = 0, \\qquad S = v\\cdot H^T = e\\cdot H^T\\]",
      "comparison": "Khi nhận vector \\(v = c \\oplus e\\), máy thu tính Syndrome \\(S = v\\cdot H^T\\). Chú ý trọng số của vector \\(S\\) KHÔNG PHẢI là số bit lỗi — mà khi \\(t=1\\), cột \\(S^T\\) trùng với cột thứ \\(j\\) của ma trận \\(H\\) sẽ chỉ thẳng vị trí bit thứ \\(j\\) bị lật sai cần đảo lại. Từ ma trận \\(H\\), \\(d_0\\) bằng số cột ít nhất của \\(H\\) có tổng \\(\\text{mod }2\\) bằng vector 0.",
      "example": "Nếu mọi cột của \\(H\\) đều khác 0, khác nhau đôi một (nên \\(d_0>2\\)), nhưng phát hiện bộ 3 cột cộng bằng 0 (như Cột 1 \\(\\oplus\\) Cột 3 \\(\\oplus\\) Cột 4 = 0) thì suy ngay ra \\(d_0 = 3\\).",
      "takeaway": "Cộng trên GF(2) dùng XOR; trực giao \\(G\\cdot H^T = 0\\); khi giải mã lỗi đơn, so khớp Syndrome \\(S^T\\) với từng cột của \\(H\\) để xác định vị trí lỗi \\(j\\)."
    }
  },
  {
    "id": 104,
    "stableId": "cslttt-q-0104",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Mối quan hệ trực giao bắt buộc giữa ma trận sinh G (k×n) và ma trận kiểm tra H (r×n) của một mã khối tuyến tính trên GF(2) là:",
    "opts": [
      "G · \\(H^{T} = 0\\)",
      "G · \\(H = I_k\\)",
      "G + \\(H = 1\\)",
      "H · \\(G = 0\\)"
    ],
    "ans": 0,
    "hint": "Mọi từ mã \\(c = u\\cdot G\\) phải thỏa c·\\(H^{T} = u\\)·(G·Hᵀ) = 0 với mọi u.",
    "underlyingConcept": "Điều kiện trực giao G·\\(H^{T} = 0\\).",
    "exp": "Vì mọi từ mã \\(c = u\\cdot G\\) đều trực giao với mọi hàng của ma trận kiểm tra H, nên điều kiện chuẩn là G·\\(H^{T} = 0\\) (hoặc tương đương H·\\(G^{T} = 0\\)).",
    "distractorExplanations": [
      "Đúng: Vì mọi từ mã \\(c = u\\cdot G\\) đều phải thỏa mãn phương trình kiểm tra \\(c\\cdot H^T = 0\\) với mọi \\(u\\), nên hai ma trận sinh và kiểm tra trực giao theo công thức \\(G\\cdot H^T = 0\\).",
      "Kích thước G (k×n) và H (r×n) không nhân trực tiếp được theo chiều này.",
      "Hai ma trận khác kích thước nên không cộng được.",
      "Kích thước (r×n)·(k×n) không khớp chiều nhân ma trận (\\(n \\neq k\\) nói chung)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Ma trận G và H",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã khối tuyến tính \\((n, k)\\) sử dụng ma trận sinh \\(G_{k\\times n}\\) để ánh xạ tin \\(u\\) thành từ mã \\(c = u\\cdot G\\) trên trường \\(\\text{GF}(2)\\) (phép cộng là XOR), và dùng ma trận kiểm tra \\(H_{r\\times n}\\) (\\(r=n-k\\)) trực giao với \\(G\\): \\(G\\cdot H^T = 0\\). Ở dạng hệ thống, \\(G = [P\\mid I_k] \\leftrightarrow H = [I_r\\mid P^T]\\) (hoặc \\([I_k\\mid P]\\leftrightarrow [P^T\\mid I_r]\\)). Cụ thể trong bài toán này: Vì mọi từ mã \\(c = u\\cdot G\\) đều trực giao với mọi hàng của ma trận kiểm tra H, nên điều kiện chuẩn là G·\\(H^{T} = 0\\) (hoặc tương đương H·\\(G^{T} = 0\\)).",
      "formulaLatex": "\\[c = u\\cdot G \\pmod{2}, \\qquad G\\cdot H^T = 0, \\qquad S = v\\cdot H^T = e\\cdot H^T\\]",
      "comparison": "Khi nhận vector \\(v = c \\oplus e\\), máy thu tính Syndrome \\(S = v\\cdot H^T\\). Chú ý trọng số của vector \\(S\\) KHÔNG PHẢI là số bit lỗi — mà khi \\(t=1\\), cột \\(S^T\\) trùng với cột thứ \\(j\\) của ma trận \\(H\\) sẽ chỉ thẳng vị trí bit thứ \\(j\\) bị lật sai cần đảo lại. Từ ma trận \\(H\\), \\(d_0\\) bằng số cột ít nhất của \\(H\\) có tổng \\(\\text{mod }2\\) bằng vector 0.",
      "example": "Nếu mọi cột của \\(H\\) đều khác 0, khác nhau đôi một (nên \\(d_0>2\\)), nhưng phát hiện bộ 3 cột cộng bằng 0 (như Cột 1 \\(\\oplus\\) Cột 3 \\(\\oplus\\) Cột 4 = 0) thì suy ngay ra \\(d_0 = 3\\).",
      "takeaway": "Cộng trên GF(2) dùng XOR; trực giao \\(G\\cdot H^T = 0\\); khi giải mã lỗi đơn, so khớp Syndrome \\(S^T\\) với từng cột của \\(H\\) để xác định vị trí lỗi \\(j\\)."
    }
  },
  {
    "id": 105,
    "stableId": "cslttt-q-0105",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu ma trận sinh G dạng hệ thống của mã (n, k) có cấu trúc G = [P | I_k] (đặt r bit kiểm tra trước, k bit thông tin sau), thì ma trận kiểm tra H tương ứng có dạng nào?",
    "opts": [
      "H = [I_r | Pᵀ]",
      "H = [Pᵀ | I_r]",
      "H = [I_k | P]",
      "H = [P | I_r]"
    ],
    "ans": 0,
    "hint": "Kiểm tra phép nhân G·\\(H^{T} = P\\cdot I_r + I_k\\)·\\(P = 0\\) (mod 2).",
    "underlyingConcept": "Chuyển đổi G ↔ H dạng hệ thống.",
    "exp": "Với G = [P_{k×r} | I_k], chọn H = [I_r | Pᵀ_{r×k}] thì G·\\(H^{T} = P\\cdot I_r\\) \\(\\oplus\\) I_k·\\(P = P \\oplus P\\) = 0 trên GF(2).",
    "distractorExplanations": [
      "Đúng: Khi \\(G = [P_{k\\times r} \\mid I_k]\\), chọn \\(H = [I_r \\mid P^T_{r\\times k}]\\) đảm bảo \\(G\\cdot H^T = P\\cdot I_r \\oplus I_k\\cdot P = P \\oplus P = 0\\) trên \\(\\text{GF}(2)\\).",
      "Đây là H tương ứng khi G = [I_k | P], sẽ làm G·\\(H^{T} \\neq 0\\) nếu G là [P | I_k].",
      "Sai cả số hàng r vs k lẫn cấu trúc.",
      "Trong \\(H = [P \\mid I_r]\\), ma trận \\(P\\) kích thước \\(k\\times r\\) không lấy chuyển vị \\(P^T\\) nên số cột và tính trực giao \\(G\\cdot H^T = 0\\) đều sai."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Hệ thống G và H",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã khối tuyến tính \\((n, k)\\) sử dụng ma trận sinh \\(G_{k\\times n}\\) để ánh xạ tin \\(u\\) thành từ mã \\(c = u\\cdot G\\) trên trường \\(\\text{GF}(2)\\) (phép cộng là XOR), và dùng ma trận kiểm tra \\(H_{r\\times n}\\) (\\(r=n-k\\)) trực giao với \\(G\\): \\(G\\cdot H^T = 0\\). Ở dạng hệ thống, \\(G = [P\\mid I_k] \\leftrightarrow H = [I_r\\mid P^T]\\) (hoặc \\([I_k\\mid P]\\leftrightarrow [P^T\\mid I_r]\\)). Cụ thể trong bài toán này: Với G = [P_{k×r} | I_k], chọn H = [I_r | Pᵀ_{r×k}] thì G·\\(H^{T} = P\\cdot I_r\\) \\(\\oplus\\) I_k·\\(P = P \\oplus P\\) = 0 trên GF(2).",
      "formulaLatex": "\\[c = u\\cdot G \\pmod{2}, \\qquad G\\cdot H^T = 0, \\qquad S = v\\cdot H^T = e\\cdot H^T\\]",
      "comparison": "Khi nhận vector \\(v = c \\oplus e\\), máy thu tính Syndrome \\(S = v\\cdot H^T\\). Chú ý trọng số của vector \\(S\\) KHÔNG PHẢI là số bit lỗi — mà khi \\(t=1\\), cột \\(S^T\\) trùng với cột thứ \\(j\\) của ma trận \\(H\\) sẽ chỉ thẳng vị trí bit thứ \\(j\\) bị lật sai cần đảo lại. Từ ma trận \\(H\\), \\(d_0\\) bằng số cột ít nhất của \\(H\\) có tổng \\(\\text{mod }2\\) bằng vector 0.",
      "example": "Nếu mọi cột của \\(H\\) đều khác 0, khác nhau đôi một (nên \\(d_0>2\\)), nhưng phát hiện bộ 3 cột cộng bằng 0 (như Cột 1 \\(\\oplus\\) Cột 3 \\(\\oplus\\) Cột 4 = 0) thì suy ngay ra \\(d_0 = 3\\).",
      "takeaway": "Cộng trên GF(2) dùng XOR; trực giao \\(G\\cdot H^T = 0\\); khi giải mã lỗi đơn, so khớp Syndrome \\(S^T\\) với từng cột của \\(H\\) để xác định vị trí lỗi \\(j\\)."
    }
  },
  {
    "id": 106,
    "stableId": "cslttt-q-0106",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Trong giải mã bằng Syndrome \\(S = v\\cdot H^{T}\\) (\\(t = 1\\), mọi cột H khác 0 và đôi một phân biệt), nếu thu được Sᵀ = (0, 1, 1)ᵀ trùng với cột thứ 4 của H từ vector v = `1011011`, kết luận sửa sai nào đúng?",
    "opts": [
      "Bit thứ 4 của v bị lật sai ⇒ lật ngược bit thứ 4 thu từ mã đúng `1010011`",
      "Có 2 lỗi ở bit 2 và bit 3 nên không sửa được",
      "Không có lỗi nào trên đường truyền",
      "Đảo ngược toàn bộ 7 bit của vector v"
    ],
    "ans": 0,
    "hint": "Khi e có đúng một số `1` ở vị trí j, \\(S^{T} = H\\cdot e^{T}\\) chính là cột thứ j của H!",
    "underlyingConcept": "Giải mã lỗi đơn bằng Syndrome.",
    "exp": "Sᵀ trùng cột \\(j = 4\\) của ma trận H chứng tỏ vector lỗi đơn là e = `0001000`. Sửa: \\(v \\oplus e\\) = `1011011` \\(\\oplus\\) `0001000` = `1010011`.",
    "distractorExplanations": [
      "Đúng: Syndrome \\(S = v\\cdot H^T = e\\cdot H^T\\). Khi \\(S^T = (0,1,1)^T\\) trùng với cột thứ 4 của \\(H\\), vector lỗi đơn là `0001000`; đảo bit thứ 4 của `1011011` cho từ mã đúng `1010011`.",
      "Trọng số của Syndrome S không phải là số bit lỗi của từ thu!",
      "Không lỗi chỉ khi S = (0, 0, 0).",
      "Không được đảo toàn bộ các bit của \\(v\\); Syndrome chỉ ra duy nhất vị trí bit thứ \\(j = 4\\) bị sai nên chỉ lật đúng bit thứ 4."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Cấu trúc Câu 28",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã khối tuyến tính \\((n, k)\\) sử dụng ma trận sinh \\(G_{k\\times n}\\) để ánh xạ tin \\(u\\) thành từ mã \\(c = u\\cdot G\\) trên trường \\(\\text{GF}(2)\\) (phép cộng là XOR), và dùng ma trận kiểm tra \\(H_{r\\times n}\\) (\\(r=n-k\\)) trực giao với \\(G\\): \\(G\\cdot H^T = 0\\). Ở dạng hệ thống, \\(G = [P\\mid I_k] \\leftrightarrow H = [I_r\\mid P^T]\\) (hoặc \\([I_k\\mid P]\\leftrightarrow [P^T\\mid I_r]\\)). Cụ thể trong bài toán này: Sᵀ trùng cột \\(j = 4\\) của ma trận H chứng tỏ vector lỗi đơn là e = `0001000`. Sửa: \\(v \\oplus e\\) = `1011011` \\(\\oplus\\) `0001000` = `1010011`.",
      "formulaLatex": "\\[c = u\\cdot G \\pmod{2}, \\qquad G\\cdot H^T = 0, \\qquad S = v\\cdot H^T = e\\cdot H^T\\]",
      "comparison": "Khi nhận vector \\(v = c \\oplus e\\), máy thu tính Syndrome \\(S = v\\cdot H^T\\). Chú ý trọng số của vector \\(S\\) KHÔNG PHẢI là số bit lỗi — mà khi \\(t=1\\), cột \\(S^T\\) trùng với cột thứ \\(j\\) của ma trận \\(H\\) sẽ chỉ thẳng vị trí bit thứ \\(j\\) bị lật sai cần đảo lại. Từ ma trận \\(H\\), \\(d_0\\) bằng số cột ít nhất của \\(H\\) có tổng \\(\\text{mod }2\\) bằng vector 0.",
      "example": "Nếu mọi cột của \\(H\\) đều khác 0, khác nhau đôi một (nên \\(d_0>2\\)), nhưng phát hiện bộ 3 cột cộng bằng 0 (như Cột 1 \\(\\oplus\\) Cột 3 \\(\\oplus\\) Cột 4 = 0) thì suy ngay ra \\(d_0 = 3\\).",
      "takeaway": "Cộng trên GF(2) dùng XOR; trực giao \\(G\\cdot H^T = 0\\); khi giải mã lỗi đơn, so khớp Syndrome \\(S^T\\) với từng cột của \\(H\\) để xác định vị trí lỗi \\(j\\)."
    }
  },
  {
    "id": 107,
    "stableId": "cslttt-q-0107",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Mã Hamming chuẩn (7, 4) có \\(r = 3\\) bit kiểm tra là ví dụ kinh điển của lớp mã nào (đạt dấu bằng trong bất đẳng thức Hamming)?",
    "opts": [
      "Mã hoàn hảo (Perfect code) với \\(t = 1\\), \\(d_{0} = 3\\)",
      "Mã sửa tối đa \\(t = 3 sai\\)",
      "Mã chẵn lẻ đơn giản (\\(d_{0} = 2\\))",
      "Mã không tuyến tính"
    ],
    "ans": 0,
    "hint": "Kiểm tra \\(2^{3} = 8\\) và 1 + \\(C(7, 1) = 8\\).",
    "underlyingConcept": "Tính chất mã hoàn hảo Hamming (7, 4).",
    "exp": "Với \\(n = 2\\)^r − \\(1 = 7\\), \\(r = 3\\): \\(2^{3} = 1 + 7\\) = 8. Toàn bộ không gian \\(2^{7}\\) = 128 vector được lấp khít bởi \\(2^{4} = 16\\) hình cầu bán kính \\(t = 1\\).",
    "distractorExplanations": [
      "Đúng: Mã Hamming \\((7,4)\\) có \\(n=2^3-1=7, t=1, d_0=3\\) thỏa mãn dấu bằng \\(2^3 = 1 + 7 = 8\\), lấp kín toàn bộ không gian 7 bit bằng 16 quả cầu không giao nhau — gọi là mã hoàn hảo (Perfect code).",
      "Hamming (7,4) có \\(d_{0} = 3 n\\)ên chỉ sửa \\(t = 1 sai\\).",
      "Mã chẵn lẻ chỉ phát hiện 1 sai (\\(d_{0} = 2\\), không sửa được).",
      "Mã Hamming là mã khối tuyến tính chuẩn."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Mã Hamming hoàn hảo",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Với \\(n = 2\\)^r − \\(1 = 7\\), \\(r = 3\\): \\(2^{3} = 1 + 7\\) = 8. Toàn bộ không gian \\(2^{7}\\) = 128 vector được lấp khít bởi \\(2^{4} = 16\\) hình cầu bán kính \\(t = 1\\).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 108,
    "stableId": "cslttt-q-0108",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Một mã khối tuyến tính (15, 11) có tỷ lệ mã (code rate) \\(R = k/n b\\)ằng bao nhiêu và dùng bao nhiêu bit kiểm tra r?",
    "opts": [
      "\\(R = 11/15\\) \\(\\approx\\) 0,7333; \\(r = 4\\) bit",
      "\\(R = 4/15\\) \\(\\approx\\) 0,2667; \\(r = 11\\) bit",
      "\\(R = 11/4\\); \\(r = 4\\) bit",
      "\\(R = 0,5000\\); \\(r = 4\\) bit"
    ],
    "ans": 0,
    "hint": "Tỷ lệ mã \\(R = k/n\\); số bit kiểm tra \\(r = n - k\\).",
    "underlyingConcept": "Tham số cơ bản mã khối (n, k).",
    "exp": "Trong ký hiệu (n, k) = (15, 11): độ dài từ mã \\(n = 15\\), số bit thông tin \\(k = 11\\) ⇒ \\(r = 15 - 11\\) = 4 bit kiểm tra, tỷ lệ mã \\(R = 11/15\\) \\(\\approx\\) 0,7333.",
    "distractorExplanations": [
      "Đúng: Theo quy ước \\((n, k) = (15, 11)\\), độ dài khối là \\(n=15\\), số bit thông tin là \\(k=11\\), số bit kiểm tra là \\(r=n-k=4\\) và tỷ lệ mã \\(R = k/n = 11/15 \\approx 0,7333\\).",
      "Đảo nhầm tỷ số độ dư r/n thay vì tỷ lệ mã \\(R = k/n\\).",
      "Tỷ lệ mã \\(R = k/n\\) luôn nhỏ hơn hoặc bằng \\(1\\) (vì \\(k \\le n\\)); \\(11/4\\) là tỷ lệ sai công thức.",
      "Giá trị \\(R = 11/15 \\approx 0,7333\\) lớn hơn hẳn \\(0,5000\\); chỉ khi \\(k = n/2\\) thì tỷ lệ mã mới bằng \\(0,5\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Tham số mã (n, k)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Trong ký hiệu (n, k) = (15, 11): độ dài từ mã \\(n = 15\\), số bit thông tin \\(k = 11\\) ⇒ \\(r = 15 - 11\\) = 4 bit kiểm tra, tỷ lệ mã \\(R = 11/15\\) \\(\\approx\\) 0,7333.",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 109,
    "stableId": "cslttt-q-0109",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Khi thiết kế bộ mã chỉ cần SỬA được 1 lỗi đơn ĐỒNG THỜI PHÁT HIỆN thêm trường hợp có 2 lỗi (SEC-DED, tức \\(t = 1\\), \\(s_{\\text{ph}} = 2\\)), khoảng cách Hamming cực tiểu d₀ phải thỏa mãn điều kiện nào?",
    "opts": [
      "\\(d_{0} \\ge t + s_{\\text{ph}} + 1 = 4\\)",
      "\\(d_{0} \\ge 3\\)",
      "\\(d_{0} \\ge 2\\)",
      "\\(d_{0} \\ge 5\\)"
    ],
    "ans": 0,
    "hint": "Áp dụng công thức kết hợp: \\(d_{0} \\ge t + s_{\\text{ph}} + 1\\).",
    "underlyingConcept": "Kết hợp vừa sửa sai vừa phát hiện sai (\\(d_{0} \\ge t + s_{\\text{ph}} + 1\\)).",
    "exp": "Để không nhầm một mẫu 2 lỗi thành lỗi 1 bit quanh một từ mã khác, đòi hỏi \\(d_{0} \\ge 1 + 2 + 1 = 4\\) (thêm 1 bit chẵn lẻ toàn cục vào Hamming chuẩn cho \\(d_{0} = 4\\)).",
    "distractorExplanations": [
      "Đúng: Để mọi mẫu 2 lỗi nằm ngoài các quả cầu sửa 1 lỗi (không bị sửa nhầm vào từ mã hàng xóm), điều kiện tổng quát đòi hỏi \\(d_0 \\ge t + s_{\\text{ph}} + 1 = 1 + 2 + 1 = 4\\).",
      "Nếu \\(d_{0} = 3\\), từ mã cách 2 bit của c₁ chỉ cách 1 bit với c₂ nên máy thu sẽ SỬA NHẦM sang c₂ chứ không phát hiện ra 2 lỗi!",
      "Nếu chỉ đạt \\(d_0 = 2\\), bộ mã chỉ phát hiện được tối đa 1 lỗi chứ hoàn toàn không sửa nổi dù chỉ 1 bit sai.",
      "\\(d_{0} = 5\\) đã đủ sửa luôn 2 lỗi, vượt quá mức tối thiểu SEC-DED."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Khả năng phát hiện/sửa kết hợp",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Để không nhầm một mẫu 2 lỗi thành lỗi 1 bit quanh một từ mã khác, đòi hỏi \\(d_{0} \\ge 1 + 2 + 1 = 4\\) (thêm 1 bit chẵn lẻ toàn cục vào Hamming chuẩn cho \\(d_{0} = 4\\)).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 110,
    "stableId": "cslttt-q-0110",
    "ch": "C3",
    "unitId": "lu-cslttt-07",
    "cloEntryId": "BP-C3-LO23",
    "cloCode": "LO-2.3",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho ma trận kiểm tra H (3×6) mà mọi cột đều khác 0 và khác nhau đôi một, đồng thời Cột \\(1 \\oplus C\\)ột \\(3 \\oplus C\\)ột 4 = (0,0,0)ᵀ. Khoảng cách Hamming cực tiểu d₀ của mã bằng bao nhiêu?",
    "opts": [
      "\\(d_{0} = 3\\)",
      "\\(d_{0} = 2\\)",
      "\\(d_{0} = 4\\)",
      "\\(d_{0} = 6\\)"
    ],
    "ans": 0,
    "hint": "d₀ bằng số cột ÍT NHẤT của H có tổng mod 2 bằng vector 0.",
    "underlyingConcept": "Xác định d₀ trực tiếp từ các cột của H.",
    "exp": "Không có cột nào bằng 0 (\\(d_{0} > 1\\)), không có 2 cột nào trùng nhau (\\(d_{0} > 2\\)), và có 3 cột cộng bằng 0 ⇒ \\(d_{0} = 3\\).",
    "distractorExplanations": [
      "Đúng: Dựa vào định lý liên hệ cột của \\(H\\) và \\(d_0\\): không cột nào bằng 0 \\(\\Rightarrow d_0>1\\); mọi cột khác nhau đôi một \\(\\Rightarrow d_0>2\\); có 3 cột cộng bằng 0 chứng tỏ tồn tại từ mã trọng số 3, suy ra \\(d_0 = 3\\).",
      "Nếu \\(d_{0} = 2 ph\\)ải có 2 cột giống hệt nhau.",
      "Đã tìm thấy bộ 3 cột phụ thuộc tuyến tính nên d₀ không thể là 4.",
      "6 là độ dài từ mã n, không phải d₀."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Quan hệ cột của H và d₀",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Trong mã khối chống nhiễu, khả năng phát hiện và sửa sai của bộ mã được quyết định trọn vẹn bởi khoảng cách Hamming cực tiểu \\(d_0 = \\min_{u\\neq v} d(u,v)\\) — riêng với mã khối tuyến tính, tính cộng đóng trên \\(\\text{GF}(2)\\) giúp đơn giản hóa thành trọng số nhỏ nhất của từ mã khác 0: \\(d_0 = \\min_{c\\neq 0} W(c)\\). Cụ thể trong bài toán này: Không có cột nào bằng 0 (\\(d_{0} > 1\\)), không có 2 cột nào trùng nhau (\\(d_{0} > 2\\)), và có 3 cột cộng bằng 0 ⇒ \\(d_{0} = 3\\).",
      "formulaLatex": "\\[s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor\\frac{d_0 - 1}{2}\\right\\rfloor, \\qquad d_0 \\ge t + s_{\\text{ph}} + 1 \\text{ (vừa sửa } t \\text{ vừa phát hiện } s_{\\text{ph}}\\text{)}\\]",
      "comparison": "Tuyệt đối đừng chia thẳng \\(d_0/2\\) khi \\(d_0\\) chẵn! Ví dụ \\(d_0=4\\) chỉ sửa được \\(t=\\lfloor 3/2\\rfloor=1\\) lỗi (nếu xuất hiện 2 lỗi thì từ thu cách đều 2 từ mã, giải mã bị mập mờ), hoặc chạy ở chế độ SEC-DED sửa 1 lỗi đồng thời phát hiện 2 lỗi (\\(1+2+1=4\\)). Hai chặn kinh điển: Bất đẳng thức Hamming \\(2^r \\ge \\sum_{i=0}^t \\binom{n}{i}\\) là điều kiện CẦN (chặn cầu hoàn hảo như Hamming (7,4)), còn Gilbert–Varshamov \\(2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\) là điều kiện ĐỦ tồn tại mã đạt \\(d_0\\).",
      "example": "Để sửa \\(t=1\\) lỗi đơn trên khối dài \\(n=11\\): cần \\(2^r \\ge 1 + 11 = 12\\), suy ra số bit kiểm tra tối thiểu \\(r = 4\\) (vì \\(2^3 = 8 < 12 \\le 16 = 2^4\\)). Tỷ lệ mã là \\(R = k/n\\).",
      "takeaway": "Luôn nhớ \\(t = \\lfloor(d_0-1)/2\\rfloor\\), phát hiện đơn thuần \\(s_{\\text{ph}}=d_0-1\\), SEC-DED \\(d_0 \\ge t+s_{\\text{ph}}+1\\), và \\(d_0 = \\min_{c\\neq 0} W(c)\\) cho mã tuyến tính."
    }
  },
  {
    "id": 111,
    "stableId": "cslttt-q-0111",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 3) có đa thức sinh \\(g(x) = 1 + x^{2} + x^{3} + x^{4} v\\)à chuỗi thông tin `010` (Đề mẫu 801 Câu 20). Theo quy ước KMA (LSB-left, mã hóa hệ thống [r | m]), từ mã 7 bit thu được là:",
    "opts": [
      "`1110010`",
      "`0101110`",
      "`1011100`",
      "`0100111`"
    ],
    "ans": 0,
    "hint": "\\(M(x) = x\\) ⇒ \\(x^{4}M(x) = x\\)⁵; chia x⁵ cho (x⁴+x³+\\(x^{2}+1\\)) được dư \\(R(x) = 1 + x + x^{2}\\) (`1110`).",
    "underlyingConcept": "Mã hóa hệ thống Cyclic chuẩn KMA (LSB-left).",
    "exp": "Theo KMA LSB-left: `010` → \\(M(x) = x\\) ⇒ \\(x^{4}M(x) = x\\)⁵. Chia x⁵ cho \\(g(x)\\) trên GF(2) dư \\(R(x) = 1 + x + x^{2}\\) (4 bit kiểm tra: `1110`). Ghép hệ thống [r | m] = `1110010` (kiểm chứng solver).",
    "distractorExplanations": [
      "Đúng: Theo quy ước KMA LSB-left, tin `010` ứng với \\(M(x)=x \\Rightarrow x^4 M(x)=x^5\\). Chia \\(x^5\\) cho \\(g(x)=1+x^2+x^3+x^4\\) dư \\(R(x)=1+x+x^2\\) (tức `1110`); ghép hệ thống [r | m] = `1110010`.",
      "`0101110` là kết quả nhân không hệ thống x·\\(g(x)\\) (cũng là hàng 2 của G), không phải dạng hệ thống [r|m].",
      "`1011100` là chính đa thức sinh \\(g(x)\\).",
      "Sai chiều bit khi ghép kiểm tra/tin."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 20",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Theo KMA LSB-left: `010` → \\(M(x) = x\\) ⇒ \\(x^{4}M(x) = x\\)⁵. Chia x⁵ cho \\(g(x)\\) trên GF(2) dư \\(R(x) = 1 + x + x^{2}\\) (4 bit kiểm tra: `1110`). Ghép hệ thống [r | m] = `1110010` (kiểm chứng solver).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 112,
    "stableId": "cslttt-q-0112",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo quy ước KMA (LSB-left: bit đầu bên trái ứng với x⁰), cho mã Cyclic (7, 4) có đa thức sinh \\(g(x) = 1 + x + x^{3}\\). Hàng thứ nhất và hàng thứ tư của ma trận sinh G (4×7) tương ứng với \\(g(x)\\) và x³·\\(g(x)\\) là:",
    "opts": [
      "Hàng 1: `1101000`; Hàng 4: `0001101`",
      "Hàng 1: `0001011`; Hàng 4: `1011000`",
      "Hàng 1: `1011000`; Hàng 4: `0001011`",
      "Hàng 1: `1101000`; Hàng 4: `1101111`"
    ],
    "ans": 0,
    "hint": "\\(g(x) = 1\\cdot 1 + 1\\cdot x + 0\\cdot x^{2} + 1\\cdot x^{3} + 0x^{4} + 0x\\)⁵ + 0x⁶.",
    "underlyingConcept": "Lập ma trận sinh G từ \\(g(x)\\) theo quy ước KMA LSB-left.",
    "exp": "Với KMA LSB-left: \\(g(x) = 1 + x + x^{3}\\) ↔ [1,1,0,1,0,0,0]; dịch phải 3 lần để được x³·\\(g(x) = x^{3} + x^{4} + x\\)⁶ ↔ [0,0,0,1,1,0,1] (kiểm chứng cyclicGeneratorMatrix).",
    "distractorExplanations": [
      "Đúng: Theo LSB-left (bit trái nhất ứng \\(x^0\\)), \\(g(x)=1+x+x^3\\) cho hàng 1 là `1101000`, dịch phải 3 lần thu được \\(x^3 g(x) = x^3+x^4+x^6\\) là hàng 4 `0001101`.",
      "Đây là quy ước MSB-left đảo ngược chiều x⁰ ở bên phải.",
      "`1011000` là biểu diễn đa thức \\(1 + x^{2} + x^{3}\\) chứ không phải 1 + x + x³.",
      "Hàng 4 phải là `0001101` ứng với \\(x^3+x^4+x^6\\), không phải `1101111` (có trọng số 6 khác hẳn trọng số 3 của \\(g(x)\\))."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 11",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Với KMA LSB-left: \\(g(x) = 1 + x + x^{3}\\) ↔ [1,1,0,1,0,0,0]; dịch phải 3 lần để được x³·\\(g(x) = x^{3} + x^{4} + x\\)⁶ ↔ [0,0,0,1,1,0,1] (kiểm chứng cyclicGeneratorMatrix).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 113,
    "stableId": "cslttt-q-0113",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 4) với \\(g(x) = 1 + x + x^{3}\\) (quy ước KMA LSB-left). Khi máy thu nhận được tổ hợp v = `1011100`, phần dư Syndrome \\(S(x) = v(x) \\bmod g(x) b\\)ằng bao nhiêu?",
    "opts": [
      "\\(S(x) = 0\\) (là từ mã hợp lệ, không phát hiện lỗi)",
      "\\(S(x) = 1 + x\\)",
      "\\(S(x) = x^{2}\\)",
      "\\(S(x) = 1\\)"
    ],
    "ans": 0,
    "hint": "\\(v(x) = 1 + x^{2} + x^{3} + x^{4}\\); chia cho x³ + x + 1 trên GF(2).",
    "underlyingConcept": "Kiểm tra từ mã hợp lệ của mã Cyclic.",
    "exp": "Theo LSB-left: \\(v(x) = 1 + x^{2} + x^{3} + x^{4}\\) = (1 + x)·(1 + x + x³). Chia hết cho \\(g(x)\\) nên \\(S(x) = 0\\) (kiểm chứng cyclicDecodeSingleError).",
    "distractorExplanations": [
      "Đúng: Theo KMA LSB-left, `1011100` biểu diễn đa thức \\(v(x) = 1 + x^2 + x^3 + x^4\\), chia hết tròn cho \\(g(x) = 1+x+x^3\\) (thương \\(1+x\\)) nên phần dư \\(S(x) = 0\\).",
      "Kiểm tra lại phép chia mod 2: \\(1 + x^2 + x^3 + x^4 = (1+x)(1+x+x^3)\\) chia hết không còn dư, nên không thể ra dư \\(1+x\\).",
      "Sai phép chuyển v sang đa thức.",
      "1 chỉ xảy ra khi v có lỗi 1 bit ở x⁰."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 16/27",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Theo LSB-left: \\(v(x) = 1 + x^{2} + x^{3} + x^{4}\\) = (1 + x)·(1 + x + x³). Chia hết cho \\(g(x)\\) nên \\(S(x) = 0\\) (kiểm chứng cyclicDecodeSingleError).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 114,
    "stableId": "cslttt-q-0114",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 4) với \\(g(x) = 1 + x + x^{3} v\\)à chuỗi thông tin `1010` (KMA LSB-left). Từ mã hệ thống 7 bit [r | m] thu được là:",
    "opts": [
      "`0011010`",
      "`1010001`",
      "`1101010`",
      "`1001010`"
    ],
    "ans": 0,
    "hint": "\\(M(x) = 1 + x^{2}\\) ⇒ \\(x^{3}M(x) = x^{3} + x\\)⁵; chia (x⁵ + x³) cho (x³ + x + 1) dư \\(R(x) = x^{2}\\) (`001`).",
    "underlyingConcept": "Mã hóa hệ thống Cyclic (7, 4) KMA.",
    "exp": "\\(M(x) = 1 + x^{2}\\) ⇒ \\(x^{3}M(x) = x^{3} + x\\)⁵ = x²(x³+x+1) + x² ⇒ \\(R(x) = x^{2}\\) (3 bit: `001`). Ghép [r | m] = `001` + `1010` = `0011010`.",
    "distractorExplanations": [
      "Đúng: Tin `1010` có \\(M(x)=1+x^2 \\Rightarrow x^3 M(x)=x^3+x^5\\). Chia \\(x^5+x^3\\) cho \\(x^3+x+1\\) trên \\(\\text{GF}(2)\\) còn dư \\(R(x)=x^2\\) (`001`); ghép [r | m] = `0011010`.",
      "Sai chiều ghép [m | r] với vector `100` đảo ngược.",
      "`1101010` có phần 3 bit kiểm tra là `110` (\\(1+x\\)) thay vì đúng phần dư `001` (\\(x^2\\)) của phép chia \\(x^5+x^3\\) cho \\(1+x+x^3\\).",
      "Đảo ngược phần kiểm tra `001` thành `100`."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 24",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: \\(M(x) = 1 + x^{2}\\) ⇒ \\(x^{3}M(x) = x^{3} + x\\)⁵ = x²(x³+x+1) + x² ⇒ \\(R(x) = x^{2}\\) (3 bit: `001`). Ghép [r | m] = `001` + `1010` = `0011010`.",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 115,
    "stableId": "cslttt-q-0115",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "advanced",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Áp dụng Thuật toán Chia dịch vòng (Slide 45–46 Chương 3) cho mã Cyclic (7, 4) \\(g(x) = 1 + x + x^{3}\\) (\\(t = 1\\)) khi thu được v = `1011000`. Cần dịch vòng phải (nhân x mod (\\(x^{7}+1\\))) mấy bước mới gặp phần dư trọng số \\(\\le\\) 1 và từ mã đúng khôi phục được là gì?",
    "opts": [
      "Dịch 3 bước (\\(r_{3}(x) = 1\\)); từ mã đúng là `1011100` (sai tại bit x⁴)",
      "Dịch 0 bước đã sửa ngay thành `1011001`",
      "Dịch 2 bước; từ mã đúng là `1011010`",
      "Không sửa được vì trọng số v lớn hơn 3"
    ],
    "ans": 0,
    "hint": "Kiểm tra từng bước: `1011000` (\\(W=2\\)) → `0101100` (\\(W=3\\)) → `0010110` (\\(W=2\\)) → `0001011` chia \\(g(x)\\) dư 1 (\\(W=1\\)).",
    "underlyingConcept": "Thuật toán chia dịch vòng Meggitt (Slide 45–46 Chương 3).",
    "exp": "Sau 3 bước dịch vòng phải trên vector KMA, `0001011` chia \\(g(x)\\) dư \\(r_{3}(x) = 1\\) (W = \\(1 \\le t\\)). Sửa thành `1001011` rồi dịch ngược 3 bước cho kết quả đúng `1011100` (kiểm chứng cyclicDecodeSingleError).",
    "distractorExplanations": [
      "Đúng: Khởi đầu `1011000` chia \\(g(x)\\) dư \\(x+x^2\\) (trọng số \\(2 > 1\\)). Dịch vòng phải 3 lần thành `0001011`, lúc này phép chia cho dư \\(r_3(x)=1\\) (trọng số 1 \\(\\le 1\\)); sửa bit đầu rồi dịch ngược 3 bước cho từ mã đúng `1011100`.",
      "Ở bước 0 phần dư là x + x² (trọng số W = \\(2 > t = 1\\)) nên chưa dừng được.",
      "Ở bước 2 phần dư là \\(1 + x^{2}\\) (W = \\(2 > 1\\)).",
      "Trọng số của cả từ thu v không phải điều kiện dừng — điều kiện dừng là W(phần dư) \\(\\le\\) t."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Slide 45–46",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Sau 3 bước dịch vòng phải trên vector KMA, `0001011` chia \\(g(x)\\) dư \\(r_{3}(x) = 1\\) (W = \\(1 \\le t\\)). Sửa thành `1001011` rồi dịch ngược 3 bước cho kết quả đúng `1011100` (kiểm chứng cyclicDecodeSingleError).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 116,
    "stableId": "cslttt-q-0116",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Đa thức \\(g(x)\\) bậc \\(r = n - k\\) được chọn làm đa thức sinh của một mã Cyclic (n, k) trên GF(2) khi và chỉ khi thỏa mãn điều kiện nào?",
    "opts": [
      "\\(g(x)\\) là ước của đa thức \\(x^n + 1\\) trên trường GF(2) (tức \\(x^n + 1\\) chia hết cho \\(g(x)\\))",
      "\\(g(x)\\) là đa thức bậc k chia hết cho x + 1 mọi trường hợp",
      "\\(g(x)\\) có tổng số hệ số `1` bằng chẵn và bậc bất kỳ",
      "\\(g(x)\\) không có hệ số tự do (\\(g_{0} = 0\\))"
    ],
    "ans": 0,
    "hint": "Từ định lý biểu diễn vành thương GF(2)[x]/(\\(x^n + 1\\)).",
    "underlyingConcept": "Điều kiện tồn tại đa thức sinh mã Cyclic (n, k).",
    "exp": "Mã Cyclic (n, k) tương ứng với một ideal chính sinh bởi \\(g(x)\\) trong vành GF(2)[x]/(\\(x^n + 1\\)) ⇒ bắt buộc bậc \\(g(x) = n - k v\\)à \\(g(x)\\) | (\\(x^n + 1\\)).",
    "distractorExplanations": [
      "Đúng: Về mặt đại số, bộ mã Cyclic \\((n,k)\\) tạo thành một ideal trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\), nên đa thức sinh \\(g(x)\\) bậc \\(r=n-k\\) bắt buộc phải là một ước của \\(x^n+1\\).",
      "Bậc của \\(g(x)\\) là \\(r = n - k\\), không phải k.",
      "Tổng số hạng `1` lẻ vẫn tạo được đa thức sinh (ví dụ \\(g(x) = 1 + x + x^{3} c\\)ó 3 số `1`!).",
      "Đa thức sinh Cyclic luôn có hệ số tự do \\(g_{0} = 1\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Định nghĩa Mã Cyclic",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Mã Cyclic (n, k) tương ứng với một ideal chính sinh bởi \\(g(x)\\) trong vành GF(2)[x]/(\\(x^n + 1\\)) ⇒ bắt buộc bậc \\(g(x) = n - k v\\)à \\(g(x)\\) | (\\(x^n + 1\\)).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 117,
    "stableId": "cslttt-q-0117",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Đa thức kiểm tra \\(h(x)\\) ứng với mã Cyclic (7, 4) có \\(g(x) = 1 + x + x^{3} b\\)ằng bao nhiêu?",
    "opts": [
      "\\(h(x) = 1 + x + x^{2} + x^{4}\\)",
      "\\(h(x) = 1 + x^{2} + x^{3}\\)",
      "\\(h(x) = 1 + x^{3}\\)",
      "\\(h(x) = 1 + x + x^{4}\\)"
    ],
    "ans": 0,
    "hint": "Thực hiện phép chia (\\(x^{7} + 1\\)) cho (x³ + x + 1) trên GF(2).",
    "underlyingConcept": "Quan hệ \\(g(x)\\)·\\(h(x) = x^n + 1\\).",
    "exp": "Kiểm tra tích GF(2): (1 + x + x³)(1 + x + x² + x⁴) = 1 + x + x² + x⁴ + x + x² + x³ + x⁵ + x³ + x⁴ + x⁵ + x⁷ = \\(1 + x^{7}\\) (mọi số hạng trung gian tự triệt tiêu đôi một!).",
    "distractorExplanations": [
      "Đúng: Thực hiện chia đa thức \\((x^7+1)/(1+x+x^3)\\) trên \\(\\text{GF}(2)\\) (hoặc nhân kiểm chứng lại) thu được \\(h(x) = 1 + x + x^2 + x^4\\).",
      "Bậc của \\(h(x)\\) phải bằng \\(k = 4\\), không phải bậc 3.",
      "Đa thức kiểm tra \\(h(x)\\) phải có bậc đúng bằng \\(k = 4\\), và nếu bỏ sót hai số hạng \\(x + x^2\\) thì tích với \\(g(x)\\) sẽ dư các hạng tử bậc trung gian không triệt tiêu hết.",
      "Kiểm tra lại (1+x+x³)(1+x+x⁴) \\(\\neq\\) \\(1+x^{7}\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Đa thức kiểm tra h(x)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Kiểm tra tích GF(2): (1 + x + x³)(1 + x + x² + x⁴) = 1 + x + x² + x⁴ + x + x² + x³ + x⁵ + x³ + x⁴ + x⁵ + x⁷ = \\(1 + x^{7}\\) (mọi số hạng trung gian tự triệt tiêu đôi một!).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 118,
    "stableId": "cslttt-q-0118",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 4) với \\(g(x) = 1 + x + x^{3} v\\)à chuỗi thông tin u = `1111`. Tìm từ mã hệ thống 7 bit [r | m].",
    "opts": [
      "`1111111`",
      "`0001111`",
      "`1110111`",
      "`1011111`"
    ],
    "ans": 0,
    "hint": "\\(M(x) = 1+x+x^{2}+x^{3}\\) ⇒ chia \\(x^{3}M(x) = x^{3}+x^{4}+x\\)⁵+x⁶ cho 1+x+x³ dư \\(R(x) = 1+x+x^{2}\\).",
    "underlyingConcept": "Mã hóa hệ thống Cyclic trường hợp all-ones.",
    "exp": "Thực chất vector toàn `1` (`1111111` = 1+x+...+x⁶) luôn chia hết cho 1+x+x³ (vì (\\(x^{7}+1\\)) = (x+1)(...)), nên x³\\(M(x)\\) mod \\(g(x) = 1+x+x^{2}\\) ⇒ [r|m] = `1111111`!",
    "distractorExplanations": [
      "Đúng: Vì đa thức toàn 1 bậc 6 (\\(1+x+\\dots+x^6\\)) chia hết tròn cho \\(1+x+x^3\\), nên phần kiểm tra của tin `1111` bằng `111` và từ mã hệ thống là `1111111`.",
      "Thử `0001111`: x³+x⁴+x⁵+x⁶ chia \\(g(x)\\) còn dư 1+x+\\(x^{2} \\neq 0\\).",
      "Kiểm tra trọng số hoặc chia thử trên GF(2): `1110111` ứng với \\(1+x+x^2+x^4+x^5+x^6\\) không chia hết cho \\(1+x+x^3\\) vì lệch đúng hạng tử \\(x^3\\).",
      "Tương tự, vector `1011111` thiếu bit tại \\(x^1\\) so với từ mã toàn `1`, nên khi chia cho \\(g(x)=1+x+x^3\\) sẽ cho phần dư khác \\(0\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Ví dụ mã hóa hệ thống",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Thực chất vector toàn `1` (`1111111` = 1+x+...+x⁶) luôn chia hết cho 1+x+x³ (vì (\\(x^{7}+1\\)) = (x+1)(...)), nên x³\\(M(x)\\) mod \\(g(x) = 1+x+x^{2}\\) ⇒ [r|m] = `1111111`!",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 119,
    "stableId": "cslttt-q-0119",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 4) với đa thức sinh \\(g(x) = 1 + x^{2} + x^{3} v\\)à chuỗi tin `0010` (theo KMA LSB-left). Từ mã hệ thống [r | m] đúng bằng bao nhiêu?",
    "opts": [
      "`1100010`",
      "`0010001`",
      "`1110010`",
      "`0100010`"
    ],
    "ans": 0,
    "hint": "\\(M(x) = x^{2}\\) ⇒ \\(x^{3}M(x) = x\\)⁵; chia x⁵ cho (x³ + \\(x^{2} + 1\\)) trên GF(2) tìm dư \\(R(x)\\).",
    "underlyingConcept": "Mã hóa hệ thống với \\(g(x) = 1 + x^{2} + x^{3}\\).",
    "exp": "\\(M(x) = x^{2}\\) ⇒ \\(x^{3}M(x) = x\\)⁵. Chia x⁵ cho x³+\\(x^{2}+1\\): x⁵ \\(\\oplus\\) (x⁵+x⁴+x²) = x⁴+x²; (x⁴+x²) \\(\\oplus\\) (x⁴+x³+x) = x³+x²+x; \\(\\oplus\\) (x³+\\(x^{2}+1\\)) = 1+x ⇒ r = `110` ⇒ [r|m] = `1100010`.",
    "distractorExplanations": [
      "Đúng: Với `0010` theo LSB-left, \\(M(x)=x^2 \\Rightarrow x^3 M(x)=x^5\\). Chia \\(x^5\\) cho \\(x^3+x^2+1\\) được dư \\(R(x)=1+x\\) (vector 3 bit `110`), ghép [r | m] thu được `1100010`.",
      "Chép sai vị trí bit kiểm tra.",
      "Đây là kết quả của \\(g(x) = 1+x^{2}+x^{3}+x^{4} v\\)ới (7,3).",
      "Sai phép chia đa thức GF(2)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Cấu trúc Cyclic (7,4)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: \\(M(x) = x^{2}\\) ⇒ \\(x^{3}M(x) = x\\)⁵. Chia x⁵ cho x³+\\(x^{2}+1\\): x⁵ \\(\\oplus\\) (x⁵+x⁴+x²) = x⁴+x²; (x⁴+x²) \\(\\oplus\\) (x⁴+x³+x) = x³+x²+x; \\(\\oplus\\) (x³+\\(x^{2}+1\\)) = 1+x ⇒ r = `110` ⇒ [r|m] = `1100010`.",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 120,
    "stableId": "cslttt-q-0120",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 4) với \\(g(x) = 1 + x^{2} + x^{3}\\) (KMA LSB-left). Khi nhận được tổ hợp v = `0111001`, kết quả kiểm tra Syndrome \\(S(x) = v(x) \\bmod g(x) cho th\\)ấy điều gì?",
    "opts": [
      "\\(S(x) = 1 + x^2\\) \\(\\neq\\) 0 ⇒ Có sai xảy ra trong quá trình truyền tin",
      "\\(S(x) = 0\\) ⇒ Tổ hợp thu là từ mã hợp lệ không sai",
      "Từ mã chứa đúng 4 lỗi",
      "Không chia được \\(v(x)\\) cho \\(g(x)\\) vì bậc v lớn hơn bậc g"
    ],
    "ans": 0,
    "hint": "\\(v(x) = x + x^{2} + x^{3} + x\\)⁶; chia cho x³ + \\(x^{2} + 1\\) xem có dư hay không.",
    "underlyingConcept": "Phát hiện lỗi bằng Syndrome đa thức \\(S(x) = v(x) \\bmod g(x)\\).",
    "exp": "Chuyển v = `0111001` theo LSB-left: \\(v(x) = x + x^{2} + x^{3} + x\\)⁶. Chia cho x³ + \\(x^{2} + 1\\) trên GF(2) còn phần dư \\(S(x) = 1 + x^2\\) \\(\\neq\\) 0 ⇒ có lỗi (sửa được lỗi đơn tại x^3).",
    "distractorExplanations": [
      "Đúng: Vector `0111001` có \\(v(x)=x+x^2+x^3+x^6\\); chia cho \\(g(x)=1+x^2+x^3\\) còn phần dư \\(S(x)=1+x^2 \\neq 0\\), chứng tỏ có lỗi trên đường truyền.",
      "Phần dư khác 0 nên KHÔNG hợp lệ.",
      "Syndrome khác 0 cho biết có lỗi, chứ bậc/trọng số \\(S(x)\\) không bằng số lỗ\\(i = 4\\).",
      "Bậc \\(v \\le 6 \\ge b\\)ậc \\(g = 3 lu\\)ôn thực hiện phép chia lấy dư được."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0073",
        "location": "Đề cuối kỳ 2021–2022 · Câu 40",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Chuyển v = `0111001` theo LSB-left: \\(v(x) = x + x^{2} + x^{3} + x\\)⁶. Chia cho x³ + \\(x^{2} + 1\\) trên GF(2) còn phần dư \\(S(x) = 1 + x^2\\) \\(\\neq\\) 0 ⇒ có lỗi (sửa được lỗi đơn tại x^3).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 121,
    "stableId": "cslttt-q-0121",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 3) có \\(g(x) = 1 + x^{2} + x^{3} + x^{4}\\). Theo quy ước KMA (LSB-left), nếu lập ma trận sinh G (3×7) không rút gọn với các hàng x^i·\\(g(x)\\) và mã hóa tin u = `101` qua \\(c = u\\cdot G\\), từ mã không hệ thống thu được là:",
    "opts": [
      "`1001011`",
      "`1110101`",
      "`0101110`",
      "`1011100`"
    ],
    "ans": 0,
    "hint": "Hàng 1: `1011100`; Hàng 3: `0010111`. Cộng XOR hai hàng này.",
    "underlyingConcept": "Mã hóa Cyclic không hệ thống bằng G = [x^i·\\(g(x)\\)].",
    "exp": "u = `101` chọn hàng 1 (\\(g(x)\\) = `1011100`) XOR hàng 3 (x²\\(g(x)\\) = `0010111`) = `1001011` (tức (\\(1+x^{2}\\))\\(g(x) = 1 + x^{3} + x\\)⁵ + x⁶).",
    "distractorExplanations": [
      "Đúng: Tin `101` lấy tổng XOR của hàng 1 (`1011100`) và hàng 3 (`0010111`) của ma trận sinh \\(G\\), thu được kết quả `1001011`.",
      "Cần thực hiện đúng phép cộng không nhớ XOR tại từng cột (ví dụ cột 1: \\(1\\oplus 0 = 1\\), cột 3: \\(1\\oplus 1 = 0\\), cột 7: \\(0\\oplus 1 = 1\\)), không cộng nhầm bit nhớ.",
      "`0101110` là hàng 2 (ứng với u = `010`).",
      "`1011100` là hàng 1 (ứng với u = `100`)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Dạng Câu 11/17",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: u = `101` chọn hàng 1 (\\(g(x)\\) = `1011100`) XOR hàng 3 (x²\\(g(x)\\) = `0010111`) = `1001011` (tức (\\(1+x^{2}\\))\\(g(x) = 1 + x^{3} + x\\)⁵ + x⁶).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 122,
    "stableId": "cslttt-q-0122",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong vector biểu diễn quy ước KMA (LSB-left: c = [a₀, a₁, ..., a_{n−1}] ↔ C(x) = ∑ aᵢ x^i), phép nhân đa thức C(x) với x modulo (\\(x^n + 1\\)) tương ứng với thao tác nào trên chuỗi bit c?",
    "opts": [
      "Dịch vòng toàn bộ các bit sang PHẢI 1 vị trí: [a_{n−1}, a₀, a₁, ..., a_{n−2}]",
      "Dịch vòng toàn bộ các bit sang TRÁI 1 vị trí: [a₁, ..., a_{n−1}, a₀]",
      "Đảo ngược tất cả bit 0↔1 trong chuỗi",
      "Chèn thêm 1 bit `0` làm tăng độ dài từ mã thành n + 1"
    ],
    "ans": 0,
    "hint": "x·(a₀ + a₁x + ... + a_{n−1}x^{n−1}) = a_{n−1} + a₀x + a₁x² + ... + a_{n−2}x^{n−1} (vì x^n ≡ 1 mod (\\(x^n+1\\))).",
    "underlyingConcept": "Ý nghĩa phép dịch vòng đa thức trong KMA LSB-left.",
    "exp": "Hệ số mới của x⁰ là a_{n−1}, của x¹ là a₀,... ⇒ trong cách viết KMA từ trái (x⁰) sang phải (x^{n−1}), chuỗi bit dịch vòng sang PHẢI 1 bước!",
    "distractorExplanations": [
      "Đúng: Nhân đa thức \\(C(x) = a_0 + a_1 x + \\dots + a_{n-1}x^{n-1}\\) với \\(x\\) modulo \\((x^n+1)\\) đưa \\(a_{n-1}\\) về hệ số của \\(x^0\\) và đẩy \\(a_0\\) lên \\(x^1\\), tức dịch vòng SANG PHẢI 1 vị trí trong ký hiệu LSB-left của KMA.",
      "Dịch sang trái tương ứng quy ước MSB-left hoặc chia cho x.",
      "Đảo bit không phải phép nhân với x.",
      "Modulo (\\(x^n + 1\\)) luôn giữ cố định độ dài từ mã bằng n."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Tính chất đóng vòng",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Hệ số mới của x⁰ là a_{n−1}, của x¹ là a₀,... ⇒ trong cách viết KMA từ trái (x⁰) sang phải (x^{n−1}), chuỗi bit dịch vòng sang PHẢI 1 bước!",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 123,
    "stableId": "cslttt-q-0123",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Để phát hiện lỗi và tạo thanh ghi dịch mã hóa hệ thống Cyclic (n, k) với đa thức sinh \\(g(x)\\) bậc \\(r = n - k\\), bộ chia thanh ghi dịch cần bao nhiêu phần tử nhớ (D-flip-flop)?",
    "opts": [
      "\\(r = n - k\\) phần tử nhớ",
      "n phần tử nhớ",
      "k phần tử nhớ",
      "\\(2^n\\) phần tử nhớ"
    ],
    "ans": 0,
    "hint": "Phần dư phép chia cho \\(g(x)\\) có bậc tối đa r − 1 ⇒ có đúng r hệ số!",
    "underlyingConcept": "Cấu trúc phần cứng thanh ghi dịch mã Cyclic.",
    "exp": "Thanh ghi dịch chia đa thức \\(g(x)\\) chỉ cần lưu r hệ số của phần dư (từ x⁰ đến x^{r−1}), do đó cần \\(r = n - k\\) ô nhớ.",
    "distractorExplanations": [
      "Đúng: Bộ chia đa thức bằng phần cứng cần lưu trữ giá trị phần dư bậc tối đa \\(r-1\\) (gồm \\(r\\) hệ số từ \\(x^0\\) đến \\(x^{r-1}\\)), vì vậy sử dụng đúng \\(r = n - k\\) phần tử nhớ D-flip-flop.",
      "Không cần n ô nhớ cho mạch chia.",
      "Mạch nhân/chia theo \\(h(x)\\) dùng k ô nhớ, nhưng mạch chia \\(g(x)\\) dùng r ô nhớ.",
      "\\(2^n\\) là tổng số mọi chuỗi bit có thể có độ dài \\(n\\) (bảng tra khổng lồ), hoàn toàn không dùng đến trong mạch thanh ghi dịch chỉ cần \\(r = n-k\\) flip-flop."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Sơ đồ thanh ghi dịch Cyclic",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Thanh ghi dịch chia đa thức \\(g(x)\\) chỉ cần lưu r hệ số của phần dư (từ x⁰ đến x^{r−1}), do đó cần \\(r = n - k\\) ô nhớ.",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 124,
    "stableId": "cslttt-q-0124",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Mã Cyclic (7, 4) với \\(g(x) = 1 + x + x^{3} m\\)ã hóa hệ thống [r | m] chuỗi tin `1000` (KMA LSB-left) ra từ mã nào?",
    "opts": [
      "`1101000`",
      "`1000110`",
      "`1011000`",
      "`0111000`"
    ],
    "ans": 0,
    "hint": "\\(M(x) = 1\\) ⇒ \\(x^{3}M(x) = x^{3}\\). Chia x³ cho (x³ + x + 1) dư \\(R(x) = 1 + x\\) (`110`).",
    "underlyingConcept": "Mã hóa hệ thống [r | m] cho u = `1000`.",
    "exp": "\\(M(x) = 1\\) ⇒ x³ mod (x³+x+1) = 1 + x (3 bit r: `110`) ⇒ [r | m] = `1101000`. (Thực chất chính là đa thức sinh `1101000`!).",
    "distractorExplanations": [
      "Đúng: Theo KMA LSB-left, tin `1000` có \\(M(x)=1 \\Rightarrow x^3 M(x)=x^3\\). Chia \\(x^3\\) cho \\(1+x+x^3\\) dư \\(1+x\\) (`110`), ghép [r | m] thu được `1101000`.",
      "`1000110` đã ghép nhầm thứ tự thành [m | r] đồng thời đảo bit kiểm tra; quy ước KMA cho mã hệ thống viết [r | m] (kiểm tra đứng trước).",
      "`1011000` ứng với \\(1 + x^2 + x^3\\), không chia hết cho \\(g(x) = 1 + x + x^3\\) vì phần dư của phép chia phải là `110` chứ không phải `101`.",
      "`0111000` cho phần kiểm tra sai ở bit \\(x^0\\) và \\(x^2\\) do thực hiện nhầm phép chia đa thức \\(x^3 \\bmod (x^3+x+1)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Slide 44",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: \\(M(x) = 1\\) ⇒ x³ mod (x³+x+1) = 1 + x (3 bit r: `110`) ⇒ [r | m] = `1101000`. (Thực chất chính là đa thức sinh `1101000`!).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 125,
    "stableId": "cslttt-q-0125",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho đa thức \\(g(x) = 1 + x + x^{3} tr\\)ên GF(2). Đa thức nào sau đây là một bội chia hết cho \\(g(x)\\) dùng làm từ mã Cyclic (7, 4)?",
    "opts": [
      "\\(1 + x^{2} + x^{3} + x^{4}\\)",
      "1 + x + x²",
      "x + x³ + x⁵",
      "\\(1 + x^{4}\\)"
    ],
    "ans": 0,
    "hint": "Thử nhân (1 + x)·(1 + x + x³) trên GF(2) (1+\\(1 = 0\\)).",
    "underlyingConcept": "Kiểm tra tính chia hết trên GF(2)[x].",
    "exp": "(1 + x)·(1 + x + x³) = 1 + x + x³ + x + x² + \\(x^{4} = 1 + x^{2} + x^{3} + x^{4}\\).",
    "distractorExplanations": [
      "Đúng: Nhân \\((1+x)\\) với \\(g(x)=1+x+x^3\\) trên GF(2): \\(1+x+x^3+x+x^2+x^4 = 1+x^2+x^3+x^4\\) (do \\(x\\oplus x = 0\\)).",
      "Bậc 2 nhỏ hơn bậc 3 của \\(g(x)\\) nên không thể chia hết trừ đa thức 0.",
      "Chia x(\\(1+x^{2}+x^{4}\\)) cho 1+x+x³ có dư \\(\\neq\\) 0.",
      "\\(1 + x^{4}\\) chia 1+x+x³ được thương x, dư 1+x+\\(x^{2} \\neq 0\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Đa thức từ mã",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: (1 + x)·(1 + x + x³) = 1 + x + x³ + x + x² + \\(x^{4} = 1 + x^{2} + x^{3} + x^{4}\\).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 126,
    "stableId": "cslttt-q-0126",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Mã Cyclic (n, k) với k hàng ma trận sinh luôn là một trường hợp đặc biệt của lớp mã nào?",
    "opts": [
      "Mã khối tuyến tính (n, k)",
      "Mã hóa nguồn Huffman",
      "Mã hóa không đều Prefix",
      "Mã mật khóa công khai RSA"
    ],
    "ans": 0,
    "hint": "\\(Cyclic = Tuy\\)ến tính + Tính chất đóng vòng.",
    "underlyingConcept": "Vị trí Mã Cyclic trong hệ thống phân loại mã.",
    "exp": "Mã Cyclic là lớp con có cấu trúc đại số chặt của Mã khối tuyến tính (mọi tổ hợp tuyến tính của 2 từ mã cũng là từ mã, đồng thời dịch vòng một từ mã cũng là từ mã).",
    "distractorExplanations": [
      "Đúng: Mọi mã Cyclic đều đóng dưới phép cộng tuyến tính và nhân vô hướng trên GF(2), do đó nó luôn là một lớp con có thêm cấu trúc dịch vòng của Mã khối tuyến tính.",
      "Huffman là mã nguồn nén dữ liệu.",
      "Prefix là khái niệm mã nguồn không đều.",
      "RSA là mật mã bất đối xứng, không phải mã kênh sửa sai."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Mã Cyclic",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: Mã Cyclic là lớp con có cấu trúc đại số chặt của Mã khối tuyến tính (mọi tổ hợp tuyến tính của 2 từ mã cũng là từ mã, đồng thời dịch vòng một từ mã cũng là từ mã).",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 127,
    "stableId": "cslttt-q-0127",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 3) với \\(g(x) = 1 + x^{2} + x^{3} + x^{4}\\) (quy ước KMA LSB-left). Từ mã hệ thống [r | m] của chuỗi tin `011` là bao nhiêu?",
    "opts": [
      "`1001011`",
      "`0111011`",
      "`1110010`",
      "`1010011`"
    ],
    "ans": 0,
    "hint": "\\(M(x) = x + x^{2}\\) ⇒ \\(x^{4}M(x) = x\\)⁵ + x⁶; chia cho (\\(1 + x^{2} + x^{3} + x^{4}\\)) lấy dư \\(R(x)\\).",
    "underlyingConcept": "Mã hóa hệ thống Cyclic (7, 3).",
    "exp": "\\(x^{4}M(x) = x\\)⁵ + x⁶. Chia cho x⁴+x³+\\(x^{2}+1\\) được dư \\(R(x) = 1 + x^3\\) (r = `1001`) ⇒ từ mã hệ thống [r | m] = `1001011`.",
    "distractorExplanations": [
      "Đúng: Tin `011` cho \\(M(x)=x+x^2 \\Rightarrow x^4 M(x)=x^5+x^6\\); chia cho \\(g(x)=1+x^2+x^3+x^4\\) dư \\(R(x)=1+x^3\\) (`1001`), ghép [r | m] ra `1001011`.",
      "`0111011` xếp nhầm chuỗi tin `011` ra trước (kiểu [m | r]) và lấy sai chuỗi kiểm tra cuối.",
      "Đây là kết quả của tin `010`.",
      "`1010011` tính sai phần dư \\(R(x)\\) sau phép chia \\(x^5+x^6\\) cho \\(1+x^2+x^3+x^4\\); kết quả dư đúng là \\(1+x^3\\) (`1001`) chứ không phải \\(1+x^2\\) (`1010`)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Luyện tập Mã Cyclic (7,3)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: \\(x^{4}M(x) = x\\)⁵ + x⁶. Chia cho x⁴+x³+\\(x^{2}+1\\) được dư \\(R(x) = 1 + x^3\\) (r = `1001`) ⇒ từ mã hệ thống [r | m] = `1001011`.",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 128,
    "stableId": "cslttt-q-0128",
    "ch": "C3",
    "unitId": "lu-cslttt-08",
    "cloEntryId": "BP-C3-LO24",
    "cloCode": "LO-2.4",
    "cloGroup": "CLO2",
    "difficulty": "advanced",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho mã Cyclic (7, 4) \\(g(x) = 1 + x + x^{3}\\) (\\(t = 1\\), KMA LSB-left). Khi thu được v = `1101001`, phần dư ở bước 0 có trọng số W(r₀) = ? và sửa lỗi đơn thu được từ mã đúng nào?",
    "opts": [
      "\\(W(r_{0}) = 2\\); từ mã đúng = `1101000` (lỗi tại x^6)",
      "\\(W(r_{0}) = 0\\); v hợp lệ sẵn",
      "\\(W(r_{0}) = 3\\); từ mã đúng = `0011010`",
      "Không thể sửa vì có lỗi ở bit thông tin"
    ],
    "ans": 0,
    "hint": "Từ mã đúng ban đầu gần `1101001` là từ mã `1101000` (\\(g(x)\\)) hay `1011100`? Thử chia dịch vòng ngay!",
    "underlyingConcept": "Giải mã chia dịch vòng lỗi ở bit cuối.",
    "exp": "v = `1101001` = \\(g(x)\\) + x⁶ ⇒ chia \\(g(x)\\) ở bước 0 còn dư x⁶ mod (x³+x+1) = \\(1 + x^2\\) (\\(W = 2\\)); sau 1 bước dịch vòng sửa thu lại `1101000`.",
    "distractorExplanations": [
      "Đúng: Ở bước 0, `1101001` chia \\(g(x)\\) còn dư \\(1+x^2\\) (trọng số \\(W(r_0)=2\\)); dịch vòng phải 1 bước rồi sửa lỗi đơn đưa về từ mã đúng `1101000` (sai tại bit cuối \\(x^6\\)).",
      "Chưa đúng: \"\\(W(r_{0}) = 0\\); v hợp lệ sẵn\" — phần dư khác 0 nên có lỗi.",
      "`0011010` cách `1101001` tận 4 bit.",
      "Mã Cyclic Hamming (7,4) sửa được MỌI lỗi 1 bit ở cả vùng tin lẫn vùng kiểm tra."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0015",
        "location": "Chương 3.pdf · Slide 45–46",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Mã Cyclic \\((n, k)\\) là phân lớp đại số đặc biệt của mã khối tuyến tính đóng dưới phép dịch vòng, biểu diễn mỗi chuỗi bit bằng đa thức trong vành \\(\\text{GF}(2)[x]/(x^n+1)\\). Đa thức sinh \\(g(x)\\) bậc \\(r = n-k\\) bắt buộc phải là ước của \\(x^n+1\\), với đa thức kiểm tra \\(h(x) = (x^n+1)/g(x)\\). Trong đề thi KMA, quy ước chuẩn là LSB-left (bit trái nhất ứng bậc \\(x^0\\), hệ thống viết [r | m]). Cụ thể trong bài toán này: v = `1101001` = \\(g(x)\\) + x⁶ ⇒ chia \\(g(x)\\) ở bước 0 còn dư x⁶ mod (x³+x+1) = \\(1 + x^2\\) (\\(W = 2\\)); sau 1 bước dịch vòng sửa thu lại `1101000`.",
      "formulaLatex": "\\[C(x) = R(x) + x^r M(x), \\quad R(x) = [x^r M(x)] \\bmod g(x), \\quad g(x)\\cdot h(x) = x^n + 1\\]",
      "comparison": "Phải khóa chặt quy ước KMA LSB-left: vector \\([a_0, a_1, \\dots, a_{n-1}]\\) viết từ trái (\\(x^0\\)) sang phải (\\(x^{n-1}\\)), do đó nhân \\(x\\cdot C(x)\\bmod(x^n+1)\\) ứng với DỊCH VÒNG SANG PHẢI 1 vị trí, và từ mã hệ thống đặt \\(r\\) bit kiểm tra ở đầu rồi mới tới \\(k\\) bit tin: [r | m]. Bộ chia phần cứng cần đúng \\(r=n-k\\) phần tử nhớ (D-flip-flop).",
      "example": "Trong thuật toán chia dịch vòng Meggitt cho \\(t=1\\): nếu phần dư \\(S(x) = v(x)\\bmod g(x) \\neq 0\\) có trọng số \\(>1\\), ta lần lượt dịch vòng phải \\(v\\) (tối đa vài bước) cho đến khi phần dư đạt trọng số \\(\\le 1\\), cộng XOR sửa lỗi ngay vị trí ứng với phần dư rồi dịch ngược trả lại.",
      "takeaway": "KMA LSB-left: trái = \\(x^0\\), phải = \\(x^{n-1}\\); nhân \\(x\\) là dịch phải; từ mã hệ thống viết [r | m]; mạch chia dùng \\(r=n-k\\) phần tử nhớ."
    }
  },
  {
    "id": 129,
    "stableId": "cslttt-errata-tiebreak38",
    "ch": "C3",
    "unitId": "lu-cslttt-06",
    "cloEntryId": "BP-C3-LO22",
    "cloCode": "LO-2.2",
    "cloGroup": "CLO2",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "supplementary_unverified",
    "validationStatus": "ambiguous",
    "examEligible": false,
    "q": "[Ghi chú Quy ước Tie-breaking · Không vào đề thi] Trong Đề mẫu 801 Câu 38 (\\(a_{7} = a_{8}\\) = 1/64, cùng 3 tin 1/32), vì sao từ mã của a₇ có thể viết là `000001` hoặc `000101` (hoặc `111110` nếu đảo nhãn nhánh)?",
    "opts": [
      "Vì có 2 phần tử đồng xác suất 1/64 và nút gộp 1/32 trùng xác suất với 3 tin 1/32 khác: đổi vị trí khi sắp xếp không làm thay đổi \\(L_{\\text{tb}} = 2,03125\\) bit/tin nhưng hoán đổi bit trong từng từ mã đồng hạng",
      "Vì thuật toán Huffman có thể cho ra độ dài 4 bit cho xác suất 1/64",
      "Vì cây Huffman 8 tin không phải mã Prefix",
      "Vì mỗi lần chạy \\(L_{\\text{tb}}\\) ra một số khác nhau"
    ],
    "ans": 0,
    "hint": "Xem mục Quản trị Quy ước Huffman tie-breaking.",
    "underlyingConcept": "Ảnh hưởng của tie-breaking lên chuỗi bit vs tính bất biến của \\(L_{\\text{tb}}\\).",
    "exp": "Mọi cách sắp xếp ổn định hợp lệ đều gán đúng độ dài 6 bit cho a₇, a₈ và 5 bit cho 3 tin 1/32, bảo toàn \\(L_{\\text{tb}} = 2,03125\\) bit/tin (100% hiệu suất).",
    "distractorExplanations": [
      "Đúng: Trong Đề mẫu Câu 38 có các phần tử đồng xác suất \\(1/64\\) và nút gộp \\(1/32\\) trùng xác suất với 3 tin \\(1/32\\) khác; việc đổi thứ tự ưu tiên hoặc đổi quy ước nhánh trên/dưới chỉ hoán đổi chuỗi bit chứ giữ nguyên độ dài \\(L_{\\text{tb}}=2,03125\\text{ bit/tin}\\).",
      "Tin \\(p = 1/64 b\\)ắt buộc có độ dài 6 bit.",
      "Huffman luôn sinh mã Prefix.",
      "\\(L_{\\text{tb}}\\) của Huffman là duy nhất."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0017",
        "location": "co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 38",
        "provenance": "ambiguous"
      }
    ],
    "teaching": {
      "essence": "Mục này giải thích minh bạch một lỗi câu chữ/quy ước được phát hiện trong tài liệu nguồn lịch sử (KTHP 2021–2022, Giữa kỳ 2024 hoặc Đề mẫu 801) và đã được cô lập khỏi ngân hàng đề thi tự động (examEligible = false) để bảo toàn tính chính xác học thuật. Cụ thể trong bài toán này: Mọi cách sắp xếp ổn định hợp lệ đều gán đúng độ dài 6 bit cho a₇, a₈ và 5 bit cho 3 tin 1/32, bảo toàn \\(L_{\\text{tb}} = 2,03125\\) bit/tin (100% hiệu suất).",
      "formulaLatex": "\\[I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j) \\neq I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Phân biệt rạch ròi nguồn lỗi: (a) Đề thi cũ viết nhầm chữ \"tương hỗ\" bên cạnh ký hiệu có điều kiện \\(I(a_i/b_j)\\) nhưng đáp án vẫn chấm theo công thức \\(-\\log_2 p(a_i\\mid b_j)\\); (b) Câu chữ thêm từ phủ định \"KHÔNG\" nhưng giữ nguyên phương án \"Cả ba đều đúng\"; (c) Nhánh đồng xác suất Huffman đổi vị trí làm đổi chuỗi bit cụ thể nhưng bảo toàn \\(L_{\\text{tb}}\\).",
      "example": "Đối chiếu Đề mẫu 801 Câu 19/21 đã đính chính tên gọi cho \\(I(a_i/b_j)\\) thành \"lượng thông tin có điều kiện\", tách biệt hẳn với \"lượng thông tin tương hỗ\" \\(I(a_i;b_j)\\).",
      "takeaway": "Hệ thống giữ nguyên chứng cứ gốc trong mục Nguồn tham chiếu, giải thích sai sót của bản cũ và không đưa các câu mập mờ này vào đề thi chính thức."
    }
  },
  {
    "id": 130,
    "stableId": "cslttt-q-0130",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Hệ hàm {φₖ(t)} trên khoảng [a, b] được gọi là hệ hàm TRỰC GIAO khi thỏa mãn điều kiện nào?",
    "opts": [
      "∫_a^b φᵢ(t)·φⱼ*(t) \\(dt = 0\\) với mọi \\(i \\neq j\\)",
      "∫_a^b φᵢ(t)·φⱼ*(t) \\(dt = 1\\) với mọi \\(i \\neq j\\)",
      "φᵢ(t) + \\(\\varphi _{j}(t) = 0\\) với mọi t ∈ [a, b]",
      "Các hàm φₖ(t) đều là hàm hằng số khác 0"
    ],
    "ans": 0,
    "hint": "Tích vô hướng giữa hai hàm cơ sở khác chỉ số bằng 0.",
    "underlyingConcept": "Định nghĩa hệ hàm trực giao trong L²[a, b].",
    "exp": "Theo Slide Chương 4, điều kiện trực giao là tích phân tích chập tương ứng ∫_a^b φᵢ(t)·φⱼ*(t) \\(dt = 0\\) ∀ \\(i \\neq j\\) (nếu thêm ∫|φᵢ|² \\(dt = 1\\) thì gọi là trực chuẩn).",
    "distractorExplanations": [
      "Đúng: Hệ hàm \\(\\{\\varphi_k(t)\\}\\) trực giao trên \\([a,b]\\) khi tích phân tích vô hướng của mọi cặp hàm khác chỉ số bằng 0: \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\;\\forall i\\neq j\\).",
      "Điều kiện tích phân bằng 1 áp dụng cho cùng một hàm (\\(i = j\\)), gọi là điều kiện CHUẨN HÓA; khi thỏa mãn cả hai (\\(i\\neq j\\) bằng 0 và \\(i=j\\) bằng 1) mới gọi là hệ trực chuẩn.",
      "Hai hàm đối dấu vẫn có tích vô hướng âm −||φ||\\(^{2} \\neq 0\\).",
      "Hai hàm hằng đều khác 0 thì tích phân tích của chú\\(ng \\neq 0\\) nên không trực giao."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Khai triển trực giao",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Theo Slide Chương 4, điều kiện trực giao là tích phân tích chập tương ứng ∫_a^b φᵢ(t)·φⱼ*(t) \\(dt = 0\\) ∀ \\(i \\neq j\\) (nếu thêm ∫|φᵢ|² \\(dt = 1\\) thì gọi là trực chuẩn).",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 131,
    "stableId": "cslttt-q-0131",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khẳng định nào sau đây đúng về phổ tần số của Tín hiệu TUẦN HOÀN liên tục theo thời gian?",
    "opts": [
      "Phổ của tín hiệu tuần hoàn luôn là PHỔ VẠCH RỜI RẠC chỉ tồn tại tại các tần số bội n·\\(\\omega _{0} = 2\\)πn/T",
      "Phổ của tín hiệu tuần hoàn luôn là phổ liên tục trải dài trên toàn trục tần số",
      "Tín hiệu tuần hoàn khác 0 luôn có năng lượng hữu hạn (tín hiệu năng lượng)",
      "Tín hiệu tuần hoàn không thể khai triển thành chuỗi Fourier"
    ],
    "ans": 0,
    "hint": "Tuần hoàn chu kỳ T ↔ Chuỗi Fourier Cₙ tại tần số rời rạc n·f₀ (tín hiệu công suất).",
    "underlyingConcept": "Đặc trưng phổ của tín hiệu tuần hoàn.",
    "exp": "Tín hiệu tuần hoàn biểu diễn bằng chuỗi Fourier phức \\(s(t)\\) = ∑ Cₙ e^{jn\\(\\omega _{0}\\)t}, tức chỉ gồm các vạch tần số rời rạc n·ω₀ và có tổng năng lượng vô hạn nhưng công suất trung bình hữu hạn.",
    "distractorExplanations": [
      "Đúng: Chuỗi Fourier biểu diễn tín hiệu tuần hoàn dưới dạng tổng rời rạc các hài tại bội tần số cơ bản \\(n\\omega_0 = 2\\pi n/T\\), do đó phổ của nó luôn là phổ vạch rời rạc.",
      "Phổ liên tục là đặc trưng của tín hiệu KHÔNG tuần hoàn (Tích phân Fourier).",
      "Tín hiệu tuần hoàn khác 0 có E = ∞ và \\(0 < P\\) < ∞ (là tín hiệu CÔNG SUẤT).",
      "Ngược lại, chuỗi Fourier được sinh ra dành riêng cho tín hiệu tuần hoàn."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Chuỗi Fourier",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Tín hiệu tuần hoàn biểu diễn bằng chuỗi Fourier phức \\(s(t)\\) = ∑ Cₙ e^{jn\\(\\omega _{0}\\)t}, tức chỉ gồm các vạch tần số rời rạc n·ω₀ và có tổng năng lượng vô hạn nhưng công suất trung bình hữu hạn.",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 132,
    "stableId": "cslttt-q-0132",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Nếu tín hiệu tuần hoàn thực \\(s(t)\\) là HÀM LẺ theo thời gian (\\(s(-t) = -s(t)\\)), chuỗi Fourier lượng giác của \\(s(t)\\) có tính chất gì?",
    "opts": [
      "Thành phần một chiều \\(a_{0} = 0\\) và toàn bộ hệ số cos \\(a_{n} = 0\\) (chỉ còn các thành phần sin bₙ sin n\\(\\omega _{0}\\)t)",
      "Toàn bộ hệ số sin \\(b_{n} = 0\\) (chỉ còn cos và hằng số a₀/2)",
      "Tất cả aₙ và bₙ đều bằng nhau",
      "Biên độ mọi hài bậc chẵn đều bằng 1"
    ],
    "ans": 0,
    "hint": "Tích phân của (hàm lẻ × cos) trên [−T/2, T/2] triệt tiêu bằng 0.",
    "underlyingConcept": "Tính chất đối xứng chẵn/lẻ trong chuỗi Fourier.",
    "exp": "Với \\(s(t)\\) lẻ, tích \\(s(t)\\)·cos(n\\(\\omega _{0}\\)t) là hàm lẻ nên tích phân đối xứng qua 0 bằng 0 ⇒ \\(a_{0} = 0\\) và \\(a_{n} = 0\\) ∀\\(n \\ge 1\\); chỉ giữ lại chuỗi hàm sin.",
    "distractorExplanations": [
      "Đúng: Khi \\(s(t)\\) là hàm lẻ trên khoảng đối xứng \\([-T/2, T/2]\\), mọi tích phân của \\(s(t)\\) hay \\(s(t)\\cos(n\\omega_0 t)\\) (hàm lẻ) đều triệt tiêu về 0, nên \\(a_0 = 0\\) và \\(a_n = 0\\), chuỗi chỉ còn các thành phần sin.",
      "Đây là tính chất của HÀM CHẴN \\(s(-t) = s(t)\\).",
      "Không có lý do gì \\(a_n = b_n\\) vì tính chẵn/lẻ đối xứng của \\(s(t)\\) đã làm toàn bộ hệ số \\(a_n\\) triệt tiêu bằng 0.",
      "Biên độ của từng hài bậc chẵn hay bậc lẻ phụ thuộc vào hình dạng cụ thể của sóng (ví dụ sóng vuông, răng cưa...), không mặc định bằng 1."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Đối xứng Fourier",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Với \\(s(t)\\) lẻ, tích \\(s(t)\\)·cos(n\\(\\omega _{0}\\)t) là hàm lẻ nên tích phân đối xứng qua 0 bằng 0 ⇒ \\(a_{0} = 0\\) và \\(a_{n} = 0\\) ∀\\(n \\ge 1\\); chỉ giữ lại chuỗi hàm sin.",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 133,
    "stableId": "cslttt-q-0133",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Đối với tín hiệu thực bất kỳ, phổ biên độ |\\(S(\\omega )\\)| và phổ pha \\(\\varphi (\\omega ) = arg\\) \\(S(\\omega )\\) lần lượt là các hàm có tính chẵn/lẻ thế nào theo tần số \\(\\omega\\)?",
    "opts": [
      "Phổ biên độ |\\(S(\\omega )\\)| là hàm CHẴN: |S(−ω)| = |\\(S(\\omega )\\)|; Phổ pha \\(\\varphi (\\omega )\\) là hàm LẺ: \\(\\varphi (-\\omega ) = -\\varphi (\\omega )\\)",
      "Phổ biên độ là hàm LẺ; Phổ pha là hàm CHẴN",
      "Cả hai đều là hàm CHẴN",
      "Phổ của tín hiệu thực luôn bằng 0 tại \\(\\omega\\) < 0"
    ],
    "ans": 0,
    "hint": "Với \\(s(t)\\) thực, \\(S(-\\omega ) = S\\)*(ω) (liên hợp phức của \\(S(\\omega )\\)).",
    "underlyingConcept": "Tính đối xứng liên hợp của phổ tín hiệu thực.",
    "exp": "Vì \\(s(t)\\) thực nên S(−ω) = ∫ \\(s(t)\\)e^{+jωt}\\(dt = S*(\\omega )\\) ⇒ |S(−ω)| = |\\(S(\\omega )\\)| (hàm chẵn) và arg \\(S(-\\omega ) = -arg S(\\omega )\\) (hàm lẻ).",
    "distractorExplanations": [
      "Đúng: Với tín hiệu thực \\(s(t)\\), tính chất đối xứng liên hợp \\(S(-\\omega)=S^*(\\omega)\\) kéo theo môđun phổ biên độ \\(|S(\\omega)|\\) là hàm CHẴN còn góc pha \\(\\varphi(\\omega)\\) là hàm LẺ.",
      "Bị đảo ngược hoàn toàn: phổ biên độ (độ lớn số phức) luôn đối xứng chẵn, trong khi góc pha liên hợp đổi dấu nên đối xứng lẻ.",
      "Chỉ phổ biên độ và phần thực \\(\\operatorname{Re}\\{S(\\omega)\\}\\) là hàm chẵn; phổ pha và phần ảo đều đổi dấu khi \\(\\omega \\to -\\omega\\).",
      "Chỉ Tín hiệu giải tích \\(z(t)\\) mới có phổ bằng 0 tại \\(\\omega\\) < 0."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tính chất phổ tín hiệu thực",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Vì \\(s(t)\\) thực nên S(−ω) = ∫ \\(s(t)\\)e^{+jωt}\\(dt = S*(\\omega )\\) ⇒ |S(−ω)| = |\\(S(\\omega )\\)| (hàm chẵn) và arg \\(S(-\\omega ) = -arg S(\\omega )\\) (hàm lẻ).",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 134,
    "stableId": "cslttt-q-0134",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho xung chữ nhật \\(s(t) = A\\) với |t| \\(\\le\\) τ/2 (= 0 khi |t| > τ/2), với \\(A = 4 V\\), \\(\\tau = 2\\) ms. Giá trị phổ tại \\(\\omega = 0\\) (tức S(0)) và tần số cắt không đầu tiên f₁ (búp phổ chính) bằng bao nhiêu?",
    "opts": [
      "\\(S(0) = 8\\times 10^{-3} V\\cdot s\\); \\(f_{1} = 500\\) Hz",
      "\\(S(0) = 4\\times 10^{-3} V\\cdot s\\); \\(f_{1} = 1000\\) Hz",
      "\\(S(0) = 2 V\\cdot s\\); \\(f_{1} = 250\\) Hz",
      "\\(S(0) = 8\\times 10^{-3} V\\cdot s\\); \\(f_{1} = 2000\\) Hz"
    ],
    "ans": 0,
    "hint": "\\(S(\\omega ) = A\\tau \\cdot sinc(\\omega \\tau /2)\\) ⇒ \\(S(0) = A\\cdot \\tau\\); điểm không đầu tiên thỏa π f₁ \\(\\tau = \\pi\\) ⇔ \\(f_{1} = 1/\\tau\\).",
    "underlyingConcept": "Phổ xung chữ nhật và bề rộng búp chính \\(\\Delta F = 1/\\tau\\).",
    "exp": "\\(S(0) = A\\cdot \\tau\\) = 4 × \\(0,002 = 8\\)×\\(10^{-3}\\) V·s. Búp chính cắt trục hoành tại ω₁τ/\\(2 = \\pi\\) ⇒ \\(f_{1} = 1/\\tau\\) = 1 / \\(0,002 = 500\\) Hz.",
    "distractorExplanations": [
      "Đúng: Áp dụng công thức xung chữ nhật: đỉnh phổ \\(S(0)=A\\tau=4\\times 0,002=8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm cắt 0 đầu tiên tại \\(f_1 = 1/\\tau = 1/0,002 = 500\\text{ Hz}\\).",
      "Kiểm tra lại cả hai giá trị: \\(S(0)=A\\tau\\) cần nhân với \\(\\tau=2\\text{ ms}\\) ra \\(8\\times 10^{-3}\\) (chứ không phải \\(4\\times 10^{-3}\\)) và \\(f_1=1/\\tau=500\\text{ Hz}\\).",
      "\\(500\\text{ Hz}\\) là búp chính đúng nhưng phải tính \\(1/(2\\text{ ms})\\); hơn nữa \\(S(0)=8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) vì \\(\\tau\\) tính theo giây (\\(0,002\\text{ s}\\)) chứ không phải ms.",
      "2000 Hz chỉ đúng nếu \\(\\tau = 0,5\\) ms."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Phổ xung chữ nhật",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: \\(S(0) = A\\cdot \\tau\\) = 4 × \\(0,002 = 8\\)×\\(10^{-3}\\) V·s. Búp chính cắt trục hoành tại ω₁τ/\\(2 = \\pi\\) ⇒ \\(f_{1} = 1/\\tau\\) = 1 / \\(0,002 = 500\\) Hz.",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 135,
    "stableId": "cslttt-q-0135",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khi dịch chậm một tín hiệu năng lượng \\(s(t)\\) sang phải đoạn t₀ thành s(t − t₀), phổ biên độ và phổ pha của tín hiệu mới thay đổi ra sao?",
    "opts": [
      "Phổ biên độ |\\(S(\\omega )\\)| KHÔNG ĐỔI, còn phổ pha cộng thêm thành phần tuyến tính −ωt₀",
      "Cả phổ biên độ và phổ pha đều giữ nguyên không đổi",
      "Phổ biên độ giảm đi t₀ lần",
      "Phổ tần số bị dịch chuyển sang S(ω − t₀)"
    ],
    "ans": 0,
    "hint": "F{s(t − t₀)} = \\(S(\\omega )\\)·e^{−jωt₀}, trong đó |e^{−jωt₀}| = 1.",
    "underlyingConcept": "Tính chất dịch thời gian của Biến đổi Fourier.",
    "exp": "Nhân với e^{−jωt₀} chỉ xoay góc pha thêm −ωt₀ mà giữ nguyên độ lớn |\\(S(\\omega )\\)·e^{−jωt₀}| = |\\(S(\\omega )\\)|.",
    "distractorExplanations": [
      "Đúng: Theo tính chất dịch thời gian \\(s(t-t_0) \\leftrightarrow S(\\omega)e^{-j\\omega t_0}\\), nhân thêm thừa số môđun bằng 1 chỉ cộng thêm độ dốc pha \\(-\\omega t_0\\) và giữ nguyên phổ biên độ \\(|S(\\omega)|\\).",
      "Phổ biên độ giữ nguyên nhưng phổ pha bị trễ thêm lượng tuyến tính \\(-\\omega t_0\\) do thành phần pha \\(e^{-j\\omega t_0}\\).",
      "Độ lớn e^{−jωt₀} luôn bằng 1.",
      "Dịch tần số S(ω − ω₀) ứng với nhân \\(s(t)\\)·e^{j\\(\\omega _{0}\\)t} ở miền thời gian."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tính chất biến đổi Fourier",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Nhân với e^{−jωt₀} chỉ xoay góc pha thêm −ωt₀ mà giữ nguyên độ lớn |\\(S(\\omega )\\)·e^{−jωt₀}| = |\\(S(\\omega )\\)|.",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 136,
    "stableId": "cslttt-q-0136",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Nếu nén bề rộng thời gian của một xung tín hiệu đi 3 lần (từ \\(s(t)\\) thành s(3t)), bề rộng phổ tần số \\(\\Delta F\\) của xung mới biến đổi thế nào?",
    "opts": [
      "Bề rộng phổ TĂNG LÊN 3 LẦN (vì tích \\(\\Delta F\\)·\\(\\tau _s \\approx const\\))",
      "Bề rộng phổ GIẢM ĐI 3 LẦN",
      "Bề rộng phổ giữ nguyên không đổi",
      "Tăng lên 9 lần"
    ],
    "ans": 0,
    "hint": "Tính chất tỉ lệ: s(at) ↔ (1/|a|)S(ω/a).",
    "underlyingConcept": "Tỉ lệ nghịch độ rộng xung–phổ \\(\\Delta F\\) · \\(\\tau = const\\).",
    "exp": "Khi xung co lại trên trục thời gian (\\(a = 3\\)), phổ tần số bị kéo dãn ra 3 lần (S(ω/3)) để bảo toàn tích \\(\\Delta F\\)·\\(\\tau \\approx const\\).",
    "distractorExplanations": [
      "Đúng: Theo tính chất co giãn thời gian–tần số \\(s(at) \\leftrightarrow \\frac{1}{|a|}S(\\omega/a)\\), khi xung bị nén 3 lần trong thời gian thì phổ của nó dãn rộng ra gấp 3 lần để giữ tích \\(\\Delta F\\cdot\\tau \\approx \\text{const}\\).",
      "Ngược chiều tỉ lệ nghịch thời gian–tần số.",
      "Bề rộng phổ chỉ bất biến khi hệ số tỷ lệ \\(|a|=1\\); nén trục thời gian luôn kéo dãn trục tần số theo tỉ lệ nghịch.",
      "Tỉ lệ bậc nhất (3 lần), không phải bình phương."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Quan hệ độ rộng xung – phổ",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Khi xung co lại trên trục thời gian (\\(a = 3\\)), phổ tần số bị kéo dãn ra 3 lần (S(ω/3)) để bảo toàn tích \\(\\Delta F\\)·\\(\\tau \\approx const\\).",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 137,
    "stableId": "cslttt-q-0137",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong Đề mẫu 801 / KTHP, Đẳng thức Parseval (Rayleigh) khẳng định điều gì về năng lượng tín hiệu?",
    "opts": [
      "Năng lượng toàn phần tính trên miền thời gian bằng năng lượng tính trên miền tần số: E = ∫|\\(s(t)\\)|² dt = (1/2π)∫|\\(S(\\omega )\\)|² dω",
      "Năng lượng tỉ lệ thuận với biên độ cực đại",
      "Năng lượng của tín hiệu tuần hoàn luôn hữu hạn",
      "Tổng năng lượng bằng tích phân mật độ phổ công suất \\(G(\\omega )\\)"
    ],
    "ans": 0,
    "hint": "Biến đổi Fourier là phép biến đổi bảo toàn chuẩn năng lượng (unitary up to 2π).",
    "underlyingConcept": "Đẳng thức Parseval bảo toàn năng lượng.",
    "exp": "Parseval/Rayleigh đảm bảo tổng năng lượng không đổi khi chuyển từ miền thời gian sang miền tần số: E = ∫|\\(s(t)\\)|² dt = (1/2π)∫|\\(S(\\omega )\\)|² dω = ∫|\\(S(f)\\)|² df.",
    "distractorExplanations": [
      "Đúng: Đẳng thức Parseval khẳng định phép biến đổi Fourier là toán tử bảo toàn chuẩn năng lượng giữa miền thời gian và miền tần số: \\(E = \\int |s(t)|^2 dt = \\frac{1}{2\\pi}\\int |S(\\omega)|^2 d\\omega\\).",
      "Năng lượng tỉ lệ BÌNH PHƯƠNG biên độ và thời gian tồn tại.",
      "Tín hiệu tuần hoàn có năng lượng vô hạn.",
      "Tích phân (1/2π)∫\\(G(\\omega )\\)dω cho CÔNG SUẤT trung bình P của QTNN dừng, không phải năng lượng E."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Đẳng thức Parseval",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Parseval/Rayleigh đảm bảo tổng năng lượng không đổi khi chuyển từ miền thời gian sang miền tần số: E = ∫|\\(s(t)\\)|² dt = (1/2π)∫|\\(S(\\omega )\\)|² dω = ∫|\\(S(f)\\)|² df.",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 138,
    "stableId": "cslttt-q-0138",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Hai tín hiệu s₁(t) và s₂(t) TRỰC GIAO với nhau trên [a, b] (\\(\\int_a^b s_{1}(t)s_{2}*(t) dt = 0\\)). Năng lượng của tín hiệu tổng \\(s(t) = s_{1}(t) + s_{2}(t)\\) bằng:",
    "opts": [
      "\\(E_s = E_{1} + E_{2}\\)",
      "\\(E_s = E_{1} - E_{2}\\)",
      "E_s = \\(\\sqrt{E_{1}^{2} + E_{2}^{2}}\\)",
      "\\(E_s = 2\\)·(E₁ + E₂)"
    ],
    "ans": 0,
    "hint": "∫|s₁ + s₂|² = ∫|s₁|² + ∫|s₂|² + 2·Re∫ s₁s₂* dt.",
    "underlyingConcept": "Cộng tính năng lượng cho các thành phần trực giao.",
    "exp": "Do tích vô hướng \\(\\langle s_{1}, s_{2}\\rangle = 0\\) triệt tiêu số hạng chéo 2·Re\\(\\langle s_{1}, s_{2}\\rangle\\), năng lượng tổng bằng đúng tổng năng lượng từng thành phần: \\(E = E_{1} + E_{2}\\).",
    "distractorExplanations": [
      "Đúng: Khai triển năng lượng tổng \\(E_s = \\int (s_1+s_2)(s_1+s_2)^* dt = E_1 + E_2 + 2\\operatorname{Re}\\langle s_1,s_2\\rangle\\); vì trực giao nên tích vô hướng bằng 0, chỉ còn \\(E_s = E_1 + E_2\\).",
      "Năng lượng tổng hai thành phần trực giao cộng lại chứ không trừ đi nhau (\\(E = ||s_1+s_2||^2 = ||s_1||^2+||s_2||^2\\)).",
      "Nhầm chuẩn vector với bình phương chuẩn (năng lượng).",
      "Không nhân thêm hệ số \\(2\\) vì \\(s_1\\) và \\(s_2\\) trực giao (tích chéo bằng 0); tổng hai năng lượng chỉ đơn giản là \\(E_1 + E_2\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tín hiệu trực giao",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Do tích vô hướng \\(\\langle s_{1}, s_{2}\\rangle = 0\\) triệt tiêu số hạng chéo 2·Re\\(\\langle s_{1}, s_{2}\\rangle\\), năng lượng tổng bằng đúng tổng năng lượng từng thành phần: \\(E = E_{1} + E_{2}\\).",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 139,
    "stableId": "cslttt-q-0139",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Một quá trình ngẫu nhiên (QTNN) X(t) được gọi là DỪNG NGHĨA RỘNG (WSS) khi thỏa mãn hai điều kiện nào?",
    "opts": [
      "Kỳ vọng toán \\(m_X(t) = const\\) (không đổi theo t) và hàm tự tương quan \\(R_X(t_{1}, t_{2})\\) chỉ phụ thuộc hiệu \\(\\tau = t_{1} - t_{2}\\)",
      "Mọi thể hiện của quá trình đều là hàm tuần hoàn theo t",
      "\\(X(t) = 0\\) tại mọi thời điểm \\(t < 0\\)",
      "Phương sai biến thiên tuyến tính theo thời gian t"
    ],
    "ans": 0,
    "hint": "Hai điều kiện đặc trưng bậc 1 (kỳ vọng) và bậc 2 (tự tương quan) bất biến khi tịnh tiến thời gian.",
    "underlyingConcept": "Định nghĩa QTNN dừng nghĩa rộng.",
    "exp": "QTNN dừng nghĩa rộng có mômen bậc 1 là hằng số \\(m_X(t) = m_X\\) và hàm tự tương quan \\(R_X(t_{1}, t_{2}) = R_X(t_{1} - t_{2}) ch\\)ỉ phụ thuộc độ trễ \\(\\tau\\).",
    "distractorExplanations": [
      "Đúng: Quá trình ngẫu nhiên dừng nghĩa rộng (WSS) được định nghĩa bởi hai đặc trưng thống kê bậc 1 và bậc 2 bất biến theo phép tịnh tiến thời gian: kỳ vọng \\(m_X(t) = \\text{const}\\) và hàm tự tương quan \\(R_X(t_1,t_2)\\) chỉ phụ thuộc hiệu \\(\\tau = t_1-t_2\\).",
      "QTNN không bắt buộc tuần hoàn.",
      "Bằng 0 với \\(t < 0\\) là tính nhân quả, không phải tính dừng.",
      "Nếu dừng thì phương sai σ_\\(X^{2} = R(0) - m^{2}\\) cũng phải là hằng số."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · QTNN dừng nghĩa rộng",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: QTNN dừng nghĩa rộng có mômen bậc 1 là hằng số \\(m_X(t) = m_X\\) và hàm tự tương quan \\(R_X(t_{1}, t_{2}) = R_X(t_{1} - t_{2}) ch\\)ỉ phụ thuộc độ trễ \\(\\tau\\).",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 140,
    "stableId": "cslttt-q-0140",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Đối với QTNN thực dừng nghĩa rộng, phát biểu nào sau đây SAI về Hàm tự tương quan \\(R_X(\\tau )\\)?",
    "opts": [
      "\\(R_X(\\tau )\\) có thể đạt giá trị lớn hơn \\(R_X(0)\\) tại một độ trễ \\(\\tau \\neq 0\\) nào đó",
      "\\(R_X(\\tau )\\) là hàm CHẴN: \\(R_X(-\\tau ) = R_X(\\tau )\\)",
      "\\(R_X(0) = E[X^{2}(t)] ch\\)ính là công suất trung bình toàn phần P của quá trình",
      "\\(R_X(0)\\) \\(\\ge\\) |\\(R_X(\\tau )\\)| với mọi \\(\\tau\\)"
    ],
    "ans": 0,
    "hint": "Từ E[(X(t) ± X(t+τ))²] \\(\\ge\\) 0 suy ra không bao giờ |\\(R(\\tau )\\)| > R(0)!",
    "underlyingConcept": "Các tính chất bất biến của hàm tự tương quan \\(R(\\tau )\\).",
    "exp": "Với mọi QTNN dừng thực: \\(R(\\tau )\\) là hàm chẵn, \\(R(0) = P v\\)à luôn thỏa |\\(R(\\tau )\\)| \\(\\le\\) R(0) ∀τ — hàm tự tương quan KHÔNG BAO GIỜ vượt quá giá trị tại gốc \\(\\tau = 0\\).",
    "distractorExplanations": [
      "Đúng (chọn mệnh đề SAI): Theo bất đẳng thức Cauchy–Schwarz, với mọi độ trễ \\(\\tau\\) ta luôn có \\(|R_X(\\tau)| \\le R_X(0)\\); do đó \\(R_X(\\tau)\\) KHÔNG bao giờ vượt quá công suất tại gốc \\(R_X(0)\\).",
      "Đây là phát biểu ĐÚNG (không phải câu sai cần chọn): nhờ tính dừng, \\(R_X(-\\tau)=E[X(t)X(t+\\tau)]=R_X(\\tau)\\) là hàm chẵn.",
      "Đây là phát biểu ĐÚNG: thay \\(\\tau = 0\\) vào \\(R_X(\\tau)=E[X(t)X(t-\\tau)]\\) cho ngay \\(R_X(0)=E[X^2(t)]=P\\).",
      "Đây là phát biểu ĐÚNG theo bất đẳng thức Cauchy–Schwarz \\(|E[XY]| \\le \\sqrt{E[X^2]E[Y^2]} = R_X(0)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tính chất R(τ)",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: Với mọi QTNN dừng thực: \\(R(\\tau )\\) là hàm chẵn, \\(R(0) = P v\\)à luôn thỏa |\\(R(\\tau )\\)| \\(\\le\\) R(0) ∀τ — hàm tự tương quan KHÔNG BAO GIỜ vượt quá giá trị tại gốc \\(\\tau = 0\\).",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 141,
    "stableId": "cslttt-q-0141",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong Đề mẫu 801 / KTHP, Định lý Wiener–Khinchin thiết lập cặp biến đổi Fourier trực tiếp giữa hai đại lượng nào của quá trình ngẫu nhiên dừng?",
    "opts": [
      "Hàm tự tương quan \\(R_X(\\tau )\\) và Mật độ phổ công suất \\(G_X(\\omega )\\)",
      "Kỳ vọng toán m_X(t) và Phương sai σ_X²",
      "Hàm mật độ xác suất W(x) và Chuỗi Kotelnikov",
      "Độ dài trung bình \\(L_{\\text{tb}}\\) và Entropy \\(H(A)\\)"
    ],
    "ans": 0,
    "hint": "\\(G(\\omega )\\) = ∫ \\(R(\\tau )\\)e^{−jωτ} dτ và \\(R(\\tau )\\) = (1/2π)∫ \\(G(\\omega )\\)e^{jωτ} dω.",
    "underlyingConcept": "Định lý Wiener–Khinchin.",
    "exp": "Định lý Wiener–Khinchin chứng minh mật độ phổ công suất \\(G(\\omega )\\) và hàm tự tương quan \\(R(\\tau )\\) của QTNN dừng tạo thành một cặp Biến đổi Fourier thuận–nghịch.",
    "distractorExplanations": [
      "Đúng: Định lý Wiener–Khinchin thiết lập cầu nối trực tiếp giữa miền trễ thời gian và miền tần số của QTNN dừng thông qua cặp biến đổi Fourier: \\(R_X(\\tau) \\leftrightarrow G_X(\\omega)\\).",
      "m_X và σ_X² là hai hằng số thống kê bậc 1–2, không tạo thành cặp biến đổi theo \\(\\omega\\).",
      "Phổ của W(x) là hàm đặc trưng xác suất, không phải Wiener–Khinchin.",
      "Độ dài trung bình \\(L_{\\text{tb}}\\) và Entropy \\(H(A)\\) thuộc lý thuyết mã hóa nguồn rời rạc (Chương 2–3), không phải đối tượng của Định lý Wiener–Khinchin."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Định lý Wiener–Khinchin",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: Định lý Wiener–Khinchin chứng minh mật độ phổ công suất \\(G(\\omega )\\) và hàm tự tương quan \\(R(\\tau )\\) của QTNN dừng tạo thành một cặp Biến đổi Fourier thuận–nghịch.",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 142,
    "stableId": "cslttt-q-0142",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho QTNN dừng X(t) có hàm tự tương quan \\(R_X(\\tau ) = 9\\cdot e^{-4\\)|τ|} + 16 [V²]. Công suất trung bình toàn phần P và phương sai σ_X² của X(t) lần lượt bằng:",
    "opts": [
      "\\(P = 25 V^{2}\\); σ_\\(X^{2} = 9\\) V²",
      "\\(P = 9 V^{2}\\); σ_\\(X^{2} = 16\\) V²",
      "\\(P = 25 V^{2}\\); σ_\\(X^{2} = 16\\) V²",
      "\\(P = 16 V^{2}\\); σ_\\(X^{2} = 9\\) V²"
    ],
    "ans": 0,
    "hint": "\\(P = R(0)\\); \\(P_{\\text{DC}} = m_X^{2}\\) = \\(\\lim_{\\mid \\tau \\mid \\to \\infty} R(\\tau ) = 16\\); σ_\\(X^{2} = R(0) - m_X^{2}\\).",
    "underlyingConcept": "Trích xuất P, P_DC và phương sai từ \\(R(\\tau )\\).",
    "exp": "\\(P = R(0)\\) = 9·e⁰ + \\(16 = 25\\) V². Khi |τ| → ∞, phần ngẫu nhiên tắt hết còn lại m_\\(X^{2} = 16\\) V² ⇒ σ_\\(X^{2} = 25 - 16\\) = 9 V².",
    "distractorExplanations": [
      "Đúng: Tổng công suất là \\(P = R_X(0) = 9e^0 + 16 = 25\\text{ V}^2\\); cho \\(|\\tau|\\to\\infty\\) thu được công suất DC \\(m_X^2 = 16\\text{ V}^2\\), do đó phương sai là \\(\\sigma_X^2 = 25 - 16 = 9\\text{ V}^2\\).",
      "Đảo nhầm phần AC (9) và phần tổng (25).",
      "16 là công suất thành phần một chiều m_X², không phải phương sai.",
      "\\(P = 16\\text{ V}^2\\) đã bỏ sót phần công suất thành phần biến thiên ngẫu nhiên \\(9e^{-4|0|} = 9\\text{ V}^2\\) tại gốc \\(\\tau = 0\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Phân tích R(τ)",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: \\(P = R(0)\\) = 9·e⁰ + \\(16 = 25\\) V². Khi |τ| → ∞, phần ngẫu nhiên tắt hết còn lại m_\\(X^{2} = 16\\) V² ⇒ σ_\\(X^{2} = 25 - 16\\) = 9 V².",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 143,
    "stableId": "cslttt-q-0143",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo Định lý Wiener–Khinchin, với \\(R_X(\\tau ) = 5\\cdot e^{-2\\)|τ|}, mật độ phổ công suất \\(G_X(\\omega )\\) có biểu thức nào?",
    "opts": [
      "\\(G_X(\\omega ) = 20 / (4 + \\omega ^{2})\\)",
      "\\(G_X(\\omega ) = 10 / (4 + \\omega ^{2})\\)",
      "\\(G_X(\\omega ) = 5 / (2 + \\omega )\\)",
      "\\(G_X(\\omega ) = 20\\cdot \\delta (\\omega )\\)"
    ],
    "ans": 0,
    "hint": "Cặp Fourier cơ bản: A·e^{−α|τ|} ↔ 2Aα / (α² + ω²), với \\(A = 5\\), \\(\\alpha = 2\\).",
    "underlyingConcept": "Tìm \\(G(\\omega )\\) từ \\(R(\\tau ) = A\\cdot e^{-\\alpha\\)|τ|}.",
    "exp": "Áp dụng công thức A·e^{−α|τ|} ↔ 2Aα/(α² + ω²) với \\(A = 5\\), \\(\\alpha = 2\\) ⇒ \\(G_X(\\omega ) = 2\\cdot 5\\cdot 2 / (2^{2} + \\omega ^{2})\\) = 20 / (4 + ω²). Kiểm tra: (1/2π)∫ 20/(4+ω²) \\(d\\omega = 20\\)/(2·2) = \\(5 = R(0)\\).",
    "distractorExplanations": [
      "Đúng: Dùng cặp biến đổi chuẩn \\(A e^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\) với \\(A=5, \\alpha=2\\), thu được \\(G_X(\\omega) = \\frac{2\\cdot 5\\cdot 2}{2^2+\\omega^2} = \\frac{20}{4+\\omega^2}\\).",
      "Thiếu hệ số 2 khi cộng hai phía \\(\\tau\\) > 0 và \\(\\tau\\) < 0.",
      "Biểu thức \\(5/(2+\\omega)\\) vừa sai hằng số vừa vi phạm tính đối xứng chẵn \\(G_X(-\\omega)=G_X(\\omega)\\) (thậm chí đổi dấu âm khi \\(\\omega < -2\\)).",
      "20\\(\\delta (\\omega )\\) tương ứng hàm hằng chứ không phải hàm mũ tắt dần."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Ví dụ Wiener–Khinchin",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: Áp dụng công thức A·e^{−α|τ|} ↔ 2Aα/(α² + ω²) với \\(A = 5\\), \\(\\alpha = 2\\) ⇒ \\(G_X(\\omega ) = 2\\cdot 5\\cdot 2 / (2^{2} + \\omega ^{2})\\) = 20 / (4 + ω²). Kiểm tra: (1/2π)∫ 20/(4+ω²) \\(d\\omega = 20\\)/(2·2) = \\(5 = R(0)\\).",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 144,
    "stableId": "cslttt-q-0144",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Tính chất nào sau đây KHÔNG BAO GIỜ bị vi phạm bởi Mật độ phổ công suất \\(G_X(\\omega )\\) của một QTNN dừng thực?",
    "opts": [
      "\\(G_X(\\omega )\\) luôn là hàm thực, không âm (\\(G_X(\\omega ) \\ge 0\\)) và đối xứng chẵn (\\(G_X(-\\omega ) = G_X(\\omega )\\))",
      "\\(G_X(\\omega )\\) luôn mang giá trị phức có phần ảo lẻ",
      "\\(G_X(\\omega )\\) có thể âm ở một số dải tần số cao",
      "Tích phân (1/2π)∫ \\(G_X(\\omega )\\) dω bằng 0 với mọi tín hiệu dừng khác 0"
    ],
    "ans": 0,
    "hint": "\\(G_X(\\omega )\\) đo công suất trên mỗi Hz ⇒ không bao giờ âm!",
    "underlyingConcept": "Tính chất không âm & chẵn của Mật độ phổ công suất \\(G(\\omega )\\).",
    "exp": "Mật độ phổ công suất vật lý không thể âm (\\(G(\\omega ) \\ge 0\\)), hoàn toàn thực và đối xứng chẵn với tín hiệu thực; tích phân toàn phần cho công suất trung bình \\(R(0) \\ge 0\\).",
    "distractorExplanations": [
      "Đúng: Do mang ý nghĩa mật độ công suất theo tần số của quá trình thực, \\(G_X(\\omega)\\) bắt buộc là hàm thực, đối xứng chẵn và không âm tại mọi tần số \\(\\omega\\).",
      "\\(G_X(\\omega )\\) luôn là hàm THỰC vì \\(R(\\tau )\\) là hàm thực chẵn.",
      "Mật độ phổ công suất không bao giờ âm.",
      "Tích phân cho công suất P = \\(R(0) > 0\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tính chất G(ω)",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: Mật độ phổ công suất vật lý không thể âm (\\(G(\\omega ) \\ge 0\\)), hoàn toàn thực và đối xứng chẵn với tín hiệu thực; tích phân toàn phần cho công suất trung bình \\(R(0) \\ge 0\\).",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 145,
    "stableId": "cslttt-q-0145",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Tạp âm trắng có mật độ phổ công suất 2 phía phẳng \\(G_w(\\omega ) = N_{0}/2\\) đi qua bộ lọc thông thấp lý tưởng băng thông F [Hz] (tức |f| \\(\\le\\) F). Công suất nhiễu P_n ở đầu ra bộ lọc bằng:",
    "opts": [
      "\\(P_n = N_{0} \\cdot F\\)",
      "\\(P_n = N_{0}\\) / (2F)",
      "P_n = ∞",
      "\\(P_n = N_{0} \\cdot F / 2\\)"
    ],
    "ans": 0,
    "hint": "Tích phân trên [−2πF, +2πF] hàm hằng N₀/2, nhân hệ số 1/(2π): (1/2π) × 4πF × (N₀/2).",
    "underlyingConcept": "Công suất tạp âm trắng qua bộ lọc băng thông F.",
    "exp": "P_n = (1/2π)∫_{-2πF}^{2πF} (N₀/2) dω = (4πF / 2π) × (N₀/2) = \\(N_{0}\\cdot F\\) [W] — chính là đại lượng \\(P_n = N_{0}F\\) dùng trong Định lý Shannon–Hartley!",
    "distractorExplanations": [
      "Đúng: Tích phân mật độ phổ hai phía \\(N_0/2\\) trên đoạn tần số góc \\([-2\\pi F, 2\\pi F]\\) chia cho \\(2\\pi\\) cho công suất nhiễu đầu ra đúng bằng \\(P_n = (N_0/2)\\cdot 2F = N_0 F\\).",
      "Sai thứ nguyên (không chia F).",
      "Chỉ vô hạn nếu chưa qua bộ lọc hạn băng.",
      "Quên cộng phần dải tần số âm [−F, 0] khi dùng phổ hai phía N₀/2."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tạp âm trắng",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Quá trình ngẫu nhiên (QTNN) dừng nghĩa rộng (WSS) có kỳ vọng hằng số \\(m_X\\) và hàm tự tương quan chỉ phụ thuộc độ trễ \\(R_X(\\tau)\\). Theo Định lý Wiener–Khinchin, \\(R_X(\\tau)\\) và mật độ phổ công suất \\(G_X(\\omega)\\) là một cặp biến đổi Fourier thuận–nghịch. Cụ thể trong bài toán này: P_n = (1/2π)∫_{-2πF}^{2πF} (N₀/2) dω = (4πF / 2π) × (N₀/2) = \\(N_{0}\\cdot F\\) [W] — chính là đại lượng \\(P_n = N_{0}F\\) dùng trong Định lý Shannon–Hartley!",
      "formulaLatex": "\\[G_X(\\omega) = \\int_{-\\infty}^{\\infty} R_X(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R_X(0) = m_X^2 + \\sigma_X^2 = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G_X(\\omega)\\,d\\omega\\]",
      "comparison": "Tính chất cứng của QTNN dừng thực: \\(R_X(\\tau)\\) là hàm chẵn và LUÔN đạt cực đại tại gốc: \\(|R_X(\\tau)| \\le R_X(0)\\); còn \\(G_X(\\omega)\\) luôn là hàm THỰC, CHẴN và KHÔNG ÂM (\\(G_X(\\omega)\\ge 0\\)). Phần \\(\\lim_{|\\tau|\\to\\infty} R_X(\\tau) = m_X^2\\) là công suất thành phần một chiều, phần suy giảm tại \\(0\\) chính là phương sai \\(\\sigma_X^2\\). Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\), tạp âm trắng 2 phía \\(N_0/2\\) cho công suất nhiễu \\(P_n = N_0\\cdot F\\).",
      "example": "Nếu \\(R_X(\\tau)=9e^{-4|\\tau|}+16\\), thì tổng công suất \\(P=R(0)=9+16=25\\), thành phần một chiều \\(m_X^2=16\\), suy ra phương sai AC là \\(\\sigma_X^2=9\\). Còn \\(Ae^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2A\\alpha}{\\alpha^2+\\omega^2}\\).",
      "takeaway": "\\(R_X(0)=P=m_X^2+\\sigma_X^2 \\ge |R_X(\\tau)|\\); \\(G_X(\\omega)\\ge 0\\) thực chẵn; Tạp âm trắng lọc băng \\(F\\) cho \\(P_n = N_0 F\\)."
    }
  },
  {
    "id": 146,
    "stableId": "cslttt-q-0146",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Biến đổi Fourier của xung đơn vị Dirac \\(\\delta (t)\\) trên trục thời gian cho phổ tần số \\(S(\\omega )\\) bằng gì?",
    "opts": [
      "Hằng số \\(S(\\omega ) = 1 v\\)ới mọi tần số \\(\\omega\\) ∈ (−∞, +∞)",
      "\\(S(\\omega ) = 2\\pi \\cdot \\delta (\\omega )\\)",
      "\\(S(\\omega ) = j\\omega\\)",
      "\\(S(\\omega ) = \\sin(\\omega )/\\omega\\)"
    ],
    "ans": 0,
    "hint": "Áp dụng tính chất lọc của xung Dirac: ∫ \\(\\delta (t)\\)e^{−jωt} \\(dt = e\\)⁰.",
    "underlyingConcept": "Phổ của xung đơn vị Dirac \\(\\delta (t)\\).",
    "exp": "Theo tính chất sàng lọc của \\(\\delta (t)\\): ∫_{-∞}^∞ \\(\\delta (t)\\)e^{−jωt} \\(dt = e^{-j\\omega \\cdot 0}\\) = 1 ∀ω ⇒ xung càng hẹp lý tưởng (bề rộng → 0) có phổ trải phẳng đều trên mọi tần số!",
    "distractorExplanations": [
      "Đúng: Theo tính chất sàng lọc của xung Dirac, \\(\\int \\delta(t)e^{-j\\omega t}dt = e^0 = 1\\) với mọi tần số; xung càng hẹp lý tưởng thì phổ trải đều ra toàn trục tần số.",
      "2π·\\(\\delta (\\omega )\\) là phổ của hằng số \\(s(t) = 1\\) (cặp đối ngẫu).",
      "jω là đáp ứng của phép vi phân d/dt.",
      "sinc là phổ của xung chữ nhật bề rộng hữu hạn."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Cặp biến đổi Dirac",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Theo tính chất sàng lọc của \\(\\delta (t)\\): ∫_{-∞}^∞ \\(\\delta (t)\\)e^{−jωt} \\(dt = e^{-j\\omega \\cdot 0}\\) = 1 ∀ω ⇒ xung càng hẹp lý tưởng (bề rộng → 0) có phổ trải phẳng đều trên mọi tần số!",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 147,
    "stableId": "cslttt-q-0147",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho tín hiệu tuần hoàn \\(s(t) = 3 + 4\\cdot \\cos(20\\pi t) + 2\\cdot \\sin(40\\pi t)\\) [V]. Công suất trung bình toàn phần P của \\(s(t)\\) (trên tải 1 Ω) bằng bao nhiêu?",
    "opts": [
      "\\(P = 3^{2} + 4^{2}/2 + 2^{2}/2\\) = 19 V²",
      "\\(P = 3 + 4 + 2\\) = 9 V²",
      "\\(P = 3^{2} + 4^{2} + 2^{2}\\) = 29 V²",
      "\\(P = 19/2\\) = 9,5 V²"
    ],
    "ans": 0,
    "hint": "Thành phần DC giữ nguyên C²; mỗi sóng sin/cos biên độ A đóng góp công suất trung bình A²/2!",
    "underlyingConcept": "Công suất từ khai triển Chuỗi Fourier lượng giác.",
    "exp": "Vì {1, cos 20πt, sin 40πt} trực giao từng đôi một trên chu kỳ \\(T = 0,1\\) s: \\(P = P_{\\text{DC}} + P_1 + P_2\\) = 3² + 4²/2 + \\(2^{2}\\)/\\(2 = 9 + 8 + 2\\) = 19 V².",
    "distractorExplanations": [
      "Đúng: Các thành phần \\(\\{1, \\cos 20\\pi t, \\sin 40\\pi t\\}\\) trực giao từng đôi một nên tổng công suất bằng tổng từng công suất thành phần: \\(P = 3^2 + 4^2/2 + 2^2/2 = 9 + 8 + 2 = 19\\text{ V}^2\\).",
      "Quên bình phương các biên độ.",
      "Quên chia 2 cho các thành phần hình sin (A²/\\(2 = A_rms^{2}\\)).",
      "Nhầm chia 2 cả thành phần một chiều DC."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Công suất tín hiệu tuần hoàn",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Vì {1, cos 20πt, sin 40πt} trực giao từng đôi một trên chu kỳ \\(T = 0,1\\) s: \\(P = P_{\\text{DC}} + P_1 + P_2\\) = 3² + 4²/2 + \\(2^{2}\\)/\\(2 = 9 + 8 + 2\\) = 19 V².",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 148,
    "stableId": "cslttt-q-0148",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khác biệt cơ bản giữa Tín hiệu Năng lượng và Tín hiệu Công suất là gì?",
    "opts": [
      "Tín hiệu năng lượng có \\(0 < E\\) < ∞ và công suất trung bình \\(P = 0\\); Tín hiệu công suất có \\(0 < P\\) < ∞ và tổng năng lượng E = ∞",
      "Tín hiệu năng lượng luôn có công suất \\(P > 0\\)",
      "Mọi tín hiệu thực đều vừa là tín hiệu năng lượng vừa là tín hiệu công suất",
      "Xung chữ nhật đơn lẻ trên [0, τ] là tín hiệu công suất"
    ],
    "ans": 0,
    "hint": "Khi tổng năng lượng hữu hạn mà đem chia cho chu kỳ tiến tới ∞ trong định nghĩa công suất \\(P = lim_{T\\)→∞} E/T thì P → 0.",
    "underlyingConcept": "Phân loại Tín hiệu Năng lượng vs Công suất.",
    "exp": "Theo Chương 4.pdf: tín hiệu không tuần hoàn tắt dần hoặc có độ dài hữu hạn thường có E hữu hạn và \\(P = 0\\) (năng lượng); tín hiệu tuần hoàn hoặc QTNN dừng kéo dài vô tận có E = ∞ và P hữu hạn (công suất).",
    "distractorExplanations": [
      "Đúng: Tín hiệu tắt dần hoặc hữu hạn theo thời gian có tổng năng lượng \\(0 < E < \\infty\\) và công suất trung bình \\(P = \\lim_{T\\to\\infty} E/T = 0\\); ngược lại tín hiệu tuần hoàn kéo dài vô tận có \\(E = \\infty\\) và \\(0 < P < \\infty\\).",
      "Khi E < ∞ thì \\(\\lim_{T\\to \\infty} E/T = 0\\).",
      "Hai lớp này hoàn toàn loại trừ nhau (E < ∞ ⇒ \\(P = 0\\); \\(P > 0\\) ⇒ E = ∞).",
      "Xung đơn lẻ kéo dài hữu hạn \\(\\tau\\) có \\(E = A^{2}\\tau\\) < ∞ nên là tín hiệu năng lượng."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Phân loại tín hiệu",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: Theo Chương 4.pdf: tín hiệu không tuần hoàn tắt dần hoặc có độ dài hữu hạn thường có E hữu hạn và \\(P = 0\\) (năng lượng); tín hiệu tuần hoàn hoặc QTNN dừng kéo dài vô tận có E = ∞ và P hữu hạn (công suất).",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 149,
    "stableId": "cslttt-q-0149",
    "ch": "C4",
    "unitId": "lu-cslttt-09",
    "cloEntryId": "BP-C4-LO31",
    "cloCode": "LO-3.1",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho hàm mũ một phía \\(s(t) = e^{-\\alpha t}\\cdot u(t)\\) (α > 0; \\(u(t) = 1\\) với \\(t \\ge 0\\), = 0 với \\(t < 0\\)). Tổng năng lượng E của tín hiệu \\(s(t)\\) bằng:",
    "opts": [
      "\\(E = 1\\) / (2α)",
      "\\(E = 1 / \\alpha\\)",
      "\\(E = \\alpha / 2\\)",
      "E = ∞"
    ],
    "ans": 0,
    "hint": "E = \\(\\int_0^\\infty e^{-2\\alpha t} dt\\).",
    "underlyingConcept": "Tính năng lượng tín hiệu hàm mũ một phía.",
    "exp": "E = \\(\\int_0^\\infty (e^{-\\alpha t})^{2} dt = \\int_0^\\infty e^{-2\\alpha t} dt = [-e^{-2\\alpha t}/(2\\alpha )]_0^\\infty = 1/(2\\alpha )\\).",
    "distractorExplanations": [
      "Đúng: Tích phân bình phương hàm mũ một phía trên \\([0,\\infty)\\) là \\(E = \\int_0^{\\infty} e^{-2\\alpha t}dt = \\left[-\\frac{e^{-2\\alpha t}}{2\\alpha}\\right]_0^{\\infty} = \\frac{1}{2\\alpha}\\).",
      "1/α là tích phân ∫ \\(s(t)\\) dt (tức S(0)), chưa bình phương \\(s(t)\\).",
      "Cẩn thận khi lấy nguyên hàm \\(\\int e^{-2\\alpha t}dt\\): phải chia cho \\(-2\\alpha\\) để ra \\(1/(2\\alpha)\\) chứ không nhân \\(\\alpha\\) lên tử số.",
      "Vì \\(\\alpha\\) > 0 nên hàm tắt dần về 0, năng lượng hoàn toàn hữu hạn."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Năng lượng tín hiệu",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Hệ hàm trực giao trên \\([a,b]\\) thỏa \\(\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0\\) (\\(i\\neq j\\)), cho phép khai triển tín hiệu tuần hoàn thành Chuỗi Fourier (phổ vạch rời rạc tại \\(n\\omega_0\\)) và tín hiệu năng lượng không tuần hoàn thành Tích phân Fourier (phổ liên tục). Công suất hay năng lượng tổng bảo toàn nguyên vẹn qua Đẳng thức Parseval / Định lý Pytago. Cụ thể trong bài toán này: E = \\(\\int_0^\\infty (e^{-\\alpha t})^{2} dt = \\int_0^\\infty e^{-2\\alpha t} dt = [-e^{-2\\alpha t}/(2\\alpha )]_0^\\infty = 1/(2\\alpha )\\).",
      "formulaLatex": "\\[E = \\int_{-\\infty}^{\\infty}|s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|S(\\omega)|^2\\,d\\omega, \\qquad \\text{Xung chữ nhật: } S(0) = A\\tau,\\; f_1 = \\frac{1}{\\tau}\\]",
      "comparison": "Với tín hiệu thực \\(s(t)\\): phổ biên độ \\(|S(\\omega)|\\) luôn CHẴN còn phổ pha \\(\\varphi(\\omega)\\) luôn LẺ. Nếu \\(s(t)\\) là hàm lẻ thì chỉ còn chuỗi \\(\\sin\\) (\\(a_0=a_n=0\\)). Dịch thời gian \\(s(t-t_0)\\) chỉ xoay pha tuyến tính \\(-\\omega t_0\\) mà giữ nguyên \\(|S(\\omega)|\\); nén thời gian \\(s(at)\\) (\\(|a|>1\\)) làm dãn rộng phổ đi \\(|a|\\) lần (\\(\\Delta F\\cdot\\tau \\approx \\text{const}\\)). Tín hiệu năng lượng có \\(0<E<\\infty, P=0\\); tín hiệu công suất có \\(0<P<\\infty, E=\\infty\\).",
      "example": "Với xung chữ nhật biên độ \\(A=4\\text{ V}\\), rộng \\(\\tau=2\\text{ ms}\\): đỉnh phổ \\(S(0) = A\\tau = 8\\times 10^{-3}\\text{ V}\\cdot\\text{s}\\) và điểm không đầu tiên ở \\(f_1 = 1/\\tau = 500\\text{ Hz}\\). Với \\(\\delta(t)\\) (\\(\\tau\\to 0\\)), phổ phẳng đều \\(S(\\omega)=1\\).",
      "takeaway": "Tuần hoàn → phổ vạch & là tín hiệu công suất; Thực → biên độ chẵn, pha lẻ; Dịch thời gian giữ \\(|S(\\omega)|\\); Co thời gian thì phổ dãn ra."
    }
  },
  {
    "id": 150,
    "stableId": "cslttt-q-0150",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "remember",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong miền tần số, bộ biến đổi Hilbert lý tưởng có hàm truyền đạt \\(H_H(j\\omega ) = -j\\cdot \\operatorname{sgn}(\\omega ) g\\)ây ra tác động gì lên tín hiệu đầu vào?",
    "opts": [
      "Giữ nguyên biên độ mọi thành phần tần số khác 0 (|H_H| = 1) và dịch pha −90° cho \\(\\omega\\) > 0 (+90° cho \\(\\omega\\) < 0)",
      "Nhân biên độ phổ với tần số \\(\\omega\\) (khuếch đại tần số cao)",
      "Cắt bỏ toàn bộ các tần số lớn hơn ω_c",
      "Đảo dấu biên độ phổ ở cả miền dương và miền âm"
    ],
    "ans": 0,
    "hint": "−\\(j = e^{-j\\pi /\\)2} ứng với góc pha −90° mà mô-đun |−j| = 1.",
    "underlyingConcept": "Đáp ứng tần số của Biến đổi Hilbert.",
    "exp": "Theo Chương 4.pdf & src-0005: \\(H_H(j\\omega ) = -j\\cdot \\operatorname{sgn}(\\omega ) l\\)à bộ dịch pha 90° lý tưởng (|H_\\(H(j\\omega )\\)| = 1 với \\(\\omega \\neq 0\\), bằng 0 tại \\(\\omega = 0\\)).",
    "distractorExplanations": [
      "Đúng: Hàm truyền đạt \\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\) giữ nguyên môđun bằng \\(1\\) tại mọi \\(\\omega \\neq 0\\), đồng thời nhân \\(-j = e^{-j\\pi/2}\\) làm chậm pha \\(90^{\\circ}\\) ở miền dương và \\(+j\\) ở miền âm.",
      "Nhân jω là tác động của phép vi phân d/dt.",
      "Cắt bỏ tần số cao là bộ lọc thông thấp LPF.",
      "Đổi dấu thành −1 ở mọi tần số là bộ đảo pha 180° (hệ số −1)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Biến đổi Hilbert",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Theo Chương 4.pdf & src-0005: \\(H_H(j\\omega ) = -j\\cdot \\operatorname{sgn}(\\omega ) l\\)à bộ dịch pha 90° lý tưởng (|H_\\(H(j\\omega )\\)| = 1 với \\(\\omega \\neq 0\\), bằng 0 tại \\(\\omega = 0\\)).",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 151,
    "stableId": "cslttt-q-0151",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Biến đổi Hilbert của hàm điều hòa \\(s(t) = A\\cdot \\cos(\\omega _{0}t + \\varphi _{0})\\) (với ω\\(_{0} > 0\\)) cho kết quả \\(\\hat{s}(t)\\) bằng gì?",
    "opts": [
      "\\(\\hat{s}(t)\\) = A·sin(\\(\\omega _{0}\\)t + φ₀)",
      "\\(\\hat{s}(t)\\) = −A·sin(\\(\\omega _{0}\\)t + φ₀)",
      "\\(\\hat{s}(t)\\) = A·cos(\\(\\omega _{0}\\)t + φ₀)",
      "\\(\\hat{s}(t)\\) = −A·cos(\\(\\omega _{0}\\)t + φ₀)"
    ],
    "ans": 0,
    "hint": "Dịch pha −90° (trừ π/2 trong góc): \\(\\cos(\\theta - \\pi /2) = +\\sin(\\theta )\\)!",
    "underlyingConcept": "Công thức Hilbert H{cos(\\(\\omega _{0}\\)t + φ₀)} = sin(\\(\\omega _{0}\\)t + φ₀).",
    "exp": "Vì bộ biến đổi Hilbert làm chậm pha −π/2 tại tần số ω\\(_{0} > 0\\): A·\\(\\cos(\\omega _{0}t + \\varphi _{0} - \\pi /2) = A\\cdot \\sin(\\omega _{0}t + \\varphi _{0})\\).",
    "distractorExplanations": [
      "Đúng: Dịch pha \\(-\\pi/2\\) cho tần số dương \\(\\omega_0 > 0\\) biến \\(A\\cos(\\omega_0 t + \\varphi_0)\\) thành \\(A\\cos(\\omega_0 t + \\varphi_0 - \\pi/2) = A\\sin(\\omega_0 t + \\varphi_0)\\).",
      "Dấu trừ là sai chiều dịch pha (+90° thay vì −90°).",
      "Không đổi pha là sai bản chất Hilbert.",
      "\\(-A\\cos(\\omega_0 t+\\varphi_0)\\) là kết quả sau khi đưa tín hiệu qua bộ biến đổi Hilbert HAI LẦN liên tiếp (\\(H^2\\{s\\}=-s\\)), không phải một lần."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0005",
        "location": "CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx · Hilbert hàm điều hòa",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Vì bộ biến đổi Hilbert làm chậm pha −π/2 tại tần số ω\\(_{0} > 0\\): A·\\(\\cos(\\omega _{0}t + \\varphi _{0} - \\pi /2) = A\\cdot \\sin(\\omega _{0}t + \\varphi _{0})\\).",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 152,
    "stableId": "cslttt-q-0152",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho tín hiệu tuần hoàn \\(s(t) = 5 + 3\\cdot \\cos(10t) - 4\\cdot \\sin(20t)\\). Biến đổi Hilbert \\(\\hat{s}(t)\\) của \\(s(t)\\) là:",
    "opts": [
      "\\(\\hat{s}(t)\\) = 3·sin(10t) + 4·cos(20t)",
      "\\(\\hat{s}(t)\\) = 5 + 3·sin(10t) + 4·cos(20t)",
      "\\(\\hat{s}(t)\\) = 3·sin(10t) − 4·cos(20t)",
      "\\(\\hat{s}(t)\\) = −3·sin(10t) − 4·cos(20t)"
    ],
    "ans": 0,
    "hint": "Nhớ 3 quy tắc: H{hằng số 5} = 0; H{cos} = +sin; H{sin} = −cos.",
    "underlyingConcept": "Biến đổi Hilbert cho tín hiệu tuần hoàn có thành phần DC.",
    "exp": "Áp dụng tuyến tính: H{5} = 0 (vì \\(H_H(0)=0\\)); H{3 cos 10t} = 3 sin 10t; H{−4 sin 20t} = −\\(4(-\\cos 20t) = +4\\) cos 20t.",
    "distractorExplanations": [
      "Đúng: Do tuyến tính và đặc tính Hilbert: hằng số DC bị triệt tiêu \\(H\\{5\\}=0\\), \\(H\\{3\\cos 10t\\}=3\\sin 10t\\), và \\(H\\{-4\\sin 20t\\}=-4(-\\cos 20t)=+4\\cos 20t\\).",
      "Quên rằng biến đổi Hilbert của thành phần một chiều DC bằng 0!",
      "Sai dấu ở thành phần H{sin} = −cos.",
      "Sai dấu đồng loạt hai thành phần dao động: nhớ quy tắc vàng \\(H\\{\\cos\\}=+\\sin\\) và \\(H\\{\\sin\\}=-\\cos\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Hilbert tín hiệu tuần hoàn",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Áp dụng tuyến tính: H{5} = 0 (vì \\(H_H(0)=0\\)); H{3 cos 10t} = 3 sin 10t; H{−4 sin 20t} = −\\(4(-\\cos 20t) = +4\\) cos 20t.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 153,
    "stableId": "cslttt-q-0153",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Phổ Fourier Z(ω) của Tín hiệu giải tích \\(z(t) = s(t) + j\\)·\\(\\hat{s}(t)\\) có đặc điểm nổi bật nào?",
    "opts": [
      "Triệt tiêu hoàn toàn ở miền tần số âm (\\(Z(\\omega ) = 0\\) khi \\(\\omega\\) < 0) và gấp đôi phổ gốc ở miền dương (\\(Z(\\omega ) = 2\\)\\(S(\\omega )\\) khi \\(\\omega\\) > 0)",
      "Chỉ tồn tại ở miền tần số âm \\(\\omega\\) < 0",
      "Bằng 0 tại mọi tần số \\(\\omega \\neq 0\\)",
      "Có biên độ nhỏ hơn một nửa so với phổ \\(S(\\omega )\\) ở \\(\\omega\\) > 0"
    ],
    "ans": 0,
    "hint": "Z(ω) = [1 + sgn(ω)] · \\(S(\\omega )\\).",
    "underlyingConcept": "Phổ một phía của Tín hiệu giải tích \\(z(t)\\).",
    "exp": "Với \\(H_H(j\\omega ) = -j\\cdot \\operatorname{sgn}(\\omega )\\), phần ảo j·Ŝ(ω) = sgn(ω)·\\(S(\\omega )\\). Cộng lại cho Z(ω) = [1 + sgn(ω)]\\(S(\\omega )\\): bằng 2\\(S(\\omega )\\) khi \\(\\omega\\) > 0 và bằng 0 khi \\(\\omega\\) < 0.",
    "distractorExplanations": [
      "Đúng: Vì \\(j\\hat{S}(\\omega) = j[-j\\operatorname{sgn}(\\omega)]S(\\omega) = \\operatorname{sgn}(\\omega)S(\\omega)\\), phổ tín hiệu giải tích \\(Z(\\omega) = [1+\\operatorname{sgn}(\\omega)]S(\\omega)\\) triệt tiêu hẳn ở \\(\\omega < 0\\) và nhân đôi lên \\(2S(\\omega)\\) ở \\(\\omega > 0\\).",
      "Ngược chiều với định nghĩa \\(z(t)=s(t)+j\\hat{s}(t)\\): miền tần số âm \\(\\omega<0\\) bị triệt tiêu bằng \\(1+(-1)=0\\), chỉ giữ lại miền tần số dương \\(\\omega > 0\\).",
      "Bằng 0 trừ \\(\\omega =0\\) là phổ hằng số DC.",
      "Hệ số là 2 (gấp đôi), không phải 1/2."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tín hiệu giải tích",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Với \\(H_H(j\\omega ) = -j\\cdot \\operatorname{sgn}(\\omega )\\), phần ảo j·Ŝ(ω) = sgn(ω)·\\(S(\\omega )\\). Cộng lại cho Z(ω) = [1 + sgn(ω)]\\(S(\\omega )\\): bằng 2\\(S(\\omega )\\) khi \\(\\omega\\) > 0 và bằng 0 khi \\(\\omega\\) < 0.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 154,
    "stableId": "cslttt-q-0154",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Cho \\(s(t)\\) là tín hiệu năng lượng không chứa thành phần một chiều tại \\(\\omega = 0\\) và \\(\\hat{s}(t)\\) = H{\\(s(t)\\)}. Các quan hệ nào sau đây đúng giữa \\(s(t)\\), \\(\\hat{s}(t)\\) và \\(z(t) = s(t) + j\\)\\(\\hat{s}(t)\\)?",
    "opts": [
      "\\(s(t)\\) trực giao với \\(\\hat{s}(t)\\) (∫ \\(s(t)\\)\\(\\hat{s}(t)\\) \\(dt = 0\\)), E_{ŝ} = E_s và \\(E_z = 2\\cdot E_s\\)",
      "∫ \\(s(t)\\)\\(\\hat{s}(t)\\) \\(dt = E_s\\) và \\(E_z = E_s\\)",
      "E_{ŝ} = 2·E_s và \\(E_z = 3\\cdot E_s\\)",
      "H{H{\\(s(t)\\)}} = +\\(s(t)\\)"
    ],
    "ans": 0,
    "hint": "Từ |Z(ω)|\\(^{2} = 4\\)|\\(S(\\omega )\\)|² (ω > 0) và Parseval suy ngay ra \\(E_z = 2\\cdot E_s\\)!",
    "underlyingConcept": "Trực giao và bảo toàn năng lượng của cặp Hilbert.",
    "exp": "Theo Chương 4.pdf: bộ lọc toàn dải |H_H|=1 bảo toàn năng lượng E_{ŝ} = E_s; \\(s(t)\\) và \\(\\hat{s}(t)\\) vuông pha trực giao nhau nên E_z = ∫(s² + ŝ²)\\(dt = 2\\cdot E_s\\).",
    "distractorExplanations": [
      "Đúng: Bộ lọc toàn dải \\(|H_H(j\\omega)|=1\\) bảo toàn năng lượng \\(E_{\\hat{s}}=E_s\\); do pha lệch vuông góc \\(90^{\\circ}\\) nên \\(\\int s(t)\\hat{s}(t)dt = 0\\) và năng lượng tín hiệu phức \\(z(t)\\) bằng \\(E_s + E_{\\hat{s}} = 2E_s\\).",
      "Tích vô hướng s và ŝ bằng 0 chứ không phải E_s.",
      "E_{ŝ} = E_s, không phải 2E_s.",
      "Áp dụng Hilbert 2 lần cho H{H{\\(s(t)\\)}} = −\\(s(t)\\) (lệch pha 180°)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tính chất Hilbert",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Theo Chương 4.pdf: bộ lọc toàn dải |H_H|=1 bảo toàn năng lượng E_{ŝ} = E_s; \\(s(t)\\) và \\(\\hat{s}(t)\\) vuông pha trực giao nhau nên E_z = ∫(s² + ŝ²)\\(dt = 2\\cdot E_s\\).",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 155,
    "stableId": "cslttt-q-0155",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Tín hiệu giải tích của một sóng điều chế dải hẹp có dạng \\(z(t) = 6\\cdot e^{j\\)(200πt + 3·sin(20πt))}. Đường bao tức thời \\(A(t)\\) và tần số tức thời \\(f(t)\\) [Hz] bằng:",
    "opts": [
      "\\(A(t) = 6\\); \\(f(t) = 100 + 30\\cdot \\cos(20\\pi t)\\) Hz",
      "\\(A(t) = 6\\); \\(f(t) = 200\\pi + 60\\pi \\cdot \\cos(20\\pi t)\\) Hz",
      "\\(A(t) = 6\\cdot \\cos(20\\pi t)\\); \\(f(t) = 100\\) Hz",
      "\\(A(t) = 3\\); \\(f(t) = 100 + 3\\cdot \\sin(20\\pi t)\\) Hz"
    ],
    "ans": 0,
    "hint": "\\(A(t)\\) = |\\(z(t)\\)|; \\(\\Phi (t) = 200\\)πt + 3 sin(20πt); \\(\\omega (t) = d\\Phi /dt\\); sau đó chia cho 2π để ra \\(f(t)\\) [Hz]!",
    "underlyingConcept": "Tính đường bao tức thời & tần số tức thời từ tín hiệu giải tích.",
    "exp": "\\(A(t) = 6\\). Đạo hàm pha: \\(\\omega (t) = 200\\)π + 3·20π·\\(\\cos(20\\pi t) = 200\\)π + 60π·cos(20πt) [rad/s] ⇒ chia 2π thu được \\(f(t) = 100 + 30\\cdot \\cos(20\\pi t)\\) [Hz].",
    "distractorExplanations": [
      "Đúng: Viết dưới dạng mũ cực \\(z(t)=A(t)e^{j\\Phi(t)}\\) suy ngay đường bao \\(A(t)=6\\). Đạo hàm pha tức thời cho \\(\\omega(t)=200\\pi+60\\pi\\cos(20\\pi t)\\), chia cho \\(2\\pi\\) ra tần số tức thời \\(f(t)=100+30\\cos(20\\pi t)\\text{ Hz}\\).",
      "Bẫy quên chia \\(2\\pi\\): biểu thức \\(200\\pi + 60\\pi\\cos(20\\pi t)\\) là TẦN SỐ GÓC tức thời \\(\\omega(t)=d\\Phi/dt\\) [rad/s]; muốn đổi sang tần số \\(f(t)\\) [Hz] phải chia toàn bộ cho \\(2\\pi\\).",
      "Nhầm định nghĩa đường bao và tần số tức thời: với \\(z(t) = 6 e^{j\\Phi(t)}\\), môđun \\(A(t)=|z(t)|=6\\) là hằng số chứ không dao động theo \\(\\cos(20\\pi t)\\), và đạo hàm pha cho hàm biến thiên theo thời gian.",
      "Chưa thực hiện phép đạo hàm biểu thức pha \\(\\Phi(t) = 200\\pi t + 3\\sin(20\\pi t)\\) nên vẫn giữ nguyên hệ số biên độ góc \\(3\\sin(20\\pi t)\\) thay vì \\(30\\cos(20\\pi t)\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0005",
        "location": "CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx · Tần số tức thời",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: \\(A(t) = 6\\). Đạo hàm pha: \\(\\omega (t) = 200\\)π + 3·20π·\\(\\cos(20\\pi t) = 200\\)π + 60π·cos(20πt) [rad/s] ⇒ chia 2π thu được \\(f(t) = 100 + 30\\cdot \\cos(20\\pi t)\\) [Hz].",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 156,
    "stableId": "cslttt-q-0156",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Theo Định lý Lấy mẫu Kotelnikov, nếu tín hiệu \\(s(t)\\) có phổ giới hạn trong băng tần |f| \\(\\le\\) \\(f_{\\\\max} = 5\\) kHz, chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\\\max}\\) cho phép khôi phục chính xác tín hiệu bằng bao nhiêu?",
    "opts": [
      "\\(\\Delta t_{\\\\max} = 100\\) μs (0,1 ms)",
      "\\(\\Delta t_{\\\\max} = 200\\) μs (0,2 ms)",
      "\\(\\Delta t_{\\\\max} = 50\\) μs",
      "\\(\\Delta t_{\\\\max} = 500\\) μs"
    ],
    "ans": 0,
    "hint": "\\(\\Delta t_{\\\\max} = 1\\) / (2·\\(f_{\\\\max}\\)) = 1 / (10.000 Hz).",
    "underlyingConcept": "Chu kỳ lấy mẫu Kotelnikov Δ\\(t \\le 1/(2f_max)\\).",
    "exp": "Tần số lấy mẫu tối thiểu \\(f_s = 2\\cdot f_{\\\\max}\\) = 10.000 Hz ⇒ chu kỳ lấy mẫu cực đại \\(\\Delta t_{\\\\max} = 1/10\\).000 \\(s = 0,0001\\) \\(s = 100\\) μs.",
    "distractorExplanations": [
      "Đúng: Tần số lấy mẫu tối thiểu \\(f_s = 2f_{\\max} = 10\\text{ kHz}\\), suy ra khoảng cách thời gian giữa hai mẫu không được vượt quá \\(\\Delta t_{\\max} = 1/10.000 = 100\\,\\mu\\text{s}\\).",
      "200 \\(\\mu s = 1/f_{\\\\max}\\) (thiếu hệ số 2, gây chồng phổ aliasing).",
      "50 μs nhỏ hơn mức tối đa cho phép (tuy vẫn lấy mẫu tốt nhưng không phải \\(\\Delta t_{\\\\max}\\)).",
      "\\(500\\,\\mu\\text{s}\\) tương ứng lấy mẫu chỉ ở \\(2\\text{ kHz} < 10\\text{ kHz}\\), quá thưa khiến các dải phổ chồng lấp gây méo không phục hồi được."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Định lý Kotelnikov",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Tần số lấy mẫu tối thiểu \\(f_s = 2\\cdot f_{\\\\max}\\) = 10.000 Hz ⇒ chu kỳ lấy mẫu cực đại \\(\\Delta t_{\\\\max} = 1/10\\).000 \\(s = 0,0001\\) \\(s = 100\\) μs.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 157,
    "stableId": "cslttt-q-0157",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Trong chuỗi nội suy Kotelnikov \\(s(t)\\) = \\(\\sum_{k=-\\infty}^\\infty s(k\\Delta t)\\cdot \\varphi _k(t)\\), các hàm cơ sở \\(\\varphi _k(t) = \\sin\\)[ω_max(t − kΔt)] / [ω_max(t − kΔt)] sở hữu tính chất toán học gì trên (−∞, +∞)?",
    "opts": [
      "Chúng là một hệ hàm TRỰC GIAO từng đôi một với nhau (∫ φᵢ(t)φⱼ(t) \\(dt = 0\\) khi \\(i \\neq j\\)) và bằng 1 tại \\(t = k\\Delta t\\), bằng 0 tại mọi thời điểm mẫu nΔt (\\(n \\neq k\\))",
      "Chúng luôn dương với mọi thời điểm t",
      "Chúng có phổ tần số kéo dài tới vô cực",
      "Chúng chỉ khác 0 trong một khoảng hữu hạn [0, Δt]"
    ],
    "ans": 0,
    "hint": "Tại mỗi điểm lấy mẫu, chỉ có đúng một hàm sinc đạt đỉnh 1 còn tất cả các hàm khác triệt tiêu bằng 0!",
    "underlyingConcept": "Tính trực giao của các hàm cơ sở Kotelnikov (hàm sinc).",
    "exp": "Nhờ \\(sinc(0) = 1\\) và \\(sinc(n\\pi ) = 0\\) ∀\\(n \\neq 0\\), chuỗi Kotelnikov khớp chính xác từng điểm mẫu không gây nhiễu liên ký tự (zero-ISI) và trực giao trên (−∞, +∞).",
    "distractorExplanations": [
      "Đúng: Nhờ tính chất \\(\\operatorname{sinc}(0)=1\\) và \\(\\operatorname{sinc}(k\\pi)=0\\;\\forall k\\neq 0\\), các hàm cơ sở Kotelnikov trực giao trên toàn trục thực và không gây nhiễu lẫn giữa các điểm mẫu.",
      "Hàm sin(x)/x dao động luân phiên dấu dương và âm.",
      "Phổ của hàm sinc là xung chữ nhật giới hạn gọn trong [−ω_max, ω_max]!",
      "Đuôi hàm sinc trải dài từ −∞ đến +∞ (giới hạn phổ thì không thể giới hạn thời gian đồng thời)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Tính chất chuỗi Kotelnikov",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Nhờ \\(sinc(0) = 1\\) và \\(sinc(n\\pi ) = 0\\) ∀\\(n \\neq 0\\), chuỗi Kotelnikov khớp chính xác từng điểm mẫu không gây nhiễu liên ký tự (zero-ISI) và trực giao trên (−∞, +∞).",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 158,
    "stableId": "cslttt-q-0158",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Số chiều xấp xỉ N của không gian tín hiệu đối với một tập tín hiệu dải gốc bị giới hạn đồng thời thời gian \\(T = 10\\) ms và băng thông \\(F = 4\\) kHz bằng bao nhiêu (Kotelnikov)?",
    "opts": [
      "\\(N \\approx 2\\cdot F\\cdot T\\) = 80 chiều",
      "\\(N \\approx F\\cdot T\\) = 40 chiều",
      "\\(N \\approx 400 chi\\)ều",
      "\\(N \\approx 20 chi\\)ều"
    ],
    "ans": 0,
    "hint": "Tốc độ lấy mẫu Nyquist là 2F mẫu/giây trong thời gian T giây.",
    "underlyingConcept": "Số chiều không gian tín hiệu \\(N \\approx 2FT\\).",
    "exp": "Theo Định lý lấy mẫu, tín hiệu dài \\(T = 0,01\\) s chiếm dải thông \\(F = 4000\\) Hz được xác định bởi \\(N = 2\\cdot F\\cdot T\\) = 2 × 4000 × \\(0,01 = 80\\) tọa độ mẫu độc lập.",
    "distractorExplanations": [
      "Đúng: Số tọa độ mẫu độc lập cần thiết để tái tạo tín hiệu dài \\(T=10\\text{ ms}=0,01\\text{ s}\\) trong băng thông \\(F=4000\\text{ Hz}\\) theo Nyquist là \\(N = 2FT = 2\\times 4000\\times 0,01 = 80\\text{ chiều}\\).",
      "Quên hệ số \\(2\\) của định lý lấy mẫu Nyquist–Kotelnikov (mỗi giây trong băng thông \\(F\\) cần \\(2F\\) mẫu chứ không phải \\(F\\) mẫu).",
      "Nhầm đổi đơn vị thời gian: \\(10\\text{ ms} = 10^{-2}\\text{ s}\\); nhân nhầm sang \\(0,05\\) hay quên \\(10^{-3}\\) sẽ cho kết quả lệch bậc độ lớn.",
      "Sai phép tính nhân \\(2\\cdot F\\cdot T\\); cần kiểm tra lại \\(2\\times 4000\\times 0,01 = 80\\)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Không gian tín hiệu",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Theo Định lý lấy mẫu, tín hiệu dài \\(T = 0,01\\) s chiếm dải thông \\(F = 4000\\) Hz được xác định bởi \\(N = 2\\cdot F\\cdot T\\) = 2 × 4000 × \\(0,01 = 80\\) tọa độ mẫu độc lập.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 159,
    "stableId": "cslttt-q-0159",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Trong không gian tín hiệu L², hai tín hiệu TRỰC GIAO có cùng năng lượng E (\\(s_{1} \\perp s_{2}\\), ||s₁||² = ||s₂||\\(^{2} = E\\)) cách nhau một khoảng Euclid d(s₁, s₂) bằng bao nhiêu?",
    "opts": [
      "d = \\(\\sqrt{2E}\\)",
      "\\(d = 2\\)\\(\\sqrt{E}\\)",
      "d = \\(\\sqrt{E}\\)",
      "\\(d = 2E\\)"
    ],
    "ans": 0,
    "hint": "\\(d^{2} = E_{1} + E_{2} - 2\\)\\(\\langle s_{1}, s_{2}\\rangle = E\\) + E − \\(0 = 2\\)E.",
    "underlyingConcept": "Khoảng cách Euclid của cặp tín hiệu trực giao (như FSK trực giao / QPSK).",
    "exp": "Vì \\(\\langle s_{1}, s_{2}\\rangle = 0\\) nên d²(s₁, s₂) = ||s₁ − s₂||\\(^{2} = E + E\\) = 2E ⇒ d(s₁, s₂) = \\(\\sqrt{2E}\\).",
    "distractorExplanations": [
      "Đúng: Áp dụng định lý Pytago trong không gian tín hiệu khi tích vô hướng bằng 0: \\(d^2(s_1,s_2) = ||s_1||^2 + ||s_2||^2 - 0 = 2E \\Rightarrow d = \\sqrt{2E}\\).",
      "\\(2\\sqrt{E}\\) là khoảng cách của hai tín hiệu ĐỐI CỰC (s₁ và −s₁, như BPSK).",
      "\\(\\sqrt{E}\\) là độ dài (chuẩn) của mỗi tín hiệu, không phải khoảng cách giữa 2 vector vuông góc.",
      "\\(2E\\) là BÌNH PHƯƠNG khoảng cách Euclid \\(d^2(s_1,s_2)\\), quên lấy căn bậc hai để ra độ dài đoạn thẳng nối hai điểm tín hiệu."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Khoảng cách trong không gian tín hiệu",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Vì \\(\\langle s_{1}, s_{2}\\rangle = 0\\) nên d²(s₁, s₂) = ||s₁ − s₂||\\(^{2} = E + E\\) = 2E ⇒ d(s₁, s₂) = \\(\\sqrt{2E}\\).",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 160,
    "stableId": "cslttt-q-0160",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "So với cặp tín hiệu trực giao cùng năng lượng E (d = \\(\\sqrt{2E}\\)), cặp tín hiệu ĐỐI CỰC (s₁(t) và \\(s_{2}(t) = -s_{1}(t)\\), ví dụ BPSK) có khoảng cách Euclid trong không gian tín hiệu bằng:",
    "opts": [
      "\\(d = 2\\)\\(\\sqrt{E}\\) (lớn hơn \\(\\sqrt{2}\\) lần, chống nhiễu tốt hơn 3 dB)",
      "d = \\(\\sqrt{2E}\\)",
      "\\(d = 0\\)",
      "d = \\(\\sqrt{E}\\)"
    ],
    "ans": 0,
    "hint": "||s₁ − (−s₁)|| = ||2s₁|| = 2·||s₁|| = \\(2\\sqrt{E}\\).",
    "underlyingConcept": "Khoảng cách Euclid của cặp tín hiệu đối cực.",
    "exp": "Với \\(s_{2} = -s_{1}\\): \\(d^{2} = E + E - 2(-E)\\) = 4E ⇒ \\(d = 2\\)\\(\\sqrt{E}\\). Khoảng cách lớn nhất trong số các cặp tín hiệu cùng mức năng lượng E!",
    "distractorExplanations": [
      "Đúng: Với \\(s_2 = -s_1\\), góc hợp bằng \\(180^{\\circ}\\) (\\(\\langle s_1,-s_1\\rangle = -E\\)), nên \\(d^2 = E + E - 2(-E) = 4E \\Rightarrow d = 2\\sqrt{E}\\), đạt cực đại khoảng cách ở cùng mức năng lượng.",
      "\\(\\sqrt{2E}\\) là khoảng cách tín hiệu trực giao.",
      "Khoảng cách bằng 0 khi \\(s_{2} = +s_{1}\\) (trùng nhau).",
      "Kiểm tra lại hệ số trước căn: \\(||s_1 - (-s_1)|| = ||2s_1|| = 2||s_1|| = 2\\sqrt{E}\\), thiếu thừa số \\(2\\) sẽ chỉ ra chuẩn của từng tín hiệu đơn lẻ."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Không gian tín hiệu",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Với \\(s_{2} = -s_{1}\\): \\(d^{2} = E + E - 2(-E)\\) = 4E ⇒ \\(d = 2\\)\\(\\sqrt{E}\\). Khoảng cách lớn nhất trong số các cặp tín hiệu cùng mức năng lượng E!",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 161,
    "stableId": "cslttt-q-0161",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Nếu thực hiện phép biến đổi Hilbert HAI LẦN LIÊN TIẾP lên tín hiệu \\(s(t)\\) không chứa thành phần DC, ta thu được kết quả nào?",
    "opts": [
      "H{H{\\(s(t)\\)}} = −\\(s(t)\\) (tín hiệu bị đảo dấu, tương ứng lệch pha 180°)",
      "H{H{\\(s(t)\\)}} = +\\(s(t)\\)",
      "H{H{\\(s(t)\\)}} = 0",
      "H{H{\\(s(t)\\)}} = s′(t)"
    ],
    "ans": 0,
    "hint": "[H_\\(H(j\\omega )\\)]² = [−j·sgn(ω)]² = (−1) · \\(1 = -1\\) với mọi \\(\\omega \\neq 0\\).",
    "underlyingConcept": "Tính chất lặp lại H{H{s}} = −s của Biến đổi Hilbert.",
    "exp": "Mỗi lần qua bộ Hilbert dịch pha −90° (ω > 0); hai lần dịch −180° tức nhân với (−1) ⇒ biến đổi Hilbert ngược là H⁻¹{\\(\\hat{s}(t)\\)} = −H{\\(\\hat{s}(t)\\)}.",
    "distractorExplanations": [
      "Đúng: Qua hai bộ dịch pha \\(-90^{\\circ}\\) nối tiếp tương ứng tổng góc dịch \\(-180^{\\circ}\\), nghĩa là đảo ngược dấu toàn bộ thành phần xoay: \\(H\\{H\\{s(t)\\}\\} = -s(t)\\).",
      "Chỉ quay lại +\\(s(t)\\) nếu tác động 4 lần liên tiếp (\\(H^{4} = I\\)).",
      "Bằng 0 chỉ xảy ra khi \\(s(t)\\) là hằng số DC.",
      "Đạo hàm tương ứng nhân jω, khác hoàn toàn Hilbert."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0005",
        "location": "CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx · Tính chất Hilbert",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Mỗi lần qua bộ Hilbert dịch pha −90° (ω > 0); hai lần dịch −180° tức nhân với (−1) ⇒ biến đổi Hilbert ngược là H⁻¹{\\(\\hat{s}(t)\\)} = −H{\\(\\hat{s}(t)\\)}.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 162,
    "stableId": "cslttt-q-0162",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Tín hiệu điều chế đơn biên (SSB — Single Sideband) chỉ truyền một dải biên trên hoặc dưới để tiết kiệm 50% băng thông dựa trực tiếp vào công cụ toán học nào trong Chương 4?",
    "opts": [
      "Biến đổi Hilbert và Tín hiệu giải tích \\(z(t) = s(t) + j\\)·\\(\\hat{s}(t)\\) để triệt tiêu nửa phổ tần số âm / một dải biên",
      "Chuỗi số nguyên tố trong mật mã học",
      "Mã hóa Huffman cho tín hiệu tương tự liên tục",
      "Kiểm tra chẵn lẻ 1 bit"
    ],
    "ans": 0,
    "hint": "Xem phần ứng dụng Tín hiệu giải tích và bộ dịch pha 90° trong Bài 10.",
    "underlyingConcept": "Ứng dụng Biến đổi Hilbert trong điều chế SSB.",
    "exp": "Biến đổi Hilbert dịch pha 90° kết hợp với tín hiệu giải tích cho phép tổng hợp sóng SSB: \\(s_USB(t) = m(t)\\cos \\omega _{0}t - m\\)\\(̂(t)\\)sin \\(\\omega _{0}\\)t, loại bỏ hoàn toàn một dải biên.",
    "distractorExplanations": [
      "Đúng: Kết hợp \\(m(t)\\) với liên hợp Hilbert \\(\\hat{m}(t)\\) (như công thức \\(m(t)\\cos\\omega_0 t \\mp \\hat{m}(t)\\sin\\omega_0 t\\)) giúp triệt tiêu chính xác nửa dải biên trên hoặc dưới, tiết kiệm 50% băng thông.",
      "Số nguyên tố dùng trong mật mã khóa công khai (như RSA), không liên quan gì đến kỹ thuật dịch pha triệt tiêu dải biên SSB.",
      "Huffman là mã nén nguồn rời rạc.",
      "Parity là mã kênh phát hiện sai."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Ứng dụng tín hiệu giải tích",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Biến đổi Hilbert dịch pha 90° kết hợp với tín hiệu giải tích cho phép tổng hợp sóng SSB: \\(s_USB(t) = m(t)\\cos \\omega _{0}t - m\\)\\(̂(t)\\)sin \\(\\omega _{0}\\)t, loại bỏ hoàn toàn một dải biên.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 163,
    "stableId": "cslttt-q-0163",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "basic",
    "cognitiveLevel": "apply",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Tín hiệu có phổ biên độ khác 0 trong đoạn |f| \\(\\le\\) 12 kHz (tức \\(\\Delta F = 12\\) kHz). Nếu lấy mẫu ở tốc độ \\(f_s = 30\\) kHz, điều kiện Định lý Kotelnikov có được thỏa mãn không?",
    "opts": [
      "Có, vì \\(f_s = 30\\) \\(kHz \\ge 2\\cdot f_{\\\\max} = 24\\) kHz (thậm chí dư dải bảo vệ chống chồng phổ)",
      "Không, vì phải lấy đúng bằng 12 kHz",
      "Không, vì tốc độ lấy mẫu phải chia hết cho 24",
      "Không đủ dữ kiện nếu chưa biết biên độ"
    ],
    "ans": 0,
    "hint": "Kiểm tra điều kiện bất đẳng thức \\(f_s \\ge 2\\cdot f_{\\\\max}\\).",
    "underlyingConcept": "Kiểm tra điều kiện Nyquist–Kotelnikov.",
    "exp": "Tần số Nyquist bằng 2·\\(f_{\\\\max} = 24\\) kHz. Chọn \\(f_s = 30\\) \\(kHz > 24\\) kHz (oversampling) hoàn toàn thỏa mãn Kotelnikov và giúp bộ lọc khôi phục đầu thu dễ chế tạo hơn.",
    "distractorExplanations": [
      "Đúng: Ngưỡng Nyquist là \\(2 f_{\\max} = 2\\times 12 = 24\\text{ kHz}\\). Vì \\(f_s = 30\\text{ kHz} > 24\\text{ kHz}\\), điều kiện Kotelnikov thỏa mãn dư giả giúp bộ lọc khôi phục thực tế dễ chế tạo.",
      "12 \\(kHz < 24\\) kHz sẽ bị méo chồng phổ nghiêm trọng.",
      "Không có điều kiện chia hết, chỉ cầ\\(n \\ge 2\\) \\(f_{\\\\max}\\).",
      "Định lý Kotelnikov phụ thuộc tần số cao nhất \\(f_{\\\\max}\\) chứ không phụ thuộc biên độ đỉnh."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Kotelnikov",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Tần số Nyquist bằng 2·\\(f_{\\\\max} = 24\\) kHz. Chọn \\(f_s = 30\\) \\(kHz > 24\\) kHz (oversampling) hoàn toàn thỏa mãn Kotelnikov và giúp bộ lọc khôi phục đầu thu dễ chế tạo hơn.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 164,
    "stableId": "cslttt-q-0164",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "foundation",
    "cognitiveLevel": "understand",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "source_verified",
    "examEligible": true,
    "q": "Khi biểu diễn tín hiệu thực \\(s(t)\\) qua đường bao tức thời \\(A(t)\\) và pha tức thời Φ(t): \\(s(t) = A(t)\\cdot \\cos\\) Φ(t), công thức tính \\(A(t)\\) theo \\(s(t)\\) và liên hợp Hilbert \\(\\hat{s}(t)\\) là:",
    "opts": [
      "\\(A(t)\\) = \\(\\sqrt{s^{2}(t) + \\hat{s}^{2}(t)}\\)",
      "\\(A(t) = s(t)\\) + \\(\\hat{s}(t)\\)",
      "\\(A(t) = \\arctan[\\hat{s}(t)/s(t)]\\)",
      "\\(A(t) = d\\Phi (t)/dt\\)"
    ],
    "ans": 0,
    "hint": "\\(A(t)\\) chính là mô-đun |\\(z(t)\\)| của số phức \\(z(t) = s(t) + j\\)·\\(\\hat{s}(t)\\).",
    "underlyingConcept": "Đường bao tức thời \\(A(t)\\) = |\\(z(t)\\)|.",
    "exp": "Với \\(z(t) = s(t) + j\\)\\(\\hat{s}(t) = A(t)e^{j\\Phi (t)\\)}: đường bao tức thời \\(A(t)\\) = \\(\\sqrt{s^{2} + \\hat{s}^{2}}\\) luôn không âm.",
    "distractorExplanations": [
      "Đúng: Tín hiệu giải tích \\(z(t) = s(t) + j\\hat{s}(t)\\) là số phức có phần thực \\(s(t)\\) và phần ảo \\(\\hat{s}(t)\\), nên môđun (đường bao tức thời) bằng \\(A(t) = |z(t)| = \\sqrt{s^2(t) + \\hat{s}^2(t)}\\).",
      "Sai vì cộng thẳng phần thực và phần ảo không cho biên độ.",
      "arctan(ŝ/s) là pha tức thời Φ(t).",
      "dΦ/dt là tần số góc tức thời ω(t)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0005",
        "location": "CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx · Đường bao & Pha tức thời",
        "provenance": "official_source"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Với \\(z(t) = s(t) + j\\)\\(\\hat{s}(t) = A(t)e^{j\\Phi (t)\\)}: đường bao tức thời \\(A(t)\\) = \\(\\sqrt{s^{2} + \\hat{s}^{2}}\\) luôn không âm.",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 165,
    "stableId": "cslttt-q-0165",
    "ch": "C4",
    "unitId": "lu-cslttt-10",
    "cloEntryId": "BP-C4-LO32",
    "cloCode": "LO-3.2",
    "cloGroup": "CLO3",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "v3_corpus_verified",
    "validationStatus": "independently_verified",
    "examEligible": true,
    "q": "Cho s₁(t) và s₂(t) là hai hàm thực khả tích bình phương có tích vô hướng \\(\\langle s_{1}, s_{2}\\rangle = \\int\\) s₁(t)s₂(t) dt. Điều kiện cần và đủ để hai vector tín hiệu này trực giao trong không gian tín hiệu là:",
    "opts": [
      "Góc hợp bởi hai vector bằng 90° (cos \\(\\theta = 0\\) ⇔ \\(\\langle s_{1}, s_{2}\\rangle = 0\\))",
      "Hai tín hiệu có cùng năng lượng \\(E_{1} = E_{2}\\)",
      "\\(s_{1}(t) = -s_{2}(t)\\) tại mọi thời điểm",
      "s₁(t) và s₂(t) đều là tín hiệu một chiều hằng số khác 0"
    ],
    "ans": 0,
    "hint": "cos θ = \\(\\langle s_{1}, s_{2}\\rangle\\) / (||s₁||·||s₂||).",
    "underlyingConcept": "Hình học góc giữa hai tín hiệu trong không gian L².",
    "exp": "Hệ số tương quan chuẩn hóa \\(\\rho = \\cos\\) θ = \\(\\langle s_{1}, s_{2}\\rangle\\) / \\(\\sqrt{E_{1}\\cdot E_{2}}\\). Hai tín hiệu trực giao khi và chỉ khi \\(\\theta = 90\\)° (cos \\(\\theta = 0\\) ⇔ \\(\\langle s_{1}, s_{2}\\rangle = 0\\)).",
    "distractorExplanations": [
      "Đúng: Theo hình học không gian tích vô hướng, hai vector tín hiệu trực giao khi góc hợp \\(\\theta = 90^{\\circ}\\), tương đương \\(\\cos\\theta = 0 \\Leftrightarrow \\langle s_1,s_2\\rangle = 0\\).",
      "Cùng năng lượng không suy ra trực giao (ví dụ \\(s_{1} = s_{2}\\) có \\(E_{1} = E_{2}\\) nhưng gó\\(c = 0\\)°).",
      "\\(s_{1} = -s_{2}\\) tương ứng góc 180° (đối cực), không phải 90°.",
      "Hai hằng số khác 0 luôn đồng pha hoặc ngược pha (0° hoặc 180°)."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0016",
        "location": "Chương 4.pdf · Không gian tín hiệu Euclid",
        "provenance": "independently_verified"
      }
    ],
    "teaching": {
      "essence": "Biến đổi Hilbert \\(\\hat{s}(t)\\) thực hiện dịch pha \\(-90^{\\circ}\\) ở tần số dương (\\(H_H(j\\omega)=-j\\operatorname{sgn}(\\omega)\\)) để xây dựng Tín hiệu giải tích \\(z(t)=s(t)+j\\hat{s}(t)\\) chỉ có phổ trên nửa trục dương, là chìa khóa cho điều chế đơn biên SSB và xác định đường bao/pha tức thời. Sau đó Định lý Lấy mẫu Kotelnikov và không gian tín hiệu \\(L^2\\) nối liền tín hiệu liên tục với biểu diễn vector hữu hạn chiều. Cụ thể trong bài toán này: Hệ số tương quan chuẩn hóa \\(\\rho = \\cos\\) θ = \\(\\langle s_{1}, s_{2}\\rangle\\) / \\(\\sqrt{E_{1}\\cdot E_{2}}\\). Hai tín hiệu trực giao khi và chỉ khi \\(\\theta = 90\\)° (cos \\(\\theta = 0\\) ⇔ \\(\\langle s_{1}, s_{2}\\rangle = 0\\)).",
      "formulaLatex": "\\[z(t) = s(t) + j\\hat{s}(t) = A(t)e^{j\\Phi(t)}, \\qquad N \\approx 2FT, \\qquad d(s_1,s_2) = \\sqrt{E_1 + E_2 - 2\\langle s_1, s_2\\rangle}\\]",
      "comparison": "Tính chất Hilbert cốt lõi: \\(H\\{\\cos\\}= +\\sin\\), \\(H\\{\\sin\\}= -\\cos\\), \\(H\\{\\text{hằng số DC}\\}=0\\), \\(H^2=-I\\), \\(E_{\\hat{s}}=E_s\\), \\(E_z=2E_s\\), và \\(s\\perp\\hat{s}\\). Tần số tức thời \\(f(t) = \\frac{1}{2\\pi}\\frac{d\\Phi}{dt}\\) (đừng quên chia \\(2\\pi\\)!). Trong không gian \\(L^2\\), hai tín hiệu cùng năng lượng \\(E\\) nếu trực giao (\\(90^{\\circ}\\)) cách nhau \\(\\sqrt{2E}\\), còn đối cực (\\(180^{\\circ}\\)) cách xa nhất \\(2\\sqrt{E}\\).",
      "example": "Tín hiệu hạn băng \\(|f|\\le f_{\\max}=5\\text{ kHz}\\) đòi hỏi \\(f_s \\ge 2f_{\\max}=10\\text{ kHz}\\), tức chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}=100\\,\\mu\\text{s}\\). Các hàm cơ sở \\(\\operatorname{sinc}\\) trực giao bằng 1 tại nút mẫu riêng và 0 tại mọi nút khác.",
      "takeaway": "Hilbert dịch \\(-90^{\\circ}\\), triệt tiêu DC và tạo phổ đơn biên; Kotelnikov đòi hỏi \\(f_s\\ge 2f_{\\max}\\); Euclid trực giao \\(\\sqrt{2E}\\) vs đối cực \\(2\\sqrt{E}\\)."
    }
  },
  {
    "id": 166,
    "stableId": "cslttt-errata-l02q9",
    "ch": "C2",
    "unitId": "lu-cslttt-03",
    "cloEntryId": "BP-C2-LO13",
    "cloCode": "LO-1.3",
    "cloGroup": "CLO1",
    "difficulty": "intermediate",
    "cognitiveLevel": "analyze",
    "poolTier": "supplementary_unverified",
    "validationStatus": "ambiguous",
    "examEligible": false,
    "q": "[Cô lập Errata Giữa kỳ 2024 L02 Câu 9 · Không vào đề thi] Ảnh Teams Giữa kỳ 2024 L02 Câu 9 hỏi \"Tính lượng thông tin tương hỗ \\(I(a_{2}/b_{1})\\)\" với tick xanh chấm đáp án là giá trị của \\(-\\log_2 p(a_{2} \\mid b_{1})\\). Vì sao câu này không được đưa vào ngân hàng thi chính thức?",
    "opts": [
      "Vì câu gốc trộn lẫn tên gọi \"tương hỗ\" với ký hiệu có điều kiện \\(I(a_{2}/b_{1}) = -\\log_2 p(a_{2} \\mid b_{1})\\); bản chuẩn hóa phải dùng Đề mẫu 801 Câu 19/21 (\"lượng thông tin có điều kiện\")",
      "Vì hệ thống Teams không tính được logarit",
      "Vì đáp án đúng của L02 Câu 9 phải bằng 0",
      "Vì ma trận kênh trên ảnh thiếu hàng đầu tiên"
    ],
    "ans": 0,
    "hint": "Xem phần Đính chính Nguồn \\(I(a_{i}/b_{j})\\) vs \\(I(a_{i}; b_{j})\\).",
    "underlyingConcept": "Cô lập errata nhất quán toàn corpus.",
    "exp": "L02 Câu 9 dùng cùng mẫu đề cũ với KTHP 2021–2022 Q25/29/30; hệ thống giữ nguyên nhận xét minh bạch và tách khỏi đề thi tự động.",
    "distractorExplanations": [
      "Đúng theo phân tích tài liệu nguồn: Câu GK 2024 L02 Câu 9 chép nhầm chữ \"tương hỗ\" trong khi đáp án chấm bằng công thức có điều kiện \\(-\\log_2 p(a_2\\mid b_1)\\); Đề mẫu 801 đã sửa lại tên gọi chuẩn.",
      "Microsoft Teams chỉ dùng để chấm theo đáp án đã cấu hình sẵn từ người soạn đề chứ không tự giải toán logarit.",
      "Với xác suất \\(p(a_2\\mid b_1) < 1\\), lượng thông tin có điều kiện \\(-\\log_2 p(a_2\\mid b_1)\\) bắt buộc là số dương khác 0 (chỉ bằng 0 khi \\(p = 1\\)).",
      "Ma trận có đủ hàng nhưng sai chữ \"tương hỗ\"."
    ],
    "sourceEvidence": [
      {
        "documentId": "src-0053",
        "location": "Giữa kỳ 2024 L02 · Câu 9",
        "provenance": "ambiguous"
      }
    ],
    "teaching": {
      "essence": "Mục này giải thích minh bạch một lỗi câu chữ/quy ước được phát hiện trong tài liệu nguồn lịch sử (KTHP 2021–2022, Giữa kỳ 2024 hoặc Đề mẫu 801) và đã được cô lập khỏi ngân hàng đề thi tự động (examEligible = false) để bảo toàn tính chính xác học thuật. Cụ thể trong bài toán này: L02 Câu 9 dùng cùng mẫu đề cũ với KTHP 2021–2022 Q25/29/30; hệ thống giữ nguyên nhận xét minh bạch và tách khỏi đề thi tự động.",
      "formulaLatex": "\\[I(a_i/b_j) = -\\log_2 p(a_i\\mid b_j) \\neq I(a_i;b_j) = \\log_2\\frac{p(a_i\\mid b_j)}{p(a_i)}\\]",
      "comparison": "Phân biệt rạch ròi nguồn lỗi: (a) Đề thi cũ viết nhầm chữ \"tương hỗ\" bên cạnh ký hiệu có điều kiện \\(I(a_i/b_j)\\) nhưng đáp án vẫn chấm theo công thức \\(-\\log_2 p(a_i\\mid b_j)\\); (b) Câu chữ thêm từ phủ định \"KHÔNG\" nhưng giữ nguyên phương án \"Cả ba đều đúng\"; (c) Nhánh đồng xác suất Huffman đổi vị trí làm đổi chuỗi bit cụ thể nhưng bảo toàn \\(L_{\\text{tb}}\\).",
      "example": "Đối chiếu Đề mẫu 801 Câu 19/21 đã đính chính tên gọi cho \\(I(a_i/b_j)\\) thành \"lượng thông tin có điều kiện\", tách biệt hẳn với \"lượng thông tin tương hỗ\" \\(I(a_i;b_j)\\).",
      "takeaway": "Hệ thống giữ nguyên chứng cứ gốc trong mục Nguồn tham chiếu, giải thích sai sót của bản cũ và không đưa các câu mập mờ này vào đề thi chính thức."
    }
  }
];

export const BANK_MAP = Object.fromEntries(UNIFIED_QBANK.map((q) => [q.id, q]));
