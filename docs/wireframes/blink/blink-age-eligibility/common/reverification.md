# Xác nhận khi mở lại và hồ sơ danh tính

**Kênh:** Flutter và Blink Web. **Người dùng:** chính chủ tài khoản Blink.
Điểm vào là mở Blink bằng phiên hiện hữu hoặc **Tài khoản → Hồ sơ danh
tính**.

## Tài khoản hiện hữu chưa xác nhận

| Màn hình | Nội dung và thao tác | Màn hình tiếp theo hoặc lỗi |
| --- | --- | --- |
| Xác nhận độ tuổi | “Blink chỉ dành cho người từ 18 tuổi trở lên.” Ô **Tôi xác nhận đã đủ 18 tuổi trở lên** không được chọn sẵn, kèm liên kết tới điều khoản sử dụng. Có **Tiếp tục** và **Đăng xuất**. | Hiện một lần cho tài khoản chưa xác nhận, kể cả khi đang đăng nhập. **Tiếp tục** chỉ dùng được khi đã chọn ô. Sau khi xác nhận, vào Blink bình thường. Không yêu cầu CCCD. |

## Hồ sơ danh tính bổ sung sau

Thiếu hồ sơ hoặc đang được yêu cầu bổ sung không chặn sử dụng Blink.

| Màn hình | Nội dung và thao tác | Màn hình tiếp theo hoặc lỗi |
| --- | --- | --- |
| Hồ sơ danh tính | Hiện họ tên, ngày sinh, giới tính, số định danh, số CMND cũ nếu có, ngày cấp và nơi thường trú. Hiện ảnh chân dung hồ sơ nếu có, trạng thái và yêu cầu bổ sung nếu có. | Có **Bổ sung hồ sơ** khi chưa nộp hoặc được yêu cầu. Hai mặt CCCD chỉ hiện trạng thái đã nộp. |
| Bổ sung hồ sơ | Thông báo mục đích thu ảnh và dẫn tới thông báo quyền riêng tư. Danh sách ba ảnh bắt buộc (CCCD mặt trước, mặt sau, ảnh chân dung) với trạng thái từng mục. Hiện thông tin quét từ CCCD và chọn **Gửi xét duyệt**. | Hiện lỗi theo mục nếu ảnh thiếu hoặc tải lỗi. Sau khi gửi đủ, hiện **Đang chờ duyệt** và mốc tối đa 3 ngày làm việc. |
| Cần chụp lại | Hiện lý do và đúng mục Admin yêu cầu, với **Chụp lại** và **Gửi lại**. | Tải lại ảnh không thành công thì thử lại. Người dùng vẫn dùng Blink trong lúc bổ sung. |
| Đã xác minh | Hiện tích xanh và ảnh chân dung hồ sơ. | Chính chủ không có thao tác tự thay hoặc xóa ảnh chân dung ở trạng thái này. |
| Không thể dùng Blink | Hiện kết quả phù hợp khi hồ sơ đã đối chiếu cho thấy chưa đủ tuổi hoặc tài khoản bị khóa. | Kết thúc phiên theo quyết định xét duyệt. |

**Kết quả:** Tài khoản hiện hữu chỉ cần xác nhận một lần để tiếp tục dùng
Blink. Hồ sơ danh tính mở tích xanh sau khi được duyệt.
