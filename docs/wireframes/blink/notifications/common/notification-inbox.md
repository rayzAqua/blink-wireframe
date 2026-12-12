# Hộp thông báo

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../README.md)

**Điểm vào.** Nút chuông sau đăng nhập hoặc mở thông báo đẩy.

1. Hiện số chưa đọc. Khi mở hộp, tải theo bộ lọc đang chọn, gồm cơ sở,
   nhóm hoặc trạng thái đọc nếu có. Thông báo nền tảng hiển thị ở phạm vi
   chung. Tải thêm theo con trỏ API.
2. Mỗi dòng hiện nội dung rút gọn, thời gian và trạng thái đọc. Cho đánh dấu
   đã đọc/chưa đọc, đánh dấu cả nhóm đã đọc và xóa. Xác nhận trước thao tác
   xóa hàng loạt và nêu phạm vi áp dụng.
3. Bấm thông báo thì gọi API mở để lấy đích sau khi kiểm tra quyền.
   Nếu đích hết hiệu lực hoặc mất quyền, hiện lời báo và giữ người dùng
   trong hộp thông báo.
4. Khi nhận tín hiệu đồng bộ, tải lại danh sách và số chưa đọc từ API.
   Với Web Push, chỉ hỏi quyền khi người dùng bấm bật nhận thông báo.
   Nếu trình duyệt chặn, hướng dẫn mở quyền trong cài đặt trình duyệt.

## Cài đặt Web Push trên thiết bị

Từ hộp thông báo, mở **Thông báo đẩy trên thiết bị này**. Hiện trạng thái
bật, tắt hoặc bị trình duyệt chặn theo quyền trình duyệt và kết quả đăng
ký của ứng dụng trên thiết bị hiện tại.

1. **Bật hoặc bật lại:** Khi người dùng bấm bật, xin quyền trình duyệt nếu
   cần, rồi đăng ký nhận cho tài khoản đang đăng nhập. Chỉ hiện Đã bật
   sau khi lưu thành công. Nếu trình duyệt chặn, hướng dẫn mở cài đặt
   quyền trình duyệt rồi thử lại.
2. **Tắt:** Lưu trạng thái tắt cho bản đăng ký trên thiết bị này. Nếu lưu
   lỗi, giữ trạng thái trước đó và cho thử lại. Người dùng vẫn có thể
   mở hộp thông báo để xem các thông báo đã nhận.
3. **Đăng xuất hoặc đổi tài khoản:** Ngừng nhận cho phiên cũ. Với tài
   khoản mới, đăng ký lại theo lựa chọn của người dùng. Việc làm mới
   phiên của cùng tài khoản vẫn giữ đăng ký đang dùng.

[Hợp đồng đăng ký Web Push][web-push-settings].

[web-push-settings]: https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/realtime.md#pwa-registration-rest

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/notifications/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/notifications.md)
