import { action, adminFlow, adminScreen, details, note } from './helpers.ts';

export const max360Connection = adminFlow(
  "max360-connection", "Kết nối Max360 của cơ sở", "businesses-and-branches",
  "Cấp hoặc thu hồi quyền kết nối cho một cơ sở.", [
    adminScreen({
      id: "MAX-01", title: "Kết nối Max360",
      entryPoint: "Chi tiết cơ sở → Kết nối Max360",
      objective: "Đọc trạng thái kết nối của cơ sở đang chọn.",
      visibleData: ["Mã cơ sở", "Trạng thái cấp khóa"],
      blocks: [
        details(["Cơ sở", "Karaoke Ánh Dương"], ["Mã cơ sở", "CS-021"], ["Trạng thái", "Chưa cấp khóa"]),
        note("Owner hoặc Manager xem khóa trong màn kết nối của cơ sở."),
      ],
      actions: [
        action("Cấp khóa", "MAX-02"),
        action("Tải lại", "MAX-01", "secondary"),
        action("Về chi tiết cơ sở", "admin-completion/COMP-01", "secondary"),
      ],
      errorsOrOutcomes: ["Lỗi tải: hiển thị riêng với trạng thái chưa kết nối.", "Yêu cầu quyền vào Admin và quản lý khóa Max360."],
    }),
    adminScreen({
      id: "MAX-02", title: "Max360 · Đã cấp khóa",
      entryPoint: "Kết nối Max360 → Cấp khóa",
      objective: "Hiển thị trạng thái cấp khóa theo phản hồi Admin.",
      visibleData: ["Mã cơ sở", "Trạng thái cấp khóa"],
      blocks: [
        details(["Mã cơ sở", "CS-021"], ["Trạng thái", "Đã cấp khóa"]),
      ],
      actions: [
        action("Thu hồi khóa", "MAX-03", "danger"),
        action("Về chi tiết cơ sở", "admin-completion/COMP-01", "secondary"),
      ],
      errorsOrOutcomes: ["Phản hồi Admin hiển thị mã cơ sở và trạng thái."],
    }),
    adminScreen({
      id: "MAX-03", title: "Xác nhận thu hồi khóa",
      entryPoint: "Kết nối Max360 → Thu hồi",
      objective: "Xác nhận mất quyền kết nối của máy Max360.",
      visibleData: ["Mã cơ sở", "Tác động"],
      blocks: [
        details(["Mã cơ sở", "CS-021"]),
        note("Máy Max360 của cơ sở sẽ mất quyền kết nối.", "warning"),
      ],
      actions: [
        action("Xác nhận thu hồi", "MAX-01", "danger"),
        action("Hủy", "MAX-02", "secondary"),
      ],
      errorsOrOutcomes: ["Xung đột: giữ chi tiết, tải lại trước khi cho thao tác tiếp."],
    }),
  ],
);
