# Quản trị kết nối Max360 của cơ sở

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục cơ sở](../../../blink/businesses-and-branches/README.md)

**Điểm vào.** Blink Admin → Chi tiết cơ sở → Kết nối Max360. Màn yêu cầu
quyền truy cập Admin và quyền quản lý khóa Max360.

1. Tải trạng thái cho đúng cơ sở. Hiện mã cơ sở và trạng thái kết nối theo
   API. Phân biệt lỗi tải với trạng thái chưa kết nối.
2. Người có quyền chọn Cấp khóa. Sau khi thành công, cập nhật trạng thái
   cấp khóa. Phản hồi Admin chỉ trả trạng thái và mã cơ sở. Owner hoặc
   Manager xem khóa qua luồng dành cho cơ sở.
3. Chọn Thu hồi mở xác nhận và nêu rõ máy Max360 sẽ mất quyền kết nối.
   Khi thành công tải lại trạng thái. Nếu xung đột, giữ màn chi tiết và
   tải lại dữ liệu trước khi cho thao tác tiếp.

[Hợp đồng kết nối Max360](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/max360/max360-connection.md)
