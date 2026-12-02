# Điều chỉnh màn hình Admin Blink

> - **Ngày tạo tài liệu:** 30/10/2026 (`b5a94e62`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Theo design.md đã duyệt. Tất cả màn thuộc **ADMIN UI**, sau đăng nhập; không có
web công khai, Flutter hoặc React PWA người dùng. Không xây lại màn đã có.

## 1. Xem dữ liệu vận hành cơ sở

Admin mở chi tiết cơ sở để tra cứu phòng, ảnh phòng, bảng giá, giờ
hoạt động hoặc tài khoản ngân hàng. Các phần này chỉ xem. Nếu tải
lỗi, cho thử lại. Khi đổi cơ sở, tải dữ liệu đúng cơ sở mới.

### Sửa hồ sơ chính thức của cơ sở

1. Từ **Chi tiết cơ sở**, mở phần hồ sơ. Quyền lưu là
   `admin:businesses:profile:update`.
2. Biểu mẫu Admin UI cho sửa tên, địa chỉ và hotline, thay hoặc gỡ
   logo và ảnh bìa. Gỡ hotline thì thông tin đăng nhập Thu ngân dùng
   số điện thoại của chủ cơ sở.
3. Khi lưu, khóa nút để tránh gửi lặp. Thành công thì tải lại chi
   tiết và báo đã lưu. Nếu hotline trùng, ảnh không hợp lệ hoặc
   thiếu quyền, giữ biểu mẫu và hiển thị lỗi.
4. Cơ sở đang bị hạn chế vẫn có thể được Admin sửa hồ sơ theo quyền.
   Khi cơ sở đã chấm dứt hoặc đã xóa, hiển thị lỗi theo API.

[Hợp đồng cập nhật hồ sơ Admin](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/admin.md#cập-nhật-hồ-sơ-chính-thức-của-cơ-sở).

### Tra cứu phòng và bảng giá

1. Mở **Phòng** từ menu Admin hoặc từ chi tiết cơ sở. Chọn cơ sở rồi
   lọc theo tên phòng, tầng và trạng thái. Khi đổi cơ sở, tải dữ liệu
   theo cơ sở mới.
2. Có thể chọn thời điểm xem giá. Khi mở chi tiết, giữ thông tin cơ
   sở và thời điểm đã chọn để đọc đúng giá phòng.
3. Chi tiết hiển thị ảnh, bảng giá và các khung giờ, thời gian áp
   dụng cùng lịch sử trạng thái. Với bàn, hiện thông tin phòng hoặc
   bàn theo dữ liệu API và ẩn giá giờ khi không áp dụng.
4. Phân biệt đang tải, kết quả rỗng, thiếu quyền và lỗi tải. Cho thử
   lại và quay về danh sách phòng của cơ sở.

### Tra cứu nhân sự cơ sở

1. Từ chi tiết cơ sở, mở tab **Nhân sự**. Hiện số lượng theo trạng
   thái, tìm theo thông tin danh sách hỗ trợ và lọc vai trò, trạng thái.
2. Mỗi dòng hiện nhân sự, vị trí, trạng thái và ngày bắt đầu hoặc kết
   thúc nếu có. Tải thêm theo con trỏ API.
3. Dùng tab ở chế độ chỉ đọc. Khi đổi bộ lọc hoặc cơ sở, tải lại từ
   trang đầu. Khi lỗi, giữ bộ lọc và cho thử lại.

## 2. Duyệt giấy tờ

Từ danh sách giấy tờ chờ xử lý, Admin xem thông tin rồi chọn duyệt hoặc từ chối;
từ chối nhập lý do theo luồng hiện có. Trong khi gửi không cho nhấn lặp.

Thành công tải lại trạng thái. Nếu Admin khác đã xử lý, thông báo “Giấy tờ đã
được xử lý. Vui lòng tải lại”, không cho ghi đè bằng quyết định mới. Lỗi lưu giữ
lý do và không báo thành công. Giấy tờ không còn tồn tại cho trở về danh sách.
Không thêm màn thu thập giấy tờ/hồ sơ cá nhân.

## 3. Phát hành chiến dịch

Giữ màn nháp, chọn người nhận, xem lại và xác nhận phát hành hiện có. Sau khi
hệ thống nhận yêu cầu, hiển thị “Đang phát hành”; chỉ hiện hoàn tất khi hệ thống
đã xử lý xong. Chưa gửi xong không đồng nghĩa cần bấm phát hành lại hoặc tạo
chiến dịch mới. Giao diện tải lại đúng trạng thái, không báo lỗi chung khiến
người dùng tưởng chiến dịch chưa được nhận khi thực tế đang chờ gửi.

Nếu nội dung/phiên bản đã thay đổi, báo tải lại trước khi thực hiện tiếp. Nếu
đang phát hành hoặc đã hoàn tất, không cho sửa nội dung như nháp. Thu hồi theo
quy tắc hiện có; thu hồi thành công không xuất hiện lại như chiến dịch đang gửi.
Không vẽ màn quản lý job, Redis hoặc scheduler cho Admin nghiệp vụ.

## 4. Các panel đã có

Hậu kiểm, trạng thái hoạt động, chấm dứt và gói cơ sở giữ luồng đã duyệt trong
hồ sơ nghiệp vụ gốc. Lượt này kiểm và sửa lỗi tương tác: thiếu quyền, dữ liệu
cũ, lỗi tải, chuyển cơ sở, sửa đồng thời, xác nhận theo bản xem trước hiện hành.
Không tự thêm trạng thái hoặc bước nghiệp vụ. Khi chuyển cơ sở, xoá dữ liệu và
xác nhận đang thao tác của cơ sở cũ; kết quả request cũ không ghi vào màn mới.

## Nhật ký

Sử dụng trang Audit hiện có. Quyết định thành công có nhật ký; lỗi lưu quyết
định/nhật ký không báo đã hoàn tất. Không tạo màn Audit riêng cho từng panel.
