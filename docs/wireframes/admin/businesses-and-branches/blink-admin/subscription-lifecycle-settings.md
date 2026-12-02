# Cấu hình vòng đời gói nhân sự

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Theo dõi riêng. Xem phạm vi hiện hành trong tài liệu
>   gói nhân sự.

[← Mục lục nghiệp vụ](../../../blink/businesses-and-branches/README.md)

**Điểm vào.** Blink Admin → Gói nhân sự → Cấu hình vòng đời.

1. Hiện số ngày ân hạn đang áp dụng và tên gói rơi về. Nếu chưa có gói
   rơi về, hiện cảnh báo cấu hình còn thiếu.
2. Người có quyền ghi mở biểu mẫu ngày ân hạn. Giá trị là số nguyên từ
   1 đến 30. Khi lưu thành công, tải lại giá trị.
3. Từ danh mục gói, chọn gói miễn phí đang hoạt động làm gói rơi về.
   Hộp xác nhận hiển thị gói hiện tại và gói sẽ thay thế. Khi thành công,
   tải lại nhãn trên danh mục và màn cấu hình.
4. Nếu backend từ chối chọn gói, hoặc từ chối ngừng bán hoặc lưu trữ gói
   đang là gói rơi về, hiển thị lý do và giữ cấu hình hiện tại.

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/subscriptions.md#gói-rơi-về)
