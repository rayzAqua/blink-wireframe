# Mời CTV bằng link một lần

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục nghiệp vụ](../README.md)

**Phạm vi.** Backend đã có cơ chế mời một lần. Wireframe này mô tả các
thao tác có API cho luồng đó.

1. Chủ hoặc người quản lý đủ quyền mở khu vực đăng ký CTV của cơ sở
   và chọn tạo link một lần. Thành công thì hiện link và nút sao chép
   hoặc chia sẻ. Hiện hạn sử dụng 7 ngày cùng link.
2. Khách mở link công khai để xem trạng thái lời mời. Nếu còn hiệu lực,
   yêu cầu đăng nhập và hoàn thành thông tin đăng ký CTV theo luồng mời.
3. Sau khi gửi thành công, hiển thị kết quả đăng ký. Link đã sử dụng,
   hết hạn hoặc sai thì hiện trạng thái tương ứng và dừng thao tác.
4. Khi thất bại do dữ liệu hồ sơ, giữ thông tin đã nhập để người dùng
   sửa. Chỉ báo hoàn tất sau khi backend xác nhận.

Danh sách quản lý lời mời và thu hồi từng link nằm ngoài phần API này.

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/collaborators.md)
