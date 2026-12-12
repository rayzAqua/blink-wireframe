# Đăng ký Blink và xác nhận đủ 18 tuổi

**Kênh:** Flutter và Blink Web. **Người dùng:** người tạo tài khoản mới.
Điểm vào là đăng ký bằng điện thoại hoặc lần đăng nhập liên kết cần tạo
tài khoản. Người bắt đầu từ lời mời trở lại đúng lời mời sau khi đăng ký.

| Màn hình | Nội dung và thao tác | Màn hình tiếp theo hoặc lỗi |
| --- | --- | --- |
| Xác minh số điện thoại | Nhập mã OTP và chọn **Tiếp tục**. | Mở bước hoàn tất đăng ký. Mã sai hoặc hết hạn hiển thị hướng dẫn nhập lại hay gửi lại mã. |
| Hoàn tất đăng ký | Điền thông tin tài khoản hiện hành. Ô **Tôi xác nhận đã đủ 18 tuổi trở lên** không được chọn sẵn, kèm liên kết tới điều khoản sử dụng. Chọn **Tạo tài khoản**. | Nút chỉ dùng được khi đã chọn ô. Nếu backend từ chối vì thiếu xác nhận, hiện lỗi tại ô và giữ thông tin đã nhập. Thành công thì vào Blink. |

Đăng ký không yêu cầu chụp CCCD, quét QR hay chụp ảnh chân dung. Hồ sơ
danh tính được bổ sung sau từ **Tài khoản → Hồ sơ danh tính**.

**Kết quả:** Tài khoản được tạo cùng bản ghi xác nhận đủ 18 tuổi. Người
dùng vào Blink ngay. Tích xanh chỉ hiện sau khi hồ sơ danh tính bổ sung
sau được duyệt.
