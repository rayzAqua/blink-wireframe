import { action, adminFlow, adminScreen, details, field, note, reason, select, table } from './helpers.ts';

export const collaboratorStatusManagement = adminFlow(
  "collaborator-status-management", "Quản lý tư cách cộng tác viên", "collaborators",
  "Tra cứu tư cách CTV và quyết định tạm khóa, khôi phục hoặc chấm dứt.", [
    adminScreen({
      id: "CTV-01", title: "Danh sách CTV",
      entryPoint: "Blink Admin → Cộng tác viên",
      objective: "Tìm theo biệt danh hoặc ID tài khoản và lọc tư cách.",
      visibleData: ["Biệt danh", "ID tài khoản", "Tư cách", "Ngày kích hoạt"],
      blocks: [
        field("Tìm biệt danh hoặc ID"),
        select("Tư cách", "Tất cả", "Đang hoạt động", "Tạm khóa", "Đã chấm dứt"),
        table(["Biệt danh", "ID tài khoản", "Tư cách", "Ngày kích hoạt"], ["Mai Booking", "BL-3108", "Đang hoạt động", "05/10/2026"], ["Sơn Âm Thanh", "BL-4520", "Tạm khóa", "03/09/2026"]),
      ],
      actions: [
        action("Mở Mai Booking", "CTV-02"),
        action("Mở Sơn Âm Thanh", "CTV-04", "secondary"),
        action("Mở tab CTV trên tài khoản", "CTV-ACCOUNT", "secondary"),
      ],
      errorsOrOutcomes: ["Không tìm thấy CTV phù hợp: cho bỏ bộ lọc.", "Đổi bộ lọc đưa về trang đầu; chuyển trang theo phản hồi API."],
    }),
    adminScreen({
      id: "CTV-02", title: "Mai Booking · Cộng tác viên",
      entryPoint: "Danh sách CTV hoặc Chi tiết tài khoản → Cộng tác viên",
      objective: "Xem tư cách CTV độc lập với trạng thái tài khoản Blink.",
      visibleData: ["Biệt danh", "ID", "Tư cách", "Ngày kích hoạt"],
      blocks: [
        details(["Tài khoản", "BL-3108"], ["Biệt danh", "Mai Booking"], ["Tư cách", "Đang hoạt động"], ["Ngày kích hoạt", "05/10/2026"]),
      ],
      actions: [
        action("Tạm khóa CTV", "CTV-03", "danger"),
        action("Chấm dứt CTV", "CTV-05", "danger"),
        action("Về danh sách", "CTV-01", "secondary"),
      ],
      errorsOrOutcomes: ["Chưa là CTV: hiển thị Chưa đăng ký CTV. Đã chấm dứt: chỉ xem, kèm mốc chấm dứt."],
    }),
    adminScreen({
      id: "CTV-03", title: "Xác nhận tạm khóa CTV",
      entryPoint: "Chi tiết CTV → Tạm khóa",
      objective: "Kiểm tra tài khoản và ghi lý do trước khi lưu.",
      visibleData: ["Tài khoản", "Tư cách mới"],
      blocks: [
        details(["Tài khoản", "BL-3108 · Mai Booking"], ["Sau thay đổi", "Tạm khóa"]),
        reason(),
      ],
      actions: [
        { ...action("Xác nhận tạm khóa", "CTV-06", "danger"), requiresFilled: ["Lý do"], carryFields: ["Lý do"] },
        action("Hủy", "CTV-02", "secondary"),
      ],
      errorsOrOutcomes: ["Lý do trống: báo lỗi.", "Thay đổi đồng thời: tải lại chi tiết.", "Lỗi kết nối: giữ lý do."],
    }),
    adminScreen({
      id: "CTV-04", title: "Sơn Âm Thanh · Cộng tác viên",
      entryPoint: "Danh sách CTV → Sơn Âm Thanh",
      objective: "Xem mốc tạm khóa và mở thao tác phù hợp.",
      visibleData: ["Tài khoản", "Biệt danh", "Tư cách", "Ngày kích hoạt", "Ngày tạm khóa"],
      blocks: [
        details(["Tài khoản", "BL-4520"], ["Biệt danh", "Sơn Âm Thanh"], ["Tư cách", "Tạm khóa"], ["Ngày kích hoạt", "03/09/2026"], ["Ngày tạm khóa", "20/11/2026"]),
      ],
      actions: [
        action("Khôi phục CTV", "CTV-07"),
        action("Chấm dứt CTV", "CTV-08", "danger"),
        action("Về danh sách", "CTV-01", "secondary"),
      ],
    }),
    adminScreen({
      id: "CTV-05", title: "Xác nhận chấm dứt CTV",
      entryPoint: "Mai Booking → Chấm dứt",
      objective: "Ghi lý do sau khi kiểm tra tài khoản đang chọn.",
      visibleData: ["Tài khoản", "Tư cách mới"],
      blocks: [
        details(["Tài khoản", "BL-3108 · Mai Booking"], ["Sau thay đổi", "Đã chấm dứt"]),
        reason(),
      ],
      actions: [
        { ...action("Xác nhận chấm dứt", "CTV-09", "danger"), requiresFilled: ["Lý do"], carryFields: ["Lý do"] },
        action("Hủy", "CTV-02", "secondary"),
      ],
      errorsOrOutcomes: ["Lỗi: giữ lý do hoặc tải lại nếu tư cách đã đổi."],
    }),
    adminScreen({
      id: "CTV-06", title: "Mai Booking · Đã tạm khóa",
      entryPoint: "Xác nhận tạm khóa → Thành công",
      objective: "Tải lại và hiển thị tư cách mới.",
      visibleData: ["Tài khoản", "Tư cách", "Mốc tạm khóa"],
      blocks: [
        note("Đã tạm khóa tư cách CTV.", "success"),
        details(["Tài khoản", "BL-3108 · Mai Booking"], ["Tư cách", "Tạm khóa"], ["Ngày tạm khóa", "02/12/2026"]),
      ],
      actions: [
        action("Xem danh sách đã cập nhật", "CTV-LIST-LOCKED"),
        action("Xem Audit", "admin-audit/AUD-01", "secondary"),
      ],
    }),
    adminScreen({
      id: "CTV-07", title: "Xác nhận khôi phục CTV",
      entryPoint: "Sơn Âm Thanh → Khôi phục",
      objective: "Xác nhận đưa tư cách CTV trở lại hoạt động.",
      visibleData: ["Tài khoản", "Tư cách mới"],
      blocks: [
        details(["Tài khoản", "BL-4520 · Sơn Âm Thanh"], ["Sau thay đổi", "Đang hoạt động"]),
        reason(),
      ],
      actions: [
        { ...action("Xác nhận khôi phục", "CTV-10"), requiresFilled: ["Lý do"], carryFields: ["Lý do"] },
        action("Hủy", "CTV-04", "secondary"),
      ],
      errorsOrOutcomes: ["Giữ lý do khi lỗi kết nối; tải lại nếu tư cách đã đổi."],
    }),
    adminScreen({
      id: "CTV-08", title: "Chấm dứt tư cách đang tạm khóa",
      entryPoint: "Sơn Âm Thanh → Chấm dứt",
      objective: "Xác nhận chấm dứt CTV đang tạm khóa.",
      visibleData: ["Tài khoản", "Tư cách mới"],
      blocks: [
        details(["Tài khoản", "BL-4520 · Sơn Âm Thanh"], ["Sau thay đổi", "Đã chấm dứt"]),
        reason(),
      ],
      actions: [
        { ...action("Xác nhận chấm dứt", "CTV-11", "danger"), requiresFilled: ["Lý do"], carryFields: ["Lý do"] },
        action("Hủy", "CTV-04", "secondary"),
      ],
      errorsOrOutcomes: ["Giữ lý do khi lỗi kết nối; tải lại nếu tư cách đã đổi."],
    }),
    adminScreen({
      id: "CTV-09", title: "Mai Booking · Đã chấm dứt",
      entryPoint: "Xác nhận chấm dứt → Thành công",
      objective: "Xem tư cách và mốc chấm dứt.",
      visibleData: ["Tài khoản", "Tư cách", "Ngày chấm dứt"],
      blocks: [
        details(["Tài khoản", "BL-3108 · Mai Booking"], ["Tư cách", "Đã chấm dứt"], ["Ngày chấm dứt", "02/12/2026"]),
      ],
      actions: [
        action("Xem danh sách đã cập nhật", "CTV-LIST-MAI-END"),
      ],
    }),
    adminScreen({
      id: "CTV-ACCOUNT", title: "Tài khoản Mai Booking", entryPoint: "Chi tiết tài khoản → Tab Cộng tác viên",
      objective: "Đọc trạng thái tài khoản Blink và tư cách CTV riêng biệt.",
      visibleData: ["Tài khoản", "Trạng thái Blink", "Tư cách CTV"],
      blocks: [details(["Tài khoản", "BL-3108"], ["Trạng thái Blink", "Đang hoạt động"], ["Tư cách CTV", "Đang hoạt động"])],
      actions: [action("Mở chi tiết tư cách CTV", "CTV-02"), action("Xem tài khoản chưa là CTV", "CTV-UNREGISTERED", "secondary")],
    }),
    adminScreen({
      id: "CTV-UNREGISTERED", title: "Tài khoản chưa đăng ký CTV", entryPoint: "Chi tiết tài khoản → Tab Cộng tác viên",
      objective: "Hiển thị trạng thái khi chưa có hồ sơ CTV.", visibleData: ["Tài khoản", "Tư cách CTV"],
      blocks: [details(["Tài khoản", "BL-3109"], ["Tư cách CTV", "Chưa đăng ký CTV"])],
      actions: [action("Về danh sách CTV", "CTV-01")],
    }),
    ...(["Đang hoạt động", "Đã chấm dứt"] as const).map((status, index) => adminScreen({
      id: index === 0 ? "CTV-10" : "CTV-11", title: `Sơn Âm Thanh · ${status}`,
      entryPoint: "Xác nhận thay đổi tư cách CTV → Thành công",
      objective: "Đọc tư cách sau khi lưu.", visibleData: ["Tài khoản", "Tư cách", "Ngày thay đổi"],
      blocks: [details(["Tài khoản", "BL-4520 · Sơn Âm Thanh"], ["Tư cách", status],
        [index === 0 ? "Ngày khôi phục" : "Ngày chấm dứt", "02/12/2026"])],
      actions: [action("Xem danh sách đã cập nhật", index === 0 ? "CTV-LIST-RESTORED" : "CTV-LIST-SON-END")],
    })),
    ...[
      { id: "CTV-LIST-LOCKED", mai: "Tạm khóa", son: "Tạm khóa", name: "Mai Booking", result: "CTV-06" },
      { id: "CTV-LIST-MAI-END", mai: "Đã chấm dứt", son: "Tạm khóa", name: "Mai Booking", result: "CTV-09" },
      { id: "CTV-LIST-RESTORED", mai: "Đang hoạt động", son: "Đang hoạt động", name: "Sơn Âm Thanh", result: "CTV-10" },
      { id: "CTV-LIST-SON-END", mai: "Đang hoạt động", son: "Đã chấm dứt", name: "Sơn Âm Thanh", result: "CTV-11" },
    ].map((scenario) => adminScreen({
      id: scenario.id, title: "Danh sách CTV đã cập nhật", entryPoint: "Chi tiết CTV → Về danh sách",
      objective: "Kiểm tra tư cách cập nhật trên danh sách.",
      visibleData: ["Biệt danh", "Tài khoản", "Tư cách"],
      blocks: [table(["Biệt danh", "Tài khoản", "Tư cách"], ["Mai Booking", "BL-3108", scenario.mai], ["Sơn Âm Thanh", "BL-4520", scenario.son])],
      actions: [action(`Mở ${scenario.name}`, scenario.result), action("Về ví dụ ban đầu", "CTV-01", "secondary")],
    })),
  ],
);
