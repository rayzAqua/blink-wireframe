# Quản lý phiên terminal Thu ngân

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục nghiệp vụ](../README.md)

**Điểm vào.** Cài đặt Thu ngân → Thiết bị đang đăng nhập. Cần quyền
quản lý terminal tại cơ sở.

1. Hiện danh sách thiết bị và thông tin lượt trực theo API. Phân biệt
   thiết bị đang đăng nhập chưa có người trực với thiết bị đang có ca.
2. Khi quản lý chọn kết thúc lượt trực, hiện thiết bị, người trực và ô
   lý do bắt buộc. Thành công thì tải lại danh sách. Thiết bị còn phiên
   đăng nhập và có thể chọn người vào ca mới.
3. Khi quản lý chọn thu hồi phiên, xác nhận thiết bị sẽ phải đăng nhập
   lại. Thành công thì bỏ phiên khỏi danh sách.
4. Nếu dữ liệu đã thay đổi hoặc thao tác thất bại, hiện lỗi và cho tải
   lại. Giữ đúng phạm vi cơ sở khi chuyển giữa các chi nhánh.

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/cashier.md)
