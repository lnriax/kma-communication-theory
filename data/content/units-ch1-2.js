/**
 * Deep Self-Study Learning Units: Chương 1 (Tổng quan Truyền tin) & Chương 2 (Lý thuyết Thông tin)
 * Grounded in KMA Lecture Slides (src-0013 Chương 1.pdf, src-0014 Chương 2.pdf),
 * KMA Notes (src-0001 C1 LTTT.docx, src-0004 Câu hỏi lý thuyết CSLTTT.docx),
 * Textbook (src-0010 BG Lý Thuyết Truyền tin.pdf, src-0019 GT_LTTT.pdf),
 * and Sample/Past Exams (src-0017 de-mau.pdf, src-0023..0081).
 *
 * Uses standardized LaTeX delimiters \(...\) (inline) and \[...\] (display) rendered to native MathML.
 */

export const UNITS_CH1_2 = {
  'lu-cslttt-01': {
    unitId: 'lu-cslttt-01',
    chapterId: 'C1',
    chapterTitle: 'Chương 1 — Tổng quan về Hệ thống Truyền tin & Khái niệm Cơ bản',
    title: 'Bài 1: Thông tin, Tin, Tín hiệu, Mô hình Hệ thống & Chỉ tiêu Kỹ thuật',
    subtitle: 'Bản chất nội dung–vật chất của tin tức, kiến trúc 5 khối & 9 khâu truyền tin số, 2 tính chất nguồn tin, phân loại nhiễu và 4 chỉ tiêu chất lượng',
    estimatedMinutes: 25,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Phân biệt chính xác bộ ba khái niệm nền tảng: Thông tin (nội dung/lõi), Tin (hình thức/vỏ biểu đạt) và Tín hiệu (đại lượng vật lý có tham số biến thiên mang tin).',
        'Hiểu rõ chức năng, điều kiện biến đổi đơn trị hai chiều của Máy phát–Máy thu, 3 chức năng của Nhận tin (lưu giữ, xử lý, biểu hiện) và chuỗi 9 khâu trong hệ thống truyền tin số KMA.',
        'Nắm vững 2 tính chất của nguồn tin (tính thống kê \\(p(a) \\ne p(b)\\), tính hàm ý \\(p(a \\mid x) \\ne p(a \\mid y)\\)), phân loại nhiễu theo 5 tiêu chí và 4 chỉ tiêu chất lượng (Hữu hiệu, Độ tin cậy, Kinh tế, An toàn sử dụng).'
      ],
      applied: [
        'Nhận diện nhanh phát biểu đúng/sai về quan hệ Tin – Thông tin, nhiễu nhân \\(\\mu(t)\\) vs nhiễu cộng \\(n(t)\\) và vai trò từng khâu số hóa.',
        'Tính ngay số bit trên mỗi ký hiệu điều chế \\(k = \\log_2 M\\) (BPSK, QPSK, 8-PSK, 16-QAM) và phân biệt 4 cấp đồng bộ (sóng mang, dấu/bit, khung, mạng).'
      ]
    },
    learningContext: {
      problemSolved:
        'Thiết lập ngôn ngữ khái niệm chuẩn xác cho toàn bộ môn học: tách bạch cái cần truyền (thông tin), vỏ biểu diễn (tin), vật mang vật lý (tín hiệu) và mọi tác nhân làm suy hao/sai lệch trên đường truyền (nhiễu).',
      whyLearnIt:
        'Mọi đề thi KMA (Đề mẫu 801, KTHP 2021–2022, Giữa kỳ 2024) đều mở đầu bằng 4–7 câu lý thuyết Chương 1, thường gài bẫy ở các từ khóa gần giống nhau như "tính hàm ý vs tính thống kê", "nhiễu cộng vs nhiễu nhân" hoặc "tiêu chí hữu hiệu vs độ tin cậy vs an toàn".',
      placeInCourse: 'Chương 1 · Nền tảng khái niệm dẫn thẳng vào đo lường thông tin (Chương 2), mã hóa (Chương 3) và phân tích tín hiệu (Chương 4).',
      prerequisites: []
    },
    intuition: {
      title: 'Bức thư, tờ giấy và sóng vô tuyến — đâu là thông tin?',
      everydayScenario:
        'Khi bạn nhận một tin nhắn "Chiều nay 14h thi ở phòng A2": dòng chữ trên màn hình là TIN (dạng vật chất cụ thể), ý nghĩa ngày giờ–phòng thi làm hết mù mờ của bạn là THÔNG TIN, còn sóng điện từ biến thiên điện áp/pha mang chuỗi bit tới điện thoại là TÍN HIỆU. Nếu bạn gọi điện nghe bằng giọng nói, TIN đổi từ chữ viết sang âm thanh, TÍN HIỆU đổi sang sóng âm/vô tuyến, nhưng THÔNG TIN cốt lõi hoàn toàn không thay đổi.',
      coreInsight:
        'Không phải bản thân dòng điện hay sóng điện từ là tín hiệu, mà chính SỰ BIẾN THIÊN các tham số của đại lượng vật lý mới phản ánh tin cần truyền; mọi phép biến đổi ở Máy phát–Máy thu đều phải là ánh xạ đơn trị hai chiều (1–1) để khôi phục nguyên vẹn thông tin ban đầu.',
      bridgeToFormal:
        'Từ trực giác tách 3 lớp "Nội dung – Hình thức – Vật mang", phần dưới đây hệ thống hóa đầy đủ định nghĩa, sơ đồ 5 khối, chuỗi truyền tin số và các chỉ tiêu kỹ thuật theo slide Chương 1 KMA.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Thông tin (Tin tức)',
          symbol: '\\(I\\)',
          formal:
            'Thông tin là những tính chất xác định của vật chất mà con người hoặc hệ thống thụ cảm nhận được từ thế giới bên ngoài hoặc từ quá trình bên trong nó; về mặt định lượng truyền tin, thông tin là mức độ thủ tiêu của độ bất định.',
          plain: 'Thông tin là "lõi của vấn đề", "cái cần biểu đạt", tồn tại khách quan và không bị mất đi khi truyền cho người khác.',
          conditions: 'Slide Chương 1 (src-0013, tr. 6–7) & Câu hỏi lý thuyết CSLTTT (src-0004, Câu 1).'
        },
        {
          term: 'Tin (Bản tin)',
          symbol: '\\(a_i \\in A\\)',
          formal:
            'Tin là dạng vật chất cụ thể dùng để biểu diễn hoặc thể hiện thông tin (bức thư, bản nhạc, bảng số liệu, chuỗi bit). Tin có hai dạng cơ bản: tin rời rạc (tập hữu hạn các tin) và tin liên tục (tập vô hạn các tin).',
          plain: 'Tin là "vỏ của vấn đề", "cái biểu đạt" chứa đựng thông tin.',
          conditions: 'Không được đảo ngược hai vế trong đề thi (mệnh đề "Tin là nội dung" là SAI).'
        },
        {
          term: 'Tín hiệu',
          symbol: '\\(s(t)\\)',
          formal:
            'Tín hiệu là đại lượng vật lý biến thiên theo thời gian (dòng điện, điện áp, sóng điện từ, âm thanh, ánh sáng) mang thông tin. Cụ thể hơn, chính sự biến thiên tham số (biên độ, tần số, pha) của vật mang mới phản ánh tin tức.',
          plain: 'Dòng điện một chiều phẳng lặng không đổi theo thời gian mang lượng tin bằng 0; chỉ khi biên độ, tần số hoặc pha thay đổi thì mới thành tín hiệu.',
          conditions: 'Tín hiệu biểu diễn toán học dưới dạng hàm tiền định hoặc quá trình ngẫu nhiên \\(s(t)\\).'
        },
        {
          term: 'Nguồn tin & 2 tính chất của nguồn tin',
          symbol: '\\(A = \\{a_i,\\, p(a_i)\\}\\)',
          formal:
            'Nguồn tin là nơi sản sinh ra tin tức (nguồn rời rạc sinh hữu hạn tin; nguồn liên tục sinh vô hạn tin / tín hiệu nguyên thủy). Mọi nguồn tin thực tế có 2 tính chất:\n• Tính thống kê: Các tin khác nhau xuất hiện với xác suất khác nhau: \\[p(a) \\ne p(b)\\]\n• Tính hàm ý (ngữ nghĩa / phụ thuộc ngữ cảnh): Xác suất xuất hiện các tin giống nhau đứng sau các tin khác nhau là khác nhau: \\[p(a \\mid x) \\ne p(a \\mid y)\\]',
          plain: 'Trong tiếng Việt, chữ "ă" hiếm gặp hơn chữ "n" rất nhiều (tính thống kê); còn đứng sau chữ "q" thì gần như chắc chắn là chữ "u" chứ không phải "k" (tính hàm ý).',
          conditions: 'Đề mẫu 801 Câu 7 và Giữa kỳ 2024 hỏi trực tiếp câu chữ phân biệt hai bất đẳng thức này!'
        },
        {
          term: 'Đường truyền tin & Mô hình tác động của Nhiễu',
          symbol: '\\(u(t) = \\mu(t) s(t) + n(t)\\)',
          formal:
            'Đường truyền tin là môi trường vật lý mang tín hiệu từ phát tới thu, luôn gây 2 hậu quả không tránh khỏi: tổn hao năng lượng và mất mát thông tin. Nhiễu là mọi yếu tố ngẫu nhiên bên ngoài hoặc nội tại làm rối loạn quá trình thu nhận tin. Tín hiệu lối ra tổng quát tuân theo mô hình:\n\\[u(t) = \\mu(t) \\cdot s(t) + n(t)\\]\ntrong đó \\(\\mu(t)\\) là nhiễu nhân (multiplicative noise) và \\(n(t)\\) là nhiễu cộng (additive noise).',
          plain: 'Khi ngừng phát (\\(s(t) = 0\\)), thành phần \\(\\mu(t)s(t) = 0\\) biến mất, còn lại \\(u(t) = n(t)\\). Điều đó chứng tỏ \\(\\mu(t)\\) do môi trường tác động trực tiếp lên bản thân tín hiệu khi đi qua kênh.',
          conditions: 'Kênh chỉ có tạp âm cộng lý tưởng khi \\(\\mu(t) \\equiv 1\\), lúc đó \\(u(t) = s(t) + n(t)\\).'
        },
        {
          term: 'Số bit trên mỗi ký hiệu điều chế \\(M\\)-mức',
          symbol: '\\(k = \\log_2 M\\)',
          formal:
            'Khi sử dụng \\(M\\) trạng thái tín hiệu phân biệt (biên độ, tần số hoặc pha), mỗi ký hiệu (symbol / đoạn dao động) mã hóa được:\n\\[k = \\log_2 M \\quad [\\text{bit/ký hiệu}]\\]\nTốc độ bit liên hệ với tốc độ ký hiệu \\(R_s\\) qua \\(R_b = R_s \\log_2 M\\).',
          plain: 'Điều chế QPSK dùng 4 góc pha vuông góc (\\(M=4\\)) nên mỗi đoạn dao động mang \\(\\log_2 4 = 2\\) bit.',
          conditions: '\\(M\\) thường là lũy thừa nguyên dương của 2 (BPSK: 2, QPSK: 4, 8-PSK: 8, 16-QAM: 16).'
        }
      ],
      comparisons: [
        {
          title: 'Phân loại Nhiễu theo 5 tiêu chí trong giáo trình KMA',
          leftLabel: 'Theo Bề rộng phổ & Quy luật thời gian',
          leftDesc:
            '• Bề rộng phổ: Nhiễu dải rộng (tạp âm trắng — mật độ phổ phẳng trên băng rộng) vs Nhiễu dải hẹp (tạp âm màu).\n• Quy luật biến thiên thời gian: Nhiễu liên tục vs Nhiễu rời rạc (hoặc Nhiễu xung, nhiễu tập trung).',
          rightLabel: 'Theo Tác động, Cách bức xạ & Nguồn gốc',
          rightDesc:
            '• Phương thức tác động: Nhiễu cộng \\(s(t)+n(t)\\), Nhiễu nhân \\(\\mu(t)s(t)\\), Nhiễu hỗn hợp.\n• Cách bức xạ: Nhiễu thụ động (phản xạ địa vật/mục tiêu giả) vs Nhiễu tích cực (nguồn phát xạ chủ động).\n• Nguồn gốc: Công nghiệp, khí quyển, vũ trụ, nhiệt nội tại.',
          contrastExample: 'Đề mẫu 801 Câu 8: Phân loại nhiễu theo quy luật biến thiên thời gian → Nhiễu liên tục, nhiễu rời rạc (chứ không phải trắng/màu hay cộng/nhân).'
        },
        {
          title: 'Bốn Chỉ tiêu Chất lượng Cơ bản của Hệ thống Truyền tin',
          leftLabel: 'Tính Hữu hiệu & Tính Kinh tế',
          leftDesc:
            '• Tính hữu hiệu: Tốc độ truyền tin cao và truyền đồng thời nhiều tin trên cùng tài nguyên.\n• Tính kinh tế: Chi phí thấp trên mỗi bit thông tin truyền đi.',
          rightLabel: 'Độ tin cậy & An toàn sử dụng',
          rightDesc:
            '• Độ tin cậy: Độ chính xác thu nhận cao, xác suất sai bit (BER) thấp.\n• An toàn sử dụng: Nhanh chóng, bí mật, xác thực, toàn vẹn (và khả dụng, đảm bảo QoS).',
          contrastExample: 'KTHP 2021–2022 Câu 22: Chỉ tiêu tính an toàn thể hiện dưới tiêu chí nào? → Nhanh chóng, bí mật, xác thực, an toàn (hoặc Bí mật, toàn vẹn, xác thực).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Mô hình 5 khối cơ bản & Chức năng từng khâu',
        paragraphs: [
          'Theo Slide Chương 1 (src-0013, tr. 8–14), một hệ thống truyền tin rút gọn gồm 3 thành phần (Phát tin – Kênh tin – Thu tin), khi phân tích chi tiết gồm 5 khối chức năng nối tiếp: Nguồn tin → Máy phát → Đường truyền tin (chịu tác động Nhiễu) → Máy thu → Nhận tin.',
          'Các chốt kiến thức dễ ra thi: (1) Đặc điểm chung nhất của mọi khâu trong hệ thống là đều phải thỏa mãn ít nhất một tiêu chí chất lượng nào đó của hệ thống; (2) Máy phát thực hiện phép biến đổi đơn trị, hai chiều từ tập tin sang tập tín hiệu, còn Máy thu thực hiện phép biến đổi ngược; (3) Khối Nhận tin (Nơi nhận tin) thực hiện 3 chức năng: Lưu giữ tin, Xử lý tin và Biểu hiện tin.'
        ],
        tableWalkthrough: {
          title: 'Tổng hợp 5 khối cơ bản trong Hệ thống Truyền tin',
          columns: ['Khối chức năng', 'Vai trò bản chất', 'Điều kiện / Lưu ý đề thi'],
          rows: [
            ['Nguồn tin', 'Sản sinh tin tức (liên tục hoặc rời rạc)', '2 tính chất: thống kê \\(p(a)\\ne p(b)\\) và hàm ý \\(p(a\\mid x)\\ne p(a\\mid y)\\)'],
            ['Máy phát', 'Biến đổi tập tin \\(\\to\\) tập tín hiệu', 'Bắt buộc là phép biến đổi đơn trị, hai chiều (1–1)'],
            ['Đường truyền tin', 'Môi trường vật lý mang tín hiệu phát \\(\\to\\) thu', 'Gây 2 hậu quả: tổn hao năng lượng + mất mát thông tin'],
            ['Máy thu', 'Tái tạo tập tin từ tín hiệu thu lẫn nhiễu', 'Thực hiện phép biến đổi ngược của Máy phát'],
            ['Nhận tin', 'Tiếp nhận và phục hồi giá trị thông tin', '3 chức năng chính: Lưu giữ tin + Xử lý tin + Biểu hiện tin']
          ],
          explanation: 'Cẩn thận phân biệt "Máy thu" (biến đổi tín hiệu ngược lại thành tin) với "Nhận tin / Nơi nhận tin" (lưu giữ, xử lý và biểu hiện tin tới người/hệ thống dùng cuối).'
        },
        edgeCases: [
          'Đừng nhầm giữa "bất kỳ đường truyền nào cũng làm tăng nhiễu" với bản chất đường truyền luôn gây tổn hao năng lượng và mất mát thông tin (nhiễu là tác nhân bên ngoài/nội tại tác động vào đường truyền).'
        ]
      },
      {
        heading: '2. Biến đổi Thông tin số (9 khâu trong Hệ thống Truyền tin Số & Đồng bộ 4 cấp)',
        paragraphs: [
          'Slide Chương 1 (Mục 1.4–1.6, tr. 16–24) mô tả cấu trúc chi tiết của một hệ thống truyền tin số hiện đại. Giữa Nguồn tin và Đường truyền, phía phát tuần tự thực hiện chuỗi biến đổi nhằm vừa tiết kiệm băng thông, vừa bảo mật và chống nhiễu trước khi phát sóng ra kênh vật lý.',
          'Song song với đường dữ liệu chính là hệ thống Đồng bộ giữ cho phía thu biết chính xác thời điểm bắt đầu và kết thúc từng phần tử tin, gồm 4 cấp từ thấp lên cao: Đồng bộ sóng mang (carrier) → Đồng bộ dấu/bit (symbol/bit) → Đồng bộ khung (frame) → Đồng bộ mạng (network).'
        ],
        tableWalkthrough: {
          title: 'Chuỗi 9 khâu xử lý trong Hệ thống Truyền tin Số (Slide 1.4 KMA)',
          columns: ['Khâu xử lý phía Phát', 'Khâu tương ứng phía Thu', 'Mục đích kỹ thuật'],
          rows: [
            ['1. Tạo khuôn (Formatting)', 'Giải khuôn / Tái tạo dạng tin', 'Số hóa tín hiệu tương tự (lấy mẫu, lượng tử) về chuỗi bit'],
            ['2. Mã hóa nguồn (Source Coding)', 'Giải mã nguồn', 'Giảm độ dư thống kê, tăng tính hữu hiệu (Huffman, LZ)'],
            ['3. Mã mật (Encryption)', 'Giải mật (Decryption)', 'Bảo đảm tính bí mật, xác thực, toàn vẹn (an toàn thông tin)'],
            ['4. Mã hóa kênh (Channel Coding)', 'Giải mã kênh (Sửa/phát hiện sai)', 'Thêm bit kiểm tra có cấu trúc để tăng độ tin cậy trước nhiễu'],
            ['5. Ghép kênh (Multiplexing)', 'Tách kênh (Demux)', 'Chia sẻ kênh chung theo FDM, TDM hoặc CDMA'],
            ['6. Điều chế số (Modulation)', 'Giải điều chế (Demodulation)', 'Gắn bit vào sóng mang: ASK (biên), FSK (tần), PSK/QPSK (pha)'],
            ['7. Trải phổ (Spread Spectrum)', 'Giải trải phổ', 'Mở rộng phổ tín hiệu tăng đáy \\(B = \\Delta F\\cdot T_s\\) chống nhiễu'],
            ['8. Đa truy nhập (Multiple Access)', 'Phân tách người dùng', 'Nhiều thuê bao cùng chia sẻ tài nguyên (FDMA/TDMA/CDMA)'],
            ['9. Đồng bộ (Synchronization)', 'Đồng bộ sóng mang–dấu–khung–mạng', 'Bảo đảm phía thu lấy mẫu và tách khung đúng pha/nhịp']
          ],
          explanation: 'Trong đề KMA thường đối chiếu trực tiếp cặp mục đích: Mã hóa nguồn giảm độ dư (tính hữu hiệu) còn Mã hóa kênh thêm bit kiểm tra chống nhiễu (độ tin cậy); Điều chế ASK đổi biên độ, FSK đổi tần số, PSK/QPSK đổi pha.'
        },
        edgeCases: [
          'Đừng trộn lẫn Mã mật (Encryption — phục vụ An toàn) với Mã kênh (Channel coding — phục vụ Độ tin cậy trước nhiễu ngẫu nhiên).'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Thiết bị đầu cuối & Vai trò Mạng truyền tin thực tế (Mục 1.5–1.6 Slide Chương 1)',
        definition:
          'Trong thực tế (điện thoại, Internet, truyền hình số, truyền thông vệ tinh), Thiết bị đầu cuối (Terminal Equipment — DTE) đóng vai trò tích hợp hai đầu Nguồn tin/Nhận tin và chuyển đổi giao tiếp người–máy, kết nối qua Thiết bị kết cuối kênh dữ liệu (DCE/Modem) để thực hiện tạo khuôn, mã hóa và điều chế phù hợp đặc tính vật lý của đường truyền (cáp đồng, cáp quang, kênh vô tuyến).',
        workedExample:
          'Ví dụ hệ thống QPSK có tốc độ truyền ký hiệu \\(R_s = 1\\text{ Mbaud}\\): mỗi đoạn dao động mang \\(k = \\log_2 4 = 2\\) bit nên tốc độ bit đạt \\(R_b = 2\\text{ Mbps}\\), đồng thời bộ đồng bộ 4 cấp phải khóa pha sóng mang để tách chính xác 2 thành phần vuông pha I/Q.'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Nhận diện đúng Tính chất Hàm ý vs Tính Thống kê của nguồn tin',
        level: 'Nền tảng',
        problem: 'Trong Đề mẫu 801 (Câu 7): "Tính chất hàm ý của nguồn tin thể hiện dưới hình thức nào sau đây?"\nA. Các tin mà nguồn sinh ra là vô hạn.\nB. Xác suất xuất hiện các tin khác nhau là khác nhau.\nC. Các tin mà nguồn sinh ra là hữu hạn.\nD. Xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau.',
        analysis: 'So sánh 2 định nghĩa trong slide Chương 1 (tr. 10): Tính thống kê xét xác suất không điều kiện \\(p(a) \\ne p(b)\\); Tính hàm ý xét xác suất có điều kiện phụ thuộc tin đứng trước \\(p(a \\mid x) \\ne p(a \\mid y)\\).',
        steps: [
          'Loại A và C vì đây là tiêu chí phân loại nguồn (nguồn liên tục vs nguồn rời rạc).',
          'Loại B vì "xác suất xuất hiện các tin khác nhau là khác nhau" (\\(p(a) \\ne p(b)\\)) là TÍNH THỐNG KÊ của nguồn tin.',
          'Chọn D vì "xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau" chính là \\(p(a \\mid x) \\ne p(a \\mid y)\\) — TÍNH HÀM Ý của nguồn tin.'
        ],
        result: 'Đáp án đúng: D.',
        verification: 'Khớp nguyên văn src-0013 (Chương 1.pdf, tr. 10) và src-0001 (C1 LTTT.docx).',
        commonMistakes: [
          'Nhầm lẫn B (tính thống kê) sang D (tính hàm ý) do đọc lướt cụm từ "xác suất xuất hiện".'
        ]
      },
      {
        title: 'Ví dụ 2: Nguyên nhân sinh ra nhiễu nhân \\(\\mu(t)\\) và tính tốc độ bit QPSK',
        level: 'Tiêu chuẩn',
        problem: '(a) Trong mô hình \\(u(t) = \\mu(t) s(t) + n(t)\\), nhiễu nhân \\(\\mu(t)\\) phát sinh do đâu?\n(b) Nếu hệ thống dùng điều chế QPSK truyền với tốc độ \\(500\\text{ ký hiệu/giây}\\), tốc độ bit bằng bao nhiêu?',
        analysis: 'Áp dụng tách thành phần khi \\(s(t) = 0\\) cho phần (a) và công thức \\(k = \\log_2 M\\) cho phần (b).',
        steps: [
          '(a) Khi ngừng phát (\\(s(t) = 0\\)), tích \\(\\mu(t) s(t) = 0\\) nên lối ra chỉ còn \\(u(t) = n(t)\\). Vậy \\(\\mu(t)\\) chỉ xuất hiện khi có tín hiệu đi qua môi trường vật lý làm suy hao/fading — tức do chính tín hiệu kích hoạt qua môi trường truyền không lý tưởng.',
          '(b) QPSK có \\(M = 4\\) trạng thái pha vuông góc ⇒ mỗi ký hiệu (đoạn dao động) mang \\(k = \\log_2 4 = 2\\) bit.',
          'Tốc độ bit: \\(R_b = R_s \\cdot k = 500 \\times 2 = 1000\\text{ bit/s}\\).'
        ],
        result: '(a) Do tín hiệu đi qua môi trường vật lý biến thiên; (b) mỗi đoạn dao động mang \\(2\\text{ bit}\\), \\(R_b = 1000\\text{ bps}\\).',
        verification: 'Khớp đề Giữa kỳ 2024 L06 (src-0045) và KTHP 2021–2022 Câu 14 (src-0073).',
        commonMistakes: [
          'Nhầm nhiễu nhân với nhiễu nhiệt/công nghiệp (vốn là nhiễu cộng \\(n(t)\\) tồn tại ngay cả khi không phát tin).'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Thông tin là tín hiệu, còn tin là thông điệp ngắn.',
          reality: 'Thông tin là nội dung/tri thức trừu tượng (lõi); Tin là dạng vật chất biểu diễn thông tin (vỏ); Tín hiệu là đại lượng vật lý biến thiên phản ánh tin truyền trên đường truyền.',
          why: 'Trong ngôn ngữ đời thường hay dùng thay thế nhau, nhưng trong Lý thuyết Truyền tin 3 khái niệm này tách biệt rạch ròi.'
        },
        {
          myth: 'Tính an toàn và Độ tin cậy của hệ thống truyền tin là cùng một chỉ tiêu.',
          reality: 'Độ tin cậy đánh giá khả năng chống nhiễu ngẫu nhiên để giảm sai bit (BER); Tính an toàn đánh giá bí mật, xác thực, toàn vẹn trước tấn công hoặc truy nhập trái phép.',
          why: 'Cả hai đều có chữ "mã" (mã kênh chống nhiễu vs mã mật bảo mật) nên sinh viên rất dễ trộn lẫn.'
        }
      ],
      examTraps: [
        {
          trap: 'Câu hỏi "Yếu tố xác đáng về quan hệ Tin – Thông tin" (Đề mẫu 801 Câu 32, KTHP 2021–2022 Câu 35).',
          howToAvoid: 'Cả 3 mệnh đề chuẩn đều đúng: Tin là hình thức–thông tin là nội dung; Tin là vỏ–thông tin là lõi; Tin là điều biểu đạt–thông tin là điều cần biểu đạt. Đọc thật kỹ xem câu hỏi hỏi "xác đáng" hay "KHÔNG xác đáng".'
        },
        {
          trap: 'Phân biệt nhanh 3 loại điều chế khóa dịch số cơ bản: ASK, FSK, PSK.',
          howToAvoid: 'ASK: biên độ đổi; FSK: tần số đổi; PSK/QPSK: pha đổi (QPSK có 4 pha vuông góc \\(\\Rightarrow 2\\) bit/ký hiệu).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-01-a',
          kind: 'conceptual',
          prompt: 'Khối Nhận tin (nơi nhận tin) thực hiện 3 chức năng cơ bản nào, và khác gì với Máy thu?',
          hint: 'Nhớ bộ ba động từ ở Slide 14 Chương 1.',
          modelAnswer: 'Máy thu thực hiện phép biến đổi ngược của Máy phát để tái tạo lại tập tin từ tín hiệu thu được; còn Nhận tin tiếp nhận tin từ máy thu và thực hiện 3 chức năng: Lưu giữ tin, Xử lý tin và Biểu hiện tin.'
        },
        {
          id: 'sc-cslttt-01-b',
          kind: 'application',
          prompt: 'Một nguồn rời rạc có \\(p(a_1) = 0{,}7\\), \\(p(a_2) = 0{,}3\\) và \\(p(a_1 \\mid x) = 0{,}9 \\ne p(a_1 \\mid y) = 0{,}2\\). Mỗi biểu thức thể hiện tính chất nào của nguồn?',
          hint: 'Phân biệt xác suất không điều kiện và xác suất có điều kiện.',
          modelAnswer: '\\(p(a_1) \\ne p(a_2)\\) thể hiện TÍNH THỐNG KÊ; còn \\(p(a_1 \\mid x) \\ne p(a_1 \\mid y)\\) thể hiện TÍNH HÀM Ý của nguồn tin.'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        'Thông tin = lõi/nội dung; Tin = vỏ/hình thức; Tín hiệu = tham số vật lý biến thiên phản ánh tin.',
        'Mô hình 5 khối: Nguồn tin → Máy phát (đơn trị 2 chiều) → Đường truyền (tổn hao năng lượng + mất mát thông tin) → Máy thu → Nhận tin (lưu giữ, xử lý, biểu hiện).',
        'Nguồn có tính thống kê \\(p(a)\\ne p(b)\\) và hàm ý \\(p(a\\mid x)\\ne p(a\\mid y)\\); Kênh nhiễu \\(u(t)=\\mu(t)s(t)+n(t)\\).',
        '4 chỉ tiêu: Hữu hiệu, Độ tin cậy, Kinh tế, An toàn sử dụng.'
      ],
      connectionToNext: 'Để định lượng "mức độ bất định" và "tính thống kê" thành con số chính xác, Bài 2 xây dựng tiên đề đo thông tin, \\(I(a_i)\\) và Entropy \\(H(A)\\).',
      practiceRecommendation: 'Hoàn thành 16 câu trắc nghiệm Chương 1 trong tab Luyện tập để nắm chắc mọi khái niệm đối xứng.'
    },
    assessment: {
      relatedCloCodes: ['LO-1.1'],
      practiceFocus: 'Phân biệt Thông tin–Tin–Tín hiệu, 5 khối hệ thống, 9 khâu số hóa, phân loại nhiễu và 4 chỉ tiêu.',
      sources: [
        { documentId: 'src-0013', location: 'Chương 1.pdf · Trang 1–24' },
        { documentId: 'src-0001', location: 'C1 LTTT.docx · Mục 1–7' },
        { documentId: 'src-0004', location: 'Câu hỏi lý thuyết CSLTTT.docx · Câu 1–6' }
      ]
    }
  },

  'lu-cslttt-02': {
    unitId: 'lu-cslttt-02',
    chapterId: 'C2',
    chapterTitle: 'Chương 2 — Cơ sở Lý thuyết Thông tin Thống kê',
    title: 'Bài 2: Tiên đề Thông tin, Lượng tin Riêng, Đơn vị đo & Entropy Nguồn',
    subtitle: '3 tiên đề định lượng thông tin, I(x) theo bit/nat/Hart, Entropy H₁(A), nguồn có nhớ Markov Hₙ(A), hệ số nén μ₁ và độ dư Dₙ',
    estimatedMinutes: 30,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Hiểu 3 tiên đề về lượng tin dẫn tới công thức logarit duy nhất \\(I(x_i) = -\\log_m p(x_i)\\).',
        'Phân biệt chính xác 3 đơn vị đo thông tin (\\(\\text{Bit}\\): \\(\\log_2\\), \\(\\text{Nat}\\): \\(\\ln\\), \\(\\text{Hart}\\): \\(\\lg = \\log_{10}\\)) và hệ số chuyển đổi giữa chúng.',
        'Phân biệt rõ \\(H_1(A)\\) (độ bất định trung bình tiên nghiệm) với \\(I(A)\\) (hiểu biết hậu nghiệm) và nắm vững chuỗi bất đẳng thức nguồn có nhớ \\(H_n(A) \\le \\dots \\le H_2(A) \\le H_1(A)\\).'
      ],
      applied: [
        'Tính chính xác \\(I(x)\\) cho biến cố sơ cấp và biến cố phức hợp (dùng công thức xác suất đầy đủ như bài hộp IC).',
        'Tính nhanh Entropy \\(H_1(A)\\), \\(H_{\\max} = \\log s\\), hệ số nén \\(\\mu_1 = H(A)/H_{\\max}\\) và độ dư \\(D_n = 1 - \\mu_1\\) cho cả nguồn không nhớ và nguồn Markov bậc 1.'
      ]
    },
    learningContext: {
      problemSolved:
        'Chuyển khái niệm "tin tức" định tính thành phép đo toán học chính xác bằng bit/nat/Hart, định lượng độ bất định trung bình của một nguồn tin có hoặc không có trí nhớ.',
      whyLearnIt:
        'Đây là phần bài tập tính toán chiếm tỷ trọng lớn nhất Chương 2: mọi đề KMA (Đề mẫu 801 Câu 13, 18, 25, 31, 34, 35; KTHP 2021–2022; Giữa kỳ 2024) đều ra 5–8 câu tính \\(I(x)\\), \\(H(A)\\), \\(\\mu_1\\), \\(D_n\\).',
      placeInCourse: 'Chương 2 · Trụ cột toán học đầu tiên của Lý thuyết thông tin thống kê.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-01',
          concept: 'Nguồn tin & 2 tính chất thống kê / hàm ý',
          recap: 'Xác suất xuất hiện p(aᵢ) tạo nên tính thống kê (nền tảng cho H₁(A)); sự phụ thuộc ngữ cảnh p(aᵢ|x) tạo nên nguồn có nhớ (H₂(A), Hₙ(A)).'
        }
      ]
    },
    intuition: {
      title: 'Sự kiện càng hiếm gặp, tin tức càng "giật gân"',
      everydayScenario:
        'Nếu ai đó báo "Ngày mai mặt trời mọc đằng Đông" (\\(p \\approx 1\\)), độ bất ngờ gần như bằng 0 nên lượng tin \\(I \\approx 0\\). Nhưng nếu rút ngẫu nhiên 1 lá bài từ bộ 52 lá mà trúng quân Ách (\\(p = 4/52 = 1/13\\)), hay trúng đúng Ách Bích (\\(p = 1/52\\)), lượng tin nhận được lớn hơn hẳn! Lấy trung bình có trọng số theo xác suất tất cả các tin của nguồn sẽ cho Entropy \\(H(A)\\).',
      coreInsight:
        'Vì sao bắt buộc dùng hàm LOGARIT? Khi hai sự kiện \\(x, y\\) độc lập đồng thời xảy ra, xác suất NHÂN lại (\\(p(x,y) = p(x)p(y)\\)), nhưng thông tin thu được phải CỘNG lại (\\(I(x,y) = I(x) + I(y)\\)). Hàm liên tục đơn điệu duy nhất biến phép nhân thành phép cộng là hàm logarit.',
      bridgeToFormal:
        'Slide Mục 2.1.3 phát biểu 3 tiên đề để chốt dạng \\(I(x) = -k\\ln p(x)\\), từ đó định nghĩa Entropy 1 chiều, nhiều chiều và hệ số nén.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Các tiên đề về lượng thông tin (Mục 2.1.3 Slide Chương 2)',
          symbol: '\\(I(x_i) \\ge 0,\\; I(x_i x_j) = I(x_i) + I(x_j)\\)',
          formal:
            'Ba tiên đề cơ bản xác lập thước đo thông tin cho biến cố \\(x_i\\) có xác suất \\(p(x_i) \\in (0, 1]\\):\n1. Tiên đề 1 (Không âm & đơn điệu giảm): \\(I(x_i) \\ge 0\\); xác suất càng nhỏ thì lượng tin càng lớn.\n2. Tiên đề 2 (Biến cố chắc chắn): Nếu \\(p(x_i) = 1\\) thì \\(I(x_i) = 0\\) (không còn độ bất định).\n3. Tiên đề 3 (Tính cộng): Nếu \\(x_i, x_j\\) độc lập thống kê (\\(p(x_i, x_j) = p(x_i)p(x_j)\\)) thì \\(I(x_i, x_j) = I(x_i) + I(x_j)\\); còn nếu phụ thuộc thì \\(I(x_i, x_j) = I(x_i) + I(x_j \\mid x_i)\\).',
          plain: 'Không có bất định (\\(p=1\\)) thì không có thông tin; thông tin luôn \\(\\ge 0\\); hai tin độc lập cộng thẳng lượng tin với nhau.',
          conditions: 'Bổ sung giả thiết liên tục của Shannon–Khinchin, nghiệm hàm duy nhất là \\(I(x_i) = k \\ln p(x_i)\\) với hằng số \\(k < 0\\).'
        },
        {
          term: 'Lượng thông tin riêng & 3 đơn vị chuẩn',
          symbol: '\\(I(x_i) = -\\log_m p(x_i)\\)',
          formal:
            '\\[I(x_i) = -\\log_m p(x_i) = \\log_m \\frac{1}{p(x_i)}\\]\n• \\(m = 2\\): \\(I(x_i) = -\\log_2 p(x_i)\\) [Bit — đơn vị nhị phân chuẩn]\n• \\(m = e\\): \\(I(x_i) = -\\ln p(x_i)\\) [Nat — đơn vị tự nhiên]\n• \\(m = 10\\): \\(I(x_i) = -\\lg p(x_i) = -\\log_{10} p(x_i)\\) [Hart hay Dit]\nQuy đổi: \\[1\\text{ Nat} = \\log_2 e \\approx 1{,}4427\\text{ Bit}, \\qquad 1\\text{ Hart} = \\log_2 10 \\approx 3{,}3219\\text{ Bit}\\]',
          plain: 'Cơ số logarit chỉ là đổi đơn vị đo giống như mét và centimet: giá trị bằng Nat luôn nhỏ hơn Bit (nhân \\(\\ln 2 \\approx 0{,}6931\\)), bằng Hart càng nhỏ hơn nữa (nhân \\(\\lg 2 \\approx 0{,}3010\\)).',
          conditions: '\\(0 < p(x_i) \\le 1\\). Tuyệt đối đọc kỹ đơn vị [Bit], [Nat] hay [Hart] ở cuối câu hỏi!'
        },
        {
          term: 'Entropy nguồn rời rạc 1 chiều',
          symbol: '\\(H_1(A)\\)',
          formal:
            '\\[H_1(A) = E\\{I(a_i)\\} = -\\sum_{i=1}^{s} p(a_i) \\log_m p(a_i)\\]\nGiới hạn chặt: \\[0 \\le H_1(A) \\le \\log_m s\\]\nĐạt cực tiểu \\(H_1 = 0\\) khi có một tin chắc chắn \\(p(a_k)=1\\); đạt cực đại \\(H_{\\max} = \\log_m s\\) khi \\(s\\) tin đồng xác suất \\(p(a_i) = 1/s\\).',
          plain: 'Entropy là kỳ vọng lượng thông tin của mỗi tin. Nguồn đồng đều khó đoán nhất có Entropy lớn nhất.',
          conditions: 'Quy ước giới hạn \\(0 \\log 0 = 0\\). Luôn kiểm tra \\(\\sum_{i=1}^s p(a_i) = 1\\).'
        },
        {
          term: 'Entropy đồng thời, Entropy nguồn có nhớ \\(H_n(A)\\) & Nguồn Markov',
          symbol: '\\(H(AB),\\; H_n(A)\\)',
          formal:
            '• Entropy đồng thời hai biến cố/nguồn \\(A, B\\): \\[H(AB) = -\\sum_{i}\\sum_{j} p(a_i b_j) \\log p(a_i b_j) \\le H(A) + H(B)\\] (đẳng thức khi \\(A, B\\) độc lập).\n• Entropy nguồn có nhớ bậc \\(n\\) (tính sự phụ thuộc giữa \\(n\\) tin liên tiếp, Câu 10 Đề cương lý thuyết KMA):\n\\[H_n(A) = H(A \\mid A_1 A_2 \\dots A_{n-1}) = -\\sum_{i=1}^s \\sum_{j=1}^s \\dots \\sum_{k=1}^s p(a_i a_j \\dots a_k) \\log p(a_i \\mid a_j \\dots a_k)\\]\n• Tính chất giảm dần khi tăng trí nhớ: \\[H_1(A) \\ge H_2(A) \\ge \\dots \\ge H_n(A) \\ge 0\\]',
          plain: 'Nhờ biết các ký tự đi trước, độ bất định thực sự trên mỗi ký tự giảm xuống mạnh: trong tiếng Việt \\(H_1 = 4{,}517\\text{ bit} > H_2 = 3{,}22\\text{ bit}\\).',
          conditions: 'Đối với nguồn Markov thuần nhất bậc 1 (chỉ phụ thuộc tin liền trước), trạng thái dừng thỏa \\(H_\\infty(A) = H_2(A) = H(A_2 \\mid A_1)\\).'
        },
        {
          term: 'Hệ số nén \\(\\mu_1\\), Độ dư \\(D_n\\) & Khả năng phát tin \\(H\'(A)\\)',
          symbol: '\\(\\mu_1,\\; D_n,\\; H\'(A)\\)',
          formal:
            '• Hệ số nén (hệ số sử dụng thống kê): \\[\\mu_1 = \\frac{H(A)}{H_{\\max}(A)} = \\frac{H(A)}{\\log_m s} \\in [0, 1]\\]\n• Độ dư tương đối bậc \\(n\\): \\[D_n = 1 - \\frac{H_n(A)}{\\log_m s}\\] (với nguồn không nhớ \\(D_1 = 1 - \\mu_1\\)).\n• Tốc độ phát dấu: \\(V_n = \\frac{1}{\\tau_{\\text{tb}}}\\) [Baud], Khả năng (tốc độ) phát tin của nguồn: \\[H\'(A) = V_n \\cdot H(A) = \\frac{H(A)}{\\tau_{\\text{tb}}} \\quad [\\text{bit/s}]\\]',
          plain: '\\(\\mu_1\\) và \\(D_n\\) là đại lượng KHÔNG THỨ NGUYÊN nên giá trị phần trăm giống hệt nhau dù tính bằng Bit, Nat hay Hart.',
          conditions: 'Nếu nguồn sinh có nhớ bậc \\(n\\), độ dư \\(D_n\\) phản ánh phần thông tin thừa có thể nén được bằng mã hóa khối.'
        }
      ],
      comparisons: [
        {
          title: 'Phân biệt \\(H_1(A)\\) và \\(I(A)\\) — Bẫy lý thuyết kinh điển KMA',
          leftLabel: 'Entropy \\(H_1(A)\\) — Tiên nghiệm',
          leftDesc:
            'Biểu thị độ bất định trung bình về mỗi tin của nguồn TRƯỚC KHI nhận tin (trạng thái chưa biết tin nào xuất hiện).',
          rightLabel: 'Lượng thông tin trung bình \\(I(A)\\) — Hậu nghiệm',
          rightDesc:
            'Cùng công thức tính khi truyền không nhiễu, nhưng biểu thị hiểu biết HẬU NGHIỆM trung bình đạt được SAU KHI nhận tin (khi độ bất định đã bị thủ tiêu).',
          contrastExample: 'Giữa kỳ 2024 L06 hỏi trực tiếp định nghĩa tách biệt I(X) (hậu nghiệm) với H(X) (tiên nghiệm).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Quy trình chuẩn tính Lượng thông tin Biến cố Phức hợp & Entropy Nguồn',
        paragraphs: [
          'Lỗi hay gặp nhất trong phòng thi ở Chương 2 là bấm nhầm cơ số log (đề hỏi Nat hoặc Hart nhưng bấm \\(\\log_2\\)) hoặc quên dùng Công thức Xác suất Đầy đủ khi sự kiện xuất phát từ nhiều nguồn/nhà máy khác nhau (như Đề mẫu 801 Câu 25).',
          'Khi gặp bài toán có các xác suất dạng phân số lũy thừa của \\(1/2\\), mẹo tối ưu nhất là tính \\(H(A)\\) bằng Bit trước để được số hữu tỷ đẹp, rồi chỉ nhân 1 lần với \\(\\ln 2 \\approx 0{,}693147\\) (sang Nat) hoặc \\(\\lg 2 \\approx 0{,}301030\\) (sang Hart).'
        ],
        algorithmSpec: {
          input: 'Nguồn rời rạc \\(A = \\{a_i, p(a_i)\\}\\) và đơn vị yêu cầu (Bit / Nat / Hart)',
          output: '\\(H(A)\\), \\(H_{\\max}\\), hệ số nén \\(\\mu_1\\) (%) và độ dư \\(D_n\\) (%)',
          steps: [
            'Bước 1: Kiểm tra \\(\\sum p(a_i) = 1\\) (nếu khuyết 1 tin cuối, lấy \\(1 - \\sum p_{\\text{đã biết}}\\)).',
            'Bước 2: Xác định đơn vị đầu ra: Bit (\\(\\log_2\\)), Nat (\\(\\ln\\)), Hart (\\(\\lg = \\log_{10}\\)).',
            'Bước 3: Nhóm các tin có cùng xác suất: \\(k\\) tin cùng xác suất \\(p\\) đóng góp \\(-k\\cdot p \\log p\\).',
            'Bước 4: Tính \\(H_{\\max} = \\log s\\) cùng đơn vị, suy ra \\(\\mu_1 = H(A)/H_{\\max}\\) và \\(D_1 = 1 - \\mu_1\\).'
          ],
          dryRun: {
            setup: 'Đề mẫu 801 Câu 18: \\(p = (1/4, 1/4, 1/4, 1/8, 1/16, 1/32, 1/32)\\), \\(s = 7\\) tin.',
            traceSteps: [
              'Kiểm tra tổng: \\(\\frac{3}{4} + \\frac{1}{8} + \\frac{1}{16} + \\frac{2}{32} = 1\\).',
              'Tính \\(H(A)\\) theo Bit: \\(3 \\cdot \\frac{1}{4}(2) + \\frac{1}{8}(3) + \\frac{1}{16}(4) + 2 \\cdot \\frac{1}{32}(5) = 1{,}5 + 0{,}375 + 0{,}25 + 0{,}3125 = 2{,}4375\\text{ Bit}\\).',
              'Tính \\(H_{\\max} = \\log_2 7 \\approx 2{,}807355\\text{ Bit}\\).',
              'Hệ số nén: \\(\\mu_1 = \\frac{2{,}4375}{2{,}807355} \\approx 0{,}868255 \\approx 86{,}83\\%\\).'
            ],
            result: '\\(\\mu_1 = 86{,}83\\%\\) (Đáp án C trong Đề mẫu 801 Câu 18).'
          }
        },
        edgeCases: [
          'Rút bài từ bộ 52 lá: "quân Ách" (4 lá Ách) có \\(p = 4/52 = 1/13\\); "quân Bích" (13 lá Bích) có \\(p = 13/52 = 1/4\\); "quân Ách Bích" (1 lá duy nhất) có \\(p = 1/52\\).',
          'Với nguồn Markov bậc 1 (biết ma trận chuyển \\(p(a_j \\mid a_i)\\) và phân bố dừng \\(p(a_i)\\)): \\(H_2(A) = -\\sum_i p(a_i) \\sum_j p(a_j \\mid a_i) \\log_2 p(a_j \\mid a_i) \\le H_1(A)\\).'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Ví dụ tính Entropy nguồn Markov \\(H_2(A)\\) và độ dư \\(D_2\\)',
        definition:
          'Xét nguồn nhị phân có nhớ \\(A = \\{0, 1\\}\\) với phân bố dừng \\(p(0)=p(1)=0{,}5\\) nhưng có tính hàm ý mạnh: sau `0` ra `0` với xác suất \\(0{,}8\\) (ra `1` là \\(0{,}2\\)); sau `1` ra `1` với xác suất \\(0{,}8\\) (ra `0` là \\(0{,}2\\)). Khi xét từng tin riêng lẻ, \\(H_1(A) = H_2(0{,}5) = 1\\text{ bit/tin}\\) nên tưởng như không còn độ dư (\\(D_1 = 0\\)).',
        workedExample:
          'Tuy nhiên khi xét đến trí nhớ 1 bước: \\(H_2(A) = 0{,}5 \\cdot H_2(0{,}8) + 0{,}5 \\cdot H_2(0{,}8) = -(0{,}8\\log_2 0{,}8 + 0{,}2\\log_2 0{,}2) \\approx 0{,}7219\\text{ bit/tin}\\). Nhờ vậy độ dư bậc 2 là \\(D_2 = 1 - 0{,}7219/1 = 27{,}81\\%\\) — giải thích tại sao mã hóa chuỗi dài (RLC, Lempel–Ziv) nén được ngay cả nguồn có \\(p(0)=p(1)=0{,}5\\)!'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Lượng thông tin biến cố tổng hợp (Đề mẫu 801 Câu 25 & Giữa kỳ L02)',
        level: 'Cơ bản',
        problem: 'Một hộp linh kiện chứa các IC cùng loại: 50% do Trung Quốc sản xuất (tỷ lệ hỏng 4%), 20% do Nhật Bản (hỏng 5%), 30% do Mỹ (hỏng 2%). Lấy ngẫu nhiên 1 IC, tìm lượng thông tin của biến cố "lấy phải IC hỏng" theo đơn vị [Nat].',
        analysis: 'Tính xác suất tổng hợp \\(P(H)\\) theo công thức xác suất đầy đủ qua 3 phân xưởng, rồi lấy \\(I(H) = -\\ln P(H)\\) cho đơn vị Nat.',
        steps: [
          'Đặt \\(A_1, A_2, A_3\\) là các biến cố IC của TQ (\\(0{,}5\\)), Nhật (\\(0{,}2\\)), Mỹ (\\(0{,}3\\)).',
          'Áp dụng xác suất đầy đủ: \\[P(H) = P(A_1)P(H\\mid A_1) + P(A_2)P(H\\mid A_2) + P(A_3)P(H\\mid A_3)\\]',
          'Thay số: \\(P(H) = 0{,}5\\times 0{,}04 + 0{,}2\\times 0{,}05 + 0{,}3\\times 0{,}02 = 0{,}02 + 0{,}01 + 0{,}006 = 0{,}036\\).',
          'Đơn vị Nat: \\(I(H) = -\\ln(0{,}036) \\approx 3{,}3242\\text{ [Nat]}\\).'
        ],
        result: '\\(I(H) \\approx 3{,}3242\\text{ Nat}\\).',
        verification: 'Kiểm chứng JS: `-Math.log(0.036) === 3.32423634`.',
        commonMistakes: [
          'Cộng thẳng 4% + 5% + 2% mà không nhân trọng số sản lượng.',
          'Dùng nhầm \\(\\log_2(0{,}036) \\approx -4{,}796\\) Bit hoặc \\(\\lg(0{,}036) \\approx -1{,}444\\) Hart.'
        ]
      },
      {
        title: 'Ví dụ 2: Tính Entropy nguồn 8 tin theo đơn vị Hart (Đề mẫu 801 Câu 13)',
        level: 'Tiêu chuẩn',
        problem: 'Cho nguồn rời rạc \\(A\\) có phân bố \\(p = (1/4, 1/4, 1/4, 1/8, 1/16, 1/32, 1/64, 1/64)\\). Tìm Entropy \\(H(A)\\) theo [Hart].',
        analysis: 'Tính \\(H_{\\text{bit}}\\) chính xác theo lũy thừa của 2, rồi nhân hệ số \\(\\log_{10} 2\\) để đổi sang Hart.',
        steps: [
          'Tổng xác suất: \\(3/4 + 1/8 + 1/16 + 1/32 + 2/64 = 1\\).',
          'Theo Bit: \\[H_{\\text{bit}} = 3\\cdot\\frac{1}{4}(2) + \\frac{1}{8}(3) + \\frac{1}{16}(4) + \\frac{1}{32}(5) + 2\\cdot\\frac{1}{64}(6) = 2{,}46875\\text{ Bit}\\]',
          'Đổi sang Hart: \\(H_{\\text{hart}} = 2{,}46875 \\times \\log_{10} 2 \\approx 0{,}7432\\text{ [Hart]}\\).'
        ],
        result: '\\(H(A) \\approx 0{,}7432\\text{ Hart}\\).',
        verification: 'Kiểm chứng bằng `math-solver.js`: `entropy1D([0.25,0.25,0.25,0.125,0.0625,1/32,1/64,1/64], "hart").H = 0.7431678`.',
        commonMistakes: [
          'Bỏ sót 1 trong 3 tin 1/4 hoặc quên nhân hệ số 2 ở nhóm 1/64.'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Bit, Nat và Hart là ba đại lượng có tính chất vật lý khác nhau.',
          reality: 'Chúng chỉ khác cơ số logarit (\\(2, e, 10\\)), liên hệ tuyến tính qua hằng số cố định. Mọi tỷ số không thứ nguyên như \\(\\mu_1, D_n\\) hoàn toàn bất biến theo đơn vị.',
          why: 'Thường quên rằng công thức đổi cơ số \\(\\log_b x = \\frac{\\log_a x}{\\log_a b}\\) rút gọn mất hệ số khi lập tỷ số.'
        }
      ],
      examTraps: [
        {
          trap: 'Đề mẫu 801 Câu 31 ("Khi nói đến nguồn rời rạc, ta nghĩ ngay về Entropy").',
          howToAvoid: 'Ghi nhớ \\(H_1(A)\\) cho biết: (1) độ bất định trung bình tiên nghiệm, (2) tính thống kê của nguồn, (3) lượng thông tin trung bình chứa trong nguồn.'
        },
        {
          trap: 'Nhầm lẫn quân bài cụ thể (Ách Bích \\(1/52\\)) với cả hạng bài (quân Ách \\(4/52\\)) hay cả chất (quân Bích \\(13/52\\)).',
          howToAvoid: 'Đọc thật kỹ đề chỉ định tên lá cụ thể hay chỉ nêu hạng/chất.'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-02-a',
          kind: 'conceptual',
          prompt: 'Vì sao nguồn có \\(s\\) tin đồng xác suất \\(p(a_i) = 1/s\\) cho Entropy cực đại \\(\\log s\\)?',
          hint: 'Liên hệ khái niệm độ bất định tiên nghiệm.',
          modelAnswer: 'Khi mọi tin có khả năng xảy ra như nhau, không có tin nào trội để đoán trước, tức độ bất định đạt tối đa đúng bằng \\(\\log s\\).'
        },
        {
          id: 'sc-cslttt-02-b',
          kind: 'application',
          prompt: 'Cho nguồn 4 tin \\(p = (1/2, 1/4, 1/8, 1/8)\\). Tính \\(H(A)\\) [Bit], \\(\\mu_1\\) (%) và \\(D_1\\) (%).',
          hint: '\\(H_{\\max} = \\log_2 4 = 2\\) Bit.',
          modelAnswer: '\\(H(A) = 0{,}5(1)+0{,}25(2)+2(0{,}125)(3) = 1{,}75\\) Bit; \\(\\mu_1 = 1{,}75/2 = 87{,}5\\%\\); \\(D_1 = 12{,}5\\%\\).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        '\\(I(x_i) = -\\log_m p(x_i)\\); \\(1\\text{ Nat} \\approx 1{,}4427\\text{ Bit}\\); \\(1\\text{ Hart} \\approx 3{,}3219\\text{ Bit}\\).',
        '\\(H_1(A) = -\\sum p(a_i)\\log p(a_i) \\in [0, \\log s]\\); \\(\\mu_1 = H(A)/\\log s\\); \\(D_n = 1 - H_n(A)/\\log s\\).',
        'Nguồn có nhớ: \\(H_n(A) \\le \\dots \\le H_2(A) \\le H_1(A)\\); \\(H_1(A)\\) là tiên nghiệm còn \\(I(A)\\) là hậu nghiệm.'
      ],
      connectionToNext: 'Bài 3 đưa nguồn rời rạc đi qua kênh có nhiễu (DMC/BSC) để tính tổn hao \\(H(A\\mid B)\\), thông tin tương hỗ \\(I(A;B)\\) và thông lượng kênh \\(C, C\'\\).',
      practiceRecommendation: 'Sử dụng Công cụ Kiểm chứng BSC/Entropy để đối chiếu nhanh phép đổi Bit ↔ Nat ↔ Hart.'
    },
    assessment: {
      relatedCloCodes: ['LO-1.2', 'LO-1.3'],
      practiceFocus: 'Tiên đề thông tin, I(x), H₁(A), Hₙ(A), μ₁, Dₙ theo Bit/Nat/Hart.',
      sources: [
        { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 1–19' },
        { documentId: 'src-0004', location: 'Câu hỏi lý thuyết CSLTTT.docx · Câu 4, 10' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 13, 18, 25, 31' }
      ]
    }
  },

  'lu-cslttt-03': {
    unitId: 'lu-cslttt-03',
    chapterId: 'C2',
    chapterTitle: 'Chương 2 — Cơ sở Lý thuyết Thông tin Thống kê',
    title: 'Bài 3: Kênh Rời rạc có Nhiễu (DMC/BSC), Bayes, Thông tin Tương hỗ & Thông lượng Kênh',
    subtitle: 'Tính p(bⱼ), p(aᵢ|bⱼ), I(aᵢ/bⱼ), I(aᵢ;bⱼ), H(A/bⱼ), H(A/B), H(B/A), I(A;B), hai trạng thái cực đoan của kênh, tốc độ V_A, V_k và thông lượng C, C\'',
    estimatedMinutes: 35,
    priorityTier: 'core',
    learningObjectives: {
      conceptual: [
        'Hiểu rõ mô hình kênh rời rạc không nhớ (DMC) và Kênh Nhị phân Đối xứng (BSC), cùng hai trạng thái cực đoan: kênh không nhiễu vs kênh đứt/độc lập.',
        'Phân biệt chính xác \\(I(a_i / b_j)\\) (tự tin có điều kiện / tổn hao từng cặp) với \\(I(a_i; b_j)\\) (thông tin tương hỗ từng cặp), và \\(H(A\\mid B)\\) (tổn hao) với \\(H(B\\mid A)\\) (nhiễu đầu ra).',
        'Phân biệt tốc độ phát tin nguồn \\(V_A\\) [bit/s], tốc độ truyền tin kênh \\(V_k = I(A;B)/\\tau\\), dung lượng theo dấu \\(C_s\\) [bit/dấu] và thông lượng thời gian \\(C\'\\) [bit/s] trong Định lý Shannon II.'
      ],
      applied: [
        'Giải trọn vẹn mọi bài toán BSC chỉ với hai tham số \\(p(a_1)\\) và \\(p_{\\text{đúng}} = 1 - p_{\\text{sai}}\\) bằng quy trình Bayes 5 bước.',
        'Tính dung lượng \\(C_s = 1 - H_2(p_{\\text{đ}})\\) và thông lượng \\(C\' = r_k \\cdot C_s\\) cho BSC và phân tích kênh xóa nhị phân BEC.'
      ]
    },
    learningContext: {
      problemSolved:
        'Khi đường truyền có nhiễu, việc thu được ký hiệu \\(b_j\\) không còn khẳng định chắc chắn nguồn đã phát \\(a_i\\). Cần định lượng thông tin bị thất thoát, thông tin thực sự qua kênh và giới hạn truyền tin cậy.',
      whyLearnIt:
        'Đây là dạng bài có TẦN SUẤT CAO NHẤT trong ngân hàng đề KMA (5–8 câu trong mỗi đề 40 câu: Đề mẫu 801 Câu 2, 5, 12, 15, 16, 19, 21, 23, 26; KTHP 2021–2022; GK 2024). Nhầm chiều Bayes là mất cả cụm câu.',
      placeInCourse: 'Chương 2 · Trung tâm tính toán xác suất–entropy của môn học.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-02',
          concept: 'Lượng thông tin riêng I(x) và Entropy H₁(A)',
          recap: 'Biết cách tính −∑p·log p theo đúng đơn vị Bit/Nat/Hart trước khi đưa thêm xác suất chuyển kênh.'
        }
      ]
    },
    intuition: {
      title: 'Hai vòng tròn chồng lấn — Sơ đồ Venn của Information Theory',
      everydayScenario:
        'Hãy hình dung toàn bộ thông tin nguồn phát sinh ra là vòng tròn \\(H(A)\\), toàn bộ thông tin thu được là vòng tròn \\(H(B)\\). Vì có nhiễu, phần thông tin bị thất lạc trên đường đi là \\(H(A\\mid B)\\) ("tổn hao"), còn rác do nhiễu tự đẻ ra ở đầu thu là \\(H(B\\mid A)\\). Phần giao nhau giữa hai vòng tròn chính là lượng thông tin thực sự truyền qua kênh: \\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\).',
      coreInsight:
        'Đề thi luôn cho xác suất XUÔI của kênh \\(p(b_j \\mid a_i)\\) (cho biết xác suất thu đúng/sai khi phát \\(a_i\\)), nhưng các đại lượng tổn hao \\(I(a_i / b_j)\\) và \\(H(A\\mid B)\\) lại cần xác suất NGƯỢC \\(p(a_i \\mid b_j)\\). Cây cầu duy nhất nối từ xuôi sang ngược là Định lý Bayes!',
      bridgeToFormal:
        'Dưới đây là toàn bộ hệ thống công thức kênh rời rạc, hai cực đoan kênh và quy trình 5 bước giải chuẩn mọi câu hỏi BSC/DMC.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Kênh DMC đồng nhất, không nhớ & Kênh BSC',
          symbol: '\\(p(b_j \\mid a_i)\\)',
          formal:
            '• Kênh đồng nhất: xác suất chuyển \\(p(b_j \\mid a_i)\\) KHÔNG phụ thuộc thời điểm chọn gốc thời gian.\n• Kênh không nhớ: \\(p(b_j \\mid a_i)\\) KHÔNG phụ thuộc các tin phát ở thời điểm trước đó.\n• Kênh Nhị phân Đối xứng (BSC): \\(s = t = 2\\), với \\(p(b_1 \\mid a_1) = p(b_2 \\mid a_2) = p_{\\text{đ}}\\) và \\(p(b_2 \\mid a_1) = p(b_1 \\mid a_2) = p_s = 1 - p_{\\text{đ}}\\).',
          plain: 'Không nhớ nghĩa là nhiễu trên bit hiện tại không bị ảnh hưởng bởi các bit trước; đối xứng nghĩa là sai \\(0\\to 1\\) và sai \\(1\\to 0\\) có xác suất bằng nhau.',
          conditions: 'Đề mẫu 801 Câu 15 hỏi định nghĩa kênh không nhớ.'
        },
        {
          term: 'Lượng tin có điều kiện \\(I(a_i/b_j)\\) vs Lượng tin tương hỗ cặp \\(I(a_i;b_j)\\)',
          symbol: '\\(I(a_i/b_j)\\) vs \\(I(a_i;b_j)\\)',
          formal:
            '• Lượng thông tin có điều kiện (tổn hao trên cặp \\((a_i, b_j)\\)): \\[I(a_i / b_j) = -\\log_m p(a_i \\mid b_j) \\ge 0\\]\n• Lượng thông tin tương hỗ từng cặp: \\[I(a_i; b_j) = I(a_i) - I(a_i / b_j) = \\log_m \\frac{p(a_i \\mid b_j)}{p(a_i)} = \\log_m \\frac{p(b_j \\mid a_i)}{p(b_j)}\\]',
          plain: '\\(I(a_i/b_j) \\ge 0\\) luôn không âm; còn \\(I(a_i;b_j)\\) có thể âm nếu nhận được \\(b_j\\) khiến ta nghi ngờ \\(a_i\\) ít khả năng hơn lúc đầu.',
          conditions: 'LƯU Ý ĐỀ CŨ: KTHP 2021–2022 Câu 25, 29, 30 dùng chữ "tương hỗ" nhưng hỏi ký hiệu \\(I(a_1/b_1)\\) và đáp án số là \\(-\\log p(a_1\\mid b_1)\\). Đề mẫu 801 đã chuẩn hóa thành "có điều kiện".'
        },
        {
          term: 'Entropy có điều kiện \\(H(A\\mid b_j),\\; H(A\\mid B),\\; H(B\\mid A)\\)',
          symbol: '\\(H(A\\mid B),\\; H(B\\mid A)\\)',
          formal:
            '• Khi thu cụ thể \\(b_j\\): \\[H(A \\mid b_j) = -\\sum_{i=1}^s p(a_i \\mid b_j) \\log_m p(a_i \\mid b_j)\\]\n• Tổn hao trung bình qua kênh: \\[H(A \\mid B) = \\sum_{j=1}^t p(b_j) H(A \\mid b_j) = -\\sum_{i,j} p(a_i b_j) \\log_m p(a_i \\mid b_j)\\]\n• Nhiễu đầu ra (equivocation đầu thu): \\[H(B \\mid A) = -\\sum_{i,j} p(a_i b_j) \\log_m p(b_j \\mid a_i)\\]\nĐặc biệt trên kênh BSC: \\[H(B \\mid A) = -p_{\\text{đ}} \\log_m p_{\\text{đ}} - p_s \\log_m p_s = H_2(p_{\\text{đ}})\\] (KHÔNG phụ thuộc \\(p(a_1)\\)!).',
          plain: 'Trên BSC, \\(H(B\\mid A)\\) chỉ phụ thuộc xác suất thu đúng \\(p_{\\text{đ}}\\), trong khi \\(H(A\\mid B)\\) phụ thuộc cả \\(p(a_1)\\) lẫn \\(p_{\\text{đ}}\\).',
          conditions: '\\(0 \\le H(A\\mid B) \\le H(A)\\) và \\(0 \\le H(B\\mid A) \\le H(B)\\).'
        },
        {
          term: 'Tốc độ \\(V_A, V_k\\), Thông lượng theo dấu \\(C_s\\) & Thông lượng thời gian \\(C\'\\)',
          symbol: '\\(I(A;B),\\; C_s,\\; C\'\\)',
          formal:
            '• Lượng thông tin tương hỗ trung bình trên 1 dấu: \\[I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(AB) \\ge 0\\]\n• Nếu kênh truyền tốc độ \\(r_k = 1/\\tau\\) [dấu/s]: tốc độ truyền tin thực tế \\(V_k = r_k \\cdot I(A;B)\\) [bit/s].\n• Dung lượng trên 1 dấu: \\[C_s = \\max_{p(A)} I(A;B) \\quad [\\text{bit/dấu}]\\] Với BSC: \\[C_s = 1 - H_2(p_{\\text{đ}})\\] (đạt khi \\(p(a_1)=p(a_2)=0{,}5\\)).\n• Thông lượng kênh theo thời gian (KMA ký hiệu \\(C\'\\)): \\[C\' = r_k \\cdot C_s = V_{\\text{dấu}} \\cdot \\max_{p(A)} I(A;B) \\quad [\\text{bit/s}]\\]',
          plain: 'Đừng nhầm \\(C_s\\) [bit/dấu] với \\(C\'\\) [bit/s]! Định lý Shannon II khẳng định truyền tin tin cậy tồn tại miễn \\(H\'(A) < C\'\\).',
          conditions: 'Với độ rộng dấu \\(\\tau\\), tốc độ dấu là \\(V_{\\text{dấu}} = 1/\\tau\\) [Baud]; khi \\(V_{\\text{dấu}} = 1\\) mới có \\(C\' = C_s\\).'
        }
      ],
      comparisons: [
        {
          title: 'Hai trạng thái cực đoan của kênh rời rạc (Mục 2.3.2 Slide Chương 2)',
          leftLabel: 'Kênh không nhiễu (Lý tưởng, \\(A \\equiv B\\))',
          leftDesc:
            '• Ma trận chuyển đường chéo \\(p(b_k \\mid a_k) = 1 \\Rightarrow p(a_k \\mid b_k) = 1\\).\n• \\(H(A\\mid B) = 0\\) và \\(H(B\\mid A) = 0\\).\n• \\(I(A;B) = H(A) = H(B)\\); \\(C_s = \\log_2 s\\).',
          rightLabel: 'Kênh đứt hoàn toàn (Độc lập, nhiễu cực đại)',
          rightDesc:
            '• Đầu ra không phụ thuộc đầu vào: \\(p(a_i b_j) = p(a_i)p(b_j) \\Rightarrow p(a_i \\mid b_j) = p(a_i)\\).\n• \\(H(A\\mid B) = H(A)\\) (mất sạch thông tin!).\n• \\(I(A;B) = 0\\); \\(C_s = 0,\\; C\' = 0\\).',
          contrastExample: 'Đề mẫu 801 Câu 12: Trong \\(I(a;b) = I(a) - I(a/b)\\), \\(I(a/b)\\) chính là lượng thông tin tổn hao do nhiễu.'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Thuật toán 5 bước giải trọn mọi bài toán Kênh BSC / DMC',
        paragraphs: [
          'Hầu hết sai sót khi giải bài BSC đến từ việc nhảy cóc không tính đủ \\(p(b_j)\\) và \\(p(a_i \\mid b_j)\\). Thực hiện đúng 5 bước sau giúp giải gọn mọi câu hỏi từ tính cặp đến tính thông lượng kênh.'
        ],
        algorithmSpec: {
          input: '\\(p(a_1)\\), xác suất thu đúng \\(p_{\\text{đ}}\\), tốc độ dấu \\(V_k\\) (nếu hỏi \\(C\'\\)) và đơn vị (Bit/Nat/Hart)',
          output: 'Toàn bộ thông số cặp và trung bình của kênh BSC',
          steps: [
            'Bước 1 (Xác suất đồng thời): \\(p(a_2) = 1 - p(a_1)\\), \\(p_s = 1 - p_{\\text{đ}}\\), suy ra \\(p(a_i b_j) = p(a_i)p(b_j \\mid a_i)\\).',
            'Bước 2 (Xác suất đầu ra): \\(p(b_1) = p(a_1)p_{\\text{đ}} + p(a_2)p_s\\), \\(p(b_2) = 1 - p(b_1)\\).',
            'Bước 3 (Bayes ngược): \\(p(a_1 \\mid b_1) = p(a_1 b_1)/p(b_1)\\), \\(p(a_2 \\mid b_1) = 1 - p(a_1 \\mid b_1)\\); tương tự cho \\(b_2\\).',
            'Bước 4 (Đại lượng cặp): \\(I(a_i/b_j) = -\\log p(a_i \\mid b_j)\\); \\(I(a_i;b_j) = \\log [p(a_i \\mid b_j)/p(a_i)]\\).',
            'Bước 5 (Đại lượng trung bình): \\(H(A\\mid b_j) = H_2(p(a_1 \\mid b_j))\\); \\(H(A\\mid B) = \\sum_j p(b_j)H(A\\mid b_j)\\); \\(H(B\\mid A) = H_2(p_{\\text{đ}})\\); \\(I(A;B) = H(A) - H(A\\mid B)\\); \\(C\' = V_k \\cdot [\\log 2 - H_2(p_{\\text{đ}})]\\).'
          ],
          dryRun: {
            setup: 'Đề mẫu 801 Câu 2: BSC có \\(p(a_1) = 1/4\\), \\(p_{\\text{đ}} = 7/8\\). Tính \\(I(a_2; b_2)\\) [Hart].',
            traceSteps: [
              'Bước 1: \\(p(a_2) = 3/4\\), \\(p_s = 1/8\\). \\(p(a_2 b_2) = \\frac{3}{4}\\cdot\\frac{7}{8} = \\frac{21}{32}\\); \\(p(a_1 b_2) = \\frac{1}{4}\\cdot\\frac{1}{8} = \\frac{1}{32}\\).',
              'Bước 2: \\(p(b_2) = \\frac{21+1}{32} = \\frac{11}{16}\\).',
              'Bước 3: \\(p(a_2 \\mid b_2) = \\frac{21/32}{22/32} = \\frac{21}{22}\\).',
              'Bước 4: \\[I(a_2; b_2) = \\lg \\frac{21/22}{3/4} = \\lg \\frac{14}{11} \\approx 0{,}104735\\text{ [Hart]}\\]'
            ],
            result: '\\(I(a_2; b_2) = 0{,}104735\\text{ Hart}\\) (khớp Đáp án D Đề mẫu 801 Câu 2).'
          }
        },
        edgeCases: [
          'Kiểm tra kỹ chỉ số đề bài: Đề mẫu 801 Câu 5 cho trước \\(p(a_2) = 5/8\\), tức \\(p(a_1) = 3/8\\)!',
          'Đọc kỹ đơn vị câu hỏi Thông lượng: [bit/dấu] là \\(C_s\\) hay [bit/s] là \\(C\' = V_k \\cdot C_s\\).'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Kênh xóa nhị phân BEC (Binary Erasure Channel) & Mở rộng Kênh đối xứng yếu',
        definition:
          'Ngoài BSC (bit lật \\(0\\leftrightarrow 1\\)), một mô hình kênh quan trọng khác là kênh xóa nhị phân BEC: đầu vào \\(\\{0, 1\\}\\), đầu ra \\(\\{0, 1, e\\}\\) (trong đó \\(e\\) là ký hiệu xóa — máy thu biết bit bị mất nhưng không biết gốc là 0 hay 1), với xác suất xóa \\(\\varepsilon\\). Mỗi bit truyền nguyên vẹn với xác suất \\(1 - \\varepsilon\\).',
        workedExample:
          'Với BEC xác suất xóa \\(\\varepsilon = 0{,}2\\): khi thu \\(e\\), bất định còn 1 bit (cần truyền lại hoặc sửa xóa); dung lượng kênh cực đại đạt ngay tại đầu vào đều: \\[C_{\\text{BEC}} = 1 - \\varepsilon = 0{,}8\\text{ bit/dấu}\\]'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tính \\(H(B\\mid A)\\) và lưu ý sai số làm tròn (Đề mẫu 801 Câu 5)',
        level: 'Cơ bản',
        problem: 'Cho kênh BSC có \\(p(a_2) = 5/8\\), xác suất thu đúng mỗi tin là \\(12/13\\). Tính \\(H(B\\mid A)\\) [Nat].',
        analysis: 'Trên BSC, mỗi hàng ma trận chuyển đều là \\(\\{12/13, 1/13\\}\\), nên \\(H(B\\mid A)\\) không phụ thuộc \\(p(a_2)\\)!',
        steps: [
          '\\(p_{\\text{đ}} = 12/13\\), \\(p_s = 1/13\\).',
          'Công thức chuẩn: \\[H(B\\mid A) = -\\frac{12}{13}\\ln\\frac{12}{13} - \\frac{1}{13}\\ln\\frac{1}{13} \\approx 0{,}27119\\text{ [Nat]}\\]',
          'Nếu làm tròn trung gian 4 chữ số (\\(0{,}9231\\) và \\(0{,}0769\\)): cho \\(0{,}27112\\text{ [Nat]}\\).'
        ],
        result: '\\(H(B\\mid A) \\approx 0{,}27119\\text{ Nat}\\) (Đáp án D trong Đề mẫu 801 Câu 5).',
        verification: 'Kiểm chứng `math-solver.js`: `solveBSC(3/8, 12/13, "nat").H_B_given_A === 0.2711906`.',
        commonMistakes: [
          'Tính dài dòng qua Bayes dẫn đến sai số lớn hoặc bấm nhầm log cơ số 2 thay vì \\(\\ln\\).'
        ]
      },
      {
        title: 'Ví dụ 2: Tính \\(H(A\\mid b_1)\\) và Thông lượng kênh \\(C\'\\) (Đề mẫu 801 Câu 23 & KTHP Câu 7)',
        level: 'Tiêu chuẩn',
        problem: 'Cho BSC có \\(p(a_1) = 1/3\\), xác suất thu đúng \\(p_{\\text{đ}} = 5/6\\). (a) Tìm \\(H(A\\mid b_1)\\) [Bit]. (b) Nếu tốc độ truyền \\(V_k = 2{,}048\\text{ Mbps}\\) với \\(p_{\\text{đ}} = 15/16\\), tìm \\(C\'\\) [Mbps].',
        analysis: 'Câu (a) tính hậu nghiệm tại \\(b_1\\); câu (b) dùng cực đại của \\(I(A;B)\\) (không phụ thuộc \\(p(a_1)\\)).',
        steps: [
          '(a) \\(p(b_1) = \\frac{1}{3}\\cdot\\frac{5}{6} + \\frac{2}{3}\\cdot\\frac{1}{6} = \\frac{7}{18}\\).',
          '\\(p(a_1 \\mid b_1) = \\frac{5/18}{7/18} = \\frac{5}{7}\\), \\(p(a_2 \\mid b_1) = \\frac{2}{7}\\).',
          '\\[H(A \\mid b_1) = -\\frac{5}{7}\\log_2\\frac{5}{7} - \\frac{2}{7}\\log_2\\frac{2}{7} \\approx 0{,}86312\\text{ [Bit]}\\]',
          '(b) \\(C_s = 1 - H_2(15/16) = 1 - 0{,}33729 = 0{,}66271\\text{ bit/dấu}\\).',
          '\\[C\' = V_k \\cdot C_s = 2{,}048 \\times 0{,}66271 \\approx 1{,}3572\\text{ [Mbps]}\\]'
        ],
        result: '(a) \\(0{,}8631\\text{ Bit}\\); (b) \\(C\' \\approx 1{,}357\\text{ Mbps}\\).',
        verification: 'Khớp Đáp án C Đề mẫu 801 Câu 23 và Đáp án A KTHP 2021–2022 Câu 7.',
        commonMistakes: [
          'Quên nhân với \\(V_k\\) hoặc dùng \\(I(A;B)\\) tại \\(p(a_1)=1/3\\) thay vì cực đại \\(C_s\\).'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: '\\(H(A\\mid B)\\) và \\(H(B\\mid A)\\) luôn bằng nhau trên mọi kênh.',
          reality: 'Vì \\(H(A) - H(A\\mid B) = H(B) - H(B\\mid A)\\), hai đại lượng này chỉ bằng nhau khi \\(H(A) = H(B)\\) (chẳng hạn BSC có đầu vào đều \\(p(a_1) = 0{,}5\\)). Khi \\(p(a_1) \\ne 0{,}5\\), chúng khác nhau!',
          why: 'Nhiều bài tập đơn giản cho \\(p(a_1) = 0{,}5\\) tạo thói quen ngộ nhận hai giá trị trùng nhau.'
        }
      ],
      examTraps: [
        {
          trap: 'Đề cũ KTHP 2021–2022 (Câu 25, 29, 30) ghi nhầm chữ "tương hỗ" cho công thức \\(I(a_i/b_j) = -\\log p(a_i\\mid b_j)\\).',
          howToAvoid: 'Dấu "/" luôn chỉ có điều kiện \\(I(a_i/b_j) = -\\log p(a_i\\mid b_j)\\), còn viết liền \\(I(a_i b_j)\\) hoặc \\(I(a_i;b_j)\\) mới là tương hỗ \\(\\log [p(a_i\\mid b_j)/p(a_i)]\\).'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-03-a',
          kind: 'conceptual',
          prompt: 'Tại sao thông lượng \\(C\'\\) của kênh BSC chỉ phụ thuộc \\(p_{\\text{đ}}\\) và \\(V_k\\), không phụ thuộc phân bố nguồn \\(p(a_1)\\)?',
          hint: 'Xem định nghĩa \\(C\' = V_k \\cdot \\max_{p(A)} I(A;B)\\).',
          modelAnswer: 'Thông lượng kênh là cực đại hóa \\(I(A;B)\\) theo mọi phân bố đầu vào có thể có. Với BSC, cực đại luôn đạt tại phân bố đều \\(p(a_1) = p(a_2) = 0{,}5\\), cho \\(C_s = 1 - H_2(p_{\\text{đ}})\\).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        '\\(I(A;B) = H(A) - H(A\\mid B) = H(B) - H(B\\mid A) = H(A) + H(B) - H(AB) \\ge 0\\).',
        'BSC: \\(H(B\\mid A) = H_2(p_{\\text{đ}})\\) độc lập với \\(p(a_1)\\); \\(C_s = 1 - H_2(p_{\\text{đ}})\\) [bit/dấu]; \\(C\' = V_k \\cdot C_s\\) [bit/s].',
        'Kênh không nhiễu: \\(H(A\\mid B)=0,\\, I(A;B)=H(A)\\); Kênh đứt: \\(H(A\\mid B)=H(A),\\, I(A;B)=0\\).'
      ],
      connectionToNext: 'Bài 4 mở rộng Entropy và Thông lượng từ kênh rời rạc sang nguồn và kênh liên tục (Định lý Shannon–Hartley).',
      practiceRecommendation: 'Thử thay đổi \\(p(a_1)\\) và \\(p_{\\text{đ}}\\) trên Máy tính BSC để quan sát \\(H(B\\mid A)\\) đứng yên trong khi \\(H(A\\mid B)\\) thay đổi.'
    },
    assessment: {
      relatedCloCodes: ['LO-1.3', 'LO-1.4'],
      practiceFocus: 'Kênh BSC/DMC, Bayes ngược, thông tin tương hỗ, tốc độ kênh và thông lượng C\'.',
      sources: [
        { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 20–47' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 2, 5, 12, 15, 16, 19, 21, 23, 26' },
        { documentId: 'src-0007', location: 'giai-bt-on-tap-lttt...pdf · Bài 3–5, 11–13' }
      ]
    }
  },

  'lu-cslttt-04': {
    unitId: 'lu-cslttt-04',
    chapterId: 'C2',
    chapterTitle: 'Chương 2 — Cơ sở Lý thuyết Thông tin Thống kê',
    title: 'Bài 4: Nguồn & Kênh Liên tục, Rời rạc hóa & Định lý Shannon–Hartley',
    subtitle: 'Entropy vi phân h(X), phân biệt với H(A), lấy mẫu Nyquist–Kotelnikov và giới hạn dung lượng kênh AWGN C = F·log₂(1 + P_s/P_n)',
    estimatedMinutes: 25,
    priorityTier: 'supporting',
    learningObjectives: {
      conceptual: [
        'Hiểu khái niệm nguồn tin liên tục, hàm mật độ xác suất \\(W(x)\\) và công thức Entropy vi phân \\(h(X) = -\\int_{-\\infty}^{\\infty} W(x)\\log_2 W(x)\\,dx\\).',
        'Giải thích được lý do \\(h(X)\\) có thể âm nhưng lượng thông tin tương hỗ \\(I(X;Y) = h(X) - h(X\\mid Y) \\ge 0\\) luôn không âm.',
        'Hiểu trực giác hình cầu không gian tín hiệu \\(N = 2FT\\) dẫn đến Định lý Shannon–Hartley \\(C = F\\log_2(1 + P_s/P_n)\\) và giới hạn Shannon \\(E_b/N_0 \\ge -1{,}59\\text{ dB}\\).'
      ],
      applied: [
        'Tính Entropy vi phân của phân phối đều và phân phối chuẩn \\(\\mathcal{N}(0, \\sigma^2)\\).',
        'Tính dung lượng kênh Shannon–Hartley khi biết băng thông \\(F\\) và tỷ số \\(\\text{SNR}\\) theo tuyến tính hoặc dB.'
      ]
    },
    learningContext: {
      problemSolved:
        'Kết nối lý thuyết thông tin rời rạc với tín hiệu vật lý liên tục trong tự nhiên (thoại, ảnh, kênh vô tuyến băng rộng \\(F\\) chịu tạp âm Gauss trắng \\(P_n = N_0 F\\)).',
      whyLearnIt:
        'Củng cố câu hỏi định nghĩa nguồn liên tục (Đề mẫu 801 Câu 30), bài toán lượng tử hóa/lấy mẫu và nền tảng dẫn vào Chương 4 (Chuỗi Kotelnikov & Hình học tín hiệu).',
      placeInCourse: 'Chương 2 (Mở rộng miền liên tục) · Cầu nối sang Chương 4.',
      prerequisites: [
        {
          unitId: 'lu-cslttt-02',
          concept: 'Entropy H₁(A)',
          recap: 'Chuyển tổng hữu hạn −∑p log p thành tích phân mật độ xác suất −∫ W(x) log W(x) dx.'
        },
        {
          unitId: 'lu-cslttt-03',
          concept: 'Thông lượng kênh C\' = Vₖ·C',
          recap: 'Mỗi giây truyền 2F mẫu độc lập theo định lý lấy mẫu cho ra hệ số băng thông F trong công thức Shannon–Hartley.'
        }
      ]
    },
    intuition: {
      title: 'Băng thông F và Tỷ số Tín hiệu/Nhiễu SNR kiểm soát tốc độ truyền cực đại',
      everydayScenario:
        'Hình dung không gian \\(N = 2FT\\) chiều chứa các vector tín hiệu trong thời gian \\(T\\): công suất trung bình tín hiệu + nhiễu giới hạn bán kính quả cầu thu \\(R_1 = \\sqrt{N(P_s + P_n)}\\), còn mỗi tín hiệu bị nhiễu làm nhòe thành một "quả cầu nhiễu" nhỏ bán kính \\(R_2 = \\sqrt{N P_n}\\). Để phân biệt không nhầm lẫn, số quả cầu nhiễu xếp khít trong quả cầu thu tối đa là \\((R_1/R_2)^N = (1 + P_s/P_n)^{FT}\\). Lấy \\(\\log_2\\) rồi chia cho \\(T\\) ra ngay \\(C = F \\log_2(1 + P_s/P_n)\\)!',
      coreInsight:
        'Nguồn liên tục có mật độ \\(W(x)\\) không bị chặn trên bởi 1 nên \\(\\log W(x)\\) có thể dương (làm \\(h(X) < 0\\)), nhưng khi lấy hiệu \\(h(X) - h(X\\mid Y)\\) mọi hằng số tỷ lệ đo đều triệt tiêu hết.',
      bridgeToFormal:
        'Thay tổng rời rạc bằng tích phân theo mật độ \\(W(x)\\), ta phát biểu chuẩn Entropy vi phân và giới hạn Shannon–Hartley.'
    },
    formalFoundations: {
      definitions: [
        {
          term: 'Nguồn tin liên tục',
          symbol: '\\(X,\\; W(x)\\)',
          formal:
            'Nguồn sinh ra vô hạn các tin (hoặc tập các tin liên tục biến thiên theo thời gian), đồng thời là nguồn tin nguyên thủy chưa qua rời rạc hóa; đặc trưng bởi hàm mật độ xác suất \\(W(x) \\ge 0\\) thỏa \\(\\int_{-\\infty}^{\\infty} W(x)\\,dx = 1\\).',
          plain: 'Ví dụ: tín hiệu tiếng nói trước micro, cảm biến nhiệt độ trước bộ chuyển đổi ADC.',
          conditions: 'Đề mẫu 801 Câu 30: Cả 3 cách diễn đạt trên đều mô tả đúng nguồn tin liên tục.'
        },
        {
          term: 'Entropy vi phân & Các trường hợp chuẩn',
          symbol: '\\(h(X)\\)',
          formal:
            '\\[h(X) = -\\int_{-\\infty}^{\\infty} W(x) \\log_2 W(x)\\,dx\\]\n• Phân phối đều trên \\([a, b]\\): \\(W(x) = \\frac{1}{b-a} \\Rightarrow h(X) = \\log_2(b-a)\\) (âm khi \\(b - a < 1\\)).\n• Phân phối chuẩn (Gauss) \\(\\mathcal{N}(\\mu, \\sigma^2)\\): \\[h(X) = \\frac{1}{2}\\log_2(2\\pi e \\sigma^2)\\] (lớn nhất trong mọi phân phối có cùng phương sai \\(\\sigma^2\\)!).',
          plain: 'Phân phối Gauss là nguồn liên tục "ngẫu nhiên nhất" với cùng công suất trung bình \\(\\sigma^2\\).',
          conditions: 'Không được gán nhầm tính chất \\(H(A) \\ge 0\\) sang \\(h(X)\\).'
        },
        {
          term: 'Định lý Shannon–Hartley (Kênh liên tục AWGN)',
          symbol: '\\(C = F \\log_2(1 + P_s / P_n)\\)',
          formal:
            '\\[C = F \\cdot \\log_2\\left(1 + \\frac{P_s}{P_n}\\right) = F \\cdot \\log_2(1 + \\text{SNR}) \\quad [\\text{bit/s}]\\]\ntrong đó \\(F\\) [Hz] là băng thông kênh, \\(P_s\\) là công suất tín hiệu, \\(P_n = N_0 F\\) là công suất tạp âm trắng Gauss trong băng thông \\(F\\).',
          plain: 'Nhân đôi băng thông làm \\(C\\) tăng tuyến tính (nếu \\(P_n\\) giữ nguyên), còn tăng công suất phát \\(P_s\\) chỉ giúp \\(C\\) tăng theo hàm logarit chậm dần.',
          conditions: 'Nếu đề cho \\(\\text{SNR}_{\\text{dB}}\\), bắt buộc đổi sang tuyến tính: \\(\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}\\).'
        }
      ],
      comparisons: [
        {
          title: 'Entropy Rời rạc \\(H(A)\\) vs Entropy Vi phân \\(h(X)\\)',
          leftLabel: 'Entropy rời rạc \\(H(A)\\)',
          leftDesc:
            '• Luôn không âm: \\(H(A) \\ge 0\\).\n• Bất biến khi đổi nhãn hoặc co giãn đơn vị.',
          rightLabel: 'Entropy vi phân \\(h(X)\\)',
          rightDesc:
            '• Có thể âm, bằng 0 hoặc dương (vì \\(W(x)\\) có thể lớn hơn 1).\n• Co giãn \\(Y = cX \\Rightarrow h(Y) = h(X) + \\log_2|c|\\).',
          contrastExample: 'Phân phối đều trên \\([0, 1/4]\\) có \\(W(x)=4 \\Rightarrow h(X) = \\log_2(1/4) = -2\\text{ bit}\\).'
        }
      ]
    },
    detailedTeaching: [
      {
        heading: '1. Rời rạc hóa tín hiệu & Điều kiện truyền tin của Shannon–Hartley',
        paragraphs: [
          'Quá trình chuyển nguồn liên tục thành chuỗi bit số gồm 2 bước: (1) Lấy mẫu theo thời gian với chu kỳ \\(\\Delta t \\le \\frac{1}{2f_{\\max}}\\) (tức tần số lấy mẫu \\(f_s \\ge 2 f_{\\max}\\) theo Định lý Nyquist–Kotelnikov); (2) Lượng tử hóa biên độ thành \\(M = 2^n\\) mức (\\(n\\) bit/mẫu). Tốc độ bit sinh ra sau ADC là \\(R_b = n f_s \\ge 2 n f_{\\max}\\) [bit/s].',
          'Khi truyền qua kênh AWGN có băng thông \\(F\\) và mật độ phổ tạp âm đơn phía \\(N_0\\), công suất nhiễu là \\(P_n = N_0 F\\). Dung lượng Shannon–Hartley cho giới hạn trên tuyệt đối mà mọi phương pháp điều chế–mã hóa kênh đều không thể vượt qua nếu muốn lỗi tiến tới 0.'
        ],
        edgeCases: [
          'Đổi dB sang tuyến tính: \\(10\\text{ dB} = 10\\), \\(20\\text{ dB} = 100\\), \\(30\\text{ dB} = 1000\\). Tuyệt đối không thay thẳng số dB vào \\(\\log_2(1 + \\text{SNR})\\)!',
          'Tài liệu cũ (src-0007 Bài 9) từng chú thích nhầm khi gặp \\(h(X) = -2\\) rằng "không tồn tại"; về giải tích \\(h(X) < 0\\) hoàn toàn bình thường.'
        ]
      }
    ],
    syllabusExtensions: [
      {
        title: 'Giới hạn Shannon khi \\(F \\to \\infty\\) và Ngưỡng Năng lượng \\(E_b/N_0\\) Tối thiểu',
        definition:
          'Nếu giữ công suất phát \\(P_s\\) và mật độ tạp âm \\(N_0\\) cố định rồi nới băng thông \\(F \\to \\infty\\), ta đặt \\(u = \\frac{P_s}{N_0 F} \\to 0\\). Nhờ giới hạn \\(\\lim_{u\\to 0} \\frac{\\ln(1+u)}{u} = 1\\), dung lượng không tăng ra vô hạn mà tiệm cận giới hạn Shannon:\n\\[C_\\infty = \\lim_{F\\to\\infty} F\\log_2\\left(1 + \\frac{P_s}{N_0 F}\\right) = \\frac{P_s}{N_0}\\log_2 e \\approx 1{,}4427\\,\\frac{P_s}{N_0}\\quad [\\text{bit/s}]\\]',
        workedExample:
          'Do \\(P_s = E_b \\cdot R_b\\) và truyền tin cậy đòi hỏi \\(R_b < C_\\infty\\), suy ra \\(\\frac{E_b}{N_0} > \\ln 2 \\approx 0{,}693 \\approx -1{,}59\\text{ dB}\\). Đây chính là "giới hạn Shannon" nổi tiếng: không có hệ thống nào hoạt động với \\(E_b/N_0 < -1{,}59\\text{ dB}\\) mà giữ được xác suất lỗi tùy ý nhỏ!'
      }
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tính dung lượng kênh Shannon–Hartley từ SNR theo dB',
        level: 'Cơ bản',
        problem: 'Một kênh thoại có băng thông \\(F = 3100\\text{ Hz}\\) và \\(\\text{SNR} = 30\\text{ dB}\\). Tính dung lượng cực đại \\(C\\) [kbps].',
        analysis: 'Đổi \\(\\text{SNR}_{\\text{dB}} = 30\\text{ dB}\\) sang tuyến tính trước rồi thay vào Shannon–Hartley.',
        steps: [
          'Đổi dB: \\(\\text{SNR} = 10^{30/10} = 10^3 = 1000\\).',
          'Thay công thức: \\[C = 3100 \\cdot \\log_2(1 + 1000) = 3100 \\cdot \\log_2(1001) \\approx 3100 \\times 9{,}967226 \\approx 30.898{,}4\\text{ bit/s}\\]'
        ],
        result: '\\(C \\approx 30{,}9\\text{ kbps}\\).',
        verification: 'Kiểm tra bằng `math-solver.js`: `shannonHartley(3100, dbToLinear(30)) = 30898.40`.',
        commonMistakes: [
          'Quên đổi 30 dB sang 1000 mà thay trực tiếp 30 vào làm kết quả sai thành 15,36 kbps.'
        ]
      }
    ],
    understanding: {
      misconceptions: [
        {
          myth: 'Tăng băng thông \\(F \\to \\infty\\) làm dung lượng kênh AWGN tăng ra vô hạn.',
          reality: 'Với \\(P_s\\) cố định và \\(P_n = N_0 F\\), khi \\(F \\to \\infty\\) công suất nhiễu cũng tăng tuyến tính theo \\(F\\), khiến \\(C\\) bão hòa ở \\(1{,}4427\\, P_s/N_0\\).',
          why: 'Quên sự phụ thuộc \\(P_n = N_0 F\\) của tạp âm trắng.'
        }
      ],
      examTraps: [
        {
          trap: 'Đề mẫu 801 Câu 30: "Nguồn tin liên tục là những nguồn tin nào dưới đây?"',
          howToAvoid: 'Cả 3 mô tả (sinh vô hạn tin; sinh các tin liên tục; nguồn tin nguyên thủy) đều đúng theo slide KMA.'
        }
      ],
      selfChecks: [
        {
          id: 'sc-cslttt-04-a',
          kind: 'application',
          prompt: 'Một kênh truyền băng thông \\(F = 4\\text{ kHz}\\) có tỷ số tuyến tính \\(\\text{SNR} = 15\\). Tính dung lượng \\(C\\).',
          hint: 'Chú ý đề đã cho tuyến tính \\(\\text{SNR} = 15\\), không phải dB; \\(\\log_2(16) = 4\\).',
          modelAnswer: '\\(C = 4000 \\times \\log_2(1 + 15) = 4000 \\times 4 = 16.000\\text{ bit/s}\\).'
        }
      ]
    },
    summary: {
      keyTakeaways: [
        '\\(h(X) = -\\int W(x)\\log_2 W(x)\\,dx\\) có thể âm; \\(I(X;Y) \\ge 0\\).',
        'Rời rạc hóa tối ưu đòi hỏi \\(f_s \\ge 2f_{\\max}\\); với \\(2^n\\) mức lượng tử cho tốc độ \\(2nf_{\\max}\\).',
        'Shannon–Hartley: \\(C = F\\log_2(1 + \\text{SNR})\\); giới hạn tối thượng \\(C_\\infty \\approx 1{,}44\\, P_s/N_0\\).'
      ],
      connectionToNext: 'Chương 3 trình bày cách hiện thực hóa hai định lý Shannon: Mã hóa nguồn nén tin và Mã hóa kênh khống chế sai.',
      practiceRecommendation: 'Nhẩm thuộc các mốc đẹp \\(\\text{SNR} \\in \\{1, 3, 7, 15, 31\\}\\) và quy tắc \\(10/20/30\\text{ dB} = 10/100/1000\\).'
    },
    assessment: {
      relatedCloCodes: ['LO-1.4'],
      practiceFocus: 'Nguồn liên tục, entropy vi phân, định lý Shannon–Hartley và giới hạn Shannon.',
      sources: [
        { documentId: 'src-0010', location: 'BG Lý Thuyết Truyền tin.pdf · Chương III' },
        { documentId: 'src-0007', location: 'giai-bt-on-tap-lttt...pdf · Trang 1, Bài 6, 9, 10' },
        { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 30' }
      ]
    }
  }
};
