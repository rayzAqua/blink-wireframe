import { action, adminFlow, adminScreen, details, field, note } from './helpers.ts';

export const subscriptionLifecycleSettings = adminFlow(
  "subscription-lifecycle-settings", "Cấu hình vòng đời gói", "businesses-and-branches",
  "Theo dõi ngày ân hạn và gói rơi về. Phạm vi ngày ân hạn được theo dõi riêng.", [
    adminScreen({
      id: "LIFE-01", title: "Cấu hình vòng đời",
      entryPoint: "Blink Admin → Gói nhân sự → Cấu hình vòng đời",
      objective: "Xem số ngày ân hạn và gói miễn phí rơi về đang áp dụng.",
      visibleData: ["Ân hạn", "Gói rơi về"],
      blocks: [
        details(["Ân hạn", "7 ngày"], ["Gói rơi về", "Cơ bản · BASIC"]),
        note("Phạm vi cấu hình vòng đời được theo dõi riêng; giá trị minh họa trong wireframe."),
      ],
      actions: [
        action("Sửa ngày ân hạn", "LIFE-02"),
        action("Chọn gói rơi về", "LIFE-03", "secondary"),
        action("Về danh mục gói", "subscriptions/SUB-01", "secondary"),
      ],
      errorsOrOutcomes: ["Chưa có gói rơi về: cảnh báo cấu hình còn thiếu."],
    }),
    adminScreen({
      id: "LIFE-02", title: "Sửa ngày ân hạn",
      entryPoint: "Cấu hình vòng đời → Sửa ngày ân hạn",
      objective: "Cập nhật số ngày ân hạn.",
      visibleData: ["Giá trị hiện tại", "Giá trị mới"],
      blocks: [
        field("Số ngày ân hạn", "7", "Số nguyên từ 1 đến 30 ngày."),
      ],
      actions: [
        action("Lưu và tải lại", "LIFE-01"),
        action("Hủy", "LIFE-01", "secondary"),
      ],
      errorsOrOutcomes: ["Giá trị ngoài khoảng cho phép: báo cạnh trường và giữ cấu hình."],
    }),
    adminScreen({
      id: "LIFE-03", title: "Xác nhận gói rơi về",
      entryPoint: "Danh mục gói → Gói miễn phí đang hoạt động",
      objective: "Kiểm tra gói hiện tại và gói thay thế.",
      visibleData: ["Gói hiện tại", "Gói thay thế"],
      blocks: [
        details(["Hiện tại", "Cơ bản · BASIC"], ["Thay bằng", "Khởi đầu · STARTER · Miễn phí · Đang cung cấp"]),
        note("Gói đang là gói rơi về không thể tạm ngừng hoặc lưu trữ."),
      ],
      actions: [
        action("Đặt làm gói rơi về", "LIFE-04"),
        action("Hủy", "subscriptions/SUB-01", "secondary"),
      ],
      errorsOrOutcomes: ["Backend từ chối: hiển thị lý do và giữ giá trị cũ.", "Thành công: tải lại nhãn gói trong danh mục và trên cấu hình."],
      auditNote: "Ghi lần thay thế gói vào Admin Audit.",
    }),
    adminScreen({
      id: "LIFE-04", title: "Đã đổi gói rơi về", entryPoint: "Đặt làm gói rơi về → Thành công",
      objective: "Xác nhận gói miễn phí hiện đang áp dụng.", visibleData: ["Ân hạn", "Gói rơi về"],
      blocks: [note("Đã cập nhật gói rơi về.", "success"), details(["Ân hạn", "7 ngày"], ["Gói rơi về", "Khởi đầu · STARTER"])],
      actions: [action("Xem danh mục đã cập nhật", "subscriptions/SUB-16")],
    }),
  ],
);
