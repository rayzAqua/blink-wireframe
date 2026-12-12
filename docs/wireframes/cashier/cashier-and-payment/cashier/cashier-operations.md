# Luồng màn hình nghiệp vụ Thu ngân — BBN-096

> - **Ngày tạo tài liệu:** 31/10/2026 (`6f21cd7f`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Triển khai một phần. BBN-154 cập nhật quyền realtime cho
>   Thu ngân.

Bàn giao cho thiết kế React trên máy tính/tablet. Đây là màn hình trong giao
diện Thu ngân đã đăng nhập, không phải web public hoặc Flutter. Thiết kế nghiệp
vụ: [design.md](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/cashier-operations/design.md). Tài
liệu mô tả màn hình, chưa phải giao diện đã nối API.

## 1. Vào bàn làm việc

Sau đăng nhập thiết bị, nếu chưa có người trực: hiển thị danh sách nhân sự tại
cơ sở đủ điều kiện trực, chọn bản thân và nhập mật khẩu tài khoản cá nhân. Danh
sách gồm Owner và nhân sự `ACTIVE` đủ điều kiện thuộc các vai trò Manager, Vice
Manager, Booking, Receptionist, TableHost. Owner hiện biệt danh cá nhân, họ tên
hoặc “Chủ cơ sở”. Nhân sự hiện biệt danh công việc hoặc “Nhân sự” kèm mã nếu có.
Sai mật khẩu: giữ màn hình, cho nhập lại. Thành công: vào bảng phòng.

Thanh đầu trang luôn có tên cơ sở, tên người đang trực, **Thay người trực** và
**Kết thúc lượt trực**. Thay người yêu cầu mật khẩu người mới; sai mật khẩu
không kết thúc người cũ. Kết thúc lượt không tự đóng đơn đang sử dụng.

## 2. Bảng phòng

Hiển thị phòng theo cách nhóm tầng hiện có; mỗi phòng thể hiện Trống, Đã đặt
hoặc Đang sử dụng. Chọn phòng để xem đơn/lịch đặt. Từ **Tạo đơn**, chọn
**Hotline** hoặc **Khách vãng lai**. Chỉ hiện thao tác được phép.

Tạo đơn: chọn phòng, nhập thông tin khách và thời gian theo biểu mẫu đặt phòng
hiện có. Xác nhận thành công mở chi tiết đơn. Nếu thời gian/phòng không còn phù
hợp, giữ thông tin nhập và báo chọn lại. Thu ngân chưa có chức năng chọn hoặc
lưu khách vào danh bạ trong phạm vi này.

**Hotline — cập nhật BBN-115:** sau khi bấm tạo, mở chi tiết với trạng thái **Đã
xác nhận**, hiển thị phòng, tên khách và giờ đến dự kiến. Không có màn chia sẻ
QR/link, mã check-in hoặc đếm ngược chờ xác nhận. Đây là thao tác trong giao
diện Thu ngân, không có bước khách mở trang web công khai. Khi khách đến, bấm
**Bắt đầu hát** trên chính đơn đó; không mở phòng ngay lúc tạo đơn.

### Giá phòng và bảng giá theo khung giờ

- Trên thẻ phòng, hiện giá mỗi giờ tại thời điểm đang xem bảng phòng. Khi đổi
  thời điểm xem, dùng giá trong phản hồi mới.
- Từ thẻ phòng, người có quyền `room:read` chọn **Xem bảng giá**. Màn hiển thị
  tên phòng và các khung giờ đang áp dụng, mỗi dòng có giờ bắt đầu, giờ kết thúc
  và giá mỗi giờ.
- Nếu giá hiện tại là `null`, cơ sở đặt phòng hiện “Chưa có giá tại thời điểm
  này”. Với cơ sở đặt bàn, ẩn giá giờ và mục bảng giá.
- Phân biệt chưa có bảng giá với lỗi tải. Khi lỗi, giữ bảng phòng và cho thử tải
  lại bảng giá. Giá hiển thị dùng để tra cứu.

[Hợp đồng giá phòng cho Thu ngân](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/cashier.md#giá-phòng-cho-thu-ngân--bbn-139).

## 3. Chi tiết đơn

Có thông tin khách, phòng, thời gian, trạng thái và nhãn đơn. Các nút tùy theo
trạng thái và quyền: **Sửa thông tin**, **Đổi lịch**, **Xác nhận**, **Hủy đơn**,
**Bắt đầu hát**, **Đổi phòng**, **Hoàn thành đơn**, **Lịch sử thao tác**. Không
cho sửa thông tin ở giai đoạn mà nghiệp vụ hiện hành không cho phép.

Hotline mới không hiện nút **Xác nhận** vì đã xác nhận ngay khi tạo. Vẫn hiện
hạn đến trễ và các thao tác sửa, đổi lịch/phòng, huỷ hoặc bắt đầu hát theo quyền
và trạng thái. Đổi lịch không làm đơn quay lại chờ xác nhận.

- Đổi phòng: chọn phòng và xác nhận; nếu phòng đã được dùng, chọn lại.
- Hủy đơn: nhập lý do theo biểu mẫu hiện hành rồi xác nhận.
- Hoàn thành đơn: xác nhận kết thúc lượt sử dụng. Không có thu tiền/in bill.
  Check-out giải phóng phòng hoặc bàn và tạo
  [hóa đơn chờ chốt](bill-settlement.md). Nếu còn món chờ xử lý, hướng dẫn xử lý
  món trước rồi quay lại, trừ cơ sở có kết nối Max360 đang hiệu lực và gói còn
  quyền lợi Max360.
- Lịch sử: xem ai đã thực hiện từng thao tác và thời điểm. Đây là lịch sử nghiệp
  vụ đơn, không phải trang Audit quản trị Blink.
- Có người khác vừa sửa đơn: tải lại dữ liệu mới trước khi xác nhận lại; không
  âm thầm ghi đè hoặc gửi lại thao tác cũ.

## 4. Món trong phòng đang sử dụng

Khi gói có quyền lợi Max360 và cơ sở được nhận món mới, chọn **Thêm món**, chọn
món của chính cơ sở, nhập số lượng và xác nhận. Trên món **Đã order**, cho sửa
số lượng, sửa ghi chú và gỡ kèm lý do theo quyền. Món **Đã xuất kho** và **Đã
hủy** chỉ xem. Muốn gọi món khác thì thêm dòng mới.

Khi không còn quyền lợi Max360, ẩn thực đơn, thêm món và tăng số lượng. Vẫn xem
món cũ và được giảm số lượng, sửa ghi chú hoặc gỡ món đang chờ theo quyền.
Max360 thực hiện chuyển trạng thái xuất kho hoặc hủy từ quầy.

## 5. Gián đoạn và quyền truy cập

- Lượt trực đã kết thúc hoặc bị thu hồi. Dừng thao tác, tải lại thông tin thiết
  bị và chọn người trực hợp lệ.
- Phiên thiết bị hết hạn hoặc bị thu hồi. Quay lại đăng nhập thiết bị.
- Quyền thao tác bị tắt. Hiện “Bạn không có quyền truy cập.” và tải lại quyền
  trước khi hiện nút.
- Cơ sở bị hạn chế. Giữ các thao tác được phép trên đơn cũ.
- Gói không có Max360. Ẩn thực đơn, thêm món và tăng số lượng. Giữ các thao tác
  khác theo quyền.
- Người trực bị khóa do hạn mức gói. Báo thiếu quyền và giữ lượt trực để tiếp
  tục khi được mở khóa.
- Người trực bị đình chỉ hoặc nghỉ việc. Kết thúc lượt trực và trở về màn chọn
  người trực.
- Gửi lại thao tác tạo đơn sau mất mạng. Giữ cùng yêu cầu để nhận lại đơn đã
  tạo.

Các chuyển màn hình sau lỗi dựa trên phản hồi API. Backend đã hỗ trợ tín hiệu
realtime cho bảng phòng, đơn, món và báo cáo ca theo phiên terminal, lượt trực
và quyền xem tương ứng. Web và Flutter chưa nối các sự kiện mới.

## Báo cáo

Thu ngân có quyền xem báo cáo ca được mở báo cáo vận hành. Quyền xem doanh thu
của vị trí Thu ngân cho mở báo cáo doanh thu từ hóa đơn đã chốt của cơ sở đặt
phòng hoặc đặt bàn.

Xem [luồng doanh thu trên terminal][cashier-revenue].

[cashier-revenue]:
  ../../../blink/dashboard-and-activity/owner/revenue-report.md#doanh-thu-trên-terminal-thu-ngân

### Thống kê ca vận hành

1. Sau khi có lượt trực hợp lệ, người có quyền `cashier:shift-report:read` thấy
   số phòng đang sử dụng và số lượt đã hoàn thành trong ngày vận hành hiện tại.
2. Mở **Thống kê vận hành** để xem chi tiết. Mặc định dùng ngày vận hành hiện
   tại. Khi đổi kỳ, chọn cả ngày bắt đầu và kết thúc theo quy tắc của báo cáo cơ
   sở.
3. Hiện các chỉ số sử dụng phòng hoặc bàn, số lượt theo ngày và phân tích đơn
   hủy theo dữ liệu API. Phân biệt kỳ không phát sinh với lỗi tải.
4. Nếu phiên hết hạn, mở lại đăng nhập terminal. Nếu lượt trực đã kết thúc, quay
   về màn vào ca. Nếu thiếu quyền, đóng phần thống kê và hiện lý do.

[Hợp đồng thống kê ca][cashier-shift-report].

[cashier-shift-report]:
  https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/cashier.md#thống-kê-ca-thu-ngân--bbn-133

## Đơn đặt nhanh từ CTV

Luồng cần gọi CTV, hộp nhắc, tách số CTV khỏi số khách, xác nhận/hủy và các
trường hợp mất mạng/nhiều máy được mô tả tại
[wireframe CTV và Thu ngân](../../../blink/collaborator-booking-capacity/collaborator/collaborator-booking.md#đặt-phòng-nhanh--bàn-giao-luồng-màn-hình).
Đây là màn hình React Thu ngân trên máy tính/tablet đã đăng nhập và có người
trực, không phải màn hình public. Không sao chép bộ luồng đó vào tài liệu này.

### Đính chính thao tác xác nhận — BBN-115

- Trong app Flutter/React PWA của nhân sự: Booking thường chỉ có chia sẻ/gửi lại
  link. Khi gửi nhầm hoặc nghi bị lộ, người có quyền chọn cấp link mới; cảnh báo
  link cũ sẽ mất hiệu lực, hạn xác nhận không thay đổi. Không có nút xác nhận
  thay khách.
- Trong giao diện Thu ngân có người đang trực: đặt nhanh hiển thị “Đang chờ cơ
  sở xác nhận”. Sau khi liên hệ CTV, người trực có thể xác nhận nếu thao tác
  được bật; đơn chuyển sang “Đã đặt”. BE sinh link xem thông tin đơn để CTV chia
  sẻ cho khách. Link không xác nhận lại và không mở phòng. Khách đến mới mở
  phòng.
- Hotline đã xác nhận khi tạo; không hiển thị nút xác nhận hoặc cấp lại link.
