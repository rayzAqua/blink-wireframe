# Phòng CTV có thể đặt

> - **Ngày tạo tài liệu:** 06/11/2026 (`55b07b00`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** BE đã có dữ liệu hiển thị và cấu hình phòng cho CTV
>   theo quyền.

Nền tảng: Flutter hoặc React PWA đã đăng nhập; không có màn hình public.
Thiết kế: [chính sách hiển thị](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/initiatives/collaborator-booking/room-display-design.md).

## Trang chủ quán

```text
Sông Xanh
[ Tìm phòng ]                [ Lọc tầng ]

Phòng 101                   Phòng 102
Ảnh phòng                   Ảnh phòng
Giá giờ                     Giá giờ
Trống                       Đã đặt
[ Đặt phòng ]               Không thể chọn đặt

                  [ Đặt nhanh ]
```

- Phòng đóng hoặc tầng đóng không hiển thị trong danh sách nhận đặt.
- Trống: cho mở luồng đặt thường; Đã đặt: xem tên, ảnh, giá nhưng không chọn.
- Không phân biệt bằng nhãn, màu hay nội dung giữa phòng đã đặt và phòng
  không được mở nhận đặt theo chính sách của Blink. Không lộ khách/đơn người khác.
- Tìm kiếm/lọc tầng/chuyển trang không đổi nhóm phòng được mở đặt.
- Không có phòng trống: báo Hiện không có phòng phù hợp để đặt, cho tải lại.
- Tải lại khi lịch thay đổi; không tự đổi nhóm mỗi 30 phút.

## Đặt nhanh

Bấm Đặt nhanh → hộp Xác nhận → tạo đơn → Đang chờ cơ sở xác nhận.
Không có bước chọn phòng, giờ hoặc nhập khách. Sau khi Thu ngân xác nhận,
CTV nhận link xem thông tin đơn để chia sẻ cho khách. Link không xác nhận lại.
Phòng vừa hết khả dụng: báo Không còn phòng phù hợp để đặt nhanh, tải lại.
Mất phản hồi: thử lại cùng yêu cầu, không tạo đơn thứ hai.

## Đặt thường và đơn đã tồn tại

Giữ luồng chọn giờ/thông tin khách và link chia sẻ hiện có. Nếu phòng không
còn được chọn khi gửi: báo Phòng không còn phù hợp, yêu cầu chọn lại.
Đơn đã tạo không biến mất vì chính sách hiển thị thay đổi; vẫn xem/hủy theo
quyền và trạng thái đơn. Khi đổi giờ và giữ nguyên phòng, kiểm tra lịch mới
và điều kiện nhận đặt, kể cả khi phòng không nằm trong nhóm Trống của chính
sách. Khi chọn phòng khác, danh sách vẫn áp dụng bộ lọc phòng Trống.
