# Blink Admin quản lý tư cách CTV

> - **Ngày tạo tài liệu:** 06/11/2026 (`55b07b00`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Các màn hình thuộc trang React quản trị đã đăng nhập.

1. Từ danh sách tài khoản mở tài khoản cần xem và xem phần “Cộng tác viên”.
   Hiển thị biệt danh, tư cách hiện tại, ngày kích hoạt và mốc tạm khóa hoặc
   chấm dứt nếu có. Tài khoản chưa là CTV hiển thị “Chưa đăng ký CTV”.
2. Với CTV đang hoạt động, Admin chọn “Tạm khóa CTV” hoặc “Chấm dứt CTV”.
   Với CTV tạm khóa, có “Khôi phục CTV” và “Chấm dứt CTV”.
   Tư cách đã chấm dứt chỉ xem được.
3. Hộp xác nhận hiển thị tài khoản, thao tác và ô nhập lý do bắt buộc.
   Admin xác nhận để lưu hoặc hủy để quay lại. Lý do trống thì yêu cầu nhập.
4. Thành công tải lại phần CTV. Nếu một Admin khác đã thay đổi tư cách,
   thông báo thông tin đã thay đổi và tải lại. Lỗi kết nối giữ lý do để thử lại.
5. Lịch sử truy vết nằm trong chức năng Audit của Blink Admin. Màn hình này
   không cấp quyền xem Audit cho CTV hoặc quản lý cơ sở.

## Danh sách CTV — React quản trị đã đăng nhập

Admin vào “Cộng tác viên”, thấy danh sách có biệt danh, ID tài khoản, tư
cách và ngày kích hoạt. Bộ lọc tư cách có “Tất cả”, “Đang hoạt động”,
“Tạm khóa”, “Đã chấm dứt”. Ô tìm kiếm nhận biệt danh hoặc ID tài khoản.
Đổi bộ lọc hoặc tìm kiếm đưa về trang đầu. Danh sách nhiều kết quả có
chuyển trang. Không có kết quả thì báo “Không tìm thấy CTV phù hợp” và
cho phép bỏ bộ lọc. Chọn một dòng để xem chi tiết và các thao tác quản trị
tư cách đã mô tả ở trên. Trạng thái tư cách và trạng thái tài khoản Blink
được hiểu riêng, không dùng chung nhãn.
