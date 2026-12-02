import { action, adminFlow, adminScreen, field, note, table } from './helpers.ts';

export const mediaPolicies = adminFlow(
  "media-policies", "Cấu hình giới hạn tải ảnh", "media",
  "Quản lý giới hạn tải ảnh theo mục đích.", [
    adminScreen({
      id: "MEDIA-01", title: "Cấu hình Media",
      entryPoint: "Blink Admin → Cấu hình Media",
      objective: "Tra cứu chính sách của từng mục đích tải.",
      visibleData: ["Mục đích", "Dung lượng", "Kích thước ảnh", "Ngưỡng tải nhiều phần"],
      blocks: [
        table(["Mục đích", "Dung lượng", "Kích thước ảnh", "Ngưỡng tải nhiều phần"], ["Ảnh bìa cơ sở", "10 MB", "4096 × 4096 px", "5 MB"], ["Ảnh phòng", "8 MB", "4096 × 4096 px", "5 MB"]),
      ],
      actions: [
        action("Mở ảnh bìa cơ sở", "MEDIA-02"),
        action("Mở ảnh phòng", "MEDIA-03", "secondary"),
      ],
      errorsOrOutcomes: ["Thiếu quyền: chỉ hiển thị thông báo quyền cần có.", "Lỗi tải: thử lại."],
    }),
    adminScreen({
      id: "MEDIA-02", title: "Giới hạn ảnh bìa cơ sở",
      entryPoint: "Cấu hình Media → Ảnh bìa cơ sở",
      objective: "Sửa giới hạn và tải lại chính sách sau khi lưu.",
      visibleData: ["Dung lượng", "Chiều rộng", "Chiều cao", "Ngưỡng tải nhiều phần"],
      blocks: [
        field("Dung lượng tối đa (MB)", "10"),
        field("Chiều rộng tối đa (px)", "4096"),
        field("Chiều cao tối đa (px)", "4096"),
        field("Ngưỡng tải nhiều phần (MB)", "5"),
      ],
      actions: [
        action("Lưu chính sách", "MEDIA-01"),
        action("Hủy", "MEDIA-01", "secondary"),
      ],
      errorsOrOutcomes: ["Giá trị vượt giới hạn hệ thống: hiển thị lỗi cạnh trường.", "Lỗi lưu: giữ biểu mẫu và giá trị đang áp dụng trong danh sách."],
    }),
    adminScreen({
      id: "MEDIA-03", title: "Giới hạn ảnh phòng", entryPoint: "Cấu hình Media → Ảnh phòng",
      objective: "Cập nhật riêng chính sách ảnh phòng.", visibleData: ["Dung lượng", "Kích thước", "Ngưỡng tải nhiều phần"],
      blocks: [field("Dung lượng tối đa (MB)", "8"), field("Chiều rộng tối đa (px)", "4096"),
        field("Chiều cao tối đa (px)", "4096"), field("Ngưỡng tải nhiều phần (MB)", "5")],
      actions: [{ ...action("Lưu chính sách", "MEDIA-04"), requiresFilled: ["Dung lượng tối đa (MB)", "Chiều rộng tối đa (px)", "Chiều cao tối đa (px)", "Ngưỡng tải nhiều phần (MB)"],
        carryFields: ["Dung lượng tối đa (MB)", "Chiều rộng tối đa (px)", "Chiều cao tối đa (px)", "Ngưỡng tải nhiều phần (MB)"] }, action("Hủy", "MEDIA-01", "secondary")],
      errorsOrOutcomes: ["Giá trị vượt giới hạn hệ thống: hiển thị lỗi cạnh trường và giữ biểu mẫu."],
    }),
    adminScreen({
      id: "MEDIA-04", title: "Đã lưu giới hạn ảnh phòng", entryPoint: "Giới hạn ảnh phòng → Lưu",
      objective: "Đọc cấu hình ảnh phòng mới.", visibleData: ["Dung lượng", "Kích thước", "Ngưỡng tải nhiều phần"],
      blocks: [note("Đã lưu chính sách ảnh phòng.", "success"), { type: "keyValue", rows: [
        { label: "Dung lượng tối đa (MB)", value: "8", fromField: "Dung lượng tối đa (MB)" },
        { label: "Chiều rộng tối đa (px)", value: "4096", fromField: "Chiều rộng tối đa (px)" },
        { label: "Chiều cao tối đa (px)", value: "4096", fromField: "Chiều cao tối đa (px)" },
        { label: "Ngưỡng tải nhiều phần (MB)", value: "5", fromField: "Ngưỡng tải nhiều phần (MB)" },
      ] }],
      actions: [action("Về cấu hình Media", "MEDIA-01")],
    }),
  ],
);
