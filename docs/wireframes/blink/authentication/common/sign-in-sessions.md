# Thiết bị đăng nhập

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../README.md)

**Điểm vào.** Tài khoản → Bảo mật → Thiết bị đăng nhập.

1. Tải danh sách phiên còn hoạt động, đánh dấu phiên hiện tại. Hiện thông tin
   thiết bị và thời gian theo API. Khi không có vị trí hoặc phương thức đăng
   nhập, hiển thị là chưa có dữ liệu.
2. Cho đăng xuất thiết bị hiện tại, thu hồi một phiên khác, chọn nhiều phiên
   hoặc thu hồi tất cả hay tất cả trừ phiên hiện tại. Mỗi lựa chọn hiện rõ
   phạm vi trong hộp xác nhận.
3. Thu hồi phiên khác, thao tác hàng loạt có phiên khác và mọi thao tác
   thu hồi tất cả yêu cầu nhập lại mật khẩu. Nếu tài khoản chưa có phương
   thức xác minh được hỗ trợ, hiển thị lỗi backend.
4. Thành công thì tải lại danh sách. Nếu phiên hiện tại bị thu hồi, về màn
   đăng nhập. Lỗi xác minh hoặc hết hạn xác minh giữ nguyên danh sách.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/product/business-rules/authentication/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/auth-sessions.md)
