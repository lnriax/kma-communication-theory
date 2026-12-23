/**
 * Structured Formula System (32 Formulas with LaTeX & Intuition),
 * Notation Governance, 10-Step Problem Taxonomy & 15 Fill-in-the-Blank Drills
 * for 'Cơ sở Lý thuyết Truyền tin' (KMA).
 * Verified mathematically against content/math-solver.js and grounded in corpus sources (src-0001..src-0081).
 */

export const FORMULA_CATALOG = [
  // ==================== CHƯƠNG 1 ====================
  {
    id: 'F-C1-01',
    chapterId: 'C1',
    unitId: 'lu-cslttt-01',
    name: 'Mô hình Tín hiệu Lối ra Kênh chịu Tác động Nhiễu',
    expression: 'u(t) = μ(t)·s(t) + n(t)',
    expressionLatex: '\\[u(t) = \\mu(t) \\cdot s(t) + n(t)\\]',
    intuition: 'Nhiễu nhân \\(\\mu(t)\\) làm tín hiệu bị phai mờ hoặc thăng giáng theo chính tín hiệu phát; còn nhiễu cộng \\(n(t)\\) là tạp âm nền luôn tồn tại độc lập kể cả khi tắt máy phát (\\(s(t) = 0\\)).',
    symbols: [
      { sym: '\\(s(t)\\)', desc: 'Tín hiệu phát đi từ máy phát' },
      { sym: '\\(u(t)\\)', desc: 'Tín hiệu thu được ở lối ra đường truyền' },
      { sym: '\\(\\mu(t)\\)', desc: 'Nhiễu nhân (multiplicative noise — suy hao/thăng giáng môi trường khi truyền tín hiệu)' },
      { sym: '\\(n(t)\\)', desc: 'Nhiễu cộng (additive noise — tồn tại độc lập ngay cả khi \\(s(t) = 0\\))' }
    ],
    conditions: 'Mô hình kênh vật lý tổng quát chịu đồng thời fading/nhân và tạp âm cộng.',
    unit: 'V (điện áp) hoặc A (dòng điện)',
    derivation: 'Tổng hợp tác động suy giảm/biến thiên hệ số truyền đạt \\(\\mu(t)\\) của môi trường và nguồn tạp âm cộng \\(n(t)\\) từ thiết bị/môi trường.',
    equivalentForms: ['Kênh chỉ có nhiễu cộng lý tưởng: \\(u(t) = s(t) + n(t)\\) khi \\(\\mu(t) \\equiv 1\\)'],
    example: 'Khi không phát tín hiệu (\\(s(t) = 0\\)), thành phần \\(\\mu(t)\\cdot s(t) = 0\\) nên \\(u(t) = n(t)\\) chỉ còn nhiễu cộng.',
    sources: [
      { documentId: 'src-0013', location: 'Chương 1.pdf · Phân loại nhiễu' },
      { documentId: 'src-0045', location: 'Giữa kỳ 2024 L06 · Câu hỏi nhiễu nhân μ(t)' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C1-02',
    chapterId: 'C1',
    unitId: 'lu-cslttt-01',
    name: 'Số bit trên mỗi Ký hiệu Điều chế M-mức (QPSK/M-PSK)',
    expression: 'k = log₂(M)',
    expressionLatex: '\\[k = \\log_2 M, \\qquad R_b = k \\cdot R_s = R_s \\log_2 M\\]',
    intuition: 'Nếu một đoạn dao động tạo được \\(M\\) trạng thái phân biệt (biên độ, tần số hoặc pha), mỗi trạng thái mang gói tin gồm \\(\\log_2 M\\) bit.',
    symbols: [
      { sym: '\\(M\\)', desc: 'Số trạng thái tín hiệu (biên độ/tần số/pha phân biệt)' },
      { sym: '\\(k\\)', desc: 'Số bit (ký hiệu nhị phân) mang bởi một ký hiệu truyền (symbol)' },
      { sym: '\\(R_s, R_b\\)', desc: 'Tốc độ ký hiệu [baud] và tốc độ bit [bit/s]' }
    ],
    conditions: '\\(M\\) thường là lũy thừa nguyên dương của 2 (BPSK: \\(M=2\\), QPSK: \\(M=4\\), 8-PSK: \\(M=8\\), 16-QAM: \\(M=16\\)).',
    unit: 'bit / ký hiệu (bit/symbol)',
    derivation: '\\(M\\) trạng thái phân biệt biểu diễn được tối đa \\(M = 2^k\\) tổ hợp nhị phân dài \\(k\\) bit.',
    equivalentForms: ['\\(M = 2^k\\)', 'Tốc độ bit \\(R_b = R_s \\log_2 M\\)'],
    example: 'QPSK có \\(M = 4\\) pha vuông góc \\(\\Rightarrow\\) mỗi đoạn dao động mang \\(\\log_2 4 = 2\\) bit (KTHP 2021–2022 Câu 14).',
    sources: [
      { documentId: 'src-0013', location: 'Chương 1.pdf · Hệ thống truyền tin số' },
      { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 14 (QPSK)' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C1-03',
    chapterId: 'C1',
    unitId: 'lu-cslttt-01',
    name: 'Công thức Hartley cho Nguồn Đồng xác suất Dài n Ký hiệu',
    expression: 'I = n · log₂(m) [bit]',
    expressionLatex: '\\[I = \\log_2(m^n) = n \\log_2 m \\quad [\\text{bit}]\\]',
    intuition: 'Khi \\(n\\) vị trí độc lập mỗi vị trí có \\(m\\) lựa chọn đồng xác suất, số khả năng nhân lên \\(m^n\\) nên lượng thông tin tăng tuyến tính theo chiều dài \\(n\\).',
    symbols: [
      { sym: '\\(n\\)', desc: 'Độ dài bản tin (số vị trí ký hiệu độc lập)' },
      { sym: '\\(m\\)', desc: 'Kích thước bảng chữ cái tại mỗi vị trí (\\(m^n\\) tổ hợp đồng xác suất)' }
    ],
    conditions: 'Chỉ áp dụng chính xác khi mọi ký hiệu đều ĐỒNG XÁC SUẤT (\\(p = 1/m^n\\)) và độc lập.',
    unit: 'bit (hoặc hart/nat tùy cơ số log)',
    derivation: 'Số tổ hợp có thể là \\(N = m^n \\Rightarrow I = \\log_2(m^n) = n\\log_2 m\\).',
    equivalentForms: ['\\(I = \\log_2 N\\) với \\(N\\) là tổng số trạng thái đồng xác suất'],
    example: 'Chuỗi nhị phân 8 bit (\\(m=2, n=8\\)) đồng xác suất mang \\(I = 8\\log_2 2 = 8\\) bit (tương ứng 256 trạng thái).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Đo thông tin Hartley' }
    ],
    verificationStatus: 'official_source'
  },

  // ==================== CHƯƠNG 2 ====================
  {
    id: 'F-C2-01',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    name: 'Lượng Thông tin Riêng (Tự tin) của một Tin',
    expression: 'I(aᵢ) = −log_m p(aᵢ) = log_m [1 / p(aᵢ)]',
    expressionLatex: '\\[I(a_i) = -\\log_m p(a_i) = \\log_m \\frac{1}{p(a_i)}\\]',
    intuition: 'Sự kiện càng hiếm xảy ra (\\(p\\) càng nhỏ) thì khi xảy ra mang lại càng nhiều thông tin bất ngờ; biến cố chắc chắn (\\(p=1\\)) cho thông tin bằng 0.',
    symbols: [
      { sym: '\\(a_i\\)', desc: 'Tin thứ \\(i\\) thuộc tập tin nguồn \\(A\\)' },
      { sym: '\\(p(a_i)\\)', desc: 'Xác suất xuất hiện tiên nghiệm của tin \\(a_i\\) (\\(0 < p(a_i) \\le 1\\))' },
      { sym: '\\(m\\)', desc: 'Cơ số logarit xác định đơn vị đo (\\(2\\): bit; \\(e\\): nat; \\(10\\): hart/dit)' }
    ],
    conditions: 'Thỏa mãn 3 tiên đề thông tin: \\(I \\ge 0\\), \\(p=1 \\Rightarrow I=0\\), độc lập \\(\\Rightarrow I(xy)=I(x)+I(y)\\).',
    unit: 'bit (\\(m=2\\)), nat (\\(m=e\\)), hart/dit (\\(m=10\\))',
    derivation: 'Hàm liên tục duy nhất thỏa tính đơn điệu giảm theo \\(p\\), không âm và tính cộng cho biến cố độc lập.',
    equivalentForms: ['\\(I_{\\text{nat}} = \\ln 2 \\cdot I_{\\text{bit}} \\approx 0{,}6931\\, I_{\\text{bit}}\\)', '\\(I_{\\text{hart}} = \\lg 2 \\cdot I_{\\text{bit}} \\approx 0{,}3010\\, I_{\\text{bit}}\\)'],
    example: 'Đề mẫu 801 Câu 1: \\(p(a_1) = 1/16 \\Rightarrow I(a_1) = -\\log_2(1/16) = 4\\) bit (hay \\(4\\ln 2 \\approx 2{,}773\\) nat).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 4–7' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 1' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-02',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    name: 'Entropy (Độ bất định Trung bình) của Nguồn Rời rạc Không nhớ',
    expression: 'H₁(A) = −∑_{i=1}^s p(aᵢ) · log₂ p(aᵢ)',
    expressionLatex: '\\[H_1(A) = -\\sum_{i=1}^{s} p(a_i)\\log_m p(a_i), \\qquad 0 \\le H_1(A) \\le \\log_m s\\]',
    intuition: 'Là trung bình cộng có trọng số của lượng thông tin riêng \\(I(a_i)\\). Khi mọi tin khó đoán ngang nhau (\\(p=1/s\\)), độ bất định tiên nghiệm đạt cực đại.',
    symbols: [
      { sym: '\\(s\\)', desc: 'Số tin phân biệt của nguồn rời rạc \\(A\\)' },
      { sym: '\\(p(a_i)\\)', desc: 'Xác suất xuất hiện của tin \\(a_i\\), thỏa \\(\\sum_{i=1}^s p(a_i) = 1\\)' },
      { sym: '\\(H_1(A)\\)', desc: 'Lượng thông tin trung bình (độ bất định tiên nghiệm) trên một tin' }
    ],
    conditions: 'Quy ước giới hạn \\(0\\log 0 = 0\\); với nguồn có nhớ bậc \\(n\\): \\(H_n(A) \\le \\dots \\le H_2(A) \\le H_1(A)\\).',
    unit: 'bit/tin (hoặc nat/tin, hart/tin tùy cơ số log)',
    derivation: 'Kỳ vọng toán học \\(E[I(a_i)] = \\sum p(a_i) I(a_i)\\) của đại lượng ngẫu nhiên tự tin \\(I(a_i)\\).',
    equivalentForms: ['Nguồn nhị phân: \\(H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p)\\)', '\\(H_{\\max}(A) = \\log_2 s\\) khi \\(p(a_i) = 1/s\\)'],
    example: 'Nguồn \\(p = (1/2, 1/4, 1/8, 1/8) \\Rightarrow H(A) = 0{,}5(1) + 0{,}25(2) + 2\\times 0{,}125(3) = 1{,}75\\) bit/tin.',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 10–14' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 2' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-03',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    name: 'Hệ số Nén, Độ dư Nguồn & Khả năng Phát tin của Nguồn',
    expression: 'μ₁ = H(A) / H_max(A) ; Dₙ = 1 − Hₙ(A)/log s ; H\'(A) = Vₙ · H(A)',
    expressionLatex: '\\[\\mu_1 = \\frac{H(A)}{\\log_m s}, \\qquad D_n = 1 - \\frac{H_n(A)}{\\log_m s}, \\qquad H\'(A) = V_n \\cdot H(A) = \\frac{H(A)}{\\tau_{\\text{tb}}}\\]',
    intuition: '\\(\\mu_1\\) đo tỷ lệ dung lượng đang chứa thông tin thực; phần bù \\(D_n = 1 - \\mu_1\\) là phần dư thừa thống kê có thể nén bớt hoặc dùng làm bit kiểm tra.',
    symbols: [
      { sym: '\\(\\log_m s\\)', desc: 'Entropy cực đại \\(H_{\\max}(A)\\) khi \\(s\\) tin đồng xác suất' },
      { sym: '\\(\\mu_1\\)', desc: 'Hệ số sử dụng thông tin / Hệ số nén thống kê' },
      { sym: '\\(D_n\\)', desc: 'Độ dư tương đối bậc \\(n\\) (khi \\(n=1\\): \\(D_1 = 1 - \\mu_1\\), cũng ký hiệu \\(R_n\\))' },
      { sym: '\\(\\tau_{\\text{tb}}, V_n\\)', desc: 'Thời gian trung bình sinh một dấu [s] và tốc độ phát dấu \\(V_n = 1/\\tau_{\\text{tb}}\\) [Baud]' }
    ],
    conditions: 'Khi tất cả tin đồng xác suất và độc lập: \\(H(A) = H_{\\max} \\Rightarrow \\mu_1 = 1\\) và \\(D_1 = 0\\).',
    unit: '\\(\\mu_1, D_n\\): không thứ nguyên (hoặc %); \\(H\'(A)\\) hay \\(V_A\\): bit/s',
    derivation: 'Chia độ dư tuyệt đối \\(\\Delta H = H_{\\max} - H_n(A)\\) cho \\(H_{\\max}\\); tốc độ tin bằng tốc độ dấu nhân Entropy mỗi dấu.',
    equivalentForms: ['\\(H(A) + \\Delta H = \\log_2 s\\)', '\\(\\mu_1\\) bất biến theo cơ số logarit'],
    example: 'Đề mẫu 801 Câu 18: \\(s = 7, H(A) = 2{,}4375\\text{ Bit} \\Rightarrow \\mu_1 = 2{,}4375/\\log_2 7 \\approx 86{,}83\\%\\).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 15–18' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 18, 25' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-04',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    name: 'Lượng Thông tin Có điều kiện & Tương hỗ từng Cặp Tin',
    expression: 'I(aᵢ/bⱼ) = −log₂ p(aᵢ|bⱼ) ; I(aᵢ; bⱼ) = log₂ [p(aᵢ|bⱼ) / p(aᵢ)]',
    expressionLatex: '\\[I(a_i / b_j) = -\\log_m p(a_i \\mid b_j) \\ge 0, \\qquad I(a_i; b_j) = \\log_m \\frac{p(a_i \\mid b_j)}{p(a_i)} = I(a_i) - I(a_i/b_j)\\]',
    intuition: '\\(I(a_i/b_j)\\) là độ bất định CÒN SÓT LẠI về tin phát \\(a_i\\) khi đã nhận \\(b_j\\); hiệu giữa bất định ban đầu \\(I(a_i)\\) và bất định còn lại chính là thông tin TƯƠNG HỖ thực nhận \\(I(a_i;b_j)\\).',
    symbols: [
      { sym: '\\(p(a_i)\\)', desc: 'Xác suất tiên nghiệm của tin phát \\(a_i\\)' },
      { sym: '\\(p(a_i\\mid b_j)\\)', desc: 'Xác suất hậu nghiệm tin phát là \\(a_i\\) khi đã thu \\(b_j\\) (tính từ Bayes)' },
      { sym: '\\(I(a_i/b_j)\\)', desc: 'Lượng thông tin CÓ ĐIỀU KIỆN (tổn hao hậu nghiệm trên cặp)' },
      { sym: '\\(I(a_i; b_j)\\)', desc: 'Lượng thông tin TƯƠNG HỖ riêng giữa cặp \\((a_i, b_j)\\)' }
    ],
    conditions: 'CẢNH BÁO ĐỀ THI: Một số đề cũ KTHP 2021–2022 ghi nhầm câu chữ "tương hỗ" cho công thức \\(I(a_i/b_j) = -\\log p(a_i\\mid b_j)\\); Đề mẫu 801 (Q19/21/26) đã chuẩn hóa.',
    unit: 'bit (hoặc nat, hart)',
    derivation: 'Hiệu độ bất định trước và sau khi thu \\(b_j\\): \\(I(a_i) - I(a_i/b_j) = -\\log p(a_i) + \\log p(a_i\\mid b_j)\\).',
    equivalentForms: ['\\(I(a_i; b_j) = \\log_m \\frac{p(a_i, b_j)}{p(a_i)p(b_j)}\\)'],
    example: 'Đề mẫu 801 Câu 2: BSC \\(p(a_1)=1/4, p_{\\text{đ}}=7/8 \\Rightarrow p(a_2\\mid b_2)=21/22 \\Rightarrow I(a_2;b_2) = \\lg(14/11) \\approx 0{,}1047\\text{ Hart}\\).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 22–28' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 2, 19, 21, 26' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-05',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    name: 'Hệ thức Đầy đủ & Hậu nghiệm Bayes trên Kênh DMC',
    expression: 'p(bⱼ) = ∑_{i=1}^s p(aᵢ)·p(bⱼ|aᵢ) ; p(aᵢ|bⱼ) = [p(aᵢ)·p(bⱼ|aᵢ)] / p(bⱼ)',
    expressionLatex: '\\[p(b_j) = \\sum_{i=1}^{s} p(a_i)\\, p(b_j \\mid a_i), \\qquad p(a_i \\mid b_j) = \\frac{p(a_i)\\, p(b_j \\mid a_i)}{p(b_j)}\\]',
    intuition: 'Là chiếc cầu đảo chiều xác suất: đề bài cho biết xuôi "phát \\(a_i\\) thu \\(b_j\\)", Bayes giúp suy ngược lại "khi thấy \\(b_j\\) ở đầu thu thì khả năng đã phát \\(a_i\\) là bao nhiêu".',
    symbols: [
      { sym: '\\(p(b_j\\mid a_i)\\)', desc: 'Xác suất chuyển kênh cho trước trong ma trận kênh \\(P(B\\mid A)\\)' },
      { sym: '\\(p(a_i, b_j)\\)', desc: 'Xác suất đồng thời \\(p(a_i, b_j) = p(a_i)\\cdot p(b_j\\mid a_i)\\)' },
      { sym: '\\(p(b_j)\\)', desc: 'Xác suất biên đầu ra thu được ký hiệu \\(b_j\\)' }
    ],
    conditions: 'Mỗi hàng của ma trận chuyển kênh có tổng bằng 1: \\(\\sum_j p(b_j\\mid a_i) = 1\\).',
    unit: 'Không thứ nguyên (\\(0 \\le p \\le 1\\))',
    derivation: 'Áp dụng công thức xác suất đầy đủ và định lý Bayes cho phân hoạch nguồn \\(\\{a_1, \\dots, a_s\\}\\).',
    equivalentForms: ['\\(p(a_i, b_j) = p(a_i)p(b_j\\mid a_i) = p(b_j)p(a_i\\mid b_j)\\)'],
    example: 'Mọi bài toán DMC/BSC đều bắt đầu bằng lập bảng 2×2 \\(p(a_i, b_j)\\) rồi cộng theo cột để lấy \\(p(b_j)\\).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 24–30' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 5, 19, 26' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-06',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    name: 'Entropy Có điều kiện, Đồng thời & Thông tin Tương hỗ Trung bình I(A; B)',
    expression: 'I(A; B) = H(A) − H(A|B) = H(B) − H(B|A) = H(A) + H(B) − H(A, B)',
    expressionLatex: '\\[I(A; B) = H(A) - H(A \\mid B) = H(B) - H(B \\mid A) = H(A) + H(B) - H(A, B)\\]',
    intuition: 'Hình dung sơ đồ Venn gồm 2 vòng tròn \\(H(A)\\) và \\(H(B)\\): phần rơi rớt trên đường truyền là \\(H(A\\mid B)\\), rác sinh thêm là \\(H(B\\mid A)\\), và phần giao nhau chính là \\(I(A;B)\\).',
    symbols: [
      { sym: '\\(H(A\\mid B)\\)', desc: 'Tổn hao trung bình: \\(-\\sum_{i,j} p(a_i,b_j)\\log_2 p(a_i\\mid b_j)\\)' },
      { sym: '\\(H(B\\mid A)\\)', desc: 'Entropy nhiễu đầu ra: \\(-\\sum_{i,j} p(a_i,b_j)\\log_2 p(b_j\\mid a_i)\\)' },
      { sym: '\\(H(A, B)\\)', desc: 'Entropy đồng thời: \\(-\\sum_{i,j} p(a_i,b_j)\\log_2 p(a_i,b_j)\\)' },
      { sym: '\\(I(A; B)\\)', desc: 'Lượng thông tin tương hỗ trung bình qua kênh [bit/tin]' }
    ],
    conditions: '\\(I(A; B) = I(B; A) \\ge 0\\); kênh không nhiễu \\(\\Rightarrow H(A\\mid B)=0\\); kênh đứt \\(\\Rightarrow I(A;B)=0\\).',
    unit: 'bit/tin (hoặc bit/ký hiệu)',
    derivation: 'Lấy kỳ vọng theo phân bố đồng thời \\(p(a_i,b_j)\\) của \\(I(a_i;b_j)\\).',
    equivalentForms: ['\\(H(A, B) = H(A) + H(B\\mid A) = H(B) + H(A\\mid B)\\)'],
    example: 'Để kiểm tra không sai sót khi tính tay BSC: luôn đối chiếu hai vế \\(H(A) - H(A\\mid B)\\) và \\(H(B) - H(B\\mid A)\\) phải khớp tuyệt đối.',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 26–36' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 5, 13' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-07',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    name: 'Kênh Nhị phân Đối xứng (BSC) & Dung lượng Kênh C_s',
    expression: 'C_BSC = 1 − H₂(p) = 1 + p·log₂(p) + (1−p)·log₂(1−p) [bit/dấu]',
    expressionLatex: '\\[C_{\\text{BSC}} = 1 - H_2(p_s) = 1 + p_s\\log_2 p_s + (1 - p_s)\\log_2(1 - p_s) \\quad [\\text{bit/dấu}]\\]',
    intuition: 'Nhiễu trên BSC lấy mất tối đa đúng \\(H_2(p_s)\\) bit thông tin trên mỗi dấu 1 bit truyền đi, nên phần còn lại tối đa khi nguồn phát đều là \\(1 - H_2(p_s)\\).',
    symbols: [
      { sym: '\\(p_s\\)', desc: 'Xác suất sai bit (lật \\(0\\leftrightarrow 1\\)) của kênh đối xứng nhị phân' },
      { sym: '\\(p_{\\text{đ}} = 1 - p_s\\)', desc: 'Xác suất truyền đúng bit' },
      { sym: '\\(H_2(p_s)\\)', desc: 'Hàm Entropy nhị phân \\(-p_s\\log_2 p_s - (1-p_s)\\log_2(1-p_s)\\)' }
    ],
    conditions: 'Kênh đối xứng 2 trạng thái (\\(s=t=2\\)), cực đại đạt tại \\(p(0) = p(1) = 0{,}5\\).',
    unit: 'bit/dấu (nhân \\(V_k\\) ra \\(C\'\\) [bit/s])',
    derivation: 'Vì kênh đối xứng nên \\(H(B\\mid A) = H_2(p_s)\\) không phụ thuộc nguồn vào; \\(I(A;B) = H(B) - H_2(p_s)\\) đạt max khi \\(H(B) = 1\\).',
    equivalentForms: ['Kênh đối xứng \\(M\\)-mức tổng quát: \\(C_s = \\log_2 M - H(\\text{một hàng ma trận})\\)'],
    example: 'Đề mẫu 801 Câu 18 (\\(p_s = 0{,}1\\)): \\(C_{\\text{BSC}} = 1 - H_2(0{,}1) \\approx 1 - 0{,}4690 = 0{,}531\\) bit/dấu.',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Trang 38–42' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 18' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-08',
    chapterId: 'C2',
    unitId: 'lu-cslttt-04',
    name: 'Entropy Vi phân của Nguồn Liên tục (Phân bố Chuẩn & Đều)',
    expression: 'h(X) = −∫_{-∞}^∞ W(x) log₂ W(x) dx',
    expressionLatex: '\\[h(X) = -\\int_{-\\infty}^{\\infty} W(x)\\log_2 W(x)\\,dx, \\qquad h_{\\text{Gauss}}(X) = \\frac{1}{2}\\log_2(2\\pi e \\sigma^2)\\]',
    intuition: 'Là phiên bản tích phân cho biến liên tục; khác với trường hợp rời rạc, \\(h(X)\\) có thể âm nếu mật độ \\(W(x) > 1\\), nhưng hiệu \\(h(X) - h(X\\mid Y) = I(X;Y) \\ge 0\\) luôn dương.',
    symbols: [
      { sym: '\\(W(x)\\)', desc: 'Hàm mật độ xác suất liên tục (\\(\\int W(x)dx = 1\\))' },
      { sym: '\\(\\sigma^2\\)', desc: 'Phương sai của biến ngẫu nhiên phân bố chuẩn (Gaussian)' },
      { sym: '\\(\\Delta = b - a\\)', desc: 'Độ rộng miền phân bố đều trên \\([a, b]\\), cho \\(h(X) = \\log_2(b-a)\\)' }
    ],
    conditions: '\\(h(X)\\) phụ thuộc tỷ lệ biến đổi: \\(h(cX) = h(X) + \\log_2|c|\\). Phân bố Gauss tối đa hóa \\(h(X)\\) với cùng phương sai \\(\\sigma^2\\).',
    unit: 'bit (hoặc nat khi dùng \\(\\ln\\))',
    derivation: 'Lấy giới hạn tích phân của \\(-E[\\log_2 W(x)]\\) khi chia trục thực thành khoảng \\(\\Delta x \\to 0\\).',
    equivalentForms: ['Phân bố đều \\([a, b]\\): \\(h(X) = \\log_2(b - a)\\)', 'Phân bố chuẩn \\(\\mathcal{N}(m, \\sigma^2)\\): \\(h(X) = \\frac{1}{2}\\log_2(2\\pi e \\sigma^2)\\)'],
    example: 'Với \\(\\sigma = 1\\): \\(h(X) = \\frac{1}{2}\\log_2(2\\pi e) \\approx 2{,}047\\) bit.',
    sources: [
      { documentId: 'src-0010', location: 'BG Lý Thuyết Truyền tin.pdf · Chương III' },
      { documentId: 'src-0007', location: 'giai-bt-on-tap-lttt...pdf · Trang 1' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-09',
    chapterId: 'C2',
    unitId: 'lu-cslttt-04',
    name: 'Định lý Shannon–Hartley (Dung lượng Kênh Liên tục AWGN)',
    expression: 'C = F · log₂(1 + P_s / P_n) = F · log₂(1 + SNR)',
    expressionLatex: '\\[C = F \\cdot \\log_2\\!\\left(1 + \\frac{P_s}{P_n}\\right) = F \\cdot \\log_2(1 + \\text{SNR}), \\qquad \\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}\\]',
    intuition: 'Băng thông \\(F\\) quyết định số chiều tín hiệu truyền mỗi giây (\\(2F\\) mẫu), còn \\(\\log_2(1+\\text{SNR})\\) quyết định số mức biên độ phân biệt nổi trước tạp âm Gauss.',
    symbols: [
      { sym: '\\(F\\)', desc: 'Độ rộng dải thông / Băng thông kênh [Hz]' },
      { sym: '\\(P_s\\)', desc: 'Công suất trung bình tín hiệu tại đầu thu [W]' },
      { sym: '\\(P_n = N_0 F\\)', desc: 'Công suất tạp âm trắng trong băng thông \\(F\\) [W]' },
      { sym: '\\(\\text{SNR}\\)', desc: 'Tỷ số công suất tín hiệu trên nhiễu (dạng tuyến tính, KHÔNG dùng thẳng dB)' }
    ],
    conditions: 'Nhiễu là tạp âm trắng cộng chuẩn (AWGN). Khi \\(F\\to\\infty\\) (với \\(P_n = N_0 F\\)), \\(C_\\infty = \\frac{P_s}{N_0}\\log_2 e \\approx 1{,}4427\\frac{P_s}{N_0}\\).',
    unit: 'bit/s (bps)',
    derivation: 'Từ thể tích hình cầu bán kính \\(\\sqrt{2FT(P_s+P_n)}\\) chia cho thể tích hình cầu nhiễu \\(\\sqrt{2FT P_n}\\) trong không gian \\(2FT\\) chiều.',
    equivalentForms: ['Giới hạn Shannon: \\(\\left(\\frac{E_b}{N_0}\\right)_{\\min} = \\ln 2 \\approx -1{,}59\\text{ dB}\\)'],
    example: '\\(F = 3100\\text{ Hz}\\), \\(\\text{SNR} = 30\\text{ dB}\\; (=1000) \\Rightarrow C = 3100\\log_2(1001) \\approx 30{,}9\\text{ kbps}\\).',
    sources: [
      { documentId: 'src-0010', location: 'BG Lý Thuyết Truyền tin.pdf · Định lý Shannon–Hartley' },
      { documentId: 'src-0007', location: 'giai-bt-on-tap-lttt...pdf · Bài 6, 9, 10' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-10',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    name: 'Entropy Có điều kiện Toàn phần & Entropy Đồng thời H(A, B)',
    expression: 'H(A, B) = H(A) + H(B|A) = H(B) + H(A|B) ≤ H(A) + H(B)',
    expressionLatex: '\\[H(A, B) = H(A) + H(B \\mid A) = H(B) + H(A \\mid B) \\le H(A) + H(B)\\]',
    intuition: 'Quy tắc dây chuyền: độ bất định của cả cặp \\((A, B)\\) bằng độ bất định của \\(A\\) cộng với độ bất định còn lại của \\(B\\) sau khi đã biết \\(A\\).',
    symbols: [
      { sym: '\\(H(A, B)\\)', desc: '\\(-\\sum_{i,j} p(a_i,b_j)\\log_2 p(a_i,b_j)\\)' },
      { sym: '\\(H(B\\mid A)\\)', desc: '\\(-\\sum_i p(a_i) \\sum_j p(b_j\\mid a_i)\\log_2 p(b_j\\mid a_i)\\)' },
      { sym: '\\(H(A\\mid B)\\)', desc: '\\(-\\sum_j p(b_j) \\sum_i p(a_i\\mid b_j)\\log_2 p(a_i\\mid b_j)\\)' }
    ],
    conditions: 'Dấu bằng \\(H(A,B) = H(A)+H(B)\\) xảy ra khi và chỉ khi \\(A\\) và \\(B\\) độc lập thống kê.',
    unit: 'bit/cặp tin',
    derivation: 'Khai triển \\(\\log p(a_i, b_j) = \\log p(a_i) + \\log p(b_j\\mid a_i)\\) trong tổng Entropy.',
    equivalentForms: ['\\(H(A, B) = H(A) + H(B) - I(A; B)\\)'],
    example: 'Trên kênh không nhiễu ánh xạ 1–1: \\(H(B\\mid A)=H(A\\mid B)=0 \\Rightarrow H(A,B)=H(A)=H(B)\\).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Tính chất Entropy đồng thời' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C2-11',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    name: 'Tốc độ Truyền tin Qua Kênh V_k & Thông lượng Thời gian C\'',
    expression: 'V_k = I(A; B) / τ_k ; C\' = V_k · C_s = max [I(A; B)] / τ_k',
    expressionLatex: '\\[V_k = \\frac{I(A; B)}{\\tau_k} = r_k \\cdot I(A; B), \\qquad C\' = r_k \\cdot C_s = \\frac{\\max_{p(A)} I(A; B)}{\\tau_k} \\quad [\\text{bit/s}]\\]',
    intuition: 'Phân biệt thông tin qua MỘT DẤU (\\(C_s\\) [bit/dấu]) với thông lượng TRONG MỘT GIÂY (\\(C\'\\) [bit/s]): chỉ cần nhân thêm tốc độ phát dấu \\(r_k = 1/\\tau_k\\) [dấu/s].',
    symbols: [
      { sym: '\\(I(A; B)\\)', desc: 'Lượng tin tương hỗ trung bình trên 1 ký hiệu [bit/dấu]' },
      { sym: '\\(\\tau_k, r_k\\)', desc: 'Thời gian trung bình 1 dấu [s] và tốc độ dấu \\(r_k = 1/\\tau_k\\) [Baud]' },
      { sym: '\\(V_k, C\'\\)', desc: 'Tốc độ truyền tin thực tế và thông lượng kênh cực đại [bit/s]' }
    ],
    conditions: 'Định lý Shannon II đòi hỏi tốc độ sinh tin nguồn thỏa \\(H\'(A) < C\'\\) để tồn tại mã sửa lỗi đạt sai số nhỏ tùy ý.',
    unit: 'bit/s (bps)',
    derivation: 'Nhân lượng tin trung bình mỗi dấu với số dấu kênh truyền được trong một giây.',
    equivalentForms: ['\\(C\' = r_k \\cdot C_s\\) [bps]'],
    example: 'KTHP 2021–2022 Câu 7: \\(r_k = 2{,}048\\text{ Mbaud}\\), \\(p_{\\text{đ}} = 15/16 \\Rightarrow C_s = 0{,}6627\\text{ bit/dấu} \\Rightarrow C\' = 1{,}357\\text{ Mbps}\\).',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Tốc độ truyền tin' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 18, KTHP Q7' }
    ],
    verificationStatus: 'independently_verified'
  },

  // ==================== CHƯƠNG 3 ====================
  {
    id: 'F-C3-01',
    chapterId: 'C3',
    unitId: 'lu-cslttt-05',
    name: 'Bất đẳng thức Kraft–McMillan (Điều kiện Mã Prefix & Giải mã Đơn trị)',
    expression: '∑_{i=1}^s m^{-lᵢ} ≤ 1',
    expressionLatex: '\\[\\sum_{i=1}^{s} m^{-l_i} \\le 1\\]',
    intuition: 'Mỗi từ mã độ dài \\(l_i\\) chiếm một nhánh con có tỷ trọng \\(m^{-l_i}\\) của cây mã \\(m\\)-phân; tổng tỷ trọng các lá độc lập không thể vượt quá 1 gốc ban đầu.',
    symbols: [
      { sym: '\\(m\\)', desc: 'Cơ số bảng chữ cái mã (\\(m = 2\\) cho mã nhị phân \\(\\{0, 1\\}\\))' },
      { sym: '\\(l_i\\)', desc: 'Độ dài từ mã ứng với tin thứ \\(i\\) (\\(l_i \\in \\mathbb{Z}^+\\))' },
      { sym: '\\(s\\)', desc: 'Tổng số tin cần mã hóa' }
    ],
    conditions: 'Điều kiện CẦN và ĐỦ để tồn tại mã Prefix (Kraft), và điều kiện CẦN cho mọi mã giải mã đơn trị (McMillan).',
    unit: 'Không thứ nguyên',
    derivation: 'Đếm số nút lá ở tầng sâu nhất \\(L_{\\max}\\) bị các từ mã tiền tố chiếm giữ.',
    equivalentForms: ['Mã nhị phân (\\(m=2\\)): \\(\\sum_{i=1}^s 2^{-l_i} \\le 1\\)'],
    example: 'Bộ độ dài \\((2, 2, 3, 3, 3)\\) nhị phân cho tổng \\(0{,}875 \\le 1 \\Rightarrow\\) lập được mã Prefix \\(\\{00, 01, 100, 101, 110\\}\\).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Bất đẳng thức Kraft–McMillan' },
      { documentId: 'src-0002', location: 'C2 CSLTM (CSLTTT).docx' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-02',
    chapterId: 'C3',
    unitId: 'lu-cslttt-05',
    name: 'Độ dài Trung bình, Hiệu suất Mã & Độ dư Mã hóa Nguồn',
    expression: 'L_tb = ∑ p(aᵢ)·lᵢ ; η = H(A)/(L_tb·log₂ m) ; D_mã = 1 − η',
    expressionLatex: '\\[L_{\\text{tb}} = \\sum_{i=1}^{s} p(a_i)\\, l_i, \\qquad \\eta = \\frac{H_m(A)}{L_{\\text{tb}}} = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m}, \\qquad D_{\\text{mã}} = 1 - \\eta\\]',
    intuition: '\\(L_{\\text{tb}}\\) càng sát cận dưới lý tưởng \\(H_m(A)\\) thì hiệu suất nén \\(\\eta\\) càng gần 100% và phần bit thừa \\(D_{\\text{mã}}\\) càng nhỏ về 0.',
    symbols: [
      { sym: '\\(L_{\\text{tb}}\\)', desc: 'Độ dài từ mã trung bình [ký hiệu mã / tin]' },
      { sym: '\\(H(A)\\)', desc: 'Entropy nguồn tính theo bit/tin' },
      { sym: '\\(\\eta\\)', desc: 'Hiệu suất mã hóa thống kê (\\(0 < \\eta \\le 1\\))' },
      { sym: '\\(D_{\\text{mã}}\\)', desc: 'Độ dư tương đối của bộ mã nguồn (cũng ký hiệu \\(R_{\\text{mã}}\\))' }
    ],
    conditions: 'Với mã nhị phân \\(m=2\\): \\(\\log_2 2 = 1 \\Rightarrow \\eta = H(A)/L_{\\text{tb}}\\). So với mã đều \\(l_0 = \\lceil \\log_m s \\rceil\\), hệ số nén \\(K_n = l_0/L_{\\text{tb}}\\).',
    unit: '\\(L_{\\text{tb}}\\): ký hiệu/tin; \\(\\eta, D_{\\text{mã}}\\): không thứ nguyên hoặc %',
    derivation: 'So sánh tốc độ trung bình thực tế \\(L_{\\text{tb}}\\log_2 m\\) [bit/tin] với giới hạn thông tin thực sự \\(H(A)\\) [bit/tin].',
    equivalentForms: ['\\(\\eta = H_m(A) / L_{\\text{tb}}\\) với \\(H_m(A) = H(A)/\\log_2 m\\)'],
    example: '\\(H(A) = 1{,}75\\) bit/tin, \\(L_{\\text{tb}} = 1{,}75\\) bit/tin \\(\\Rightarrow \\eta = 100\\%,\\; D_{\\text{mã}} = 0\\).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Các chỉ tiêu bộ mã' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 35' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-03',
    chapterId: 'C3',
    unitId: 'lu-cslttt-06',
    name: 'Định lý Shannon thứ I (Mã hóa Nguồn Không nhiễu)',
    expression: 'H_m(A) ≤ L_tb < H_m(A) + 1',
    expressionLatex: '\\[H_m(A) \\le L_{\\text{tb}} < H_m(A) + 1, \\qquad H_m(A) \\le \\frac{L_{\\text{tb}}^{(N)}}{N} < H_m(A) + \\frac{1}{N}\\]',
    intuition: 'Do độ dài từng từ mã phải là số nguyên nên mỗi từ mã có thể bị dư tối đa chưa tới 1 ký hiệu; khi gộp \\(N\\) tin thành khối lớn để mã hóa, sai số làm tròn bị chia cho \\(N\\) nên biến mất.',
    symbols: [
      { sym: '\\(H_m(A)\\)', desc: 'Entropy nguồn đo theo cơ số \\(m\\): \\(H(A)/\\log_2 m\\)' },
      { sym: '\\(N\\)', desc: 'Số tin ghép thành một khối siêu-tin trước khi mã hóa' },
      { sym: '\\(L_{\\text{tb}}^{(N)}\\)', desc: 'Độ dài trung bình trên một khối \\(N\\) tin' }
    ],
    conditions: 'Áp dụng cho nguồn rời rạc ổn định trên kênh KHÔNG NHIỄU và mọi bộ mã giải mã đơn trị.',
    unit: 'ký hiệu mã / tin nguồn',
    derivation: 'Chọn \\(l_i = \\lceil -\\log_m p(a_i) \\rceil\\) luôn thỏa Kraft và bị kẹp bởi \\(-\\log_m p(a_i) \\le l_i < -\\log_m p(a_i) + 1\\).',
    equivalentForms: ['Mã Huffman nhị phân: \\(H(A) \\le L_{\\text{Huffman}} < H(A) + 1\\)'],
    example: 'Khi \\(N \\to \\infty\\), \\(L_{\\text{tb}}^{(N)}/N\\) hội tụ về đúng Entropy \\(H_m(A)\\).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Định lý Shannon I' },
      { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 38' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-04',
    chapterId: 'C3',
    unitId: 'lu-cslttt-06',
    name: 'Điều kiện Tin giả cho Huffman m-phân',
    expression: '(s + k − 1) mod (m − 1) = 0',
    expressionLatex: '\\[(s + k - 1) \\bmod (m - 1) = 0 \\iff k = \\big(m - 1 - ((s - 1) \\bmod (m - 1))\\big) \\bmod (m - 1)\\]',
    intuition: 'Mỗi lần gộp \\(m\\) nút thành 1, tổng số nút giảm đi đúng \\((m - 1)\\). Để kết thúc còn đúng 1 nút gốc (không bị hụt nhánh ở bước cuối), số tin ban đầu trừ 1 phải chia hết cho \\((m - 1)\\).',
    symbols: [
      { sym: '\\(s\\)', desc: 'Số tin thật ban đầu của nguồn' },
      { sym: '\\(m\\)', desc: 'Cơ số của bảng chữ cái mã (\\(m \\ge 2\\))' },
      { sym: '\\(k\\)', desc: 'Số tin giả xác suất \\(p = 0\\) cần chêm thêm ở bước đầu (\\(0 \\le k \\le m-2\\))' }
    ],
    conditions: 'Với \\(m=2\\): \\(m-1=1\\) nên \\(k \\equiv 0\\). Với \\(m \\ge 3\\): luôn kiểm tra trước khi thực hiện bước gộp đầu tiên.',
    unit: 'Số nguyên (tin)',
    derivation: 'Số nút giảm qua \\(q\\) bước gộp là \\(q(m - 1)\\), cần \\(s + k - q(m - 1) = 1\\).',
    equivalentForms: ['\\(s_{\\text{đủ}} = q(m - 1) + 1\\)'],
    example: 'Mã tam phân \\(m = 3\\) cho \\(s = 6\\) tin: \\((6-1)\\bmod 2 = 1 \\Rightarrow\\) thêm \\(k = 1\\) tin giả \\(p = 0\\).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Huffman m-phân' },
      { documentId: 'src-0002', location: 'C2 CSLTM (CSLTTT).docx · Huffman' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-05',
    chapterId: 'C3',
    unitId: 'lu-cslttt-07',
    name: 'Khoảng cách Hamming d₀ & Khả năng Phát hiện / Sửa sai',
    expression: 'd₀ = min W(u⊕v) ; s_ph = d₀ − 1 ; t = ⌊(d₀ − 1)/2⌋',
    expressionLatex: '\\[d_0 = \\min_{u \\ne v} W(u \\oplus v), \\qquad s_{\\text{ph}} = d_0 - 1, \\qquad t = \\left\\lfloor \\frac{d_0 - 1}{2} \\right\\rfloor\\]',
    intuition: 'Hình dung hai quả cầu bán kính \\(t\\) đặt quanh hai từ mã cách nhau \\(d_0\\): muốn các quả cầu không chạm nhau để sửa duy nhất, tổng hai bán kính phải nhỏ hơn \\(d_0\\) (\\(2t + 1 \\le d_0\\)).',
    symbols: [
      { sym: '\\(W(c)\\)', desc: 'Trọng số Hamming (số bit `1` trong vector \\(c\\))' },
      { sym: '\\(d_0\\)', desc: 'Khoảng cách Hamming cực tiểu của bộ mã' },
      { sym: '\\(s_{\\text{ph}}\\)', desc: 'Số sai tối đa PHÁT HIỆN được (khi chỉ phát hiện)' },
      { sym: '\\(t\\)', desc: 'Số sai tối đa SỬA được (khi chỉ sửa sai)' }
    ],
    conditions: 'Với mã tuyến tính: \\(d_0 = \\min_{c\\ne 0} W(c)\\). Nếu kết hợp sửa \\(t\\) sai và phát hiện \\(\\sigma > t\\) sai: \\(d_0 \\ge t + \\sigma + 1\\).',
    unit: 'bit',
    derivation: 'Bất đẳng thức tam giác không gian Hamming.',
    equivalentForms: ['Sửa \\(t\\) sai: \\(d_0 \\ge 2t + 1\\)', 'Phát hiện \\(s_{\\text{ph}}\\) sai: \\(d_0 \\ge s_{\\text{ph}} + 1\\)'],
    example: 'Đề mẫu 801 Câu 10: \\(d_0 = 4 \\Rightarrow\\) sửa tối đa \\(\\lfloor (4-1)/2 \\rfloor = 1\\) bit sai (hoặc phát hiện tối đa 3 bit sai).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Mã khống chế sai' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 10, 23' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-06',
    chapterId: 'C3',
    unitId: 'lu-cslttt-07',
    name: 'Giới hạn Hamming (Upper Bound) & Gilbert–Varshamov (Lower Bound)',
    expression: 'Hamming: 2^r ≥ ∑_{i=0}^t C(n, i) ; Gilbert: 2^r > ∑_{i=0}^{d₀−2} C(n−1, i)',
    expressionLatex: '\\[\\text{Hamming: } 2^r \\ge \\sum_{i=0}^{t} \\binom{n}{i}, \\qquad \\text{Gilbert–Varshamov: } 2^r > \\sum_{i=0}^{d_0-2} \\binom{n-1}{i}\\]',
    intuition: 'Hamming chặn trên hiệu suất (nếu thiếu \\(r\\) bit kiểm tra thì hình cầu không đủ chỗ chứa trong \\(2^n\\)); Gilbert chặn dưới độ dư đủ rộng để bảo đảm chắc chắn có ma trận \\(H\\) tốt.',
    symbols: [
      { sym: '\\(n, k\\)', desc: 'Độ dài từ mã và số bit thông tin' },
      { sym: '\\(r = n - k\\)', desc: 'Số bit kiểm tra dư' },
      { sym: '\\(\\binom{n}{i}\\)', desc: 'Tổ hợp chập \\(i\\) của \\(n\\) phần tử' }
    ],
    conditions: 'Hamming là điều kiện CẦN (mã hoàn hảo đạt dấu `=`); Gilbert là điều kiện ĐỦ để tồn tại mã tuyến tính có khoảng cách \\(d_0\\).',
    unit: 'Tổ hợp nhị phân (không thứ nguyên)',
    derivation: 'Đóng gói các hình cầu Hamming bán kính \\(t\\) vào không gian \\(2^n\\) điểm.',
    equivalentForms: ['Mã Hamming đơn sửa (\\(t=1\\)): \\(2^r \\ge 1 + n\\) (hoàn hảo khi \\(n = 2^r - 1\\))'],
    example: 'Mã Hamming \\((7, 4)\\) có \\(r = 3, t = 1 \\Rightarrow 2^3 = 8 = \\binom{7}{0} + \\binom{7}{1}\\) (mã hoàn hảo).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 30–35' },
      { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 12, 39' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-07',
    chapterId: 'C3',
    unitId: 'lu-cslttt-07',
    name: 'Mã hóa & Giải mã Syndrome cho Mã Khối Tuyến tính (n, k)',
    expression: 'c = u · G ; G · Hᵀ = 0 ; S = v · Hᵀ = e · Hᵀ (mod 2)',
    expressionLatex: '\\[c = u \\cdot G, \\qquad G \\cdot H^T = 0, \\qquad S = v \\cdot H^T = e \\cdot H^T \\pmod 2\\]',
    intuition: 'Syndrome \\(S\\) như máy dò dấu vân tay lỗi: mọi từ mã đúng đều cho \\(c \\cdot H^T = 0\\), nên bất kỳ bit sai nào xuất hiện trong \\(e\\) sẽ bật sáng đúng cột tương ứng của \\(H\\).',
    symbols: [
      { sym: '\\(u\\)', desc: 'Vector hàng thông tin (\\(1 \\times k\\))' },
      { sym: '\\(G, H\\)', desc: 'Ma trận sinh (\\(k \\times n\\)) và ma trận kiểm tra (\\(r \\times n\\))' },
      { sym: '\\(v = c \\oplus e\\)', desc: 'Vector thu được tại máy thu (\\(e\\) là vector lỗi)' },
      { sym: '\\(S\\)', desc: 'Vector Syndrome (\\(1 \\times r\\)) chỉ dấu vị trí lỗi' }
    ],
    conditions: 'Toàn bộ phép cộng là XOR trên \\(GF(2)\\). Nếu \\(G = [I_k \\mid P]\\) thì \\(H = [P^T \\mid I_r]\\); nếu \\(G = [P \\mid I_k]\\) thì \\(H = [I_r \\mid P^T]\\).',
    unit: 'Vector nhị phân trên \\(GF(2)\\)',
    derivation: '\\(v\\cdot H^T = (c \\oplus e)H^T = u(GH^T) \\oplus eH^T = eH^T\\).',
    equivalentForms: ['\\(c \\cdot H^T = 0 \\iff c\\) là từ mã hợp lệ'],
    example: 'Nếu \\(S^T\\) trùng cột thứ \\(j\\) của \\(H\\), lật bit thứ \\(j\\) của \\(v\\) để sửa lỗi đơn.',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 36–41' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 11, 28, 34' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-08',
    chapterId: 'C3',
    unitId: 'lu-cslttt-08',
    name: 'Đa thức Sinh g(x) & Mã hóa Hệ thống Mã Cyclic (n, k) Chuẩn KMA',
    expression: 'g(x)·h(x) = x^n + 1 ; R(x) = [x^{n−k} M(x)] mod g(x) ; C(x) = R(x) + x^{n−k} M(x)',
    expressionLatex: '\\[g(x)h(x) = x^n + 1, \\qquad R(x) = \\big(x^{n-k}M(x)\\big) \\bmod g(x), \\qquad C(x) = R(x) + x^{n-k}M(x)\\]',
    intuition: 'Nhân \\(x^{n-k}\\) đẩy \\(k\\) bit tin lên bậc cao nằm gọn bên phải, dành trọn \\(r = n-k\\) vị trí thấp bên trái chứa phần dư \\(R(x)\\) sao cho tổng đa thức chia hết \\(g(x)\\).',
    symbols: [
      { sym: '\\(g(x), h(x)\\)', desc: 'Đa thức sinh bậc \\(r = n-k\\) và đa thức kiểm tra bậc \\(k\\) trên \\(GF(2)\\)' },
      { sym: '\\(M(x)\\)', desc: 'Đa thức tin bậc \\(< k\\) theo KMA LSB-left: \\(m_0 + m_1 x + \\dots + m_{k-1}x^{k-1}\\)' },
      { sym: '\\(R(x)\\)', desc: 'Đa thức phần dư bậc \\(< r\\) (viết ở \\(r\\) bit đầu bên TRÁI `[r | m]`)' }
    ],
    conditions: 'Quy ước KMA LSB-left: `[a₀ a₁ ... a_{n-1}]` \\(\\leftrightarrow \\sum a_i x^i\\). Nếu dùng ma trận sinh \\(G = [x^i g(x)]\\) thì \\(c = u\\cdot G\\) là không hệ thống.',
    unit: 'Đa thức trên \\(GF(2)[x]\\)',
    derivation: '\\(x^r M(x) = Q(x)g(x) + R(x) \\implies x^r M(x) + R(x) = Q(x)g(x)\\) chia hết \\(g(x)\\) vì trên \\(GF(2)\\) dấu `+` trùng `-`.',
    equivalentForms: ['Mã hóa qua ma trận \\(G\\): \\(C_{\\text{nonsys}}(x) = M(x)\\cdot g(x)\\)'],
    example: 'Đề mẫu 801 Câu 20: \\((7,3),\\; g(x)=1+x^2+x^3+x^4\\), tin `010` \\(\\Rightarrow x^5 \\bmod g(x) = 1+x+x^2 \\Rightarrow\\) `1110010`.',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 42–46' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 16, 17, 20, 27' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C3-09',
    chapterId: 'C3',
    unitId: 'lu-cslttt-08',
    name: 'Giải mã Kiểm tra, Chia dịch vòng & Ngưỡng Trực giao Mã Cyclic',
    expression: 'S(x) = v(x) mod g(x) ; v_j(x) = x^j v(x) mod (x^n + 1)',
    expressionLatex: '\\[S(x) = v(x) \\bmod g(x), \\qquad v_j(x) = x^j v(x) \\bmod (x^n + 1), \\qquad W(r_j(x)) \\le t\\]',
    intuition: 'Xoay vòng từ thu từng nhịp giống như quay bánh xe đưa vị trí bit bị hỏng lọt vào vùng kiểm tra \\(r\\) bit đầu tiên; khi đó phần dư phép chia phản ánh nguyên xi vị trí lỗi!',
    symbols: [
      { sym: '\\(v(x)\\)', desc: 'Đa thức tổ hợp thu được tại máy thu' },
      { sym: '\\(S(x)\\)', desc: 'Syndrome đa thức (\\(S(x)=0\\) khi không phát hiện lỗi)' },
      { sym: '\\(j\\)', desc: 'Số bước dịch vòng phải trên vector KMA cho đến khi trọng số dư \\(W(r_j(x)) \\le t\\)' }
    ],
    conditions: 'Khi \\(W(r_j(x)) \\le t\\): cộng \\(r_j(x)\\) vào \\(v_j(x)\\) rồi dịch ngược lại \\(j\\) bước. Với giải mã ngưỡng: đếm quá bán \\(J\\) tổng kiểm tra trực giao.',
    unit: 'Đa thức trên vành \\(GF(2)[x] / (x^n + 1)\\)',
    derivation: 'Tính đóng vòng bảo đảm khi vector lỗi bị đẩy vào phần bậc \\(< r\\), chia cho \\(g(x)\\) bậc \\(r\\) giữ nguyên phần dư bằng chính \\(e_j(x)\\).',
    equivalentForms: ['\\(S(x) = e(x) \\bmod g(x)\\)'],
    example: 'Mã \\((7,4)\\) \\(g(x) = 1+x+x^3\\), thu `1011000` dịch 3 bước được `0001011` cho \\(r_3(x)=1 \\Rightarrow\\) sửa về `1011100`.',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Trang 45–47 (Dịch vòng & Giải mã ngưỡng)' },
      { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 40' }
    ],
    verificationStatus: 'independently_verified'
  },

  // ==================== CHƯƠNG 4 ====================
  {
    id: 'F-C4-01',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    name: 'Điều kiện Trực giao L² & Hệ số Khai triển Tổng quát',
    expression: '∫_a^b φᵢ(t) φⱼ*(t) dt = 0 (i≠j) ; cₖ = [∫_a^b s(t) φₖ*(t) dt] / ||φₖ||²',
    expressionLatex: '\\[\\int_a^b \\varphi_i(t)\\varphi_j^*(t)\\,dt = 0 \\; (i \\ne j), \\qquad c_k = \\frac{\\int_a^b s(t)\\varphi_k^*(t)\\,dt}{\\int_a^b |\\varphi_k(t)|^2\\,dt}\\]',
    intuition: 'Hai hàm trực giao giống như hai trục tọa độ vuông góc: chiếu tín hiệu lên mỗi trục cho tọa độ \\(c_k\\) độc lập, và năng lượng tổng bằng tổng bình phương các tọa độ (Pythagore tổng quát).',
    symbols: [
      { sym: '\\(\\varphi_k(t)\\)', desc: 'Hàm cơ sở thứ \\(k\\) của hệ trực giao trên \\([a, b]\\)' },
      { sym: '\\(c_k\\)', desc: 'Hệ số khai triển \\(s(t) = \\sum c_k\\varphi_k(t)\\) tối ưu theo MMSE' },
      { sym: '\\(\\|\\varphi_k\\|^2\\)', desc: 'Chuẩn bình phương \\(\\int_a^b |\\varphi_k(t)|^2 dt\\) (bằng 1 nếu trực chuẩn)' }
    ],
    conditions: 'Áp dụng trong không gian năng lượng hữu hạn \\(L^2[a, b]\\). Nếu \\(x \\perp y\\) thì \\(E_{x+y} = E_x + E_y\\).',
    unit: 'Theo thứ nguyên tín hiệu',
    derivation: 'Triệt tiêu đạo hàm riêng của sai số bình phương trung bình \\(\\int|s(t) - \\sum c_k\\varphi_k(t)|^2 dt\\) theo \\(c_k\\).',
    equivalentForms: ['Parseval tổng quát: \\(E_s = \\int_a^b |s(t)|^2 dt = \\sum_k |c_k|^2 \\|\\varphi_k\\|^2\\)'],
    example: 'Hệ sin/cos trên một chu kỳ \\(T\\) trực giao với \\(\\|\\cos(n\\omega_0 t)\\|^2 = T/2\\).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Khai triển trực giao' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 12' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C4-02',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    name: 'Chuỗi Fourier Phức & Công suất Tín hiệu Tuần hoàn',
    expression: 's(t) = ∑_{n=-∞}^∞ Cₙ e^{jnω₀t} ; Cₙ = (1/T)∫_{-T/2}^{T/2} s(t) e^{−jnω₀t} dt ; P = ∑ |Cₙ|²',
    expressionLatex: '\\[s(t) = \\sum_{n=-\\infty}^{\\infty} C_n e^{jn\\omega_0 t}, \\qquad C_n = \\frac{1}{T}\\int_{-T/2}^{T/2} s(t)e^{-jn\\omega_0 t}\\,dt, \\qquad P = \\sum_{n=-\\infty}^{\\infty} |C_n|^2\\]',
    intuition: 'Tín hiệu tuần hoàn chu kỳ \\(T\\) chỉ chứa các tần số bội nguyên của tần số cơ bản \\(\\omega_0 = 2\\pi/T\\), tạo thành phổ vạch rời rạc.',
    symbols: [
      { sym: '\\(T, \\omega_0\\)', desc: 'Chu kỳ cơ bản [s] và tần số góc cơ bản \\(\\omega_0 = 2\\pi/T\\)' },
      { sym: '\\(C_n\\)', desc: 'Biên độ phổ phức tại vạch tần số \\(n\\omega_0\\)' },
      { sym: '\\(P\\)', desc: 'Công suất trung bình của tín hiệu tuần hoàn [W hoặc V²]' }
    ],
    conditions: 'Thỏa mãn điều kiện Dirichlet; tín hiệu tuần hoàn khác 0 luôn là TÍN HIỆU CÔNG SUẤT (\\(E = \\infty, 0 < P < \\infty\\)).',
    unit: '\\(C_n\\): [V]; \\(P\\): [V²] (trên tải \\(1\\,\\Omega\\))',
    derivation: 'Khai triển trực giao trên họ hàm mũ phức \\(\\{e^{jn\\omega_0 t}\\}\\) trên chu kỳ \\(T\\).',
    equivalentForms: ['Lượng giác: \\(C_n = \\frac{a_n - j b_n}{2}\\) (\\(n>0\\)); \\(C_0 = \\frac{a_0}{2}\\); \\(|C_{-n}| = |C_n|\\)'],
    example: 'Hàm chẵn có \\(b_n = 0\\) (chỉ DC & cos); hàm lẻ có \\(a_0 = a_n = 0\\) (chỉ sin).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Chuỗi Fourier' },
      { documentId: 'src-0005', location: 'CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C4-03',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    name: 'Biến đổi Fourier (Phổ Liên tục) & Đẳng thức Parseval / Rayleigh',
    expression: 'S(ω) = ∫_{-∞}^∞ s(t) e^{−jωt} dt ; E = ∫_{-∞}^∞ |s(t)|² dt = (1/2π) ∫_{-∞}^∞ |S(ω)|² dω',
    expressionLatex: '\\[S(\\omega) = \\int_{-\\infty}^{\\infty} s(t)e^{-j\\omega t}\\,dt, \\qquad E = \\int_{-\\infty}^{\\infty} |s(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |S(\\omega)|^2\\,d\\omega\\]',
    intuition: 'Khi chu kỳ \\(T\\to\\infty\\) để thành xung đơn lẻ không tuần hoàn, các vạch phổ sát lại thành dải phổ liên tục \\(S(\\omega)\\) nhưng tổng năng lượng vẫn bảo toàn tuyệt đối.',
    symbols: [
      { sym: '\\(S(\\omega)\\)', desc: 'Mật độ phổ liên tục của tín hiệu năng lượng không tuần hoàn' },
      { sym: '\\(E\\)', desc: 'Năng lượng toàn phần [J hoặc V²·s]' },
      { sym: '\\(|S(\\omega)|^2\\)', desc: 'Mật độ phổ năng lượng (ESD)' }
    ],
    conditions: 'Tín hiệu năng lượng khả tích tuyệt đối \\(\\int |s(t)|dt < \\infty\\); tích chập \\(s_1 * s_2 \\leftrightarrow S_1(\\omega)S_2(\\omega)\\).',
    unit: '\\(S(\\omega)\\): [V·s]; \\(E\\): [V²·s]',
    derivation: 'Giới hạn của chuỗi Fourier khi \\(T \\to \\infty\\) (\\(\\omega_0 \\to d\\omega\\)).',
    equivalentForms: ['Theo tần số \\(f\\): \\(E = \\int_{-\\infty}^{\\infty} |S(f)|^2 df\\)', 'Xung chữ nhật \\((A, \\tau)\\): \\(S(\\omega) = A\\tau \\operatorname{sinc}(\\omega\\tau/2)\\)'],
    example: 'Xung chữ nhật \\(A = 4\\text{ V}, \\tau = 2\\text{ ms} \\Rightarrow |S(0)| = 8\\text{ mV}\\cdot\\text{s}\\), \\(f_1 = 500\\text{ Hz}\\), \\(E = 0{,}032\\text{ V}^2\\cdot\\text{s}\\).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Tích phân Fourier & Phổ xung' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 29, 31' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C4-04',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    name: 'Hàm Tự tương quan R(τ) & Định lý Wiener–Khinchin G(ω)',
    expression: 'G(ω) = ∫_{-∞}^∞ R(τ) e^{−jωτ} dτ ; P = R(0) = (1/2π) ∫_{-∞}^∞ G(ω) dω',
    expressionLatex: '\\[G(\\omega) = \\int_{-\\infty}^{\\infty} R(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad P = R(0) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G(\\omega)\\,d\\omega\\]',
    intuition: 'Tín hiệu ngẫu nhiên không có phổ Fourier trực tiếp, nên ta đo hàm tự tương quan \\(R(\\tau)\\) ở miền thời gian rồi biến đổi Fourier sang phổ công suất \\(G(\\omega) \\ge 0\\).',
    symbols: [
      { sym: '\\(R(\\tau)\\)', desc: 'Hàm tự tương quan \\(E[X(t)X(t+\\tau)]\\) của QTNN dừng nghĩa rộng' },
      { sym: '\\(G(\\omega)\\)', desc: 'Mật độ phổ công suất (PSD) của QTNN dừng' },
      { sym: '\\(P = R(0)\\)', desc: 'Công suất trung bình toàn phần \\(E[X^2(t)] \\ge |R(\\tau)|\\)' }
    ],
    conditions: 'QTNN dừng nghĩa rộng (WSS): \\(m_X = \\text{const}\\), \\(R(\\tau) = R(-\\tau)\\), \\(G(\\omega) \\ge 0\\) chẵn.',
    unit: '\\(R(\\tau)\\): [V²]; \\(G(\\omega)\\): [W/Hz hoặc V²/Hz]',
    derivation: 'Định lý Wiener–Khinchin chứng minh \\(R(\\tau) \\leftrightarrow G(\\omega)\\) là cặp biến đổi Fourier.',
    equivalentForms: ['Phương sai: \\(\\sigma_X^2 = R(0) - m_X^2\\)', 'Lorentz: \\(P_0 e^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2\\alpha P_0}{\\alpha^2 + \\omega^2}\\)'],
    example: '\\(R(\\tau) = 9e^{-4|\\tau|} + 16 \\Rightarrow P = 25, P_{\\text{DC}} = 16, \\sigma_X^2 = 9, G(\\omega) = \\frac{72}{16+\\omega^2} + 32\\pi\\delta(\\omega)\\).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Quá trình ngẫu nhiên & Wiener–Khinchin' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 24, 33, 40' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C4-05',
    chapterId: 'C4',
    unitId: 'lu-cslttt-10',
    name: 'Biến đổi Hilbert & Tín hiệu Giải tích (Analytic Signal)',
    expression: 'ŝ(t) = (1/π)∫ s(τ)/(t−τ) dτ ; H_H(jω) = −j·sgn(ω) ; z(t) = s(t) + j·ŝ(t)',
    expressionLatex: '\\[\\hat{s}(t) = \\frac{1}{\\pi}\\int_{-\\infty}^{\\infty} \\frac{s(\\tau)}{t - \\tau}\\,d\\tau, \\qquad H_H(j\\omega) = -j\\operatorname{sgn}(\\omega), \\qquad z(t) = s(t) + j\\hat{s}(t)\\]',
    intuition: 'Hilbert xoay pha \\(-90^\\circ\\) toàn bộ thành phần tần số dương (giữ nguyên biên độ, xóa DC); ghép thành \\(z(t) = s + j\\hat{s}\\) giúp triệt tiêu hoàn toàn nửa phổ tần số âm \\(\\omega < 0\\).',
    symbols: [
      { sym: '\\(\\hat{s}(t)\\)', desc: 'Liên hợp Hilbert của \\(s(t)\\) (\\(\\int s(t)\\hat{s}(t)\\,dt = 0\\))' },
      { sym: '\\(z(t)\\)', desc: 'Tín hiệu giải tích có phổ chỉ tồn tại tại \\(\\omega \\ge 0\\)' },
      { sym: '\\(Z(\\omega)\\)', desc: '\\(Z(\\omega) = 2S(\\omega)\\) với \\(\\omega > 0\\), bằng \\(0\\) với \\(\\omega < 0\\)' }
    ],
    conditions: '\\(\\mathcal{H}\\{\\text{hằng số}\\} = 0\\); \\(s(t) \\perp \\hat{s}(t)\\); \\(E_z = 2E_s\\) (khi không có DC); tuần hoàn đổi \\(\\cos\\to\\sin\\), \\(\\sin\\to -\\cos\\).',
    unit: '[V]',
    derivation: 'Tích chập với \\(1/(\\pi t)\\) tương ứng nhân phổ với \\(-j\\operatorname{sgn}(\\omega)\\) nên \\(1 + \\operatorname{sgn}(\\omega)\\) triệt tiêu \\(\\omega < 0\\).',
    equivalentForms: ['\\(\\mathcal{H}\\{\\cos\\omega_0 t\\} = \\sin\\omega_0 t\\)', '\\(\\mathcal{H}\\{\\sin\\omega_0 t\\} = -\\cos\\omega_0 t\\)', '\\(\\mathcal{H}\\{\\hat{s}(t)\\} = -s(t)\\)'],
    example: 'Với \\(s(t) = A\\cos(\\omega_0 t + \\varphi)\\) thì \\(\\hat{s}(t) = A\\sin(\\omega_0 t + \\varphi)\\) và \\(z(t) = A e^{j(\\omega_0 t + \\varphi)}\\).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Biến đổi Hilbert & Tín hiệu giải tích' },
      { documentId: 'src-0005', location: 'CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C4-06',
    chapterId: 'C4',
    unitId: 'lu-cslttt-10',
    name: 'Đường bao, Pha–Tần số Tức thời & Chuỗi Lấy mẫu Kotelnikov',
    expression: 'A(t) = √[s² + ŝ²] ; ω(t) = d[arctan(ŝ/s)]/dt ; Δt_max = 1/(2f_c) = π/ω_c',
    expressionLatex: '\\[A(t) = \\sqrt{s^2(t) + \\hat{s}^2(t)}, \\qquad \\omega(t) = \\frac{d\\Phi(t)}{dt}, \\qquad \\Delta t_{\\max} = \\frac{1}{2f_c} = \\frac{\\pi}{\\omega_c}\\]',
    intuition: 'Chuyển \\(z(t)\\) sang tọa độ cực tách rạch ròi đường bao \\(A(t)\\) và góc quay \\(\\Phi(t)\\). Kotelnikov chứng minh mọi tín hiệu băng thông \\(f_c\\) được khôi phục nguyên vẹn từ các mẫu cách đều \\(\\Delta t = 1/(2f_c)\\).',
    symbols: [
      { sym: '\\(A(t)\\)', desc: 'Đường bao (biên độ tức thời) của tín hiệu' },
      { sym: '\\(\\Phi(t)\\)', desc: 'Pha tức thời \\(\\arctan(\\hat{s}/s)\\) [rad]' },
      { sym: '\\(\\omega(t)\\)', desc: 'Tần số góc tức thời \\(d\\Phi/dt\\) [rad/s] (\\(f(t) = \\omega(t)/(2\\pi)\\) [Hz])' },
      { sym: '\\(\\Delta t_{\\max}\\)', desc: 'Chu kỳ lấy mẫu tối đa theo Kotelnikov (tần số mẫu \\(f_s \\ge 2f_c\\))' }
    ],
    conditions: 'Kotelnikov yêu cầu phổ tín hiệu bằng 0 hoàn toàn ngoài băng tần \\(|f| \\le f_c\\).',
    unit: '\\(A(t)\\): [V]; \\(\\omega(t)\\): [rad/s]; \\(\\Delta t\\): [s]',
    derivation: 'Dạng cực \\(z(t) = A(t)e^{j\\Phi(t)}\\); chuỗi Kotelnikov khai triển trực giao bằng họ hàm \\(\\operatorname{sinc}\\).',
    equivalentForms: ['\\(s(t) = \\sum_{k=-\\infty}^{\\infty} s(k\\Delta t)\\frac{\\sin[\\omega_c(t-k\\Delta t)]}{\\omega_c(t-k\\Delta t)}\\)'],
    example: '\\(z(t) = 5e^{j(100\\pi t + 2\\sin 10\\pi t)} \\Rightarrow A(t)=5\\text{ V},\\; f(t) = 50 + 10\\cos(10\\pi t)\\text{ Hz}\\).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Kotelnikov & Không gian tín hiệu' },
      { documentId: 'src-0005', location: 'CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C4-07',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    name: 'Co giãn Tỉ lệ Fourier, Đáy B & Thể tích Tín hiệu V_s',
    expression: 's(a·t) ↔ (1/|a|)·S(ω/a) ; B = ΔF·T_s ; V_s = T_s·ΔF·D',
    expressionLatex: '\\[s(at) \\longleftrightarrow \\frac{1}{|a|}S\\!\\left(\\frac{\\omega}{a}\\right), \\qquad B = \\Delta F \\cdot T_s, \\qquad V_s = T_s \\cdot \\Delta F \\cdot D\\]',
    intuition: 'Nén thời gian khiến phổ bung rộng. Tích thời gian–băng thông gọi là ĐÁY tín hiệu \\(B\\) (\\(B \\gg 1\\) chống nhiễu tốt), nhân thêm dải động \\(D\\) cho THỂ TÍCH tín hiệu \\(V_s\\).',
    symbols: [
      { sym: '\\(T_s, \\Delta F\\)', desc: 'Thời gian tồn tại [s] và bề rộng phổ tín hiệu [Hz]' },
      { sym: '\\(B = \\Delta F\\cdot T_s\\)', desc: 'Đáy tín hiệu (KMA còn viết \\(B = f_c T\\); số bậc tự do là \\(N = 2B\\))' },
      { sym: '\\(D\\)', desc: 'Dải động tín hiệu \\(\\log_2(P_{\\max}/P_{\\min})\\) (hoặc tính theo dB)' },
      { sym: '\\(V_s\\)', desc: 'Thể tích tín hiệu — điều kiện truyền dẫn là \\(V_{\\text{kênh}} \\ge V_s\\)' }
    ],
    conditions: 'Xung đơn giản \\(B \\approx 1\\); tín hiệu trải phổ / phức tạp \\(B \\gg 1\\).',
    unit: '\\(B\\): không thứ nguyên',
    derivation: 'Phép đổi biến \\(u = a t\\) trong tích phân Fourier và ghép 3 thông số vật lý chính của tín hiệu.',
    equivalentForms: ['Chuẩn vector tín hiệu theo đáy \\(B\\): \\(\\|X\\| = \\sqrt{2BP_s}\\)'],
    example: 'Nén độ rộng xung 4 lần (từ 2 ms xuống 0,5 ms) làm bề rộng phổ chính tăng 4 lần (từ 500 Hz lên 2000 Hz).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Tính chất Fourier & Mục 4.3.2, 4.4.2' }
    ],
    verificationStatus: 'independently_verified'
  },
  {
    id: 'F-C4-08',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    name: 'Tạp âm Trắng (White Noise): Tự tương quan & Mật độ Phổ Công suất',
    expression: 'G_w(ω) = N₀ / 2 (∀ω) ↔ R_w(τ) = (N₀ / 2)·δ(τ)',
    expressionLatex: '\\[G_w(\\omega) = \\frac{N_0}{2} \\; (\\forall \\omega \\in \\mathbb{R}) \\quad \\longleftrightarrow \\quad R_w(\\tau) = \\frac{N_0}{2}\\,\\delta(\\tau)\\]',
    intuition: 'Tạp âm trắng chứa mọi tần số đồng đều như ánh sáng trắng; vì phổ trải đều ra vô cực nên hai mẫu tại hai thời điểm khác nhau dù rất gần vẫn hoàn toàn không tương quan.',
    symbols: [
      { sym: '\\(N_0\\)', desc: 'Mật độ phổ công suất tạp âm một phía [W/Hz] (\\(f \\ge 0\\))' },
      { sym: '\\(\\delta(\\tau)\\)', desc: 'Hàm xung đơn vị Dirac tại \\(\\tau = 0\\)' }
    ],
    conditions: 'Qua bộ lọc thông thấp lý tưởng băng thông \\(F\\) [Hz], công suất tạp âm giữ lại là hữu hạn: \\(P_n = N_0 F\\).',
    unit: '\\(G_w(\\omega)\\): [W/Hz]; \\(P_n\\): [W]',
    derivation: 'Biến đổi Fourier ngược của hằng số \\(N_0/2\\) theo \\(\\omega\\) cho \\(\\frac{N_0}{2}\\delta(\\tau)\\).',
    equivalentForms: ['Qua bộ lọc thông thấp băng \\(F\\): \\(P_n = \\frac{1}{2\\pi}\\int_{-2\\pi F}^{2\\pi F}\\frac{N_0}{2}\\,d\\omega = N_0 F\\)'],
    example: 'Giải thích trực tiếp số hạng \\(P_n = N_0 F\\) trong Định lý Shannon–Hartley ở Chương 2.',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Tạp âm trắng' }
    ],
    verificationStatus: 'official_source'
  },
  {
    id: 'F-C4-09',
    chapterId: 'C4',
    unitId: 'lu-cslttt-10',
    name: 'Tích vô hướng, Chuẩn Vector & Khoảng cách Euclid Không gian L²',
    expression: '⟨s₁, s₂⟩ = ∫ s₁s₂* dt ; ||X|| = √(2BP) ; d²(s₁, s₂) = E₁ + E₂ − 2 Re⟨s₁, s₂⟩',
    expressionLatex: '\\[\\langle s_1, s_2 \\rangle = \\int_0^T s_1(t)s_2^*(t)\\,dt, \\qquad \\|X\\| = \\sqrt{2BP_s}, \\qquad d^2(s_1, s_2) = E_1 + E_2 - 2\\operatorname{Re}\\langle s_1, s_2 \\rangle\\]',
    intuition: 'Tín hiệu càng có đáy \\(B\\) lớn thì vector \\(\\|X\\| = \\sqrt{2BP_s}\\) càng dài; khoảng cách Euclid \\(d(s_1, s_2)\\) càng rộng thì máy thu càng khó nhầm lẫn giữa hai tín hiệu.',
    symbols: [
      { sym: '\\(E_1, E_2\\)', desc: 'Năng lượng của tín hiệu \\(s_1(t)\\) và \\(s_2(t)\\) trên \\([0, T]\\)' },
      { sym: '\\(\\|X\\|\\)', desc: 'Chuẩn (độ dài) vector biểu diễn tín hiệu trong không gian \\(N = 2B\\) chiều' },
      { sym: '\\(d(s_1, s_2)\\)', desc: 'Khoảng cách Euclid giữa hai điểm tín hiệu' }
    ],
    conditions: 'Trực giao (\\(\\langle s_1, s_2 \\rangle = 0\\)) cùng năng lượng \\(E\\) có \\(d = \\sqrt{2E}\\); đối cực (\\(-s_1\\)) có \\(d = 2\\sqrt{E}\\).',
    unit: '\\(E\\): [J]; \\(d\\): [\\(\\sqrt{\\text{J}}\\)]',
    derivation: 'Khai triển bình phương chuẩn hiệu \\(\\|s_1 - s_2\\|^2\\) và năng lượng chuỗi Kotelnikov.',
    equivalentForms: ['Hệ số tương quan chuẩn hóa: \\(\\rho = \\frac{\\operatorname{Re}\\langle s_1, s_2 \\rangle}{\\sqrt{E_1 E_2}} \\in [-1, 1]\\)'],
    example: 'BPSK đối cực (\\(d = 2\\sqrt{E}\\)) có khoảng cách lớn gấp \\(\\sqrt{2}\\) lần so với FSK trực giao (\\(d = \\sqrt{2E}\\)).',
    sources: [
      { documentId: 'src-0016', location: 'Chương 4.pdf · Mục 4.3.2.3 Biểu diễn hình học' }
    ],
    verificationStatus: 'independently_verified'
  }
];

export const NOTATION_CONVENTIONS = [
  {
    id: 'not-cyclic-order',
    title: 'Thứ tự Bit ↔ Đa thức trong Mã Cyclic (n, k) & Ma trận sinh G',
    kmaConvention:
      'LSB-LEFT (\\(x^0\\) đứng bên TRÁI): Vector \\(c = [a_0, a_1, \\dots, a_{n-1}]\\) tương ứng với đa thức \\(C(x) = a_0 + a_1 x + \\dots + a_{n-1}x^{n-1}\\). Ví dụ \\(g(x) = 1 + x^2 + x^3 + x^4\\) (\\(n=7\\)) viết là `1011100`. Từ mã hệ thống \\(C(x) = R(x) + x^{n-k}M(x)\\) viết là `[r₀..r_{r-1} | m₀..m_{k-1}]` (bit kiểm tra TRÁI, bit tin PHẢI).',
    alternativeConvention:
      'MSB-LEFT (một số sách ngoài KMA): \\(c = [a_{n-1}, \\dots, a_1, a_0] \\leftrightarrow a_{n-1}x^{n-1} + \\dots + a_0\\). Khi đó mã hệ thống viết là `[m | r]` (bit tin TRÁI, bit kiểm tra PHẢI).',
    conversionRule:
      'Chuyển giữa 2 quy ước bằng cách ĐẢO NGƯỢC toàn bộ thứ tự chuỗi bit (\\(0 \\leftrightarrow n-1\\)). Trong đề KMA: khi hỏi ma trận sinh \\(G\\) (Đề mẫu Câu 11), hàng của \\(G\\) là \\(x^i g(x)\\); khi chỉ cho \\(g(x)\\) và tin \\(u\\) (Đề mẫu Câu 20, KTHP Câu 24, GK Câu 35), luôn dùng MÃ HỆ THỐNG \\([r \\mid m]\\)!',
    impactExample:
      'Đề mẫu 801 Câu 20: Cyclic \\((7,3)\\), \\(g(x) = 1 + x^2 + x^3 + x^4\\), tin `010` \\(\\to\\) KMA hệ thống `[r|m]` = `1110010` (đáp án chuẩn); còn nhân thẳng \\(u\\cdot G = x\\cdot g(x) =\\) `0101110`.',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Slide 44' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 11, 20' },
      { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 24' }
    ]
  },
  {
    id: 'not-cond-self-info',
    title: 'Đính chính thuật ngữ \\(I(a_i/b_j)\\) vs \\(I(a_i; b_j)\\) trong đề thi các khóa',
    kmaConvention:
      'Chuẩn toán học & Đề mẫu 801 (Câu 19, 21, 26): \\(I(a_i/b_j) = -\\log p(a_i\\mid b_j)\\) là LƯỢNG THÔNG TIN CÓ ĐIỀU KIỆN (tự tin hậu nghiệm của \\(a_i\\) khi đã thu \\(b_j\\)). Còn Lượng thông tin TƯƠNG HỖ riêng là \\(I(a_i; b_j) = \\log\\frac{p(a_i\\mid b_j)}{p(a_i)}\\).',
    alternativeConvention:
      'LỖI NGUỒN ĐÃ PHÁT HIỆN (KTHP 2021–2022 Câu 25, 29, 30 & GK 2024 L02 Câu 9): Ghi đề bài "Tính lượng thông tin tương hỗ \\(I(a_i/b_j)\\)" nhưng đáp án được chấm lại bằng đúng công thức \\(-\\log_2 p(a_i\\mid b_j)\\)!',
    conversionRule:
      'Mọi câu hỏi chuẩn trên website phân biệt rạch ròi \\(I(a_i/b_j)\\) và \\(I(a_i; b_j)\\). Các câu KTHP/L02 có chữ viết lẫn lộn được cô lập (`examEligible: false, validationStatus: "ambiguous"`) kèm ghi chú minh bạch.',
    impactExample:
      'Nếu \\(p(a_1) = 0{,}5\\) và \\(p(a_1\\mid b_1) = 0{,}8\\): \\(I(a_1/b_1) = -\\log_2(0{,}8) = 0{,}3219\\) bit (có điều kiện), khác hẳn \\(I(a_1; b_1) = \\log_2(0{,}8/0{,}5) = 0{,}6781\\) bit (tương hỗ)!',
    sources: [
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 19, 21, 26' },
      { documentId: 'src-0073', location: 'Đề cuối kỳ 2021–2022 · Câu 25, 29, 30 (errata)' },
      { documentId: 'src-0053', location: 'Giữa kỳ 2024 L02 · Câu 9 (errata)' }
    ]
  },
  {
    id: 'not-huffman-branch',
    title: 'Quy ước Gán bit Nhánh Cây Huffman & Đồng hạng (Tie-breaking)',
    kmaConvention:
      'Quy ước Slide Chương 3 KMA: Sắp xác suất GIẢM DẦN từ trên xuống; tại mỗi bước gộp 2 nút nhỏ nhất, nhánh TRÊN gán `1` và nhánh DƯỚI gán `0`. Đọc chuỗi bit từ GỐC đến LÁ.',
    alternativeConvention:
      'Một số giáo trình khác gán nhánh trên `0`, nhánh dưới `1` hoặc đẩy nút tổng xuống cuối nhóm đồng hạng thay vì chèn lên trên.',
    conversionRule:
      'Độ dài từng từ mã \\(l_i\\), độ dài trung bình \\(L_{\\text{tb}}\\), hiệu suất \\(\\eta\\) và độ dư \\(D_{\\text{mã}}\\) LÀ BẤT BIẾN dưới mọi quy ước gán bit.',
    impactExample:
      'Trong Đề mẫu Câu 38 (\\(a_7 = a_8 = 1/64\\)), giữ ổn định cho `a₇ = 000001` (6 bit), hoặc đẩy nút gộp lên trên cho `000101` — đều có \\(l_7 = 6\\) và \\(L_{\\text{tb}} = 2{,}03125\\).',
    sources: [
      { documentId: 'src-0015', location: 'Chương 3.pdf · Thuật toán Huffman' },
      { documentId: 'src-0017', location: 'co-so-ly-thuyet-truyen-tin-de-mau.pdf · Câu 38' }
    ]
  },
  {
    id: 'not-info-units',
    title: 'Đơn vị Đo Thông tin & Phổ Công suất 1 phía / 2 phía',
    kmaConvention:
      '• Cơ số \\(\\log_2 \\leftrightarrow\\) bit; \\(\\ln \\leftrightarrow\\) nat; \\(\\lg \\leftrightarrow\\) hart. Quy đổi: \\(1\\text{ bit} = \\ln 2 \\approx 0{,}6931\\text{ nat} = \\lg 2 \\approx 0{,}3010\\text{ hart}\\).\n• Phổ công suất 2 phía \\(G(\\omega)\\) trên \\((-\\infty, +\\infty)\\) có hệ số \\(1/(2\\pi)\\): \\(P = \\frac{1}{2\\pi}\\int G(\\omega)\\,d\\omega\\); tạp âm trắng có \\(G(\\omega) = N_0/2\\) (2 phía) hoặc \\(N_0\\) (1 phía \\(f \\ge 0\\)).',
    alternativeConvention:
      'Khi lấy tích phân theo tần số \\(f\\) [Hz] thì mất hệ số \\(1/(2\\pi)\\): \\(P = \\int_{-\\infty}^{\\infty} G(f)\\,df = \\int_0^{\\infty} G_1(f)\\,df\\).',
    conversionRule:
      'Luôn kiểm tra đơn vị đề bài yêu cầu ở cuối câu (`bit`, `nat`, `hart`, hay `bps`) và biến lấy tích phân (\\(\\omega\\) hay \\(f\\)).',
    impactExample:
      '\\(I = 4\\) bit \\(\\Rightarrow 4 \\times \\ln 2 = 2{,}7726\\) nat \\(= 4 \\times \\lg 2 = 1{,}2041\\) hart.',
    sources: [
      { documentId: 'src-0014', location: 'Chương 2.pdf · Đơn vị đo thông tin' },
      { documentId: 'src-0016', location: 'Chương 4.pdf · Mật độ phổ công suất' }
    ]
  }
];

