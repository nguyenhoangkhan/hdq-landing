export interface CaseStudyMetric {
  display: string;
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export interface CaseStudyItem {
  id: string;
  category: string;
  partner: string;
  title: string;
  description: string;
  metrics: CaseStudyMetric[];
  tech: string[];
  mockupType: "storefront" | "ai-crm" | "db-cluster";
}

export interface TemplateItem {
  id: string;
  industry: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  variant:
    | "intranet"
    | "ecommerce"
    | "dashboard"
    | "wms"
    | "saas"
    | "search"
    | "corporate"
    | "edtech";
}

export const PROJECTS_CONTENT = {
  eyebrow: "Dự án tiêu biểu & Case Studies",
  heading: "Dự án nổi bật",
  subtitle: "Kết quả đo lường được trên từng sản phẩm",
  caseStudies: [
    {
      id: "ecommerce-portal",
      category: "Thương mại điện tử & Thanh toán",
      partner: "Đối tác: Doanh nghiệp Bán lẻ & Phân phối",
      title: "Hệ thống E-Commerce Portal & Quản lý Đơn hàng Đa kênh",
      description:
        "Xây dựng website e-commerce chuẩn SEO tốc độ tải <1s, kết hợp cổng thanh toán tự động và đồng bộ tồn kho thời gian thực với hệ thống kho hàng.",
      metrics: [
        {
          display: "+140%",
          prefix: "+",
          value: 140,
          suffix: "%",
          label: "Tăng trưởng doanh số online",
        },
        {
          display: "0.8s",
          value: 0.8,
          decimals: 1,
          suffix: "s",
          label: "Tốc độ tải trang chuẩn Google",
        },
        {
          display: "88%",
          value: 88,
          suffix: "%",
          label: "Tỷ lệ giỏ hàng hoàn tất",
        },
      ],
      tech: ["Astro.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Redis"],
      mockupType: "storefront",
    },
    {
      id: "ai-marketing-crm",
      category: "Ứng dụng AI & Automation",
      partner: "Đối tác: Tập đoàn Dịch vụ & B2B SaaS",
      title: "Nền tảng Tự động hóa AI Marketing & Thu thập Lead CRM",
      description:
        "Tích hợp Trợ lý AI tư vấn kịch bản tự động 24/7, phân loại nhu cầu khách hàng và đẩy dữ liệu trực tiếp về hệ thống CRM doanh nghiệp.",
      metrics: [
        {
          display: "85%",
          value: 85,
          suffix: "%",
          label: "Tự động hóa phản hồi ban đầu",
        },
        {
          display: "3.2x",
          value: 3.2,
          decimals: 1,
          suffix: "x",
          label: "Tăng tỷ lệ chuyển đổi Lead",
        },
        {
          display: "<15s",
          prefix: "<",
          value: 15,
          suffix: "s",
          label: "Thời gian tiếp nhận thông tin",
        },
      ],
      tech: ["Python AI Engine", "FastAPI", "React", "Docker", "Webhooks"],
      mockupType: "ai-crm",
    },
    {
      id: "database-optimization",
      category: "Xử lý dữ liệu & CSDL",
      partner: "Đối tác: Công ty Logistics & Vận tải Quốc tế",
      title: "Hệ thống Chuẩn hóa & Tối ưu Cơ sở Dữ liệu Quy mô lớn",
      description:
        "Thiết kế lại kiến trúc CSDL phân tán, đánh chỉ mục và thiết lập cơ chế sao lưu tự động chống gián đoạn vận hành 24/7.",
      metrics: [
        {
          display: "70%",
          value: 70,
          suffix: "%",
          label: "Giảm latency truy vấn dữ liệu",
        },
        {
          display: "99.99%",
          value: 99.99,
          decimals: 2,
          suffix: "%",
          label: "Cam kết SLA hệ thống",
        },
        {
          display: "50GB+",
          value: 50,
          suffix: "GB+",
          label: "Dữ liệu xử lý mỗi ngày",
        },
      ],
      tech: ["MySQL HA", "Redis Cluster", "Elasticsearch", "Prometheus"],
      mockupType: "db-cluster",
    },
  ] satisfies CaseStudyItem[],
  templatesSection: {
    eyebrow: "Năng lực thiết kế",
    heading: "Mẫu giao diện thiết kế & Ứng dụng web",
    subtitle:
      "Tham khảo các mẫu định dạng giao diện portal, thương mại điện tử, bảng điều khiển báo cáo và landing page do HDQ Solution phát triển.",
    allCategoryLabel: "Tất cả",
    disclaimer:
      "* Các giao diện trên là mẫu thiết kế minh hoạ do HDQ Solution thực hiện.",
    items: [
      {
        id: "tpl-intranet",
        industry: "Doanh nghiệp & Tập đoàn",
        category: "Phát triển phần mềm & Portal",
        title: "Cổng thông tin & Portal quản trị doanh nghiệp",
        description:
          "Giao diện cổng thông tin tích hợp phân quyền nhân sự, theo dõi quy trình nội bộ và chia sẻ tài liệu doanh nghiệp an toàn.",
        tags: ["Intranet Portal", "Phân quyền Role-based", "Bảo mật SSL"],
        variant: "intranet",
      },
      {
        id: "tpl-ecommerce",
        industry: "Thương mại & Bán lẻ",
        category: "Thương mại điện tử",
        title: "Trang thương mại điện tử B2B / B2C chuyên biệt",
        description:
          "Thiết kế tối ưu tốc độ tải trang, giao diện đặt hàng nhanh chóng và tích hợp thanh toán trực tuyến qua cổng API.",
        tags: ["E-Commerce UI", "Thanh toán Online", "Chuẩn SEO"],
        variant: "ecommerce",
      },
      {
        id: "tpl-dashboard",
        industry: "Tài chính & Quản trị",
        category: "Xử lý dữ liệu & CSDL",
        title: "Bảng điều khiển báo cáo quản trị (Dashboard)",
        description:
          "Mẫu giao diện trực quan hóa các chỉ số doanh thu, tồn kho và tiến độ công việc theo thời gian thực cho cấp quản lý.",
        tags: ["Data Visualization", "Chart SVG", "Báo cáo thời gian thực"],
        variant: "dashboard",
      },
      {
        id: "tpl-wms",
        industry: "Logistics & Kho vận",
        category: "Tư vấn giải pháp & Quản lý",
        title: "Portal quản lý kho, vật tư & Chuỗi cung ứng",
        description:
          "Giao diện quản lý phiếu xuất nhập kho, kiểm kê số lượng thiết bị và tự động cảnh báo ngưỡng tồn kho tối thiểu.",
        tags: ["Quản lý kho SKU", "Báo cáo xuất nhập", "Cảnh báo tồn kho"],
        variant: "wms",
      },
      {
        id: "tpl-saas",
        industry: "Công nghệ & SaaS",
        category: "Phát triển phần mềm & Portal",
        title: "Landing page giới thiệu giải pháp & SaaS",
        description:
          "Bố cục hiện đại, điểm nhấn thương hiệu rõ ràng nhằm truyền tải giá trị sản phẩm và thu hút thông tin liên hệ từ khách hàng.",
        tags: ["SaaS Landing", "Responsive", "Tối ưu chuyển đổi"],
        variant: "saas",
      },
      {
        id: "tpl-search",
        industry: "Hành chính & Dịch vụ công",
        category: "Nghiên cứu & Phát triển",
        title: "Hệ thống tra cứu dữ liệu & Hồ sơ công khai",
        description:
          "Mẫu trang tra cứu mã số, tiến độ hồ sơ hoặc trạng thái bảo hành dành cho khách hàng sử dụng dịch vụ.",
        tags: ["Search Index", "Bảo mật CSDL", "API Tích hợp"],
        variant: "search",
      },
      {
        id: "tpl-corporate",
        industry: "Sản xuất & Công nghiệp",
        category: "Phát triển phần mềm & Portal",
        title: "Website giới thiệu tập đoàn & Doanh nghiệp sản xuất",
        description:
          "Trang chủ trang trọng thể hiện năng lực sản xuất, quy mô nhà xưởng, hồ sơ năng lực (Profile) và danh mục chứng nhận chất lượng.",
        tags: ["Profile Doanh nghiệp", "Hồ sơ năng lực", "Đa ngôn ngữ"],
        variant: "corporate",
      },
      {
        id: "tpl-edtech",
        industry: "Giáo dục & EdTech",
        category: "Phát triển phần mềm & Portal",
        title: "Cổng thông tin giáo dục & Đào tạo trực tuyến",
        description:
          "Hệ thống quản lý khóa học LMS, cổng đăng ký lịch học, theo dõi tiến độ giảng dạy và lưu trữ tài liệu điện tử.",
        tags: ["LMS Portal", "Quản lý khóa học", "Đăng ký trực tuyến"],
        variant: "edtech",
      },
    ] satisfies TemplateItem[],
  },
  bottomCta: {
    heading: "Muốn xây dựng dự án tương tự cho doanh nghiệp bạn?",
    description:
      "Kỹ sư HDQ Solution sẵn sàng khảo sát bài toán thực tế và đề xuất phương án kiến trúc & báo giá chi tiết trong 24 giờ.",
    buttonLabel: "Yêu cầu Báo giá & Demo",
    buttonHref: "#lien-he",
  },
} as const;
