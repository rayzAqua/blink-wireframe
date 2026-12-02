# Đăng ký cơ sở và tạo chi nhánh với thông tin tối thiểu

> - **Ngày tạo tài liệu:** 13/11/2026 (`bf20f9ea`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Thiết kế đã duyệt: [BBN-120](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/initiatives/business-progressive-registration/design.md).

## 1. Chọn gói — Flutter app / React PWA

Người dùng đã đăng nhập, xác minh điện thoại chọn đăng ký đối tác; Owner chọn tạo chi nhánh. Hiển thị các gói đang cung cấp và thời hạn tương ứng. Bắt buộc chọn gói. Nút Tiếp tục mở thông tin cơ sở. Gói không còn áp dụng thì thông báo và cho chọn lại.

## 2. Thông tin cơ sở — Flutter app / React PWA

Tên, địa chỉ, giờ mở cửa, hotline, ảnh và vị trí đều có thể bổ sung sau. Chú thích giờ mặc định 00:00, cơ sở hoạt động theo ngày đủ 24 giờ. Không nhập tên thì dùng mã cơ sở. Có nút Thêm phòng hoặc tiếp tục không có phòng. Có nhập số tầng thì các phòng phải được chọn tầng. Sai định dạng được chỉ rõ tại trường để sửa.

## 3. Phòng ban đầu — Flutter app / React PWA

Tên, sức chứa, ảnh và bảng giá có thể bỏ qua. Không nhập tên thì dùng mã phòng. Nếu chọn nhập bảng giá, phải điền đủ các khung giờ của ngày vận hành. Không có bảng giá thì phòng chưa dùng cho đặt hoặc mở phòng. Nút Lưu phòng quay lại danh sách; nút Hoàn tất tạo cơ sở.

## 4. Hoàn tất — Flutter app / React PWA

Hiển thị tên hoặc mã cơ sở, gói đã chọn, danh sách phòng. Không tạo phòng thì có nút Thêm phòng sau. Lỗi gói hoặc ảnh cho quay lại sửa, không hiển thị tạo thành công khi dữ liệu chưa được lưu. Bấm lại sau mất kết nối không tạo thêm cơ sở.

## 5. Phòng chưa cấu hình giá — Flutter app / React PWA / Admin web

Trên dashboard, danh sách, chi tiết và chỉnh sửa hiển thị “Chưa có cấu hình giá phòng” tại vị trí giá. Vẫn hiển thị tên và trạng thái phòng. Khi bấm phòng để thực hiện nghiệp vụ, hiện “Phòng chưa có bảng giá nên chưa thể đặt phòng, mở phòng hoặc chuyển khách vào phòng này.”

Người được quản lý giá thấy nút “Cấu hình bảng giá”; người khác thấy “Vui lòng liên hệ chủ quán hoặc quản lý để cấu hình bảng giá.” Nút Đóng quay về màn trước. Vẫn được vào phần chỉnh sửa thông tin theo quyền hiện có.

## 6. Bổ sung giá — Flutter app / React PWA

Nhập đủ bảng giá ngày vận hành và Lưu. Lưu thành công tải lại giá, cho dùng phòng nếu cơ sở, tầng và phòng đang cho phép. Không tự mở phòng đã bị đóng thủ công. Giá không hợp lệ giữ form để sửa. Chưa có bước public web trong luồng này.