export const PROBLEM_TAXONOMY = [
  {
    id: 'prob-01-info-entropy',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    title: 'Dạng 1: Tính Tự tin I(aᵢ), Entropy H(A), Hệ số nén & Độ dư Nguồn',
    frequencyBadge: 'Rất hay thi · Đề mẫu Q1, Q2, Q25',
    relatedFormulaIds: ['F-C2-01', 'F-C2-02', 'F-C2-03'],
    standardProcedure: {
      recognize: 'Đề cho nguồn \\(s\\) tin kèm bảng xác suất \\(p(a_i)\\) (hoặc biến cố phức hợp nhiều nguồn) và hỏi \\(I(a_i), H(A), H_{\\max}, \\mu_1, D_n, H\'(A)\\).',
      givens: 'Số tin \\(s\\), từng \\(p(a_i)\\), đơn vị yêu cầu (bit / nat / hart) và thời gian dấu \\(\\tau_{\\text{tb}}\\) (nếu hỏi bit/s).',
      target: 'Xác định \\(I(a_i), H(A), \\mu_1 = H(A)/H_{\\max}, D_1 = 1 - \\mu_1\\) hoặc \\(H\'(A) = H(A)/\\tau_{\\text{tb}}\\).',
      formula: '\\(I(a_i) = -\\log_m p(a_i);\\quad H(A) = -\\sum p(a_i)\\log_m p(a_i);\\quad H_{\\max} = \\log_m s\\).',
      conditions: 'Kiểm tra \\(\\sum p(a_i) = 1\\); chọn đúng cơ số log ứng với đơn vị hỏi (2: bit, e: nat, 10: hart).',
      transform: 'Với các phân số \\(1/2^k\\), tính theo Bit ra số hữu tỷ trước rồi nhân \\(\\ln 2\\) (sang Nat) hoặc \\(\\lg 2\\) (sang Hart).',
      steps: 'Gom các tin đồng xác suất, cộng dồn ra \\(H(A)\\), rồi chia \\(\\log_m s\\) để lấy \\(\\mu_1\\) và \\(D_1 = 1 - \\mu_1\\).',
      verify: 'Kiểm tra \\(0 \\le H(A) \\le \\log_m s\\) và \\(0 \\le \\mu_1, D_1 \\le 1\\).',
      conclude: 'Kết luận kèm đơn vị chuẩn (bit, bit/tin, nat, %, bit/s).',
      commonMistakes: 'Quên dấu trừ, nhầm cơ số log (tính bit trong khi đề hỏi nat), hoặc nhầm \\(\\mu_1\\) với \\(D_1\\).'
    },
    workedExample: {
      problem: 'Nguồn rời rạc gồm 4 tin \\(p = (1/2, 1/4, 1/8, 1/8)\\). Tính \\(H(A)\\), \\(H_{\\max}\\), độ dư \\(D_1\\) và đổi \\(H(A)\\) sang Nat.',
      solution: '\\(H_{\\text{bit}}(A) = 0{,}5(1) + 0{,}25(2) + 2\\times 0{,}125(3) = 1{,}75\\) bit/tin; \\(H_{\\max} = \\log_2 4 = 2\\) bit/tin; \\(D_1 = 1 - 1{,}75/2 = 12{,}5\\%\\); \\(H_{\\text{nat}}(A) = 1{,}75 \\ln 2 \\approx 1{,}213\\) nat/tin.'
    }
  },
  {
    id: 'prob-02-dmc-bayes',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    title: 'Dạng 2: Giải Kênh Rời rạc (DMC) — Ma trận P(B|A), Bayes & I(A; B)',
    frequencyBadge: 'Cốt lõi · Đề mẫu Q5, Q13, Q19, Q21, Q26',
    relatedFormulaIds: ['F-C2-04', 'F-C2-05', 'F-C2-06'],
    standardProcedure: {
      recognize: 'Đề cho phân bố đầu vào \\(p(a_i)\\) và ma trận chuyển kênh \\(p(b_j\\mid a_i)\\), hỏi \\(p(b_j), p(a_i\\mid b_j), I(a_i/b_j), H(A\\mid B), H(B\\mid A), I(A; B)\\).',
      givens: 'Vector \\(p(a_i)\\) và ma trận chuyển kích thước \\(s \\times t\\) (kiểm tra tổng mỗi hàng bằng 1).',
      target: 'Xác suất hậu nghiệm / tự tin có điều kiện / độ bất định kênh / thông tin tương hỗ.',
      formula: '\\(p(a_i,b_j)=p(a_i)p(b_j\\mid a_i);\\; p(b_j)=\\sum_i p(a_i,b_j);\\; p(a_i\\mid b_j)=\\frac{p(a_i,b_j)}{p(b_j)};\\; I(A;B)=H(A)-H(A\\mid B)\\).',
      conditions: 'Chỉ các phần tử \\(p(a_i, b_j) > 0\\) mới đóng góp vào các tổng Entropy.',
      transform: 'Lập bảng 2 chiều \\(p(a_i, b_j)\\) bằng cách nhân hàng \\(i\\) với \\(p(a_i)\\), rồi cộng theo cột để lấy \\(p(b_j)\\).',
      steps: 'Tính \\(H(A)\\), \\(H(B)\\), \\(H(B\\mid A) = \\sum_i p(a_i)H(\\text{hàng }i)\\) rồi suy ra \\(I(A;B) = H(B) - H(B\\mid A)\\).',
      verify: 'Kiểm chứng chéo hai vế \\(H(A) - H(A\\mid B) = H(B) - H(B\\mid A) \\ge 0\\).',
      conclude: 'Đối chiếu làm tròn 3–4 chữ số thập phân theo phương án.',
      commonMistakes: 'Nhân nhầm xác suất đầu vào theo cột thay vì theo hàng; làm tròn quá sớm ở bước trung gian.'
    },
    workedExample: {
      problem: 'Kênh nhị phân \\(p(a_1)=0{,}6; p(a_2)=0{,}4; p(b_1\\mid a_1)=0{,}8; p(b_2\\mid a_2)=0{,}9\\). Tính \\(I(A; B)\\).',
      solution: '\\(p(b_1)=0{,}52, p(b_2)=0{,}48 \\Rightarrow H(B)=0{,}99885\\) bit; \\(H(B\\mid A)=0{,}6 H_2(0{,}8)+0{,}4 H_2(0{,}1)=0{,}62076\\) bit \\(\\Rightarrow I(A;B)=0{,}3781\\) bit.'
    }
  },
  {
    id: 'prob-03-bsc-capacity',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    title: 'Dạng 3: Kênh Đối xứng (BSC) & Kênh Liên tục Shannon–Hartley',
    frequencyBadge: 'Thường gặp · Đề mẫu Q18, KTHP Q7, Q30',
    relatedFormulaIds: ['F-C2-07', 'F-C2-08', 'F-C2-09'],
    standardProcedure: {
      recognize: 'Đề cho BSC có xác suất lỗi \\(p_s\\), hoặc kênh AWGN cho băng thông \\(F\\) và \\(\\text{SNR}\\) (tuyến tính hoặc dB).',
      givens: '\\(p_s\\), tốc độ dấu \\(V_k\\) (nếu có); hoặc \\(F\\) [Hz] và \\(\\text{SNR}\\).',
      target: 'Tìm \\(C_s\\) [bit/dấu], \\(C\'\\) [bit/s] hoặc dung lượng \\(C\\) [bps].',
      formula: '\\(C_{\\text{BSC}} = 1 - H_2(p_s);\\quad C\' = V_k C_s;\\quad C_{\\text{AWGN}} = F\\log_2(1 + \\text{SNR})\\).',
      conditions: 'Nếu \\(\\text{SNR}\\) tính theo dB: bắt buộc đổi \\(\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}\\).',
      transform: 'Đổi đơn vị kHz/MHz về Hz (hoặc giữ kHz để ra trực tiếp kbps).',
      steps: 'Thay số trực tiếp sau khi đổi đúng đơn vị.',
      verify: 'Kênh không lỗi (\\(p_s=0\\)) \\(\\Rightarrow C_s=1\\); kênh đoán mò (\\(p_s=0{,}5\\)) \\(\\Rightarrow C_s=0\\).',
      conclude: 'Nêu rõ đơn vị bit/dấu hay bit/s.',
      commonMistakes: 'Thay thẳng con số dB vào \\(1 + \\text{SNR}\\); quên nhân \\(V_k\\) khi hỏi thông lượng theo giây.'
    },
    workedExample: {
      problem: 'Đề mẫu Q18: BSC có xác suất lỗi \\(p_s = 0{,}1\\). Tính \\(C_s\\).',
      solution: '\\(H_2(0{,}1) = 0{,}4690 \\Rightarrow C_s = 1 - 0{,}4690 = 0{,}531\\) bit/dấu.'
    }
  },
  {
    id: 'prob-04-kraft-prefix',
    chapterId: 'C3',
    unitId: 'lu-cslttt-05',
    title: 'Dạng 4: Kiểm tra Mã Prefix, Kraft–McMillan, Tính L_tb & Hiệu suất Mã',
    frequencyBadge: 'Cốt lõi · Đề mẫu Q22, Q36',
    relatedFormulaIds: ['F-C3-01', 'F-C3-02'],
    standardProcedure: {
      recognize: 'Đề cho tập từ mã \\(C\\) hoặc bộ độ dài \\(\\{l_i\\}\\) và \\(p(a_i)\\), hỏi Prefix / UD hay tính Kraft, \\(L_{\\text{tb}}, \\eta, D_{\\text{mã}}\\).',
      givens: 'Cơ số \\(m\\), tập từ mã hoặc độ dài \\(l_i\\), phân bố \\(p(a_i)\\).',
      target: 'Phân loại mã, tổng Kraft \\(K\\), \\(L_{\\text{tb}}, \\eta, D_{\\text{mã}}\\).',
      formula: '\\(K = \\sum m^{-l_i} \\le 1;\\; L_{\\text{tb}} = \\sum p(a_i)l_i;\\; \\eta = \\frac{H(A)}{L_{\\text{tb}}\\log_2 m};\\; D_{\\text{mã}} = 1 - \\eta\\).',
      conditions: 'Prefix cấm bất kỳ từ mã nào làm đoạn đầu của từ mã khác; \\(K \\le 1\\) mới là điều kiện tồn tại theo độ dài.',
      transform: 'Đếm độ dài \\(l_i\\), sắp từ ngắn tới dài để rà trùng tiền tố.',
      steps: 'Tính \\(K\\); tính \\(H(A)\\) và \\(L_{\\text{tb}}\\) để suy ra \\(\\eta\\) và \\(D_{\\text{mã}}\\).',
      verify: 'Kiểm tra \\(H_m(A) \\le L_{\\text{tb}}\\) luôn thỏa mãn.',
      conclude: 'Trả lời đủ tính chất và hiệu suất.',
      commonMistakes: 'Quên chia \\(\\log_2 m\\) ở mẫu số của \\(\\eta\\) khi \\(m \\ge 3\\).'
    },
    workedExample: {
      problem: 'Cho bộ độ dài nhị phân \\(l = (1, 2, 3, 4, 4)\\). Có lập được mã Prefix không?',
      solution: '\\(K = \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{16} + \\frac{1}{16} = 1 \\le 1 \\Rightarrow\\) Tồn tại (cây đủ, ví dụ \\(\\{0, 10, 110, 1110, 1111\\}\\)).'
    }
  },
  {
    id: 'prob-05-huffman-shannon-fano',
    chapterId: 'C3',
    unitId: 'lu-cslttt-06',
    title: 'Dạng 5: Thiết kế Mã Tối ưu Shannon–Fano & Huffman (2-phân, m-phân)',
    frequencyBadge: 'Rất hay thi · Đề mẫu Q35, Q38, KTHP Q17, Q23, Q38',
    relatedFormulaIds: ['F-C3-03', 'F-C3-04'],
    standardProcedure: {
      recognize: 'Đề cho bảng xác suất \\(s\\) tin, yêu cầu lập mã Shannon–Fano hoặc Huffman cơ số \\(m\\) và tìm từ mã hoặc \\(L_{\\text{tb}}, \\eta\\).',
      givens: 'Các tin \\(a_1\\dots a_s\\), \\(p(a_i)\\), cơ số \\(m\\), quy ước nhánh KMA (trên=`1`, dưới=`0`).',
      target: 'Từ mã \\(c(a_i)\\), \\(L_{\\text{tb}}, \\eta, D_{\\text{mã}}\\).',
      formula: '\\(H_m(A) \\le L_{\\text{tb}} < H_m(A)+1\\); thêm \\(k\\) tin giả \\(p=0\\) nếu \\((s-1)\\bmod(m-1) \\ne 0\\).',
      conditions: 'Kiểm tra \\(\\sum p(a_i) = 1\\) và nhất quán quy ước nhánh ở mọi bước.',
      transform: 'Sắp giảm dần từ trên xuống; Huffman gộp \\(m\\) nút nhỏ nhất rồi sắp xếp lại.',
      steps: 'Gộp dần tới gốc = 1, gán `1` trên / `0` dưới, đọc ngược từ GỐC xuống LÁ.',
      verify: 'Kiểm tra tính Prefix \\(\\sum m^{-l_i} \\le 1\\) và \\(L_{\\text{tb}} \\ge H_m(A)\\).',
      conclude: 'Ghi chú rõ nếu có cặp đồng hạng tie-breaking.',
      commonMistakes: 'Đọc ngược từ lá lên gốc; quên chêm tin giả \\(p=0\\) khi \\(m = 3, 4\\).'
    },
    workedExample: {
      problem: 'Nguồn 5 tin \\(p = (0{,}4; 0{,}2; 0{,}2; 0{,}1; 0{,}1)\\), lập Huffman nhị phân.',
      solution: 'Gộp \\(0{,}1+0{,}1=0{,}2 \\to 0{,}2+0{,}2=0{,}4 \\to 0{,}4+0{,}2=0{,}6 \\to 0{,}4+0{,}6=1 \\Rightarrow L_{\\text{tb}} = 2{,}2\\) bit/tin (\\(\\eta \\approx 96{,}45\\%\\)).'
    }
  },
  {
    id: 'prob-06-hamming-linear-code',
    chapterId: 'C3',
    unitId: 'lu-cslttt-07',
    title: 'Dạng 6: Khoảng cách Hamming d₀, Giới hạn Mã & Ma trận G, H, Syndrome',
    frequencyBadge: 'Rất hay thi · Đề mẫu Q10, Q11, Q23, Q28, Q34',
    relatedFormulaIds: ['F-C3-05', 'F-C3-06', 'F-C3-07'],
    standardProcedure: {
      recognize: 'Đề cho danh sách từ mã hoặc \\(G/H\\), hỏi \\(d_0\\), khả năng sửa/phát hiện, điều kiện Hamming/Gilbert, sinh từ mã \\(c=uG\\) hay giải mã \\(S = v H^T\\).',
      givens: 'Từ mã hoặc ma trận \\(G\\) (\\(k\\times n\\)) hoặc \\(H\\) (\\(r\\times n\\)) / vector thu \\(v\\).',
      target: '\\(d_0, t, s_{\\text{ph}}, G/H, c, S\\) và từ mã sửa đúng.',
      formula: '\\(d_0 = \\min_{c\\ne 0} W(c);\\; t = \\lfloor(d_0-1)/2\\rfloor;\\; c = uG;\\; S = vH^T \\pmod 2\\).',
      conditions: 'Toàn bộ cộng nhân trên \\(GF(2)\\): \\(1\\oplus 1 = 0\\).',
      transform: '\\(G = [I_k\\mid P] \\iff H = [P^T\\mid I_r]\\); \\(G = [P\\mid I_k] \\iff H = [I_r\\mid P^T]\\).',
      steps: 'Tính \\(S^T = H v^T\\); nếu \\(S=0\\) nhận \\(v\\); nếu \\(S^T\\) trùng cột \\(j\\) của \\(H\\), lật bit \\(j\\).',
      verify: 'Kiểm tra \\(\\hat{c} H^T = 0\\) và \\(G H^T = 0\\).',
      conclude: 'Nêu rõ vị trí bit sửa và từ mã giải được.',
      commonMistakes: 'Lấy \\(d_0/2\\) khi \\(d_0\\) chẵn (với \\(d_0=4\\) chỉ sửa 1 sai!); cộng thường thay vì XOR.'
    },
    workedExample: {
      problem: 'Đề mẫu Q10: Mã có \\(d_0 = 4\\) sửa được tối đa bao nhiêu bit sai?',
      solution: '\\(t = \\lfloor (4 - 1)/2 \\rfloor = 1\\) bit sai.'
    }
  },
  {
    id: 'prob-07-cyclic-code',
    chapterId: 'C3',
    unitId: 'lu-cslttt-08',
    title: 'Dạng 7: Mã Cyclic (n, k) Chuẩn KMA — Hệ thống [r|m], G & Chia dịch vòng',
    frequencyBadge: 'Cực kỳ hay thi · Đề mẫu Q11, Q16, Q17, Q20, Q27, KTHP Q24, Q40',
    relatedFormulaIds: ['F-C3-08', 'F-C3-09'],
    standardProcedure: {
      recognize: 'Đề cho mã Cyclic \\((n, k)\\) kèm \\(g(x)\\) bậc \\(r = n - k\\) và chuỗi tin \\(u\\) hoặc tổ hợp thu \\(v\\).',
      givens: '\\(n, k, g(x)\\), tin \\(u\\) hoặc vector thu \\(v\\).',
      target: 'Từ mã hệ thống `[r | m]`, ma trận \\(G\\), Syndrome \\(S(x)\\) hoặc từ mã đúng.',
      formula: 'KMA LSB-left: \\([a_0\\dots a_{n-1}] \\leftrightarrow \\sum a_i x^i;\\; C(x) = R(x) + x^r M(x);\\; S(x)=v(x)\\bmod g(x)\\).',
      conditions: 'Tách bạch mã hệ thống (chỉ cho \\(g(x), u\\)) với ma trận \\(G = [x^i g(x)]\\).',
      transform: 'Đổi \\(u\\) sang \\(M(x)\\) theo LSB-left, nhân \\(x^r\\), chia cho \\(g(x)\\) trên \\(GF(2)\\).',
      steps: 'Ghép \\(r\\) bit dư bên TRÁI `m`; giải mã thì dịch vòng phải chia \\(g(x)\\) tới khi \\(W(r_j) \\le t\\) rồi dịch ngược.',
      verify: 'Chia lại \\(C(x)\\) cho \\(g(x)\\) — phần dư BẮT BUỘC bằng 0!',
      conclude: 'Viết đủ \\(n\\) bit đúng thứ tự LSB-left.',
      commonMistakes: 'Đảo ngược sang MSB-left làm sai đa thức; đặt \\(r\\) bit dư sang bên phải khi chấm đáp án KMA.'
    },
    workedExample: {
      problem: 'Đề mẫu Q20: Cyclic \\((7, 3)\\), \\(g(x)=1+x^2+x^3+x^4\\), tin `010`. Tìm từ mã hệ thống.',
      solution: '\\(M(x) = x \\Rightarrow x^4 M(x) = x^5 \\equiv 1+x+x^2 \\pmod{g(x)}\\). Ghép `[r|m]` = `1110010`.'
    }
  },
  {
    id: 'prob-08-fourier-qtnn',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    title: 'Dạng 8: Phổ Fourier, Parseval, R(τ) ↔ G(ω) & Đáy–Thể tích Tín hiệu',
    frequencyBadge: 'Trọng tâm C4 · Đề mẫu Q12, Q24, Q29, Q31, Q33, Q40',
    relatedFormulaIds: ['F-C4-01', 'F-C4-02', 'F-C4-03', 'F-C4-04', 'F-C4-07'],
    standardProcedure: {
      recognize: 'Đề hỏi trực giao, phổ Fourier, tỷ lệ \\(\\Delta F\\cdot\\tau\\), Parseval, Đáy/Thể tích, hoặc cho \\(R(\\tau)\\) tìm \\(P, \\sigma^2, G(\\omega)\\).',
      givens: '\\(s(t), S(\\omega), R(\\tau)\\) hoặc \\(G(\\omega)\\).',
      target: '\\(S(\\omega), E, P = R(0), \\sigma_X^2, G(\\omega), B = \\Delta F\\cdot T_s, V_s\\).',
      formula: '\\(E = \\frac{1}{2\\pi}\\int |S(\\omega)|^2 d\\omega;\\quad P = R(0) = \\frac{1}{2\\pi}\\int G(\\omega)d\\omega;\\quad R(\\tau) \\leftrightarrow G(\\omega)\\).',
      conditions: 'Phân biệt biến tích phân \\(\\omega\\) (có \\(\\frac{1}{2\\pi}\\)) với \\(f\\) (không có \\(\\frac{1}{2\\pi}\\)).',
      transform: 'Dùng bảng cặp nhanh (xung vuông \\(\\leftrightarrow\\) sinc, \\(e^{-\\alpha|\\tau|} \\leftrightarrow \\frac{2\\alpha}{\\alpha^2+\\omega^2}\\), hằng \\(C \\leftrightarrow 2\\pi C\\delta(\\omega)\\)).',
      steps: 'Tách DC qua \\(R(\\infty) = m_X^2\\) để lấy \\(\\sigma_X^2 = R(0) - m_X^2\\).',
      verify: 'Kiểm tra \\(G(\\omega) \\ge 0\\) chẵn và \\(R(0) \\ge |R(\\tau)|\\).',
      conclude: 'Ghi đúng đơn vị năng lượng / công suất / tần số.',
      commonMistakes: 'Nhầm tín hiệu tuần hoàn là tín hiệu năng lượng; quên xung Dirac \\(2\\pi\\delta(\\omega)\\).'
    },
    workedExample: {
      problem: 'QTNN dừng có \\(R(\\tau) = 5 e^{-2|\\tau|} + 4\\). Tìm \\(P\\) và \\(\\sigma^2\\).',
      solution: '\\(P = R(0) = 5 + 4 = 9\\); \\(R(\\infty) = m_X^2 = 4 \\Rightarrow \\sigma^2 = 9 - 4 = 5\\).'
    }
  },
  {
    id: 'prob-09-hilbert-kotelnikov',
    chapterId: 'C4',
    unitId: 'lu-cslttt-10',
    title: 'Dạng 9: Biến đổi Hilbert, Giải tích, Đường bao–Tần số & Kotelnikov',
    frequencyBadge: 'Phần C4 nâng cao · KTHP & GK L06',
    relatedFormulaIds: ['F-C4-05', 'F-C4-06', 'F-C4-09'],
    standardProcedure: {
      recognize: 'Tìm \\(\\hat{s}(t), z(t), A(t), \\omega(t), f(t)\\), chu kỳ lấy mẫu Kotelnikov \\(\\Delta t_{\\max}\\) hoặc khoảng cách Euclid \\(d(s_1, s_2)\\).',
      givens: '\\(s(t)\\), băng tần \\(f_c\\) (hay \\(\\omega_c\\)), cặp tín hiệu \\(s_1, s_2\\).',
      target: '\\(\\hat{s}(t), z(t), Z(\\omega), A(t), f(t), \\Delta t_{\\max}, d(s_1, s_2)\\).',
      formula: '\\(\\mathcal{H}\\{\\cos\\omega_0 t\\}=\\sin\\omega_0 t;\\; z(t)=s+j\\hat{s};\\; A(t)=\\sqrt{s^2+\\hat{s}^2};\\; \\Delta t_{\\max}=\\frac{1}{2f_c}\\).',
      conditions: '\\(\\mathcal{H}\\{\\text{DC}\\}=0\\); tuần hoàn giữ hài \\(n\\ge 1\\); dải hẹp \\(\\omega_0 \\gg \\Delta\\omega\\).',
      transform: 'Đổi tuần hoàn \\(\\cos\\to\\sin, \\sin\\to -\\cos\\), bỏ \\(a_0/2\\).',
      steps: 'Viết \\(z(t)=A(t)e^{j\\Phi(t)}\\) rồi đạo hàm pha \\(\\omega(t)=\\Phi\'(t)\\) và chia \\(2\\pi\\) ra \\(f(t)\\).',
      verify: 'Kiểm tra \\(\\langle s, \\hat{s}\\rangle = 0\\) và \\(E_z = 2E_s\\).',
      conclude: 'Rõ ràng đơn vị rad/s vs Hz.',
      commonMistakes: 'Quên chia \\(2\\pi\\) khi đổi \\(\\omega(t)\\) sang \\(f(t)\\); quên triệt tiêu thành phần DC.'
    },
    workedExample: {
      problem: 'Tín hiệu giới hạn phổ \\(f_c = 4\\text{ kHz}\\). Tìm \\(\\Delta t_{\\max}\\) và \\(f_{s,\\min}\\).',
      solution: '\\(f_{s,\\min} = 2f_c = 8000\\text{ Hz} \\Rightarrow \\Delta t_{\\max} = 1/8000 = 0{,}125\\text{ ms}\\).'
    }
  }
];

