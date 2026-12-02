# Home cơ sở — thông tin tổng hợp BBN-118

> - **Ngày tạo tài liệu:** 13/11/2026 (`141c0d22`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Màn hình nằm trong Flutter app hoặc React PWA sau đăng nhập. Dùng bố cục Home BFR-111 hiện có.

## Cấp quản lý

Owner, Manager và Vice có quyền xem doanh thu thấy số tiền hôm nay và so với hôm qua. Doanh thu thuộc ngày khách bắt đầu hát, được cộng sau khi chốt giá. Hôm qua chưa có doanh thu thì hiện “Chưa có dữ liệu so sánh”; cả hai ngày chưa có thì hiện “Chưa có doanh thu”. Owner có nhãn gói bên tên quán, lấy đúng tên gói đang dùng.

## Nhân sự và CTV

Người dùng xem số đơn mình tạo hôm nay và số đơn mình còn đang xử lý tại quán. Đơn tạo từ hôm trước vẫn có thể còn đang xử lý. Chỉ Booking thấy top 3 trên Home. CTV thấy hai số đếm cá nhân.

## Sơ đồ phòng

Số phòng Trống, Đã đặt và Đang sử dụng đổi cùng danh sách phòng, theo tầng đang chọn. Phòng trong phạm vi được xem đầy đủ có đồng hồ tính từ lúc thực tế bắt đầu hát. Phòng bị che thông tin không hiện đồng hồ này. Lễ tân tiếp tục thấy thông tin đón khách theo phạm vi hiện hành.

Khi tải lỗi, giữ trạng thái lỗi và cho thử lại. Chưa có dữ liệu thì hiển thị trống hoặc chưa có dữ liệu; không tự gán số tiền hoặc số đơn. Khi đổi quán phải lấy dữ liệu của quán mới. Khi mất quyền, dừng hiển thị thông tin không còn được phép xem. Không có bước public web trong luồng này.

## Đồng hồ trên Home CTV

Trong Flutter app hoặc React PWA, CTV thấy thời gian sử dụng phòng thực tế trên phòng có đơn đang sử dụng do chính mình tạo. Phòng của người khác giữ trạng thái chung và không hiện đồng hồ thực tế hoặc thông tin khách. Khi đơn đã kết thúc hoặc chuyển sang phòng khác, đồng hồ ở phòng cũ được gỡ khi tải lại danh sách.
