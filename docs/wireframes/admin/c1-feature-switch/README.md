# Wireframe Admin · Công tắc C1

Một trang quản trị. Dữ liệu dưới đây là ví dụ trạng thái, không phải giá trị
khởi tạo.

```text
Công tắc C1
Tổng hệ thống                                      [Tắt]

Chức năng                   Toàn hệ thống          Nhóm thử
Tạo tài khoản               [Tắt]                  [Tắt]
Đặt phòng trước             [Bật]                  [Bật]
Gửi/nhận phiếu mời          [Bật]                  [Bật]
Nhóm CTV                    [Tắt]                  [Bật]
Mời quanh đây               [Tắt]                  [Tắt]

Cơ sở                       [Chọn cơ sở A ▾]
Tổng cơ sở                  [Tắt]
Khóa bảo vệ                 [Tắt]
Đặt phòng trước             [Bật]
Gửi/nhận phiếu mời          [Tắt]
Nhóm CTV                    [Tắt]
Mời quanh đây               [Tắt]
Tạo tài khoản               [Tắt]

Tài khoản thử nghiệm         12 / 12
[Chọn tài khoản]
```

## Xác nhận thay đổi

```text
Bật công tắc tổng hệ thống
Công tắc tổng của các cơ sở hiện có sẽ được bật.
Các lựa chọn từng chức năng giữ nguyên.

Lý do thay đổi              [                               ]

                             [Hủy]                  [Xác nhận]
```

- Chỉ lưu khi admin xác nhận và nhập lý do. Hủy giữ trạng thái đã lưu. Nếu API
  từ chối, hiển thị lỗi và giữ cấu hình cuối cùng do backend xác nhận.
- Phần cơ sở cho phép chọn cơ sở để xem cấu hình và chọn nhiều cơ sở khi áp dụng
  cùng một thay đổi. Trạng thái cơ sở được bảo vệ có nhãn **Được bảo vệ** để
  admin thấy các công tắc thường đang bị bỏ qua.
- Thao tác C1 gắn cơ sở phải có cơ sở do backend xác minh. Tạo và gia nhập nhóm
  CTV không gắn cơ sở, chỉ chịu cột Toàn hệ thống, tổng hệ thống và cột Nhóm
  thử. Công tắc **Nhóm CTV** tại cơ sở chỉ áp dụng cho hợp tác nhóm–cơ sở. Mục
  chọn cơ sở trên trang này dùng để xem và sửa cấu hình của cơ sở.
- Nhóm thử dùng chung một cột công tắc chức năng. Trang hiển thị số tài khoản đã
  chọn và áp dụng giới hạn 12. Admin thiếu quyền sửa thấy trạng thái theo quyền
  xem được cấp.
- Audit dùng luồng nhật ký admin hiện có. Trang C1 không cần thêm một màn hình
  nhật ký riêng.

[Đặc tả C1](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/customer-feature-switch/design.md)
