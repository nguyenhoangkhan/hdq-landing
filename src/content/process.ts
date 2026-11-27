export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_CONTENT = {
  eyebrow: "Quy trình làm việc",
  heading: "5 bước hợp tác rõ ràng & minh bạch",
  steps: [
    {
      number: "01",
      title: "Tiếp nhận & khảo sát",
      description:
        "Trao đổi trực tiếp để hiểu rõ bài toán, quy trình làm việc hiện tại và các yêu cầu cụ thể của doanh nghiệp.",
    },
    {
      number: "02",
      title: "Phân tích & đề xuất",
      description:
        "Lập phương án kỹ thuật chi tiết, lựa chọn công nghệ phù hợp và đề xuất lộ trình kèm báo giá minh bạch.",
    },
    {
      number: "03",
      title: "Triển khai",
      description:
        "Thực hiện việc lập trình phần mềm, cấu hình hệ thống dữ liệu hoặc cài đặt thiết bị phần cứng theo kế hoạch.",
    },
    {
      number: "04",
      title: "Nghiệm thu & bàn giao",
      description:
        "Phối hợp với khách hàng kiểm tra thực tế, chỉnh sửa chi tiết theo phản hồi và tiến hành bàn giao chính thức.",
    },
    {
      number: "05",
      title: "Bảo trì & hỗ trợ",
      description:
        "Đồng hành cùng doanh nghiệp trong quá trình sử dụng, hỗ trợ xử lý sự cố kỹ thuật và bảo trì định kỳ.",
    },
  ] satisfies ProcessStep[],
} as const;
