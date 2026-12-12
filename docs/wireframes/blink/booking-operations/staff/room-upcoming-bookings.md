# Bảng phòng có nhiều đơn nối tiếp

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** BE đã hỗ trợ nhiều đơn nối tiếp theo phòng hoặc bàn
>   trong BBN-147.

[← Mục lục nghiệp vụ](../README.md)

## Bảng phòng

1. Trên bảng phòng hoặc bàn, hiện trạng thái theo thời điểm xem, đơn
   hiện tại, đơn kế tiếp và số lượt backend trả. Phòng có đơn ở giờ sau
   vẫn có thể trống ở thời điểm hiện tại.
2. Chọn số lượt trên thẻ để mở lịch của đúng phòng hoặc bàn. Hiện danh
   sách theo giờ vào. Nếu rỗng, hiện “Không có đơn còn giữ chỗ”.
3. Với dữ liệu rút gọn, chỉ hiện khung giờ và trạng thái nếu API trả.
   Chỉ gắn liên kết mở chi tiết cho dòng có `canOpen = true`. Giữ dòng
   chỉ đọc trên lịch để người xem còn thấy thời gian đã được giữ.
4. Đơn đang sử dụng vẫn nằm trong lịch ở chế độ xem hiện tại dù đã quá
   giờ giữ. Khi danh sách đổi hoặc tải lỗi, cho tải lại đúng phòng.

## Thao tác từ danh sách

Mở đúng đơn đã chọn. Sau khi kết thúc, hủy, chuyển phòng hoặc đổi giờ,
tải lại bảng và lịch phòng liên quan. Khi tạo hoặc đổi lịch, dùng kết
quả kiểm tra khung giờ của backend. Nếu bị báo trùng lịch, giữ dữ liệu
đã nhập để người dùng chọn khung giờ hoặc phòng khác.

Thu ngân dùng danh sách theo phòng của terminal, có phân trang và yêu
cầu lượt trực hợp lệ cùng quyền đọc đơn. Luồng chọn phòng CTV vẫn theo
chính sách hiển thị phòng riêng.

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/booking/multi-booking-per-room-frontend-handoff.md)
