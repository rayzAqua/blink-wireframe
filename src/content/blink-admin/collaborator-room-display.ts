import { action, adminFlow, adminScreen, details, field, note } from './helpers.ts';

export const collaboratorRoomDisplay = adminFlow(
  "collaborator-room-display", "Phòng hiển thị cho CTV", "collaborator-room-availability",
  "Cấu hình thời gian và tỷ lệ phòng trống hiển thị cho cộng tác viên.", [
    adminScreen({
      id: "CDISP-01", title: "Phòng hiển thị cho CTV",
      entryPoint: "Quản trị → Phòng hiển thị cho CTV",
      objective: "Đặt chính sách áp dụng trên toàn bộ cơ sở.",
      visibleData: ["Thuật toán", "Bắt đầu", "Tỷ lệ"],
      blocks: [
        { type: "field", kind: "switch", label: "Bật thuật toán", checked: false },
        field("Bắt đầu áp dụng", "15:00"),
        field("Tỷ lệ phòng trống hiển thị (%)", "50", "Từ 20% đến 80%, làm tròn lên."),
        note("Kết thúc theo ngày vận hành của từng cơ sở. Tắt thuật toán vẫn giữ giờ và tỷ lệ đã lưu."),
      ],
      actions: [
        { ...action("Lưu cấu hình", "CDISP-02"), requiresFilled: ["Bắt đầu áp dụng", "Tỷ lệ phòng trống hiển thị (%)"], carryFields: ["Bắt đầu áp dụng", "Tỷ lệ phòng trống hiển thị (%)"] },
        action("Xem với quyền chỉ đọc", "CDISP-03", "secondary"),
        action("Xem khi thiếu quyền", "CDISP-04", "secondary"),
      ],
      errorsOrOutcomes: ["Lỗi giờ hoặc tỷ lệ: giữ dữ liệu và báo cạnh trường.", "Xung đột: tải lại, không ghi đè.", "Mất mạng: giữ dữ liệu và cho thử lại.", "Chỉ có quyền xem: hiển thị chỉ đọc."],
    }),
    adminScreen({
      id: "CDISP-02", title: "Đã lưu cấu hình",
      entryPoint: "Phòng hiển thị cho CTV → Lưu",
      objective: "Xác nhận áp dụng khi ứng dụng tải dữ liệu tiếp theo.",
      visibleData: ["Giờ", "Tỷ lệ"],
      blocks: [
        note("Đã lưu cấu hình. Thay đổi áp dụng ở lần tải tiếp theo; đơn hiện tại được giữ.", "success"),
        { type: "keyValue", rows: [{ label: "Bắt đầu", value: "15:00", fromField: "Bắt đầu áp dụng" }, { label: "Tỷ lệ (%)", value: "50", fromField: "Tỷ lệ phòng trống hiển thị (%)" }] },
      ],
      actions: [
        action("Về cấu hình", "CDISP-01"),
      ],
      auditNote: "Ghi thay đổi vào Admin Audit.",
    }),
    adminScreen({
      id: "CDISP-03", title: "Phòng hiển thị cho CTV · Chỉ đọc", entryPoint: "Phòng hiển thị cho CTV → Có quyền xem",
      objective: "Đọc cấu hình hiện hành.", visibleData: ["Thuật toán", "Bắt đầu", "Tỷ lệ"],
      blocks: [details(["Thuật toán", "Tắt"], ["Bắt đầu áp dụng", "15:00"], ["Tỷ lệ phòng trống hiển thị", "50%"])],
      actions: [action("Về ví dụ quản trị", "CDISP-01")],
    }),
    adminScreen({
      id: "CDISP-04", title: "Cần quyền xem cấu hình", entryPoint: "Phòng hiển thị cho CTV → Thiếu quyền xem",
      objective: "Hiển thị trạng thái thiếu quyền.", visibleData: ["Thông báo quyền"],
      blocks: [note("Tài khoản cần quyền xem cấu hình phòng hiển thị cho CTV.", "warning")],
      actions: [action("Về ví dụ quản trị", "CDISP-01")],
    }),
  ],
);
