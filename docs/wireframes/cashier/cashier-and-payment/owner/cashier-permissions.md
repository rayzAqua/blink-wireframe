# Cấu hình thao tác Thu ngân

> - **Ngày tạo tài liệu:** 12/11/2026 (`33584b8a`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Người dùng: Chủ quán và Quản lý chi nhánh. Mọi màn hình dưới đây thuộc app
Flutter hoặc React PWA sau đăng nhập; không có trang web công khai hoặc link mời.

## 1. Mở cấu hình

Quản trị cơ sở → Thu ngân → Quyền thao tác.

Hiển thị tên cơ sở, lời nhắc “Áp dụng cho mọi nhân sự trực Thu ngân tại cơ sở
này”, các nhóm thao tác và công tắc hiện tại. Ví dụ “Xác nhận đặt nhanh” và
“Mở phòng”. Không hiển thị danh sách tài khoản để cấp từng người.

Người chỉ có quyền xem thấy công tắc không chỉnh được. Người không đủ quyền
nhận thông báo “Bạn không có quyền truy cập.”

## 2. Chỉnh và lưu

Người quản lý thay công tắc → hiện nút Lưu thay đổi và Hủy thay đổi. Chỉnh trên
màn hình chưa tác động đến Thu ngân cho đến khi lưu thành công. Có ô lý do
không bắt buộc. Hủy thì bỏ phần đang chỉnh.

Bấm Lưu → tạm khóa nút trong khi xử lý → thành công báo “Đã cập nhật quyền
Thu ngân”, hiển thị cấu hình mới. Không yêu cầu người trực đăng nhập lại;
thao tác tiếp theo chịu cấu hình mới, không đảo ngược thao tác đã hoàn tất.

## 3. Tình huống cần thể hiện

- Cấu hình đã bị người khác sửa: báo “Cấu hình đã thay đổi. Vui lòng tải lại
  trước khi lưu.” Cho tải lại, không tự ghi đè.
- Quyền bị Chủ quán khóa: Quản lý thấy dấu khóa và không bật lại được; Chủ
  quán có thể bật. Màn hình này không thêm thao tác tạo khóa mới.
- Lưu thất bại/mất mạng: giữ phần đang chỉnh để người dùng thử lại. Không báo
  thành công hoặc coi là đã áp dụng khi chưa nhận kết quả.
- Bật gọi món: kèm nhắc “Cần cơ sở có quyền lợi Max360 và đủ điều kiện gọi
  món”. Công tắc không thay thế điều kiện gói, đơn hoặc trạng thái cơ sở.
- Cơ sở bị hạn chế/tạm dừng: không cho lưu thay đổi quyền theo chính sách vận
  hành hiện có; hiển thị lý do thao tác không khả dụng nếu API trả thông tin
  nghiệp vụ được phép xem.

## 4. Lịch sử

Chưa tạo màn hình lịch sử riêng. Hệ thống lưu người sửa, nội dung trước/sau và
lý do để Blink Admin tra cứu trong Audit hiện có. Chủ/Quản lý không được mở
Admin Audit qua màn hình cấu hình này.

Thiết kế: [quản trị quyền Thu ngân](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/initiatives/cashier-operations/cashier-permissions-design.md).
