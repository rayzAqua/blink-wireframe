# Rà soát hồ sơ công việc nhân sự

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục nghiệp vụ](../README.md)

**Điểm vào.** Chi tiết nhân sự → Hồ sơ công việc. Màn yêu cầu quyền
`staff:profile:moderate` tại cơ sở.

1. Hiện biệt danh, ảnh công việc hiện tại và nội dung thay thế đang chờ
   xử lý nếu API trả. Chỉ tải đúng hồ sơ nhân sự đang chọn.
2. Chọn đánh dấu biệt danh hoặc ảnh vi phạm. Hộp xác nhận ghi rõ trường
   được đánh dấu và yêu cầu nhập lý do. Nhân sự vẫn giữ trạng thái làm việc.
3. Khi có nội dung thay thế hợp lệ hoặc đánh dấu nhầm, mở thao tác xử
   lý phù hợp. Sau thành công, tải lại hồ sơ và trạng thái.
4. Nếu thao tác bị từ chối, giữ trạng thái trước khi thao tác và cho
   tải lại dữ liệu.

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/src/modules/business-staff/controllers/business-staff-profile-moderation.controller.ts)
