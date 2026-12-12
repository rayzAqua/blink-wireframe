# Số dư và lịch sử hoa hồng

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** BE đã có số dư và lịch sử. Rút tiền chưa triển khai.

[← Mục lục](../README.md)

**Điểm vào.** Ví hoặc Hoa hồng cá nhân sau đăng nhập.

1. Nhân sự mở phạm vi cơ sở đang làm việc. CTV đủ điều kiện đọc lịch sử
   mở phạm vi mọi cơ sở và có thể lọc theo cơ sở. Dùng quyền và endpoint
   riêng của từng vai trò cho lịch sử và số dư.
2. Thẻ số dư hiển thị số đã ghi sổ bằng VND và thời điểm tính do API trả.
   Kỳ lọc lịch sử dựa trên ngày kết bill. Đổi kỳ tải lại danh sách, số dư
   vẫn theo phạm vi tài khoản và cơ sở tương ứng.
3. Mỗi dòng hiện loại phòng/món, tỷ lệ, số tiền và ngày kết bill. Tải thêm
   theo phân trang nếu endpoint hỗ trợ.
4. Phân biệt không có dữ liệu, lỗi tải và bị từ chối quyền. Khi CTV tạm
   khóa vẫn đủ điều kiện đọc, giữ quyền xem lịch sử theo kết quả backend.

Màn này thể hiện số đã ghi sổ. Luồng rút tiền và trạng thái chi trả chưa
được triển khai.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/commissions/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/bills.md)
