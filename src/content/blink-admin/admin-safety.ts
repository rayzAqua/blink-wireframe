import { action, adminFlow, adminScreen, details, field, note, select, table } from './helpers.ts';

export const adminSafety = adminFlow(
  "admin-safety", "Bảo vệ thao tác quản trị", "business-post-review",
  "Xác nhận thay đổi nhạy cảm và bảo vệ quyền quản trị tối thiểu.", [
    adminScreen({
      id: "SAFE-01", title: "Xác nhận đổi trạng thái",
      entryPoint: "Chi tiết tài khoản → Đổi trạng thái",
      objective: "Kiểm tra trạng thái mới và tài khoản trước khi lưu.",
      visibleData: ["Tài khoản", "Trước", "Sau"],
      blocks: [
        details(["Tài khoản", "Nguyễn Thu Hà · BL-1024"], ["Hiện tại", "Đang hoạt động"]),
        details(["Trạng thái mới", "Khóa"]),
        note("Phải còn ít nhất một quản trị viên đang hoạt động.", "warning"),
      ],
      actions: [
        action("Xác nhận khóa", "SAFE-07"),
        action("Xem trường hợp Admin cuối cùng", "SAFE-09", "secondary"),
        action("Hủy", "admin-access-control/ACCESS-02", "secondary"),
      ],
      errorsOrOutcomes: ["Nếu đây là Admin hoạt động cuối cùng: chặn và giữ trạng thái cũ.", "Lỗi kết nối: tải lại để kiểm tra kết quả."],
    }),
    adminScreen({
      id: "SAFE-02", title: "Xác nhận thay vai trò",
      entryPoint: "Chi tiết tài khoản → Thay vai trò",
      objective: "Xem bộ vai trò sẽ gán sau thay đổi.",
      visibleData: ["Tài khoản", "Vai trò hiện tại", "Vai trò mới"],
      blocks: [
        details(["Tài khoản", "Nguyễn Thu Hà · BL-1024"], ["Vai trò hiện tại", "ADMIN"]),
        details(["Vai trò được gán", "SUPPORT"]),
        note("Gỡ vai trò quản trị cuối cùng sẽ bị chặn.", "warning"),
      ],
      actions: [
        action("Lưu vai trò", "SAFE-08"),
        action("Xem trường hợp Admin cuối cùng", "SAFE-10", "secondary"),
        action("Hủy", "admin-access-control/ACCESS-02", "secondary"),
      ],
      errorsOrOutcomes: ["Bị chặn: giữ lựa chọn để sửa và nêu lý do."],
    }),
    adminScreen({
      id: "SAFE-03", title: "Quyền của vai trò ADMIN",
      entryPoint: "Vai trò hệ thống → ADMIN",
      objective: "Xem năm quyền bảo vệ và thay đổi các quyền còn lại.",
      visibleData: ["Quyền bắt buộc", "Quyền có thể chỉnh"],
      blocks: [
        table(["Quyền bắt buộc", "Trạng thái"], ["Truy cập quản trị", "Đã chọn · Khóa"], ["Xem người dùng", "Đã chọn · Khóa"], ["Đổi trạng thái người dùng", "Đã chọn · Khóa"], ["Xem phân quyền", "Đã chọn · Khóa"], ["Sửa phân quyền", "Đã chọn · Khóa"]),
        note("Quyền bắt buộc để duy trì quản trị hệ thống."),
        { type: "field", kind: "switch", label: "Cho phép đọc Audit", checked: true },
      ],
      actions: [
        action("Lưu bộ quyền", "admin-access-control/ACCESS-03"),
        action("Hủy", "admin-access-control/ACCESS-03", "secondary"),
      ],
      errorsOrOutcomes: ["Dữ liệu thiếu quyền bắt buộc: cảnh báo, chỉ lưu sau khi đã chọn đủ.", "Nếu thay đổi đồng thời, giữ nội dung và cho tải lại."],
    }),
    adminScreen({
      id: "SAFE-04", title: "Lời mời nhân sự",
      entryPoint: "Chi tiết cơ sở → Lời mời",
      objective: "Chọn lời mời còn có thể thu hồi.",
      visibleData: ["Cơ sở", "Tài khoản", "Lời mời", "Trạng thái"],
      blocks: [
        details(["Cơ sở", "Karaoke Ánh Dương"]),
        table(["Tài khoản", "Lời mời", "Trạng thái"], ["BL-8240", "LM-081 · Thu ngân", "Chờ chấp nhận"]),
      ],
      actions: [
        action("Thu hồi lời mời", "SAFE-05", "danger"),
        action("Về cơ sở", "admin-completion/COMP-01", "secondary"),
      ],
    }),
    adminScreen({
      id: "SAFE-05", title: "Xác nhận thu hồi lời mời",
      entryPoint: "Lời mời nhân sự → Thu hồi",
      objective: "Kiểm tra lời mời và chọn lý do bắt buộc.",
      visibleData: ["Lời mời", "Tài khoản", "Lý do"],
      blocks: [
        details(["Lời mời", "LM-081 · Thu ngân"], ["Tài khoản", "BL-8240"]),
        select("Lý do", "Nhầm tài khoản", "Nhầm lời mời", "Ngừng tuyển", "Thay đổi vị trí", "Lý do khác"),
        field("Giải thích", undefined, "Bắt buộc khi chọn Lý do khác; tối đa 500 ký tự."),
      ],
      actions: [
        { ...action("Xác nhận thu hồi", "SAFE-06", "danger"), requiresFilledWhen: { field: "Lý do", value: "Lý do khác", required: "Giải thích" } },
        action("Hủy", "SAFE-04", "secondary"),
      ],
      errorsOrOutcomes: ["Chặn nhấn lặp khi đang gửi.", "Lưu lỗi: giữ lý do. Nếu lời mời đã đổi trạng thái, tải lại danh sách."],
      auditNote: "Ghi quyết định vào Admin Audit. Nếu lưu quyết định hoặc Audit lỗi, chưa báo hoàn tất.",
    }),
    adminScreen({
      id: "SAFE-06", title: "Đã thu hồi lời mời",
      entryPoint: "Xác nhận thu hồi → Thành công",
      objective: "Tải lại danh sách lời mời sau khi thu hồi.",
      visibleData: ["Lời mời", "Trạng thái"],
      blocks: [
        note("Đã thu hồi lời mời.", "success"),
        table(["Lời mời", "Trạng thái"], ["LM-081 · Thu ngân", "Đã thu hồi"]),
      ],
      actions: [
        action("Về cơ sở", "admin-completion/COMP-01"),
        action("Xem Audit", "admin-audit/AUD-01", "secondary"),
      ],
    }),
    adminScreen({
      id: "SAFE-07", title: "Đã khóa tài khoản", entryPoint: "Xác nhận khóa → Thành công",
      objective: "Xem trạng thái tài khoản sau khi lưu.", visibleData: ["Tài khoản", "Trạng thái"],
      blocks: [details(["Tài khoản", "Nguyễn Thu Hà · BL-1024"], ["Trạng thái", "Đã khóa"])],
      actions: [action("Về danh sách tài khoản", "admin-access-control/ACCESS-01")],
    }),
    adminScreen({
      id: "SAFE-08", title: "Đã lưu vai trò", entryPoint: "Lưu vai trò → Thành công",
      objective: "Xem vai trò mới sau khi lưu.", visibleData: ["Tài khoản", "Vai trò"],
      blocks: [details(["Tài khoản", "Nguyễn Thu Hà · BL-1024"], ["Vai trò", "SUPPORT"])],
      actions: [action("Về danh sách tài khoản", "admin-access-control/ACCESS-01")],
    }),
    ...(["Khóa tài khoản", "Gỡ vai trò ADMIN"] as const).map((change, index) => adminScreen({
      id: index === 0 ? "SAFE-09" : "SAFE-10", title: "Quản trị viên đang hoạt động cuối cùng",
      entryPoint: "Xác nhận thay đổi → Bị chặn",
      objective: "Giữ quyền truy cập quản trị của tài khoản cuối cùng.",
      visibleData: ["Tài khoản", "Thay đổi đã chọn", "Trạng thái hiện tại"],
      blocks: [
        note("Phải còn ít nhất một quản trị viên đang hoạt động.", "danger"),
        details(["Tài khoản", "Nguyễn Thu Hà · BL-1024"], ["Thay đổi đã chọn", change], ["Hiện tại", "Đang hoạt động · ADMIN"]),
      ],
      actions: [action("Về chi tiết tài khoản", "admin-access-control/ACCESS-02")],
    })),
  ],
);
