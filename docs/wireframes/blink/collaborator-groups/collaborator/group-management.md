# Trưởng nhóm và thành viên Nhóm CTV (C3)

[← Mục lục Nhóm CTV](../README.md)

| Màn hình                      | Người dùng và nơi hiển thị                        | Điểm vào, thao tác và bước tiếp theo                                                                            |
| ----------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Tạo nhóm                      | CTV · FLUTTER APP, REACT PWA                      | Từ mục Nhóm CTV, nhập tên, thêm ảnh tùy chọn, đọc nội quy và chấp thuận. Tạo xong mở trang nhóm.                |
| Xem trước lời mời             | Người nhận · WEB CÔNG KHAI                        | Mở link hoặc quét QR để xem tên, ảnh nhóm, rồi tiếp tục đăng nhập nếu cần.                                      |
| Vào nhóm                      | CTV · CHUYỂN TIẾP sang FLUTTER APP hoặc REACT PWA | Đọc nội quy và chọn **Đồng ý và vào nhóm**. Thành công mở trang nhóm.                                           |
| Trang nhóm                    | Trưởng nhóm, thành viên · FLUTTER APP, REACT PWA  | Xem tên, ảnh, danh sách và tư cách thành viên. Trưởng nhóm có thao tác quản lý, thành viên có thể rời nhóm.     |
| Quản lý lời mời và thành viên | Trưởng nhóm · FLUTTER APP, REACT PWA              | Lấy QR/link, đổi hoặc thu hồi lời mời, xóa thành viên. Xác nhận trước khi đóng nhóm rồi quay về danh sách nhóm. |
| Hợp tác với cơ sở             | Trưởng nhóm · FLUTTER APP, REACT PWA              | Từ trang nhóm, đăng ký hoặc kết thúc hợp tác với cơ sở. Xem kết quả ngay trên danh sách hợp tác.                |
| Thống kê nhóm                 | Trưởng nhóm, thành viên · FLUTTER APP, REACT PWA  | Chọn tháng xem tổng nhóm. Trưởng nhóm xem đơn đủ phạm vi của từng thành viên. Xếp hạng xuất hiện ở giai đoạn 3. |

## Tìm quán để hợp tác

Trưởng nhóm mở **Hợp tác với cơ sở** và nhập tên quán. Danh sách chỉ hiện
quán đang mở chức năng này cho trưởng nhóm. Nếu không có kết quả, hiển thị
**Không tìm thấy quán phù hợp** và cho phép đổi từ khóa. Nếu quán vừa đóng
chức năng sau khi danh sách đã tải, báo chức năng hiện không khả dụng và
làm mới danh sách để trưởng nhóm chọn lại.

## Phạm vi thống kê

Sau khi chấp thuận nội quy hiện hành, trưởng nhóm được xem đơn gắn nhóm của
thành viên hiện tại, tính từ lần gia nhập gần nhất. Mỗi dòng hiển thị tên
quán, giờ đặt và trạng thái. Quyền xem kết thúc khi thành viên rời nhóm.

Tổng hoa hồng tháng cộng các khoản đã ghi sổ theo ngày tạo đơn. Bảng xếp
hạng tháng đếm đơn theo ngày nhận phòng hoặc nhận bàn, theo giờ Việt Nam.
Chỉ tính đơn đã nhận còn đang sử dụng hoặc đã hoàn tất. Mỗi dòng xếp hạng
hiển thị biệt danh, hạng và số đơn.

## Nhánh cần thể hiện

- CTV thiếu điều kiện tạo hoặc vào nhóm thấy lý do và bước cần hoàn tất. Khi đã
  tham gia nhóm khác hoặc nhóm đã đủ người, giữ nguyên tư cách hiện có và hiển
  thị lý do.
- Link đã đổi, bị thu hồi hoặc nhóm đã đóng dẫn tới trạng thái lời mời hết hiệu
  lực. Xem trước lời mời không giữ chỗ trong nhóm.
- Khi C1 khóa tạo hoặc gia nhập, hiển thị **Sắp ra mắt**. CTV đã ở trong nhóm
  vẫn có đường xem, rời hoặc đóng nhóm theo quyền.
- Khi nội quy có phiên bản mới, hiển thị nội quy trước các thao tác cần chấp
  thuận. Thành viên vẫn có đường rời nhóm.
- Khi rời hoặc nhóm đã đóng, người dùng quay về danh sách nhóm. Đơn và hoa hồng
  cá nhân vẫn xem ở các màn hình cá nhân.
