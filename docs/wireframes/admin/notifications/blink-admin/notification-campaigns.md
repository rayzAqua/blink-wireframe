# Chiến dịch thông báo nền tảng

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../../../blink/notifications/README.md)

**Điểm vào.** Blink Admin → Chiến dịch thông báo.

1. Danh sách lọc theo trạng thái hoặc mã loại. Mở chi tiết để xem nội
   dung, đối tượng, số người nhận và số đã đọc theo dữ liệu API.
2. Người có quyền phát hành tạo hoặc sửa bản nháp. Chọn loại, mức độ,
   tiêu đề, nội dung và một cách chọn đối tượng được API hỗ trợ. Thông
   báo lỗi tại trường và giữ dữ liệu đã nhập.
3. Mở xác nhận phát hành, tóm tắt tiêu chí đối tượng. Gửi phiên bản đang
   xem. Hiện “Đang phát hành” khi worker đang xử lý và tải lại chi tiết
   để cập nhật trạng thái. Nếu đối tượng rỗng hoặc phiên bản đổi, hiển thị
   lỗi và cho quay lại chỉnh bản nháp khi còn được phép.
4. Xóa chỉ áp dụng cho bản nháp. Thu hồi áp dụng cho chiến dịch đang phát
   hành hoặc đã phát hành. Xác nhận trước khi gửi rồi tải lại trạng thái.

Worker xác định người nhận lúc chạy theo tiêu chí đã chọn. Số người nhận
hiện theo API sau khi ghi thông báo.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/product/business-rules/notifications/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/notifications.md)

## Chọn đối tượng

Mỗi chiến dịch dùng một trong năm cách chọn:

- Mọi người dùng.
- Người dùng theo vai trò.
- Người dùng theo loại cơ sở.
- Người dùng tại các cơ sở được chọn. Có thể giới hạn thêm theo vai trò.
- Người dùng cụ thể.

Khi đổi cách chọn, chỉ gửi trường thuộc cách chọn mới. Màn xem lại
hiển thị tiêu chí đã chọn. Số người nhận hiển thị theo kết quả gửi
của API.
