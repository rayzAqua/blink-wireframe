# Luồng màn hình gọi món và xem đơn món của cơ sở

> - **Ngày tạo tài liệu:** 29/10/2026 (`e20f76a3`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.

Bàn giao thiết kế theo
[nghiệp vụ hiện hành](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/menu-and-food-orders/README.md)
và
[hợp đồng BBN-149](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/restaurant-business-model/client-handover.md).
Backend đã có API. Tài liệu này mô tả màn hình Flutter/React PWA sau đăng nhập
và thao tác tương ứng trên React Thu ngân khi có người trực.

## 1. Người dùng và điểm vào

- Owner, Manager và Vice Manager mở đơn đặt ở cơ sở đang chọn để xem/gọi món
  theo quyền. Ba vai trò này cũng có danh sách và chi tiết đơn món riêng của cơ
  sở mình.
- TableHost gọi món cho đơn do mình tạo hoặc mở. Thu ngân thao tác theo quyền
  của vị trí Thu ngân và lượt trực.
- Booking chỉ xem món thuộc phạm vi được phép và không thấy giá. Receptionist và
  CTV không gọi món.

## 2. Chi tiết đơn đặt — Món đã gọi

Hiển thị cơ sở, mã đơn, phòng hoặc bàn hiện tại và trạng thái đơn đặt. Mỗi đơn
đặt có tối đa một đơn món. Chuyển phòng hoặc bàn vẫn sử dụng đơn món đó. Danh
sách gồm tên món, số lượng, ghi chú, thời điểm gọi và đơn giá lúc gọi theo quyền
xem. Tên và giá của dòng đã gọi giữ nguyên khi thực đơn thay đổi.

- **Đã order** (`ORDERED`): hiện **Sửa** và **Gỡ** theo quyền.
- **Đã xuất kho** (`SERVED`): chỉ xem.
- **Đã hủy** (`CANCELLED`): chỉ xem, kèm lý do hủy trong lịch sử. Muốn gọi món
  khác thì thêm dòng mới.
- Đơn chưa có món: “Chưa có món nào”. Hiện **Gọi món** khi đơn đang sử dụng,
  người dùng có quyền, cơ sở đang hoạt động và được phép nhận món mới, và gói có
  quyền lợi Max360.

## 3. Chọn món và lưu

Từ đơn đang sử dụng → **Gọi món** → thực đơn của chính cơ sở. Có ô tìm tên và
phân trang. Món hiển thị ảnh, tên, giá VND và mô tả. Chỉ cho chọn món đang bán,
chưa xóa và có giá lớn hơn 0. Nếu danh sách rỗng, hiện “Cơ sở chưa có món đang
bán”.

Nhập số lượng và ghi chú từng món → **Xem lại** → **Lưu món**. Khóa nút khi đang
gửi. Khi lưu thành công, trở về đơn đặt và hiển thị toàn bộ đơn món API trả về,
gồm dòng cũ, dòng mới và dòng quầy từ Max360. Dòng tạo trên Blink ở trạng thái
**Đã order**.

Nếu món vừa ngừng bán, đã xóa hoặc không còn giá hợp lệ, giữ bản đang soạn và
báo người dùng tải lại thực đơn rồi sửa lựa chọn. Cùng một yêu cầu gửi lại sau
lỗi mạng dùng cùng khóa chống gửi lặp.

## 4. Sửa hoặc gỡ món Đã order

**Sửa** cho điều chỉnh số lượng và ghi chú. **Gỡ** mở xác nhận có tên món, số
lượng và lý do bắt buộc (tối đa 2.000 ký tự). Món được gỡ hiển thị trong lịch sử
với trạng thái **Đã hủy**, lý do, người thực hiện và thời điểm.

Khi gói mất quyền lợi Max360 hoặc cơ sở không còn được nhận món mới, vẫn cho
giảm số lượng, sửa ghi chú hoặc gỡ món cũ theo quyền. Khi dòng vừa được máy khác
cập nhật, giữ thông tin đang nhập và yêu cầu tải lại trước khi lưu. Sửa và gỡ
cần phiên bản hiện tại của dòng và khóa chống gửi lặp.

## 5. Check-out và chốt hóa đơn

Nếu còn dòng **Đã order**, chặn check-out và cho mở danh sách món còn chờ. Người
có quyền có thể gỡ món với lý do rồi thử lại. Nếu cơ sở có kết nối Max360 đang
hiệu lực và gói còn quyền lợi Max360, tiếp tục check-out và Max360 quản lý trạng
thái món. Blink cho xem các thay đổi từ Max360 trong lúc hóa đơn còn chờ chốt
theo quy tắc đơn món.

Sau check-out, người có quyền nhập tiền món khi
[chốt hóa đơn](../../../cashier/cashier-and-payment/cashier/bill-settlement.md).
Tổng bill dùng số tiền món đã nhập.

## 6. Danh sách, chi tiết và lịch sử đơn món

Owner, Manager và Vice Manager mở danh sách của cơ sở đang chọn, rồi chọn đơn
món để xem các dòng và lịch sử. Hiển thị mã đơn, phòng hoặc bàn, thời điểm, các
trạng thái dòng món và nội dung được quyền xem. Lịch sử hiển thị người thực
hiện, thời điểm và lý do gỡ, gồm thay đổi trạng thái qua Max360. Các thao tác
chuyển dòng sang **Đã xuất kho** hoặc hủy từ phía quầy diễn ra trên Max360.

Khi Blink Admin xem trước tác động chấm dứt cơ sở, liệt kê việc tự gỡ các món
còn **Đã order**. Sau khi xác nhận, giữ các dòng đã xuất kho và lịch sử, đồng
thời thông báo cho nhân sự cơ sở. Nhật ký quản trị nằm trong Admin Audit theo
quyền riêng.
