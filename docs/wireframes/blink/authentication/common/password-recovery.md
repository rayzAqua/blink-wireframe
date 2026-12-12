# Khôi phục và đổi mật khẩu

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục xác thực](../README.md)

## Quên mật khẩu

1. Trên màn đăng nhập, chọn Quên mật khẩu và nhập số điện thoại hoặc email.
   Sau khi gửi, hiện cùng thông báo hướng dẫn cho mọi tài khoản.
2. Nhập OTP và mật khẩu mới. Hiện trạng thái đang gửi, lỗi tại trường và
   nút gửi lại theo thời gian chờ của backend.
3. Thành công thì về màn đăng nhập. Các phiên đăng nhập trước bị thu hồi.

## Đổi mật khẩu khi đang đăng nhập

1. Trong mục Bảo mật, nhập mật khẩu hiện tại và mật khẩu mới.
2. Nếu sai mật khẩu hiện tại hoặc mật khẩu mới trùng mật khẩu cũ, hiện
   lỗi và giữ người dùng ở biểu mẫu.
3. Thành công thì áp dụng phiên được làm mới cho thiết bị hiện tại.
   Các phiên ở thiết bị khác bị thu hồi.

[Hợp đồng xác thực](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/auth.md)
