# Quán nguồn của CTV — BBN-122

> - **Ngày tạo tài liệu:** 16/11/2026 (`4a935e3f`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

**Thiết kế đã duyệt:**
[quán nguồn và chặn CTV](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/collaborator-contract-completion/design.md).
Tài liệu này bàn giao màn hình cho Figma Designer. Chọn quán đang xem để đặt
phòng và chọn quán nguồn là hai việc khác nhau. Không có nút Hợp tác, Ngừng hợp
tác hoặc Khiếu nại trong giai đoạn này.

## 1. Bản đồ màn hình

| Màn                   | Nơi hiển thị                        | Vào từ                         | Hành động → kết quả                                                              |
| --------------------- | ----------------------------------- | ------------------------------ | -------------------------------------------------------------------------------- |
| Giới thiệu quán từ QR | Web công khai hoặc mở Flutter/PWA   | Quét QR của quán               | Tiếp tục → đăng nhập/đăng ký, giữ thông tin quán                                 |
| Hoàn tất đăng ký CTV  | Flutter hoặc React PWA đã đăng nhập | Luồng đăng ký                  | Hoàn tất → xác lập nguồn cùng đăng ký; có thể bỏ qua nguồn nếu đăng ký trực tiếp |
| Quán nguồn của tôi    | Flutter hoặc React PWA              | Tài khoản → Quán nguồn         | Chưa có: Chọn quán nguồn; đã có: Xem quán                                        |
| Chọn quán nguồn       | Flutter hoặc React PWA              | Chưa có nguồn                  | Chọn quán → xem lại → Xác nhận → hiện nguồn                                      |
| Thông báo bị chặn     | Flutter hoặc React PWA              | Thông báo hoặc mở quán bị chặn | Xem lý do; nếu mất nguồn thì Chọn quán nguồn                                     |
| Lịch sử đơn           | Flutter hoặc React PWA              | Đơn của tôi                    | Xem dữ liệu đã phát sinh, không có nút thao tác tại quán đã chặn                 |

## 2. Mở QR — web công khai → Flutter/PWA

Trang công khai hiện logo nếu có, tên quán và địa chỉ. Có nút Tiếp tục trên ứng
dụng; có Flutter thì mở app, nếu không thì tiếp tục bằng React PWA theo cơ chế
liên kết được cấu hình. Không hiển thị tên/ảnh/hồ sơ CTV trên trang công khai.

Chỉ mở link hoặc quét QR chưa ghi nhận quán nguồn. Khi chưa đăng nhập, đi qua
đăng nhập/đăng ký và giữ quán đã mở. Không yêu cầu quét lại. Phần cấu hình tên
miền/Universal Link không tự được coi là đã triển khai trong task API.

Trong Flutter/PWA, xin quyền vị trí nếu cần hiện khoảng cách. Không cấp vị trí
hoặc quán thiếu tọa độ thì chỉ bỏ số km, vẫn tiếp tục được.

- Người chưa là CTV: đi qua đăng ký CTV hiện có, bắt buộc biệt danh, ảnh đại
  diện và điều khoản; danh tính có thể bổ sung sau.
- CTV đã có nguồn A mở QR quán B: hiện “Quán nguồn của bạn là A”. Không hiện nút
  thay nguồn sang B; có thể trở về hoặc xem B nếu đủ điều kiện.
- CTV chưa có nguồn: xem quán từ QR và chủ động xác nhận chọn nguồn nếu đủ điều
  kiện. Không đăng ký lại tài khoản/hồ sơ.
- QR bị tắt/đổi hoặc quán không khả dụng: báo không thể dùng liên kết; cho quay
  lại, không tự chọn quán khác.

## 3. Quán nguồn của tôi — trong Flutter/PWA

### Chưa có nguồn

Tiêu đề Quán nguồn của tôi. Nội dung “Bạn chưa có quán nguồn”. Nút chính Chọn
quán nguồn. Không ép chọn nguồn để xem các đơn cá nhân đã có.

### Đã có nguồn

Hiện tên quán, logo nếu có, địa chỉ và khoảng cách nếu xác định được. Chú thích
ngắn “Quán này được ưu tiên khi bạn tìm quán đặt phòng”. Nút Xem quán.

Không có nút Đổi nguồn hoặc Ngừng hợp tác. Đổi quán trên màn tìm quán không thay
đổi thẻ nguồn này. Nếu quán không còn nhận đặt, giữ thông tin nguồn nhưng nêu
không thể đặt lúc này; không tự cho chọn nguồn khác.

## 4. Chọn nguồn — trong Flutter/PWA

Danh sách có tìm quán, tên/địa chỉ/logo và km nếu có; có trạng thái đang tải,
chưa có kết quả, lỗi tải và Thử lại. Chỉ hiện quán đủ điều kiện được chọn.

Bấm quán mở phần xem lại:

- Tên và địa chỉ quán.
- Giải thích “Sau khi chọn, đây là quán nguồn của bạn. Quét mã quán khác không
  thay đổi quán nguồn.”
- Nút Quay lại và Xác nhận.

Đang gửi thì khóa nút gửi lặp. Thành công → Quán nguồn của tôi. Nếu thiết bị
khác đã chọn trước, thông báo “Quán nguồn đã được cập nhật” rồi tải lại nguồn
thật; không tiếp tục ghi đè lựa chọn mới nhất.

Không được lấy việc chọn quán để đặt đơn làm sự đồng ý chọn nguồn.

## 5. Bị chặn và mất nguồn — trong Flutter/PWA

Thông báo ghi tên quán và lý do phù hợp để CTV hiểu. Không hiển thị tên kỹ
thuật, mã quyền hoặc dữ liệu riêng của người quản lý.

- Bị quán nguồn chặn: hiện “Bạn không còn quán nguồn tại [tên quán]”. Có nút
  Chọn quán nguồn; quán đang chặn không được chọn.
- Bị quán ngoài nguồn chặn: nêu không thể đặt tại quán đó, giữ thẻ quán nguồn
  hiện có.
- Giữ truy cập Đơn của tôi và hoa hồng cá nhân đã phát sinh. Booking đã xác nhận
  hoặc đang sử dụng vẫn xuất hiện; đơn còn chờ bị hủy hiện lý do.
- Không có nút gửi/xử lý khiếu nại trong giai đoạn này.
- Gỡ chặn: có thể xem/đặt lại khi đủ quyền; không tự xuất hiện lại nguồn cũ hoặc
  đơn đã hủy.

Nếu đã chọn B sau khi bị A chặn, khi A gỡ chặn màn nguồn vẫn là B.

## 6. Blink tạm khóa tư cách CTV — trong Flutter/PWA

Hiện thông báo tư cách CTV đang tạm khóa. Cho mở lịch sử đơn và hoa hồng cá nhân
đã phát sinh khi tài khoản còn hoạt động, còn vai trò CTV, số đăng nhập đã xác
minh và đã đồng ý điều khoản hiện hành. Nếu thiếu chấp thuận, hướng dẫn đọc và
đồng ý điều khoản. Trong thời gian tạm khóa, ẩn thao tác đặt đơn, sửa đơn và
chọn nguồn. Tư cách đã chấm dứt không còn quyền đọc lịch sử theo tư cách CTV.
Không dùng thông báo này để nói tài khoản Blink bị khóa toàn bộ.

## 7. Những điều designer phải giữ đúng

Không dịch trạng thái kỹ thuật thành nhãn hợp tác. Nguồn hiện tại, quán đang xem
và quán đang chặn là ba thông tin khác nhau. Khi gửi lỗi hoặc chưa tải được, giữ
màn có Thử lại; không tự coi nguồn là trống để cho chọn lại. Không xóa đơn khỏi
lịch sử chỉ vì CTV bị chặn.
