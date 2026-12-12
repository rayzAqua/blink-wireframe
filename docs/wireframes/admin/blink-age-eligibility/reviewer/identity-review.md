# Blink Admin xét duyệt hồ sơ danh tính

**Kênh:** cổng Blink Admin trên web React. **Người dùng:** Blink Admin
có quyền xét duyệt. Điểm vào là hàng đợi hồ sơ danh tính.

| Màn hình | Nội dung và thao tác | Màn hình tiếp theo hoặc lỗi |
| --- | --- | --- |
| Hàng đợi xét duyệt | Danh sách hồ sơ, thời điểm nộp, trạng thái và hạn xử lý. Chọn **Mở hồ sơ**. | Mở bản đã nộp. Hồ sơ đã được xử lý thì cập nhật danh sách và hiển thị kết quả hiện tại. |
| Đối chiếu hồ sơ | Đặt thông tin người dùng thấy trên app cạnh hai mặt CCCD và ảnh chân dung trong cùng bản nộp. Hiện tình trạng ảnh và thông tin cần đối chiếu. | Nếu ảnh thiếu, không rõ hoặc hết hạn, chọn **Yêu cầu bổ sung** và ghi lý do. Nếu hồ sơ thay đổi khi đang mở, tải lại trước khi quyết định. |
| Xác nhận quyết định | Hiện kết quả đối chiếu và thao tác phù hợp: **Duyệt hồ sơ**, **Yêu cầu bổ sung**, **Vô hiệu hóa do chưa đủ 18 tuổi** hoặc **Khóa vì ảnh không cùng người**. | Hiện kết quả và trở lại hàng đợi. Số CCCD đã xác minh cho tài khoản khác thì báo xung đột và giữ hồ sơ để xử lý. |
| Đối chiếu sự cố | Admin có quyền tương ứng mở ảnh còn hạn từ hồ sơ liên quan. | Ảnh đã hết hạn thì hiện thông báo và vẫn cho tra kết quả hoặc lịch sử phù hợp với quyền được cấp. |

**Kết quả:** Hồ sơ đủ điều kiện được cấp tích xanh và xác lập số CCCD.
Trường hợp chưa đủ tuổi hoặc xác định sai người được xử lý riêng, có ghi
nhận quyết định. Yêu cầu bổ sung không chặn người dùng sử dụng Blink.
Hồ sơ được người dùng bổ sung sau khi đã có tài khoản, không thu khi đăng ký.
