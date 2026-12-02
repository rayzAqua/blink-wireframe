import { action, adminFlow, adminScreen, details, note, table } from './helpers.ts';

export const notificationHistory = adminFlow(
  "notification-history", "Lịch sử gửi tin", "notifications",
  "Tra cứu thông báo đã gửi theo người nhận.", [
    adminScreen({
      id: "NHIST-01", title: "Lịch sử gửi tin",
      entryPoint: "Blink Admin → Lịch sử gửi tin",
      objective: "Đọc thời điểm gửi và trạng thái đọc của từng người nhận.",
      visibleData: ["Người nhận", "Loại", "Tiêu đề", "Trích nội dung", "Đã đọc", "Đã gửi"],
      blocks: [
        table(["Người nhận", "Loại", "Tiêu đề", "Trích nội dung", "Đã đọc", "Đã gửi"], ["Lan Nguyễn", "Hệ thống", "Lịch bảo trì", "Blink sẽ bảo trì…", "08:30 02/12", "08:00 02/12"], ["Hoàng Trần", "Hệ thống", "Lịch bảo trì", "Blink sẽ bảo trì…", "Chưa đọc", "08:00 02/12"]),
        details(["Trang hiện tại", "1"]),
      ],
      actions: [
        action("Trang tiếp theo", "NHIST-02"),
        action("Quản lý chiến dịch", "notification-campaigns/CAMP-01", "secondary"),
      ],
      errorsOrOutcomes: ["Đang tải; rỗng; thiếu quyền; lỗi tải thì thử lại tại trang hiện tại."],
    }),
    adminScreen({
      id: "NHIST-02", title: "Lịch sử gửi tin · Trang 2",
      entryPoint: "Lịch sử gửi tin → Trang tiếp theo",
      objective: "Đọc các mục ở trang kế tiếp theo phản hồi API.",
      visibleData: ["Người nhận", "Loại", "Tiêu đề", "Trích nội dung", "Đã đọc", "Đã gửi"],
      blocks: [
        table(["Người nhận", "Loại", "Tiêu đề", "Trích nội dung", "Đã đọc", "Đã gửi"], ["Minh Lê", "Hệ thống", "Cập nhật Blink", "Blink đã cập nhật…", "Chưa đọc", "08:00 01/12"]),
        details(["Trang hiện tại", "2"]),
      ],
      actions: [
        action("Trang trước", "NHIST-01"),
        action("Mô phỏng lỗi tải trang này", "NHIST-03", "secondary"),
      ],
    }),
    adminScreen({
      id: "NHIST-03", title: "Chưa tải được lịch sử gửi tin", entryPoint: "Lịch sử gửi tin → Lỗi tải trang 2",
      objective: "Thử tải lại đúng trang đang xem.", visibleData: ["Trang", "Thông báo lỗi"],
      blocks: [details(["Trang hiện tại", "2"]), note("Chưa tải được lịch sử gửi tin. Vui lòng thử lại.", "warning")],
      actions: [action("Thử lại trang 2", "NHIST-02"), action("Về trang đầu", "NHIST-01", "secondary")],
    }),
  ],
);
