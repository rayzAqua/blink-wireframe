# Tài khoản ngân hàng cá nhân

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục nghiệp vụ](../README.md)

**Điểm vào.** Hồ sơ cá nhân → Tài khoản ngân hàng.

1. Tải các tài khoản của người đang đăng nhập. Hiện trạng thái đang tải,
   danh sách rỗng hoặc lỗi tải riêng biệt.
2. Chọn thêm hoặc mở một tài khoản để chỉnh sửa. Nhập tên ngân hàng, số
   tài khoản và tên chủ tài khoản. Có thể chọn làm tài khoản mặc định.
   Khi gửi, khóa nút lưu và báo lỗi ngay tại trường nếu dữ liệu sai.
3. Sau khi lưu thành công, tải lại danh sách và trở về màn tài khoản.
   Hủy chỉnh sửa giữ giá trị đã lưu.

Hiện trạng thái đang hoạt động hoặc ngừng hoạt động và dấu mặc định
theo phản hồi. Chỉ tài khoản đang hoạt động mới đặt được làm mặc định.
Khi vô hiệu hóa, xác nhận và thông báo dấu mặc định sẽ được gỡ nếu
tài khoản đang là mặc định. Thành công thì tải lại danh sách.

Dùng API `/me/bank-accounts`. Luồng riêng cho tài khoản cơ sở nằm trong
[Hồ sơ cơ sở](../../businesses-and-branches/owner/business-settings.md).

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/src/modules/users/controllers/me-bank-accounts.controller.ts)
