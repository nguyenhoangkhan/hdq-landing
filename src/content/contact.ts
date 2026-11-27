import type { SolutionKey } from "./services";

export interface SolutionOption {
  key: SolutionKey;
  label: string;
}

export interface SolutionGroup {
  id: string;
  title: string;
  options: SolutionOption[];
}

export const CONTACT_CONTENT = {
  eyebrow: "CHỈ MẤT 40 GIÂY ĐỂ LIÊN HỆ HDQ",
  heading: "Nhận phương án & Báo giá sơ bộ trong vòng 15 phút",
  description:
    "Không cần làm thủ tục rườm rà. Bạn chỉ cần chọn nhanh nhu cầu và để lại số điện thoại, Chuyên viên giải pháp của HDQ Solution sẽ liên hệ phản hồi bạn.",
  callCtaLabel: "Gọi ngay: 0798089717",
  zaloCtaLabel: "Chat Zalo HDQ",
  trustBadges: [
    "Bảo mật 100%",
    "Biểu mẫu 40s Tiếp nhận nhanh",
    "SLA phỏng vấn <15 phút",
  ],
  timerStartNote: "Bắt đầu khi bạn chọn",
  solutionGroups: [
    {
      id: "management",
      title: "Hệ thống quản trị",
      options: [
        { key: "ERP", label: "Hệ thống ERP" },
        { key: "DMS", label: "Quản lý DMS" },
        { key: "E.Commerce", label: "Sàn E.Commerce" },
        { key: "WMS", label: "Quản lý Kho WMS" },
      ],
    },
    {
      id: "services",
      title: "Dịch vụ khác",
      options: [
        { key: "Software", label: "Phần mềm & Portal" },
        { key: "Data", label: "Dữ liệu & CSDL" },
        { key: "Consulting", label: "Tư vấn giải pháp" },
        { key: "RnD", label: "Nghiên cứu & Phát triển" },
        { key: "AI", label: "AI & AI Marketing" },
        { key: "Other", label: "Khác" },
      ],
    },
  ] satisfies SolutionGroup[],
  steps: {
    step1Title: "Chọn nhanh giải pháp cần triển khai",
    step2Title: "Số điện thoại / Zalo nhận báo giá",
    phonePlaceholder: "Số điện thoại hoặc Zalo",
    phoneError: "Nhập ít nhất 9 chữ số để tiếp tục.",
    step3Title: "Ghi chú quy mô / Tiến độ mong muốn (Tùy chọn)",
    notePlaceholder: "Quy mô, tiến độ mong muốn...",
    nextLabel: "Tiếp",
    backLabel: "Quay lại",
    submitLabel: "Gửi yêu cầu",
  },
  success: {
    heading: "Đã ghi nhận thành công!",
    description:
      "Yêu cầu của bạn đã được ghi nhận. Chúng tôi sẽ phản hồi lại bạn qua Zalo/Điện thoại.",
    elapsedPrefix: "Hoàn tất trong",
    elapsedSuffix: "giây",
    resetLabel: "Gửi yêu cầu khác",
  },
} as const;