export const CALC_DRILLS = [
  {
    id: 'drill-01',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    type: 'numeric',
    prompt: 'Tính lượng thông tin riêng \\(I(a_1)\\) (đơn vị bit) của tin \\(a_1\\) có xác suất \\(p(a_1) = 1/16\\) (Đề mẫu 801 Câu 1).',
    answer: '4',
    acceptableAnswers: ['4', '4.0', '4,0'],
    tolerance: 1e-4,
    unitLabel: 'bit',
    hint: '\\(I(a_1) = -\\log_2(1/16) = \\log_2 16\\).',
    solutionSteps: [
      'Áp dụng công thức tự tin: \\(I(a_1) = -\\log_2 p(a_1)\\).',
      'Với \\(p(a_1) = 1/16 = 2^{-4} \\Rightarrow I(a_1) = -\\log_2(2^{-4}) = 4\\) bit.'
    ],
    sourceRef: 'Đề mẫu 801 · Câu 1 (src-0017)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-02',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    type: 'numeric',
    prompt: 'Một nguồn tin 8 tin có Entropy \\(H(A) = 2{,}4\\) bit/tin. Nhập Độ dư tương đối \\(D_1\\) (dạng thập phân, ví dụ 0.2).',
    answer: '0.2',
    acceptableAnswers: ['0.2', '0,2', '0.20', '20%'],
    tolerance: 1e-3,
    unitLabel: '(tỉ lệ 0..1)',
    hint: '\\(H_{\\max} = \\log_2 8 = 3\\) bit/tin; \\(D_1 = 1 - H(A)/H_{\\max}\\).',
    solutionSteps: [
      '\\(H_{\\max} = \\log_2 8 = 3\\) bit/tin.',
      'Độ dư tương đối \\(D_1 = 1 - 2{,}4/3 = 1 - 0{,}8 = 0{,}2\\) (20%).'
    ],
    sourceRef: 'Chương 2.pdf · Entropy & Độ dư (src-0014)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-03',
    chapterId: 'C2',
    unitId: 'lu-cslttt-02',
    type: 'numeric',
    prompt: 'Nguồn tin có 4 tin với xác suất \\(p = (1/2, 1/4, 1/8, 1/8)\\). Tính Entropy \\(H(A)\\) theo bit/tin.',
    answer: '1.75',
    acceptableAnswers: ['1.75', '1,75'],
    tolerance: 1e-4,
    unitLabel: 'bit/tin',
    hint: '\\(H = 0{,}5(1) + 0{,}25(2) + 2\\times 0{,}125(3)\\).',
    solutionSteps: [
      '\\(H(A) = -(0{,}5\\log_2 0{,}5 + 0{,}25\\log_2 0{,}25 + 2\\cdot 0{,}125\\log_2 0{,}125)\\).',
      '\\(H(A) = 0{,}5 + 0{,}5 + 0{,}75 = 1{,}75\\) bit/tin.'
    ],
    sourceRef: 'KTHP 2021–2022 & Đề mẫu (src-0017)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-04',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    type: 'numeric',
    prompt: 'Cho kênh nhị phân đối xứng BSC có xác suất lỗi bit \\(p_s = 0{,}5\\). Khả năng thông qua \\(C_s\\) (bit/dấu) bằng bao nhiêu?',
    answer: '0',
    acceptableAnswers: ['0', '0.0'],
    tolerance: 1e-4,
    unitLabel: 'bit/dấu',
    hint: '\\(H_2(0{,}5) = 1\\) bit; \\(C_{\\text{BSC}} = 1 - H_2(p_s)\\).',
    solutionSteps: [
      'Tại \\(p_s = 0{,}5\\): \\(H_2(0{,}5) = -0{,}5\\log_2 0{,}5 - 0{,}5\\log_2 0{,}5 = 1\\) bit.',
      '\\(C_{\\text{BSC}} = 1 - 1 = 0\\) bit/dấu (đầu ra độc lập hoàn toàn đầu vào).'
    ],
    sourceRef: 'Chương 2.pdf · Kênh BSC (src-0014)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-05',
    chapterId: 'C2',
    unitId: 'lu-cslttt-03',
    type: 'numeric',
    prompt: 'Cho kênh BSC có xác suất lỗi \\(p_s = 0{,}1\\). Tính \\(C_s\\) (làm tròn 3 chữ số thập phân, ví dụ 0.531).',
    answer: '0.531',
    acceptableAnswers: ['0.531', '0,531', '0.5310'],
    tolerance: 0.002,
    unitLabel: 'bit/dấu',
    hint: '\\(C_{\\text{BSC}} = 1 + 0{,}1\\log_2 0{,}1 + 0{,}9\\log_2 0{,}9\\).',
    solutionSteps: [
      '\\(H_2(0{,}1) = -0{,}1\\log_2 0{,}1 - 0{,}9\\log_2 0{,}9 \\approx 0{,}33219 + 0{,}13680 = 0{,}468996\\).',
      '\\(C_{\\text{BSC}} = 1 - 0{,}468996 \\approx 0{,}5310\\) bit/dấu.'
    ],
    sourceRef: 'Đề mẫu 801 · Câu 18 (src-0017)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-06',
    chapterId: 'C2',
    unitId: 'lu-cslttt-04',
    type: 'numeric',
    prompt: 'Kênh truyền liên tục băng thông \\(F = 4\\text{ kHz}\\) và \\(\\text{SNR} = 15\\) (tuyến tính). Tính dung lượng kênh \\(C\\) theo kbps.',
    answer: '16',
    acceptableAnswers: ['16', '16.0'],
    tolerance: 1e-3,
    unitLabel: 'kbps',
    hint: '\\(C = F\\log_2(1 + \\text{SNR})\\); \\(\\log_2 16 = 4\\).',
    solutionSteps: [
      'Giữ \\(F = 4\\text{ kHz}\\) cho kết quả theo kbps.',
      '\\(C = 4\\log_2(1 + 15) = 4 \\times 4 = 16\\text{ kbps}\\).'
    ],
    sourceRef: 'Chương 2 / Bài tập kênh liên tục (src-0007)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-07',
    chapterId: 'C3',
    unitId: 'lu-cslttt-05',
    type: 'numeric',
    prompt: 'Cho tập độ dài nhị phân \\(l = (2, 2, 3, 3, 3)\\). Tính tổng Kraft \\(\\sum 2^{-l_i}\\) (thập phân).',
    answer: '0.875',
    acceptableAnswers: ['0.875', '0,875', '7/8'],
    tolerance: 1e-4,
    unitLabel: '',
    hint: '\\(1/4 + 1/4 + 1/8 + 1/8 + 1/8\\).',
    solutionSteps: [
      '\\(K = 2^{-2} + 2^{-2} + 3\\cdot 2^{-3} = 0{,}25 + 0{,}25 + 0{,}375 = 0{,}875\\).'
    ],
    sourceRef: 'Chương 3.pdf · Kraft–McMillan (src-0015)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-08',
    chapterId: 'C3',
    unitId: 'lu-cslttt-06',
    type: 'numeric',
    prompt: 'Khi lập mã Huffman TỨ PHÂN (\\(m = 4\\)) cho \\(s = 8\\) tin, cần thêm ít nhất bao nhiêu tin giả \\(p = 0\\)?',
    answer: '2',
    acceptableAnswers: ['2'],
    tolerance: 1e-4,
    unitLabel: 'tin giả',
    hint: 'Cần \\((s + k - 1)\\) chia hết cho \\((m - 1) = 3\\).',
    solutionSteps: [
      '\\((8 - 1)\\bmod (4 - 1) = 7\\bmod 3 = 1\\).',
      'Số tin giả tối thiểu \\(k = (4 - 1) - 1 = 2\\) tin (tổng 10 tin: 10 → 7 → 4 → 1).'
    ],
    sourceRef: 'Chương 3.pdf · Huffman m-phân (src-0015)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-09',
    chapterId: 'C3',
    unitId: 'lu-cslttt-06',
    type: 'binary',
    prompt: 'Nguồn 8 tin \\(p = (1/2, 1/4, 1/8, 1/32, 1/32, 1/32, 1/64, 1/64)\\). Lập Huffman KMA (trên=1, dưới=0, giữ ổn định). Nhập từ mã 6 bit của \\(a_7\\) (Đề mẫu Q38).',
    answer: '000001',
    acceptableAnswers: ['000001', '000000', '000101', '000100'],
    unitLabel: 'chuỗi nhị phân 6 bit',
    hint: '`a₁=1, a₂=01, a₃=001`, hai tin `1/64` dài 6 bit ở nhánh thấp nhất.',
    solutionSteps: [
      'Gộp \\(a_7(1/64)\\) và \\(a_8(1/64)\\) cho nhánh `1` và `0` tầng 6.',
      'Quy ước ổn định: `a₇ = 000001`, `a₈ = 000000`.',
      '\\(L_{\\text{tb}} = 2{,}03125\\text{ bit/tin} = H(A)\\) (\\(\\eta = 100\\%\\)).'
    ],
    sourceRef: 'Đề mẫu 801 · Câu 38 (src-0017)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-10',
    chapterId: 'C3',
    unitId: 'lu-cslttt-07',
    type: 'numeric',
    prompt: 'Bộ mã tuyến tính có khoảng cách Hamming cực tiểu \\(d_0 = 4\\). Mã này sửa được tối đa bao nhiêu bit sai (Đề mẫu Q10)?',
    answer: '1',
    acceptableAnswers: ['1'],
    tolerance: 1e-4,
    unitLabel: 'bit sai',
    hint: 'Phần nguyên dưới \\(t = \\lfloor (d_0 - 1)/2 \\rfloor\\).',
    solutionSteps: [
      '\\(t = \\lfloor (4 - 1)/2 \\rfloor = \\lfloor 1{,}5 \\rfloor = 1\\) bit sai (còn phát hiện tối đa \\(s_{\\text{ph}} = 3\\)).'
    ],
    sourceRef: 'Đề mẫu 801 · Câu 10 (src-0017)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-11',
    chapterId: 'C3',
    unitId: 'lu-cslttt-08',
    type: 'binary',
    prompt: 'Mã Cyclic \\((7, 3)\\) có \\(g(x) = 1 + x^2 + x^3 + x^4\\) và chuỗi tin `010`. Theo KMA (LSB-left, hệ thống `[r|m]`), viết từ mã 7 bit (Đề mẫu Q20).',
    answer: '1110010',
    acceptableAnswers: ['1110010'],
    unitLabel: 'chuỗi 7 bit',
    hint: '\\(M(x) = x \\Rightarrow x^4 M(x) = x^5\\); chia \\(g(x)\\) dư \\(R(x) = 1 + x + x^2\\).',
    solutionSteps: [
      'KMA LSB-left: `010` \\(\\iff M(x) = x\\), nên \\(x^4 M(x) = x^5\\).',
      'Chia \\(x^5\\) cho \\(x^4+x^3+x^2+1\\) trên \\(GF(2)\\) dư \\(R(x) = 1 + x + x^2\\) (`1110`).',
      'Ghép `[r | m]` = `1110` + `010` = `1110010`.'
    ],
    sourceRef: 'Đề mẫu 801 · Câu 20 (src-0017)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-12',
    chapterId: 'C3',
    unitId: 'lu-cslttt-08',
    type: 'binary',
    prompt: 'Mã Cyclic \\((7, 4)\\) có \\(g(x) = 1 + x + x^3\\) và chuỗi tin `1010` (LSB-left KMA). Tìm từ mã hệ thống 7 bit `[r | m]`.',
    answer: '0011010',
    acceptableAnswers: ['0011010'],
    unitLabel: 'chuỗi 7 bit',
    hint: '\\(M(x) = 1 + x^2 \\Rightarrow x^3 M(x) = x^3 + x^5 = x^2(x^3+x+1) + x^2\\).',
    solutionSteps: [
      '\\(M(x) = 1 + x^2 \\Rightarrow x^3 M(x) = x^3 + x^5\\).',
      'Chia cho \\(x^3+x+1\\) dư \\(R(x) = x^2\\) (`001`).',
      'Ghép `[r | m]` = `0011010`.'
    ],
    sourceRef: 'Chương 3.pdf · Slide 44 & KTHP Câu 24 (src-0015)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-13',
    chapterId: 'C3',
    unitId: 'lu-cslttt-08',
    type: 'binary',
    prompt: 'Mã Cyclic \\((7, 4)\\), \\(g(x) = 1 + x + x^3\\), thu được \\(v =\\) `1011000` (1 lỗi). Dùng chia dịch vòng tìm lại từ mã đúng 7 bit.',
    answer: '1011100',
    acceptableAnswers: ['1011100'],
    unitLabel: 'chuỗi 7 bit',
    hint: 'Dịch vòng phải 3 bước thành `0001011`, phần dư \\(r_3(x)=1\\) có \\(W = 1 \\le 1\\).',
    solutionSteps: [
      'Dịch 3 (`0001011`): chia \\(g(x)\\) dư \\(r_3(x)=1\\).',
      'Cộng sửa `0001011` \\(\\oplus\\) `1000000` = `1001011`, dịch ngược sang trái 3 bước ra `1011100`.'
    ],
    sourceRef: 'Chương 3.pdf · Slide 45–46 Chia dịch vòng (src-0015)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-14',
    chapterId: 'C4',
    unitId: 'lu-cslttt-09',
    type: 'numeric',
    prompt: 'QTNN dừng có \\(R(\\tau) = 9e^{-4|\\tau|} + 16\\text{ [V}^2]\\). Tính phương sai \\(\\sigma_X^2\\text{ [V}^2]\\).',
    answer: '9',
    acceptableAnswers: ['9', '9.0'],
    tolerance: 1e-4,
    unitLabel: 'V²',
    hint: '\\(P = R(0)\\); thành phần DC \\(m_X^2 = R(\\infty)\\); \\(\\sigma_X^2 = R(0) - R(\\infty)\\).',
    solutionSteps: [
      '\\(P = R(0) = 9 + 16 = 25\\text{ [V}^2]\\).',
      '\\(R(\\infty) = 16 \\Rightarrow \\sigma_X^2 = 25 - 16 = 9\\text{ [V}^2]\\).'
    ],
    sourceRef: 'Chương 4.pdf · Hàm tự tương quan (src-0016)',
    verificationStatus: 'independently_verified'
  },
  {
    id: 'drill-15',
    chapterId: 'C4',
    unitId: 'lu-cslttt-10',
    type: 'numeric',
    prompt: 'Tín hiệu giới hạn phổ tới \\(f_c = 4\\text{ kHz}\\). Theo Định lý Kotelnikov, chu kỳ lấy mẫu tối đa \\(\\Delta t_{\\max}\\) bằng bao nhiêu \\(\\mu\\text{s}\\)?',
    answer: '125',
    acceptableAnswers: ['125', '125.0'],
    tolerance: 1e-3,
    unitLabel: 'μs',
    hint: '\\(\\Delta t_{\\max} = 1/(2f_c)\\); \\(1\\text{ s} = 10^6\\,\\mu\\text{s}\\).',
    solutionSteps: [
      '\\(f_{s,\\min} = 2 \\times 4000 = 8000\\text{ Hz}\\).',
      '\\(\\Delta t_{\\max} = 1/8000 = 0{,}000125\\text{ s} = 125\\,\\mu\\text{s}\\).'
    ],
    sourceRef: 'Chương 4.pdf · Định lý Kotelnikov (src-0016)',
    verificationStatus: 'independently_verified'
  }
];
