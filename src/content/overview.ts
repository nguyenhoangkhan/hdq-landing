export interface OverviewStat {
  id: string;
  display: string;
  countTo?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  isStatic?: boolean;
  title: string;
  description: string;
}

export interface OverviewPillar {
  index: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export const OVERVIEW_CONTENT = {
  eyebrow: "Thách thức công nghệ, định hình tương lai !",
  heading: "30 giây hiểu HDQ Solution",
  subtitle:
    "Tóm tắt 4 trụ cột giải pháp chuyển đổi số cốt lõi từ Hồ sơ Năng lực chính thức của HDQ Solution.",
  statsEyebrow: "Cam kết chất lượng & Năng lực",
  statsHeading: "Những con số ấn tượng khẳng định uy tín triển khai",
  stats: [
    {
      id: "ui-ux",
      display: "10+",
      countTo: 10,
      suffix: "+",
      title: "Mẫu giao diện UI/UX ngành nghề",
      description:
        "Chuẩn hóa cho E-Commerce, Portal, Dashboard & Bất động sản",
    },
    {
      id: "custom",
      display: "100%",
      countTo: 100,
      suffix: "%",
      title: "Tùy biến theo nghiệp vụ thực tế",
      description:
        "Tự động hóa luồng làm việc & chuẩn hóa dữ liệu doanh nghiệp",
    },
    {
      id: "uptime",
      display: "99.9%",
      countTo: 99.9,
      decimals: 1,
      suffix: "%",
      title: "Độ khả dụng & An toàn dữ liệu",
      description:
        "Cơ sở dữ liệu sao lưu tự động & bảo mật thông tin mã hóa",
    },
    {
      id: "support",
      display: "24/7",
      isStatic: true,
      title: "Đội ngũ hỗ trợ kỹ thuật",
      description:
        "Trụ sở Quận 7 TP.HCM sẵn sàng đồng hành lâu dài cùng dự án",
    },
  ] satisfies OverviewStat[],
  pillars: [
    {
      index: "01 / 04",
      eyebrow: "01. TỔNG QUAN HDQ",
      title: "HDQ Solution là ai?",
      highlight: "Thành lập năm 2024 tại TP.HCM với 20+ chuyên gia",
      description:
        "Công ty chuyên cung cấp các giải pháp chuyển đổi số, tối ưu hóa quy trình, nâng cao hiệu quả sản xuất và tích hợp hệ thống thông tin doanh nghiệp.",
      ctaLabel: "Khám phá dịch vụ",
      ctaHref: "#dich-vu",
    },
    {
      index: "02 / 04",
      eyebrow: "02. 4 HỆ THỐNG CỐT LÕI",
      title: "Giải pháp chính của HDQ?",
      highlight: "ERP - DMS - E.Commerce - WMS",
      description:
        "Phát triển các ứng dụng đa nền tảng: Quản trị tổng thể ERP, Quản lý phân phối DMS 4.0, Sàn bán hàng E.Commerce và Quản lý kho thông minh WMS.",
      ctaLabel: "Khám phá dịch vụ",
      ctaHref: "#dich-vu",
    },
    {
      index: "03 / 04",
      eyebrow: "03. HỆ SINH THÁI TÍCH HỢP",
      title: "Tích hợp đa nền tảng",
      highlight: "Omni-Channel, Sàn E-Com, E-Banking & Logistics",
      description:
        "Kết nối trực tiếp Shopee, Lazada, TikTok Shop, Zalo, Facebook, các cổng thanh toán ngân hàng/ví điện tử và đơn vị vận chuyển hàng đầu.",
      ctaLabel: "Khám phá dịch vụ",
      ctaHref: "#dich-vu",
    },
    {
      index: "04 / 04",
      eyebrow: "04. KINH NGHIỆM THỰC CHUYÊN",
      title: "Kinh nghiệm triển khai",
      highlight: "ERP Oracle, SAP A1, Open ERP...",
      description:
        "Đội ngũ chuyên gia cao cấp giàu kinh nghiệm tư vấn và triển khai phần mềm Kế toán, Nhân sự, Phân phối & Sản xuất cho các tập đoàn lớn.",
      ctaLabel: "Khám phá dịch vụ",
      ctaHref: "#dich-vu",
    },
  ] satisfies OverviewPillar[],
} as const;
