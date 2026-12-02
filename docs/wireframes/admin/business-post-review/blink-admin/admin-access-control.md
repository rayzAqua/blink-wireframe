# Quản lý tài khoản, vai trò và quyền hệ thống

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục nghiệp vụ](../README.md)

## Người dùng

Tra cứu tài khoản, mở chi tiết và xem trạng thái cùng vai trò hiện tại.
Người có quyền chọn khóa, mở khóa hoặc thay danh sách vai trò được gán.
Xác nhận thay đổi và tải lại chi tiết sau khi lưu.

## Vai trò và quyền

1. Trang Vai trò hiển thị danh sách và bộ quyền của vai trò đang chọn.
   Người đủ quyền được tạo vai trò, sửa tên và chỉnh bộ quyền.
2. Hiện thay đổi trước khi lưu. Các quyền bảo vệ của vai trò Admin vẫn
   theo [ràng buộc Admin Safety](admin-safety.md).
3. Trang Quyền cho tra cứu quyền theo mã và nhóm. Biểu mẫu thêm nhập mã,
   tên, mô tả và nhóm. Biểu mẫu sửa hiện mã chỉ đọc và các trường sửa
   được. Thành công thì cập nhật danh sách.
4. Khi thao tác bị chặn hoặc lưu lỗi, hiển thị phản hồi tại màn đang dùng.
   Các ràng buộc khóa tài khoản và gỡ vai trò Admin cuối cùng áp dụng
   theo tài liệu Admin Safety.

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/rbac.md)
