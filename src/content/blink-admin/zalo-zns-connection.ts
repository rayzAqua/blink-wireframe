import { action, adminFlow, adminScreen, details, note } from './helpers.ts';

const callbackErrors = [
  ["ZALO-EXPIRED", "Yêu cầu đã hết hạn", "Bắt đầu kết nối mới để nhận yêu cầu cấp quyền mới."],
  ["ZALO-WRONG-OA", "OA được cấp quyền không khớp", "Bắt đầu lại và chọn Zalo OA Blink."],
  ["ZALO-REVOKED", "Quyền gửi đã bị thu hồi", "Cấp lại quyền gửi cho Zalo OA Blink."],
  ["ZALO-SUPERSEDED", "Đã có yêu cầu kết nối mới hơn", "Quay lại để kiểm tra yêu cầu kết nối mới nhất."],
  ["ZALO-ERROR", "Dịch vụ Zalo tạm thời gặp lỗi", "Thử lại sau khi dịch vụ ổn định."],
];

export const zaloZnsConnection = adminFlow(
  "zalo-zns-connection", "Kết nối Zalo", "authentication",
  "Quản trị quyền gửi mã xác thực qua Zalo OA.", [
    adminScreen({
      id: "ZALO-01", title: "Kết nối Zalo",
      entryPoint: "Quản trị Blink → Kết nối Zalo",
      objective: "Xem trạng thái kết nối, OA và chế độ gửi mã.",
      visibleData: ["Chế độ", "Trạng thái", "OA", "Lần kết nối", "Hạn quyền gửi"],
      blocks: [
        details(["Chế độ gửi", "Giả lập"], ["Trạng thái", "Cần kết nối lại"], ["Zalo OA", "Blink"], ["Lần kết nối gần nhất", "25/11/2026 09:00"], ["Hạn quyền gửi", "01/12/2026 09:00"]),
        note("Chế độ giả lập không gửi tin Zalo thật. Hệ thống tự gia hạn quyền gửi khi có thể."),
      ],
      actions: [
        action("Kết nối lại", "ZALO-02"),
        action("Tải lại", "ZALO-LOADING", "secondary"),
        action("Xem khi chưa kết nối", "ZALO-DISCONNECTED", "secondary"),
        action("Xem khi thiếu cấu hình", "ZALO-NOT-CONFIGURED", "secondary"),
        action("Xem với quyền chỉ đọc", "ZALO-05", "secondary"),
        action("Xem khi thiếu quyền", "ZALO-06", "secondary"),
        action("Xem Audit", "admin-audit/AUD-01", "secondary"),
      ],
      errorsOrOutcomes: ["Thiếu cấu hình: hiện chưa sẵn sàng và hướng dẫn liên hệ kỹ thuật.", "Chỉ có quyền xem: ẩn nút kết nối.", "Lỗi tải: giữ thông tin trước đó và báo chưa cập nhật.", "Hết hạn quyền gửi có thể vẫn tự gia hạn được."],
    }),
    adminScreen({
      id: "ZALO-02", title: "Chuyển sang Zalo",
      entryPoint: "Kết nối Zalo → Kết nối lại",
      objective: "Mô tả điểm chuyển tiếp sang trang cấp quyền do Zalo cung cấp.",
      visibleData: ["Bên cấp quyền", "OA"],
      blocks: [
        note("Đang chuyển sang trang cấp quyền chính thức của Zalo…"),
        details(["OA cần cấp quyền", "Blink"]),
      ],
      actions: [
        action("Mô phỏng quay về sau khi cấp quyền", "ZALO-03"),
        action("Mô phỏng hủy trên Zalo", "ZALO-04", "secondary"),
        action("Xem khi phiên Blink hết hạn", "ZALO-SESSION", "secondary"),
        ...callbackErrors.map(([id, title]) => action(title, id, "secondary")),
      ],
      errorsOrOutcomes: ["Vô hiệu thao tác lặp khi đang chuyển.", "Lỗi mạng hoặc bị thu hồi quyền: giữ kết nối cũ và cập nhật trạng thái."],
    }),
    adminScreen({
      id: "ZALO-03", title: "Đã kết nối lại Zalo",
      entryPoint: "Zalo → Admin Blink",
      objective: "Cập nhật trạng thái khi đã xác minh callback và tải OA mới.",
      visibleData: ["Trạng thái", "OA", "Lần kết nối"],
      blocks: [
        note("Đã kết nối lại Zalo.", "success"),
        details(["OA", "Blink"], ["Trạng thái", "Đã kết nối"], ["Lần kết nối", "02/12/2026 09:00"]),
        note("Chế độ gửi hiện tại: Giả lập."),
      ],
      actions: [
        action("Về ví dụ trước khi kết nối", "ZALO-01"),
      ],
      errorsOrOutcomes: ["Phiên Blink hết hạn: yêu cầu đăng nhập lại trước khi xem trạng thái."],
      auditNote: "Ghi người thực hiện, OA, thời gian và kết quả.",
    }),
    adminScreen({
      id: "ZALO-04", title: "Kết nối chưa hoàn tất",
      entryPoint: "Zalo → Admin Blink",
      objective: "Giữ trạng thái cũ và hiển thị lỗi kết nối.",
      visibleData: ["Lý do", "Trạng thái cũ"],
      blocks: [
        note("Bạn đã hủy kết nối Zalo. Thông tin kết nối trước đó vẫn được giữ.", "warning"),
        details(["OA trước đó", "Blink"]),
      ],
      actions: [
        action("Thử lại", "ZALO-02"),
        action("Về Kết nối Zalo", "ZALO-01", "secondary"),
      ],
      errorsOrOutcomes: ["Hết hạn, sai OA, mất quyền, dịch vụ tạm lỗi hoặc yêu cầu bị thay thế: hiển thị lý do tương ứng."],
    }),
    adminScreen({
      id: "ZALO-05", title: "Kết nối Zalo · Chỉ đọc", entryPoint: "Kết nối Zalo → Có quyền xem",
      objective: "Đọc trạng thái kết nối hiện tại.", visibleData: ["Chế độ", "OA", "Trạng thái"],
      blocks: [details(["Chế độ gửi", "Giả lập"], ["OA", "Blink"], ["Trạng thái", "Cần kết nối lại"])],
      actions: [action("Về ví dụ quản trị", "ZALO-01")],
    }),
    adminScreen({
      id: "ZALO-06", title: "Cần quyền xem kết nối Zalo", entryPoint: "Kết nối Zalo → Thiếu quyền xem",
      objective: "Hiển thị trạng thái thiếu quyền.", visibleData: ["Thông báo quyền"],
      blocks: [note("Tài khoản cần quyền xem cấu hình kết nối Zalo.", "warning")],
      actions: [action("Về ví dụ quản trị", "ZALO-01")],
    }),
    adminScreen({
      id: 'ZALO-LOADING', title: 'Đang tải trạng thái kết nối',
      entryPoint: 'Kết nối Zalo → Tải lại',
      objective: 'Chờ kết quả tải cấu hình trước khi đưa ra trạng thái kết nối.',
      visibleData: ['Trạng thái đang tải'],
      blocks: [{ type: 'skeleton', lines: 4 }],
      actions: [
        action('Xem thông tin mới nhất', 'ZALO-01'),
        action('Xem khi tải lỗi', 'ZALO-LOAD-ERROR', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'ZALO-LOAD-ERROR', title: 'Chưa cập nhật được thông tin kết nối',
      entryPoint: 'Kết nối Zalo → Tải thất bại',
      objective: 'Giữ dữ liệu trước đó và đánh dấu trạng thái chưa cập nhật.',
      visibleData: ['Thông báo tải lỗi', 'OA và trạng thái trước đó'],
      blocks: [
        note('Chưa cập nhật được thông tin kết nối. Đang hiển thị dữ liệu trước đó.', 'warning'),
        details(['OA', 'Blink'], ['Trạng thái gần nhất', 'Cần kết nối lại']),
      ],
      actions: [action('Tải lại', 'ZALO-LOADING')],
    }),
    adminScreen({
      id: 'ZALO-DISCONNECTED', title: 'Kết nối Zalo · Chưa kết nối',
      entryPoint: 'Kết nối Zalo → Chưa từng cấp quyền',
      objective: 'Mở kết nối lần đầu khi đã có cấu hình kỹ thuật.',
      visibleData: ['Chế độ gửi', 'Trạng thái chưa kết nối'],
      blocks: [details(['Chế độ gửi', 'Giả lập'], ['Trạng thái', 'Chưa kết nối']),
        note('Chế độ giả lập không gửi tin nhắn Zalo thật.')],
      actions: [action('Kết nối Zalo', 'ZALO-02'), action('Tải lại', 'ZALO-LOADING', 'secondary')],
    }),
    adminScreen({
      id: 'ZALO-NOT-CONFIGURED', title: 'Chưa sẵn sàng kết nối',
      entryPoint: 'Kết nối Zalo → Thiếu cấu hình kỹ thuật',
      objective: 'Giải thích vì sao chưa thể cấp quyền và báo cách xử lý.',
      visibleData: ['Trạng thái cấu hình', 'Hướng dẫn liên hệ kỹ thuật'],
      blocks: [note('Chưa sẵn sàng kết nối Zalo. Liên hệ bộ phận kỹ thuật để hoàn tất cấu hình.', 'warning')],
      actions: [action('Tải lại', 'ZALO-LOADING')],
    }),
    adminScreen({
      id: 'ZALO-SESSION', title: 'Không còn quyền thực hiện kết nối',
      entryPoint: 'Zalo → Admin Blink · Phiên hết hiệu lực',
      objective: 'Yêu cầu đăng nhập lại trước khi đọc trạng thái.',
      visibleData: ['Thông báo quyền hoặc phiên đã thay đổi'],
      blocks: [note('Bạn không còn quyền thực hiện kết nối. Đăng nhập lại hoặc liên hệ quản trị.', 'warning')],
      actions: [action('Về trang Kết nối sau khi đăng nhập', 'ZALO-LOADING')],
    }),
    ...callbackErrors.map(([id, title, message]) => adminScreen({
      id, title, entryPoint: "Zalo → Admin Blink",
      objective: "Xem lý do kết nối chưa hoàn tất.", visibleData: ["Lý do", "Hướng xử lý"],
      blocks: [note(message, "warning"), details(["OA trước đó", "Blink"])],
      actions: [action("Về Kết nối Zalo", "ZALO-01"), action("Bắt đầu lại", "ZALO-02", "secondary")],
    })),
  ],
);
