# Lịch sử gửi tin của Blink Admin

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục thông báo](../../../blink/notifications/README.md)

1. Từ menu Admin, mở **Lịch sử gửi tin**. Danh sách theo từng thông
   báo và người nhận. Mỗi dòng hiện người nhận, loại, tiêu đề, trích
   nội dung, trạng thái hoặc thời điểm đọc và thời điểm gửi.
2. Chuyển trang theo phản hồi API. Phân biệt đang tải, danh sách
   rỗng, thiếu quyền và lỗi tải. Cho thử lại ở trang đang xem.
3. Màn dùng để tra cứu. Quản lý bản nháp, phát hành và thu hồi nằm
   trong [màn chiến dịch](notification-campaigns.md).

[API lịch sử gửi tin][notification-history-api].

[notification-history-api]: https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/src/modules/admin/controllers/admin-notifications.controller.ts
