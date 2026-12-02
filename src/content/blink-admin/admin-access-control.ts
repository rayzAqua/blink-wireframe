import { action, adminFlow, adminScreen, details, field, select, table } from './helpers.ts';

export const adminAccessControl = adminFlow(
  "admin-access-control", "Tài khoản, vai trò và quyền", "business-post-review",
  "Tra cứu tài khoản, gán vai trò và quản trị danh mục quyền hệ thống.", [
    adminScreen({
      id: "ACCESS-01", title: "Người dùng",
      entryPoint: "Blink Admin → Người dùng",
      objective: "Tra cứu tài khoản và mở chi tiết để xem trạng thái, vai trò.",
      visibleData: ["Tên", "ID", "Trạng thái", "Vai trò"],
      blocks: [
        field("Tra cứu tài khoản", "Nguyễn Thu Hà"),
        table(["Tên", "ID", "Trạng thái", "Vai trò"], ["Nguyễn Thu Hà", "BL-1024", "Đang hoạt động", "ADMIN"], ["Mai Booking", "BL-3108", "Đang hoạt động", "BLINK"]),
      ],
      actions: [
        action("Mở Nguyễn Thu Hà", "ACCESS-02"),
        action("Mở tài khoản Mai Booking", "collaborator-status-management/CTV-ACCOUNT", "secondary"),
        action("Vai trò", "ACCESS-03", "secondary"),
        action("Quyền", "ACCESS-05", "secondary"),
      ],
      errorsOrOutcomes: ["Thiếu quyền: hiển thị quyền còn thiếu."],
    }),
    adminScreen({
      id: "ACCESS-02", title: "Chi tiết tài khoản",
      entryPoint: "Người dùng → Mở tài khoản",
      objective: "Xem trạng thái và vai trò, mở thao tác cập nhật theo quyền.",
      visibleData: ["Tên", "ID", "Trạng thái", "Vai trò"],
      blocks: [
        details(["Tên", "Nguyễn Thu Hà"], ["ID", "BL-1024"], ["Trạng thái", "Đang hoạt động"], ["Vai trò", "ADMIN"]),
      ],
      actions: [
        action("Đổi trạng thái", "admin-safety/SAFE-01"),
        action("Thay vai trò", "admin-safety/SAFE-02", "secondary"),
        action("Về người dùng", "ACCESS-01", "secondary"),
      ],
      errorsOrOutcomes: ["Thay đổi thành công: tải lại chi tiết. Tài khoản quản trị hoạt động cuối cùng được bảo vệ."],
    }),
    adminScreen({
      id: "ACCESS-03", title: "Vai trò hệ thống",
      entryPoint: "Blink Admin → Vai trò",
      objective: "Xem danh sách vai trò và bộ quyền của vai trò đang chọn.",
      visibleData: ["Vai trò", "Tên", "Bộ quyền"],
      blocks: [
        table(["Mã vai trò", "Tên"], ["ADMIN", "Quản trị viên"], ["SUPPORT", "Hỗ trợ"]),
        details(["Đang xem", "ADMIN"], ["Bộ quyền", "Truy cập Admin, xem người dùng, đổi trạng thái, xem và sửa phân quyền"]),
      ],
      actions: [
        action("Tạo hoặc sửa vai trò", "ACCESS-04"),
        action("Chỉnh quyền ADMIN", "admin-safety/SAFE-03", "secondary"),
        action("Về người dùng", "ACCESS-01", "secondary"),
      ],
    }),
    adminScreen({
      id: "ACCESS-04", title: "Tạo hoặc sửa vai trò",
      entryPoint: "Vai trò hệ thống → Chọn vai trò hoặc tạo mới",
      objective: "Soạn thông tin và xem thay đổi quyền trước khi lưu.",
      visibleData: ["Mã", "Tên", "Quyền thêm", "Quyền bỏ"],
      blocks: [
        field("Mã vai trò", "SUPPORT"),
        field("Tên vai trò", "Hỗ trợ"),
        select("Thêm quyền", "Xem lịch sử gửi tin", "Xem người dùng"),
        details(["Thay đổi đang xem", "Thêm quyền xem lịch sử gửi tin"], ["Quyền bỏ", "Không có"]),
      ],
      actions: [
        action("Lưu vai trò", "ACCESS-03"),
        action("Hủy", "ACCESS-03", "secondary"),
      ],
      errorsOrOutcomes: ["Lỗi lưu hoặc thiếu quyền: giữ thông tin và hiển thị phản hồi tại biểu mẫu."],
    }),
    adminScreen({
      id: "ACCESS-05", title: "Quyền hệ thống",
      entryPoint: "Blink Admin → Quyền",
      objective: "Tra cứu quyền theo mã và nhóm.",
      visibleData: ["Mã", "Tên", "Nhóm"],
      blocks: [
        field("Tìm mã quyền"),
        select("Nhóm", "Tất cả", "Kiểm toán", "Người dùng"),
        table(["Mã", "Tên", "Nhóm"], ["admin:audit:read", "Đọc nhật ký kiểm toán", "Kiểm toán"]),
      ],
      actions: [
        action("Thêm quyền", "ACCESS-06"),
        action("Sửa quyền đã chọn", "ACCESS-07", "secondary"),
        action("Về người dùng", "ACCESS-01", "secondary"),
      ],
    }),
    adminScreen({
      id: "ACCESS-06", title: "Thêm quyền",
      entryPoint: "Quyền hệ thống → Thêm quyền",
      objective: "Nhập mã, tên, mô tả và nhóm.",
      visibleData: ["Mã", "Tên", "Mô tả", "Nhóm"],
      blocks: [
        field("Mã quyền"),
        field("Tên quyền"),
        { type: "field", kind: "textarea", label: "Mô tả", value: "" },
        field("Nhóm"),
      ],
      actions: [
        action("Lưu quyền", "ACCESS-05"),
        action("Hủy", "ACCESS-05", "secondary"),
      ],
      errorsOrOutcomes: ["Trùng mã hoặc dữ liệu sai: giữ biểu mẫu."],
    }),
    adminScreen({
      id: "ACCESS-07", title: "Sửa quyền",
      entryPoint: "Quyền hệ thống → Chọn quyền",
      objective: "Sửa các trường có thể thay đổi.",
      visibleData: ["Mã chỉ đọc", "Tên", "Mô tả", "Nhóm"],
      blocks: [
        details(["Mã chỉ đọc", "admin:audit:read"]),
        field("Tên quyền", "Đọc nhật ký kiểm toán"),
        { type: "field", kind: "textarea", label: "Mô tả", value: "Tra cứu sự kiện kiểm toán toàn nền tảng." },
        field("Nhóm", "Kiểm toán"),
      ],
      actions: [
        action("Lưu quyền", "ACCESS-05"),
        action("Hủy", "ACCESS-05", "secondary"),
      ],
      errorsOrOutcomes: ["Lưu lỗi: giữ thông tin đã nhập."],
    }),
  ],
);
