# Cấu hình phòng hiển thị cho CTV

> - **Ngày tạo tài liệu:** 06/11/2026 (`55b07b00`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** BE đã có dữ liệu hiển thị và cấu hình phòng cho CTV theo
>   quyền.

Nền tảng: React admin-ui, chỉ Blink Admin; không có màn hình public. Thiết kế:
[chính sách hiển thị](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/collaborator-booking/room-display-design.md).

## Màn hình cấu hình

Điểm vào: menu quản trị → Phòng hiển thị cho CTV.

```text
Phòng hiển thị cho CTV
Áp dụng chung cho mọi cơ sở

Bật thuật toán                         [ Tắt / Bật ]
Bắt đầu áp dụng                         [ 15:00 ]
Tỷ lệ phòng trống hiển thị              [ 50 ] %
Cho phép từ 20% đến 80%, làm tròn lên.
Kết thúc theo ngày vận hành của mỗi cơ sở.

                                         [ Lưu ]
```

- Ban đầu tắt, giờ 15:00, tỷ lệ 50%. Tắt không xóa giờ/tỷ lệ đã lưu.
- Sửa và Lưu: vô hiệu nút trong lúc gửi; thành công báo Đã lưu cấu hình.
- Sai tỷ lệ/giờ: hiện lỗi cạnh trường, giữ thông tin đang nhập.
- Người khác vừa lưu: báo Cấu hình đã thay đổi, vui lòng tải lại; không tự ghi
  đè, có nút Tải lại cấu hình.
- Mất mạng: giữ nội dung, cho thử lại; không báo lưu thành công khi chưa có kết
  quả.
- Không có quyền xem: trang báo thiếu quyền theo quy tắc lỗi Admin. Có quyền xem
  nhưng thiếu quyền sửa: hiển thị chỉ đọc, không hiện nút Lưu.
- Ghi nhận thay đổi vào Audit Admin hiện có, không tạo lịch sử riêng cho quán.
- Cấu hình mới áp dụng khi ứng dụng tải dữ liệu tiếp theo; không hủy đơn cũ.
