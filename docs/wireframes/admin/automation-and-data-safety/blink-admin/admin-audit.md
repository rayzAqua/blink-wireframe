# Wireframe Admin Audit

> - **Ngày tạo tài liệu:** 25/10/2026 (`79858153`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

## 1. Người dùng và nơi hiển thị

- **Người dùng:** Blink Admin có quyền đọc Audit.
- **Nơi hiển thị:** 🖥️ **ADMIN UI**.
- **Điểm vào:** Quản trị hệ thống → Nhật ký kiểm toán.

Owner, Manager và nhân sự cơ sở không nhìn thấy mục này.

## 2. Bản đồ luồng

```text
Mở Nhật ký kiểm toán
  → Xem sự kiện mới nhất
  → Lọc theo hành động hoặc người thực hiện
  → Chọn một sự kiện
  → Xem chi tiết an toàn
```

## 3. Các màn hình

### AUD-01 — Danh sách sự kiện

- Hiển thị thời gian, người thực hiện, mã hành động, loại đối tượng và định
  danh đối tượng nếu có.
- Sắp xếp mới nhất trước.
- Cho chuyển trang, mỗi trang 30 mục trong Admin UI hiện tại.
- **Bộ lọc:** hành động và người thực hiện.
- **Trạng thái trống:** “Chưa có sự kiện phù hợp.”
- **Lỗi:** cho thử tải lại; không hiển thị nội dung kỹ thuật của lỗi.

### AUD-02 — Chi tiết sự kiện

Mở **Chi tiết** ngay trên dòng sự kiện nếu có dữ liệu bổ sung.

- Hiển thị người thực hiện, thời gian, hành động, đối tượng và chi tiết an toàn
  liên quan.
- Không hiển thị secret, token, mật khẩu, OTP hoặc URL riêng tư.
- Chỉ đọc; không có thao tác sửa hoặc xóa.

## 4. Cách trình bày hành động

Thiết kế tương lai đề xuất mô tả hành động bằng câu dễ hiểu như sau:

> Nguyễn Văn A đã tạm dừng nhân sự B tại cơ sở C.
> Lý do: Vi phạm quy định làm việc.

Backend hiện chưa có catalog chuyển toàn bộ action code và metadata thành câu
trên. Khi chưa có catalog, Figma cần dành cấu trúc cho mô tả thân thiện nhưng
Frontend không được tự suy đoán ý nghĩa dữ liệu nhạy cảm. Đây là khoảng trống
contract cần task riêng nếu triển khai UI mới.

## 5. Trạng thái quyền và giới hạn

- Blink Admin thiếu quyền nhận thông báo chỉ rõ quyền Audit còn thiếu.
- Không có bộ lọc ngày, loại đối tượng, export hoặc tìm kiếm toàn văn trong phạm
  vi hiện tại.
- Nhật ký nghiệp vụ mà Owner/Manager được xem nằm trong màn hình nghiệp vụ tương
  ứng, không điều hướng tới Admin Audit.
