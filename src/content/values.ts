export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export const VALUES_CONTENT = {
  eyebrow: "Giá trị thực tế",
  heading: "Vì sao các doanh nghiệp chọn hợp tác cùng HDQ Solution?",
  subtitle:
    "Chúng tôi không chạy theo các công nghệ phô trương. Mọi sản phẩm và dịch vụ của HDQ Solution đều tập trung giải quyết chính xác bài toán vận hành của khách hàng với chi phí hợp lý.",
  ctaLabel: "Tìm hiểu về chúng tôi",
  ctaHref: "#tong-quan",
  items: [
    {
      number: "01",
      title: "Tập trung vào tính thực tiễn",
      description:
        "Ưu tiên giải pháp giải quyết đúng bài toán vận hành hằng ngày. Loại bỏ các tính năng phức tạp dư thừa nhằm tối ưu trải nghiệm và chi phí cho doanh nghiệp.",
    },
    {
      number: "02",
      title: "Mã nguồn & CSDL chuẩn mực",
      description:
        "Xây dựng hệ thống theo tiêu chuẩn mã nguồn sạch, cấu trúc dữ liệu minh bạch, giúp dễ dàng kiểm tra, nâng cấp hoặc mở rộng khi cần thiết.",
    },
    {
      number: "03",
      title: "Báo giá minh bạch, cố định",
      description:
        "Lập dự toán chi tiết theo từng hạng mục công việc. Khách hàng duyệt phương án trước khi thực hiện, đảm bảo không phát sinh chi phí ngoài hợp đồng.",
    },
    {
      number: "04",
      title: "Đồng hành kỹ thuật trực tiếp",
      description:
        "Kỹ sư trực tiếp khảo sát, triển khai và hướng dẫn bàn giao. Hỗ trợ giải quyết sự cố kỹ thuật kịp thời giúp doanh nghiệp yên tâm vận hành.",
    },
  ] satisfies ValueItem[],
} as const;
