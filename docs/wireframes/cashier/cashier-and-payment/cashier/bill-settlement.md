# Chốt giá bill — BBN-123

> - **Ngày tạo tài liệu:** 14/11/2026 (`9356cc10`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Thu ngân dùng terminal React. Owner và quản lý dùng Flutter/React PWA với
quyền check-out. Check-out tạo một hóa đơn chờ chốt (`PENDING_SETTLEMENT`)
và giải phóng phòng hoặc bàn.

## Danh sách hóa đơn chờ chốt

1. Từ banner **N đơn chờ chốt giá**, mở danh sách của cơ sở hiện tại.
   Dùng tổng số từ phân trang của API. Cả ứng dụng cơ sở và terminal
   cần quyền `booking:bill:read`. Terminal cần phiên và lượt trực hợp lệ.
2. Hiện mã đơn, tên phòng hoặc bàn và thời điểm kết bill, hóa đơn cũ
   nhất trước. Chuyển trang theo dữ liệu API. Chỉ hiện tiền giờ gốc
   khi phản hồi có giá trị này. Trên terminal, danh sách ẩn cột đó.
3. Chọn một dòng để tải bill mới nhất. Nếu bill còn chờ và người dùng
   có quyền `booking:check-out`, mở màn chốt giá. Người chỉ có quyền
   đọc xem thông tin theo quyền. Nếu bill đã được người khác chốt,
   mở màn chỉ xem và cập nhật danh sách cùng số chờ.
4. Nếu danh sách rỗng, hiện “Không có hóa đơn chờ chốt giá”. Khi lỗi
   tải, cho thử lại ở trang đang xem. Sau chốt thành công, tải lại
   trang và tổng số chờ.

[Hợp đồng danh sách bill chờ chốt][pending-bills].

[pending-bills]: https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/bills.md#route-bill

## Màn chốt giá

Sau khi check-out hoặc chọn đơn chờ chốt giá, hiển thị phòng hoặc bàn, thời
điểm kết bill và tiền giờ gốc theo quyền xem. Cơ sở đặt phòng nhập tiền giờ
thực thu, tiền món và ghi chú. Cơ sở đặt bàn nhập tiền món, tiền giờ luôn
bằng 0. Tổng bill bằng tiền giờ thực chốt cộng tiền món đã nhập.

Bấm **Xác nhận** để chốt. Cơ sở đặt phòng chốt tiền giờ 0đ phải ghi lý do.
Cơ sở đặt bàn chốt tiền giờ 0đ không cần ghi lý do. Nếu dữ liệu sai, giữ
form để sửa. Nếu người khác đã chốt, tải lại bill. Sau lỗi mạng, gửi lại
bằng cùng tài khoản, số tiền và ghi chú sẽ trả lại bill đã chốt nếu lần
gửi trước thành công.

## Màn bill đã chốt

Hóa đơn `SETTLED` chỉ xem. Hiển thị số tiền Backend trả theo quyền xem và
giữ nguyên số tiền của bill lịch sử.
