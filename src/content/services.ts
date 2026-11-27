export type SolutionKey =
  | "ERP"
  | "DMS"
  | "E.Commerce"
  | "WMS"
  | "Software"
  | "Data"
  | "Consulting"
  | "RnD"
  | "AI"
  | "Other";

export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  icon: "code" | "shopping-bag" | "database" | "compass" | "flask" | "sparkles";
  preselectSolution: SolutionKey;
  buttonLabel: string;
  featured?: boolean;
}

export const SERVICES_CONTENT = {
  eyebrow: "Lĩnh vực kinh doanh",
  heading: "6 nhóm dịch vụ chính của HDQ Solution",
  subtitle:
    "Được thiết lập dựa trên các ngành nghề đăng ký chính thức và năng lực mở rộng, đáp ứng đa dạng yêu cầu từ phần mềm, thương mại điện tử, dữ liệu tới giải pháp AI.",
  ctaLabel: "Tư vấn giải pháp",
  items: [
    {
      id: "phan-mem",
      indexLabel: "Dịch vụ 01 / 06",
      title: "Dịch vụ công nghệ thông tin & Thiết lập cổng thông tin (Portal)",
      description:
        "Xây dựng phần mềm doanh nghiệp, phát triển ứng dụng web chuyên biệt và cổng thông tin nội bộ tích hợp quy trình làm việc chuẩn hóa.",
      icon: "code",
      preselectSolution: "Software",
      buttonLabel: "Nhận báo giá Phần mềm & Portal",
      featured: true,
    },
    {
      id: "e-commerce",
      indexLabel: "Dịch vụ 02 / 06",
      title: "Giải pháp Thương mại điện tử & Cổng thanh toán trực tuyến",
      description:
        "Thiết kế website bán hàng B2B / B2C chuẩn SEO, tối ưu tỷ lệ chuyển đổi, tích hợp cổng thanh toán online và tự động hóa đơn hàng.",
      icon: "shopping-bag",
      preselectSolution: "E.Commerce",
      buttonLabel: "Nhận báo giá E.Commerce",
      featured: true,
    },
    {
      id: "du-lieu",
      indexLabel: "Dịch vụ 03 / 06",
      title: "Xử lý dữ liệu & Dịch vụ cơ sở dữ liệu (Database)",
      description:
        "Tối ưu hạ tầng lưu trữ, thiết lập cơ sở dữ liệu quan hệ, sao lưu tự động và xây dựng báo cáo phân tích dữ liệu cho cấp quản lý.",
      icon: "database",
      preselectSolution: "Data",
      buttonLabel: "Nhận báo giá Dữ liệu & CSDL",
    },
    {
      id: "tu-van",
      indexLabel: "Dịch vụ 04 / 06",
      title: "Dịch vụ đại lý, tư vấn & môi giới giải pháp công nghệ",
      description:
        "Tư vấn lựa chọn giải pháp phần mềm thương mại, đại lý ủy quyền sản phẩm công nghệ và hỗ trợ thẩm định kỹ thuật.",
      icon: "compass",
      preselectSolution: "Consulting",
      buttonLabel: "Nhận báo giá Tư vấn giải pháp",
    },
    {
      id: "rd",
      indexLabel: "Dịch vụ 05 / 06",
      title: "Nghiên cứu khoa học & Phát triển công nghệ (R&D)",
      description:
        "Nghiên cứu thử nghiệm công nghệ mới, phát triển giải pháp PoC và cải tiến quy trình công nghệ cho doanh nghiệp.",
      icon: "flask",
      preselectSolution: "RnD",
      buttonLabel: "Nhận báo giá R&D",
    },
    {
      id: "ai-marketing",
      indexLabel: "Dịch vụ 06 / 06",
      title: "Ứng dụng AI & Tự động hóa AI Marketing",
      description:
        "Ứng dụng mô hình trí tuệ nhân tạo (AI), tự động hóa kịch bản nội dung và cá nhân hóa quy trình Marketing cho doanh nghiệp.",
      icon: "sparkles",
      preselectSolution: "AI",
      buttonLabel: "Nhận báo giá AI & AI Marketing",
    },
  ] satisfies ServiceItem[],
} as const;
