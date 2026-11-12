import {
  testimonial1AvatarUrl,
  testimonial3AvatarUrl,
  testimonial4AvatarUrl,
  cardsNhansuUrl,
  cardsNghiepvuUrl,
  cardsSanphamUrl,
  cardsSkienThuongUrl,
  cardNhansuFrontUrl,
  cardSanphamFrontUrl,
  cardSkienFrontUrl,
  cardNghiepvuFrontUrl,
  cardBackXaydungUrl,
  cardBackBiendongUrl,
} from "./assets";

export const cardGroups = [
  {
    image: cardsNhansuUrl,
    front: cardNhansuFrontUrl,
    back: cardBackXaydungUrl,
    name: "Nhân sự",
    count: "54 lá · 5 loại nhân viên",
    description:
      "Thẻ nhân viên: Sale, Coder, Thực tập sinh… Chọn đúng người cho đúng việc, tối ưu hóa chi phí lương và bứt phá doanh thu.",
    practice: "Chọn người phù hợp với mục tiêu dự án.",
    accent: "text-brand-green",
    glowColor: "rgba(34, 197, 94, 0.28)",
    dotColor: "#22c55e",
    badge:
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  {
    image: cardsSanphamUrl,
    front: cardSanphamFrontUrl,
    back: cardBackXaydungUrl,
    name: "Sản phẩm",
    count: "38 lá · 13 dòng sản phẩm",
    description:
      "Thẻ sản phẩm: từ quán cà phê, tiệm bánh đến ứng dụng AI và game bom tấn. Sản phẩm giá trị càng cao thì càng cần đầu tư nhân lực và vốn kế hoạch.",
    practice: "Hiểu sản phẩm giá trị cao cần chuẩn bị gì.",
    accent: "text-brand-yellow",
    glowColor: "rgba(234, 179, 8, 0.32)",
    dotColor: "#eab308",
    badge:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300",
  },
  {
    image: cardsSkienThuongUrl,
    front: cardSkienFrontUrl,
    back: cardBackBiendongUrl,
    name: "Sự kiện",
    count: "20 lá · 10 thường + 10 đặc biệt",
    description:
      "Thẻ bất ngờ: Black Friday bùng nổ doanh số, khủng hoảng truyền thông, sốt công nghệ mới… Buộc người chơi phải ứng biến tức thì.",
    practice: "Bình tĩnh xoay chuyển tình thế khi thị trường đảo chiều.",
    accent: "text-brand-red",
    glowColor: "rgba(239, 68, 68, 0.28)",
    dotColor: "#ef4444",
    badge:
      "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300",
  },
  {
    image: cardsNghiepvuUrl,
    front: cardNghiepvuFrontUrl,
    back: cardBackBiendongUrl,
    name: "Nghiệp vụ",
    count: "20 lá · 6 loại thẻ",
    description:
      "Thẻ hành động chiến thuật: săn đầu người, chế tác nguyên mẫu, bắt tay hợp tác liên minh hoặc sao chép ý tưởng từ đối thủ.",
    practice: "Tư duy đàm phán, tính toán nước đi trước đối thủ.",
    accent: "text-brand-green",
    glowColor: "rgba(20, 184, 166, 0.28)",
    dotColor: "#14b8a6",
    badge:
      "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800/60 dark:bg-teal-950/50 dark:text-teal-300",
  },
];

export interface FacebookPostItem {
  id: string;
  url: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
  likes: number;
  comments: number;
}

export const realFacebookPosts: FacebookPostItem[] = [
  {
    id: "fb-post-1",
    url: "https://www.facebook.com/photo?fbid=122122886535482684",
    title: "Vinh danh nhà sáng lập xuất sắc nhất",
    excerpt:
      "Chúc mừng Nguyễn Quý Huy Anh, nhà sáng lập xuất sắc nhất sau những vòng chơi đầy căng thẳng và chiến lược kinh doanh sáng tạo tại Life On Board Workshop!",
    imageUrl: "/facebook/post-1.jpg",
    date: "27/10/2026",
    likes: 48,
    comments: 0,
  },
  {
    id: "fb-post-2",
    url: "https://www.facebook.com/photo?fbid=122123669205482684",
    title: "Khám phá hệ thống thẻ bài khởi nghiệp",
    excerpt:
      "Bộ Tuyển Dụng và Bộ Biến Động — những mảnh ghép chiến lược tạo nên hành trình khởi nghiệp thực chiến đầy bất ngờ của mỗi người chơi.",
    imageUrl: "/facebook/post-2.jpg",
    date: "25/10/2026",
    likes: 61,
    comments: 0,
  },
  {
    id: "fb-post-3",
    url: "https://www.facebook.com/photo?fbid=122122882449482684",
    title: "Đếm ngược 1 tuần tới Workshop",
    excerpt:
      "Chỉ còn 1 tuần nữa, cùng bước vào thế giới khởi nghiệp thực chiến: tuyển nhân sự, phát triển sản phẩm, quản lý tài chính và vượt thử thách.",
    imageUrl: "/facebook/post-3.jpg",
    date: "20/10/2026",
    likes: 46,
    comments: 0,
  },
  {
    id: "fb-post-4",
    url: "https://www.facebook.com/photo?fbid=122122879731482684",
    title: "Workshop: Bạn đã sẵn sàng khởi nghiệp?",
    excerpt:
      "Trải nghiệm vai trò nhà sáng lập startup, xây dựng chiến lược, quản lý nguồn vốn và đối mặt tình huống bất ngờ tại Khu Công Nghệ Cao Hoà Lạc, Hà Nội.",
    imageUrl: "/facebook/post-4.jpg",
    date: "15/10/2026",
    likes: 47,
    comments: 7,
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string | null;
  initials: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Nguyen Quy Huy Anh",
    role: "Khách hàng mua trải nghiệm",
    quote:
      "Sản phẩm đẹp hơn mong đợi, chất lượng rất tốt và được đóng gói cẩn thận nữa. Mình thật sự rất ưng ý và hài lòng với lần mua hàng này. Cảm ơn shop rất nhiều nhé!",
    avatar: testimonial1AvatarUrl,
    initials: "HA",
  },
  {
    id: "review-2",
    name: "Phan Minh Quân",
    role: "Học sinh THPT",
    quote:
      "Sản phẩm bên mình bộ bài giúp em hiểu hơn về khởi nghiệp, cũng xả stress rất nhiều sau những giờ học căng thẳng.",
    avatar: null,
    initials: "PQ",
  },
  {
    id: "review-3",
    name: "Ngọc Long",
    role: "Người yêu thích board game",
    quote:
      "Ý tưởng chủ đề của game cực kỳ sáng tạo và mới mẻ, cách nhóm đưa vào từng cơ chế chơi thực sự rất cuốn hút và kịch tính.",
    avatar: testimonial3AvatarUrl,
    initials: "NL",
  },
  {
    id: "review-4",
    name: "Phạm An Ninh",
    role: "Khách hàng mua cho gia đình",
    quote:
      "Game làm hay quá, chơi vừa dễ hiểu lại vừa giúp cho mọi người hiểu hơn về khởi nghiệp. Đúng là board game đỉnh của đỉnh về đường đời bất tận.",
    avatar: testimonial4AvatarUrl,
    initials: "AN",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-age",
    question: "Life On Board phù hợp cho độ tuổi nào?",
    answer:
      "Trò chơi được thiết kế tối ưu cho học sinh từ 11 tuổi trở lên (học sinh cấp 2, cấp 3) và người lớn. Luật chơi trực quan, phân tầng từ cơ bản đến chiến thuật chuyên sâu nên cả gia đình có thể cùng chơi và gắn kết.",
  },
  {
    id: "faq-duration",
    question: "Một ván chơi mất bao lâu?",
    answer:
      "Thời lượng trung bình từ 20 đến 30 phút cho một ván đấu kịch tính 3–6 người. Vừa đủ cô đọng để giữ trọn sự tập trung hào hứng mà không gây mệt mỏi.",
  },
  {
    id: "faq-players",
    question: "Cần bao nhiêu người để bắt đầu một ván chơi?",
    answer:
      "Bộ game hỗ trợ tuyệt vời cho nhóm từ 3 đến 6 người chơi cùng lúc. Càng đông, các tương tác đàm phán, trao đổi nhân sự và cạnh tranh thị phần càng trở nên sôi nổi.",
  },
  {
    id: "faq-box-content",
    question: "Trọn bộ sản phẩm Life On Board bao gồm những gì?",
    answer:
      "Hộp cứng cao cấp bảo vệ toàn diện, gồm 132 lá bài phủ cán mờ cao cấp chia làm 4 bộ chuyên biệt (54 Nhân sự, 38 Sản phẩm, 20 Sự kiện, 20 Nghiệp vụ) cùng sách cẩm nang hướng dẫn luật chơi tiếng Việt minh họa màu chi tiết.",
  },
  {
    id: "faq-shipping",
    question: "Chính sách và thời gian giao hàng như thế nào?",
    answer:
      "Chúng mình hỗ trợ giao hàng hỏa tốc toàn quốc. Khu vực nội thành Hà Nội & TP.HCM nhận hàng trong 1–2 ngày làm việc; các tỉnh thành khác từ 2–3 ngày. Đơn hàng được bọc xốp chống sốc đa lớp đảm bảo góc hộp nguyên vẹn.",
  },
  {
    id: "faq-return-policy",
    question: "Chính sách bảo hành và đổi trả ra sao?",
    answer:
      "Áp dụng chính sách an tâm tuyệt đối: Đổi mới 1-đổi-1 miễn phí trong 14 ngày nếu phát hiện lỗi từ nhà sản xuất (thiếu lá bài, in lỗi, cấn móp góc hộp do vận chuyển). Hoàn tiền 100% trong 7 ngày đầu nếu sản phẩm chưa mở seal niêm phong.",
  },
  {
    id: "faq-education",
    question: "Nhà trường, thầy cô hoặc câu lạc bộ có chính sách trợ giá không?",
    answer:
      "Có! Life On Board luôn đồng hành cùng các hoạt động giáo dục hướng nghiệp. Chúng mình có chính sách chiết khấu số lượng lớn, hỗ trợ xuất hóa đơn và hướng dẫn chuyên môn cho các câu lạc bộ khởi nghiệp, trường học.",
  },
  {
    id: "faq-payment",
    question: "Tôi có thể thanh toán bằng những hình thức nào?",
    answer:
      "Bạn có thể chọn thanh toán COD (nhận hàng, kiểm tra trước khi trả tiền cho shipper) hoặc Chuyển khoản ngân hàng siêu tốc qua mã QR Techcombank. Đơn chuyển khoản được ưu tiên xử lý đóng gói gửi sớm.",
  },
];

export interface ProblemPoint {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export const problemPoints: ProblemPoint[] = [
  {
    id: "prob-1",
    title: "Lý thuyết khô khan, khó hình dung",
    description:
      "Nói về tiền bạc, tiết kiệm hay kinh doanh chỉ qua lời nói thì con rất khó hiểu. Con cần được tự tay cầm, tự quyết và thấy kết quả ngay trước mắt.",
    highlight: "Học qua làm thật thay vì chỉ nghe kể",
  },
  {
    id: "prob-2",
    title: "Thiếu chỗ an toàn để con được sai và học lại",
    description:
      "Ngoài đời, làm sai là mất tiền thật. Bàn cờ là nơi con thoải mái thử các quyết định mạo hiểm, nếu thua thì chỉ việc xếp lại chơi ván mới.",
    highlight: "Sai lầm chỉ là một ván chơi thử",
  },
  {
    id: "prob-3",
    title: "Cả ngày cắm mặt vào màn hình điện thoại",
    description:
      "Các game trên điện thoại thiếu hẳn tiếng cười nói đối mặt. Một bộ board game kéo cả nhà hoặc nhóm bạn ngồi lại, vừa chơi vừa nói chuyện rôm rả.",
    highlight: "Gặp gỡ và trò chuyện trực tiếp",
  },
];

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export const benefitsData: BenefitItem[] = [
  {
    id: "benefit-decision",
    title: "Ra quyết định",
    description:
      "Mỗi lượt chơi phải chọn: tuyển người hay giữ tiền, mở rộng hay chờ — và chấp nhận kết quả lựa chọn của mình.",
  },
  {
    id: "benefit-value",
    title: "Hiểu tiền và giá trị",
    description:
      "Sản phẩm tốt, người bán giỏi thì doanh thu cao — con nhìn thấy điều đó ngay trên bàn chơi.",
  },
  {
    id: "benefit-adapt",
    title: "Thích ứng khi có thay đổi",
    description: "Thẻ Sự kiện đến bất ngờ: kế hoạch phải điều chỉnh, nhưng không bỏ cuộc.",
  },
  {
    id: "benefit-communicate",
    title: "Nói chuyện và hợp tác",
    description: "Thẻ Hợp tác và Copycats khiến con phải thương lượng, thuyết phục bạn cùng chơi.",
  },
];

export const bankTransferInfo = {
  bankName: "Techcombank",
  bankCode: "TCB",
  accountName: "VU XUAN HOA",
  accountNumber: "2575 3155 55",
  getTransferNote: (phone: string, quantity: number) => {
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    return `LOB ${cleanPhone.slice(-6)} ${quantity}bo`;
  },
};

export const guarantees = [
  {
    id: "guarantee-1",
    title: "Đổi mới 14 ngày",
    description:
      "Đổi mới 100% nếu phát hiện bất kỳ lỗi in ấn, thiếu thẻ hoặc móp méo hộp từ nhà sản xuất.",
  },
  {
    id: "guarantee-2",
    title: "Hoàn tiền 7 ngày",
    description:
      "Hoàn tiền 100% không phiền hà nếu chưa mở seal niêm phong trong vòng 7 ngày kể từ khi nhận hàng.",
  },
  {
    id: "guarantee-3",
    title: "Kiểm tra khi nhận",
    description:
      "Được mở bưu kiện kiểm tra đúng quy cách hộp game trước khi thanh toán cho nhân viên giao hàng.",
  },
];

export const purchaseSteps = [
  {
    step: "01",
    title: "Điền thông tin đặt mua",
    description: "Chọn số lượng hộp và phương thức thanh toán phù hợp (COD hoặc Chuyển khoản QR).",
  },
  {
    step: "02",
    title: "Xác nhận & Đóng gói",
    description:
      "Bộ phận chăm sóc liên hệ qua điện thoại hoặc Zalo xác nhận đơn và chuẩn bị kiện hàng.",
  },
  {
    step: "03",
    title: "Nhận hàng & Khám phá",
    description:
      "Nhận hàng sau 1–3 ngày, cùng con bóc hộp và khởi động ván chơi đầu tiên đầy hào hứng.",
  },
];
