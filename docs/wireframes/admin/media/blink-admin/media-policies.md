# Cấu hình giới hạn tải ảnh

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../README.md)

**Điểm vào.** Blink Admin → Cấu hình Media.

1. Tải danh sách chính sách theo mục đích tải. Hiện giới hạn dung lượng,
   kích thước ảnh và ngưỡng tải nhiều phần theo từng mục đích.
2. Người có quyền sửa chọn một mục đích và mở biểu mẫu với giá trị hiện
   tại do backend trả. Hiện đơn vị và thông báo lỗi nếu giá trị vượt
   giới hạn hệ thống.
3. Sau khi lưu, tải lại chính sách và hiển thị giá trị mới. Nếu lưu lỗi,
   giữ biểu mẫu để sửa và giữ chính sách hiện tại trong danh sách.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/media/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/media.md)
