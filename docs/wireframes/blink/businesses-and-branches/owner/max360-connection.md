# Kết nối Max360 tại cơ sở

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục cơ sở](../README.md)

**Điểm vào.** Cài đặt cơ sở → Kết nối Max360. Hiện thao tác theo quyền và
quyền lợi gói của cơ sở đang chọn.

1. Hiện mã cơ sở, trạng thái kết nối và thời điểm nhịp tim gần nhất khi có.
   Phân biệt chưa kết nối, chờ lần gọi đầu tiên, đã kết nối và đã thu hồi.
   Khi đã liên kết, dùng trạng thái nhịp tim từ API để hiện máy đang
   online hoặc đã mất nhịp tim. Hiện tên thiết bị và phiên bản nếu có.
2. Người có quyền xem được khóa chưa dùng để cấu hình Max360. Cho cấp khóa
   mới khi backend cho phép. Nếu đã kết nối hoặc gói không hỗ trợ, hiển
   thị lý do từ API và tải lại trạng thái.
3. Với kết nối đang hoạt động, cho gửi yêu cầu kiểm tra. Hiện đang chờ,
   đã phản hồi hoặc hết hạn theo dữ liệu API.
4. Khi thu hồi, giải thích tác động, yêu cầu xác minh lại và gửi thao tác.
   Thành công thì tải lại trạng thái kết nối.

[Hợp đồng kết nối Max360](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/max360/max360-connection.md)
