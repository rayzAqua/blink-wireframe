# Hồ sơ và email tài khoản

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../README.md)

**Điểm vào.** Tài khoản → Hồ sơ cá nhân.

## Xem và sửa hồ sơ

- Hiện mã BLINK riêng, họ tên, ảnh, biệt danh, email liên hệ và trạng thái
  xác minh. Tên trống hiện “Chưa cập nhật họ tên”. Họ tên, ngày sinh và giới
  tính dẫn sang [hồ sơ danh tính](../../identity-and-work-profiles/common/identity-profile-verification.md).
- Cho đổi biệt danh, ảnh đã xử lý, ngôn ngữ và giao diện. Ảnh đang tải có nút
  thử lại khi lỗi và giữ ảnh cũ đến khi cập nhật thành công.
- Lưu email liên hệ trực tiếp. Hiện trạng thái chưa xác minh và báo tại
  trường nếu email trùng. Số đăng nhập hiển thị theo hồ sơ.
- Thao tác đặt lại hồ sơ mở hộp xác nhận và nêu các trường bị xóa.
  Nếu hồ sơ đã có CCCD, hiện lỗi và dẫn sang luồng danh tính.

## Đổi email đăng nhập

1. Nhập email mới và mật khẩu hiện tại. Khi backend phát hành yêu cầu, mở
   màn OTP. Nếu tải lại, lấy yêu cầu đang chờ để khôi phục màn hình.
2. Hiện thời hạn, số lượt còn lại nếu API trả và nút gửi lại theo thời điểm
   được phép. Cho hủy và quay lại hồ sơ.
3. Sau khi mã được xác minh thành công mới đổi email hiển thị. Báo lỗi
   mật khẩu, mã sai/hết hạn, email đã dùng hoặc quá số lần tại bước tương ứng.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/account-profile/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/profiles.md)
