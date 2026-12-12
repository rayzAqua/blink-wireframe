# BBN-158 — Xóa tài khoản

> **Trạng thái:** Bàn giao wireframe, backend chưa triển khai.

[← Mục lục](../README.md) ·
[Thiết kế](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/account-deletion/design.md)

**Người dùng:** Người muốn xóa tài khoản NEXLINK cá nhân dùng trong Blink.

| Màn hình            | Bề mặt                                           | Nội dung và thao tác                                                                                                        | Kết quả                                                                                                            |
| ------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Bảo mật             | Flutter app                                      | Hiển thị mục **Xóa tài khoản**.                                                                                             | Mở màn hình kiểm tra và cảnh báo.                                                                                  |
| Xóa tài khoản Blink | Public web `https://blinkgo.tech/account/delete` | Hiển thị tên Blink và nút **Đăng nhập để tiếp tục** nếu chưa đăng nhập.                                                     | Quay lại trang xóa tài khoản sau khi đăng nhập.                                                                    |
| Cảnh báo            | Flutter app / public web                         | “Bạn có chắc muốn xóa tài khoản? Thao tác này là vĩnh viễn.” Có **Tiếp tục** và **Quay lại**.                               | Tiếp tục tới xác minh nếu đủ điều kiện.                                                                            |
| Chưa thể xóa        | Flutter app / public web                         | Hiển thị từng lý do đang áp dụng và cách xử lý theo bảng bên dưới.                                                          | Người dùng xử lý bên ngoài luồng xóa rồi quay lại **Kiểm tra lại**.                                                |
| Xác minh            | Flutter app / public web                         | Hiển thị các phương thức khả dụng: **Nhập mật khẩu** hoặc **Nhập mã gửi tới số điện thoại**. Nút cuối là **Xóa tài khoản**. | Xác minh thành công thì gửi yêu cầu xóa.                                                                           |
| Kết quả             | Flutter app / public web                         | Nếu đang xử lý, hiển thị **Đang xử lý yêu cầu xóa**. Khi hoàn tất, hiển thị **Tài khoản của bạn đã được xóa**.              | Kết thúc quyền truy cập tài khoản. Cách nhận xác nhận hoàn tất khi phiên đã bị thu hồi sẽ chốt trong hợp đồng API. |

## Khi chưa thể xóa

| Lý do hiển thị                                          | Hướng xử lý                                     |
| ------------------------------------------------------- | ----------------------------------------------- |
| Bạn còn đứng tên cơ sở chưa chấm dứt hợp tác với Blink. | Hoàn tất việc chấm dứt qua quy trình của cơ sở. |
| Bạn còn đơn do mình tạo chưa kết thúc.                  | Xử lý các đơn này qua màn hình quản lý đơn.     |
| Bạn còn ca thu ngân đang mở.                            | Kết thúc ca tại quầy thu ngân.                  |

- Mã hoặc mật khẩu sai: hiển thị lỗi tại màn hình xác minh và cho nhập lại theo
  giới hạn hệ thống. Mã hết hạn: cho yêu cầu mã mới.
- Điều kiện thay đổi trong lúc xác minh: quay lại màn hình **Chưa thể xóa** với
  lý do mới.
- Lỗi trước khi tiếp nhận yêu cầu: hướng dẫn thử lại. Nếu kết quả gửi chưa rõ,
  kiểm tra kết quả theo cơ chế API trước khi báo thành công.
