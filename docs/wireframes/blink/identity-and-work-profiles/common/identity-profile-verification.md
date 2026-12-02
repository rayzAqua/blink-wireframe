# Màn hình hồ sơ danh tính — BBN-100

> - **Ngày tạo tài liệu:** 02/11/2026 (`0f78e31b`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.

## Quy tắc chung mọi tài khoản — 06/11/2026

**Hiển thị cuối:** tên chưa có thì hiện “Chưa cập nhật họ tên”; mã BLINK+số
hiển thị bên dưới dưới dạng code, không dùng mã làm họ tên. Có tên Google hoặc
CCCD thì hiện tên. Dùng fullName và publicCode từ API hồ sơ; không có displayName,
không tự random tên ở FE. BE đã triển khai hợp đồng mới; FE cần nối riêng.

Đăng ký Blink có thể chọn Bổ sung sau. Tài khoản chưa có tên hoặc hiện tên
Google ban đầu; không hiển thị “đã xác minh” chỉ vì có tên. Từ trang tài khoản,
người dùng mở Hồ sơ danh tính, FE đọc CCCD và gửi API chung. Sau lưu, tên thật
thay tên ban đầu; sau duyệt mới có xác minh. Không thêm form danh tính riêng
theo vai trò và không yêu cầu nhập lại tên khi đăng ký công việc.

Đề xuất bàn giao màn profile thường: danh tính chỉ đọc, nút Cập nhật CCCD mở
luồng chung; không cho sửa riêng họ tên/ngày sinh/giới tính ở form thông thường.
API đã ngừng nhận ba trường này; Web/Flutter cần cập nhật form và hợp đồng riêng.

Làm rõ bàn giao FE ngày 05/11/2026: đọc QR hoặc chữ từ ảnh do FE xử lý rồi gửi
bộ trường vào API danh tính chung. Không mô tả BE tự đọc ảnh hoặc tự xác minh.
Từ đăng ký CTV có thể mở màn này để bổ sung hoặc bỏ qua/quay lại; không đòi
hoàn tất danh tính hoặc chờ xét duyệt để đăng ký CTV. Không tạo form danh tính
riêng cho vai trò CTV.

Chỉ bàn giao thiết kế, chưa nối giao diện trong task BE.

## Flutter / React PWA — tài khoản cá nhân

Từ Tài khoản → Hồ sơ danh tính. Hiển thị Chưa gửi / Chờ duyệt / Cần bổ sung /
Đã xác minh, thời điểm và lý do bổ sung. Không phải trang public.

Chọn **Quét CCCD** → ứng dụng đọc QR → xem thông tin chỉ đọc → **Lưu**. Mỗi
lần lưu cần đủ sáu trường: số định danh 12 chữ số (giữ số 0 đầu), họ tên
(tối đa 120 ký tự), ngày sinh, giới tính Nam hoặc Nữ, nơi thường trú (tối đa
1000 ký tự) và ngày cấp. Số CMND cũ 9 chữ số là tùy chọn. Ngày sinh và ngày
cấp phải hợp lệ, không ở tương lai theo giờ Việt Nam; ngày cấp không được
trước ngày sinh. Nếu số định danh đã thuộc tài khoản khác, hiện **Số định
danh đã được sử dụng**.

Có thể thoát rồi bổ sung ảnh sau. Hai ô ảnh CCCD trước/sau và một ô chân dung
không bắt buộc; có nút thay từng ảnh. Chọn Gửi xác minh khi đủ thông tin và hai
mặt CCCD. Chân dung nếu đã upload sẽ được gửi cùng.

Sau gửi: màn hình chờ duyệt. Thay thông tin/ảnh có cảnh báo phải gửi duyệt lại.
Đã duyệt: hiện tích xanh. Yêu cầu bổ sung: hiện lý do, cho quét/thay ảnh và gửi
lại sau khi đã cập nhật hồ sơ. Thay đổi dữ liệu hoặc thay ảnh gỡ tích xanh và
làm bản chờ duyệt hết hiệu lực. Lưu lại đúng dữ liệu cũ giữ nguyên xác minh.
Lỗi dữ liệu/ảnh: giữ thông tin, chỉ rõ phần cần bổ sung; không tự gửi lại.
Xung đột phiên bản: tải lại hồ sơ mới trước khi tiếp tục.

## Admin React — xét duyệt

Danh sách hồ sơ, lọc trạng thái/người dùng; mở chi tiết một lần gửi. Hiển thị
bộ thông tin đã gửi, hai mặt CCCD và chân dung nếu có; xem lịch sử lần gửi và
kết quả. Nút Duyệt hoặc Yêu cầu bổ sung (bắt buộc lý do, tối đa 500 ký tự).
Bản đã bị thay thế chỉ xem. Nếu người dùng vừa cập nhật, báo hồ sơ đã thay đổi,
tải lại thay vì cấp tích xanh cho bản cũ.

Không gộp màn hình này với Audit Admin. Không đổi biệt danh hoặc hồ sơ công
việc. Thiếu CCCD/chân dung không chặn đăng ký làm nhân sự.
