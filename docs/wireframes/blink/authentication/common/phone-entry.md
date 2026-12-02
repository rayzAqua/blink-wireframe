# Đăng nhập và đăng ký bằng số điện thoại

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../README.md)

**Điểm vào.** Trang đăng nhập công khai. Người dùng nhập số và bấm Tiếp tục.

1. Trong lúc kiểm tra số, khóa nút gửi. Kết quả `LOGIN_PASSWORD` mở bước nhập
   mật khẩu. Kết quả `REGISTER_OTP_REQUIRED` mở luồng xác minh số mới.
2. Với số mới, tạo yêu cầu OTP và mở màn nhập mã. Hiện số đã che bớt và thời
   điểm được gửi lại theo phản hồi. Khi gửi lại thành công, thay yêu cầu cũ
   bằng mã định danh mới. Báo mã sai, hết hạn hoặc quá số lần tương ứng.
3. Sau khi xác minh, mở bước đặt mật khẩu và hiển thị chính sách đăng ký
   hiện hành. Nếu phiên bản chính sách đã đổi, tải lại và yêu cầu xác nhận
   các phiên bản mới trước khi gửi lại.
4. Đăng nhập hoặc hoàn tất đăng ký thành công thì khôi phục ngữ cảnh ứng dụng.
   Nếu backend yêu cầu xác nhận lại chính sách, mở
   [màn xác nhận lại](auth-policy-reconsent.md).

Lỗi mạng giữ số đã nhập và cho thử lại. Đổi số thì quay về bước đầu và
bỏ yêu cầu OTP của số trước khỏi giao diện.

## Đăng nhập qua nhà cung cấp

Hiện Google hoặc Apple khi môi trường hỗ trợ. Nếu backend yêu cầu số điện
thoại, nhập số và xác minh OTP. Với số mới, mở bước đặt mật khẩu và hoàn
tất đăng ký. Với số đã có, mở bước xác minh mật khẩu để liên kết. Khi API
trả phiên đăng nhập, tiếp tục theo cùng luồng sau đăng nhập ở trên.

[Hợp đồng đăng nhập qua nhà cung cấp](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/auth-social.md)

### Tiếp tục luồng Google hoặc Apple

1. Khi người dùng quay lại với mã luồng còn lưu, hỏi backend bước
   hiện tại. Mở đúng màn nhập số điện thoại, xác minh OTP, đặt mật
   khẩu mới hoặc xác minh mật khẩu của tài khoản hiện có.
2. Hiển thị số điện thoại đã che, hạn và thời điểm được gửi lại mã
   khi API trả. Luôn dùng mã luồng mới nhất. Nếu đăng nhập lại qua
   cùng nhà cung cấp và BE cấp mã mới, thay mã cũ ngay.
3. Nếu yêu cầu hết hạn hoặc không còn hợp lệ, bỏ mã đã lưu và cho
   bắt đầu lại từ Google hoặc Apple. Nếu chỉ lỗi mạng, giữ luồng
   đang dùng và cho thử tải lại.

[Hợp đồng khôi phục luồng][social-resume].

[social-resume]: https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/auth-social.md#khôi-phục-màn-hình-khi-người-dùng-quay-lại-flow

## Chọn nơi làm việc theo vai trò

Sau khi đăng nhập và hoàn tất bước xác nhận chính sách nếu được yêu cầu,
tải danh sách cơ sở của tài khoản. Với mỗi cơ sở, hiện tên, vai trò tại
đó và trạng thái nếu có. Nếu có nhiều nơi làm việc, người dùng chọn cơ
sở trước khi vào giao diện vận hành.

1. Khi chọn cơ sở, tải ngữ cảnh quyền của cơ sở đó. Mở giao diện theo
   vai trò và chỉ hiện thao tác có quyền. Ví dụ, cùng một tài khoản
   mở giao diện Booking ở cơ sở A và giao diện Manager ở cơ sở B.
2. Khi đổi nơi làm việc, tải lại dữ liệu và quyền theo cơ sở mới. Bỏ
   phản hồi đến muộn của cơ sở trước. Nếu lỗi tải, hiện nút thử lại.
3. Nếu mất quyền tại nơi đang chọn, dừng thao tác ở nơi đó và tải lại
   danh sách. Cho chọn nơi còn hợp lệ. Nếu danh sách rỗng, hiện thông
   báo và cho quay về tài khoản cá nhân.

Ứng dụng đổi cơ sở đang chọn. Mỗi yêu cầu nghiệp vụ gửi theo cơ sở đó.

[Hợp đồng ngữ cảnh cơ sở][workplace-access].

[workplace-access]: https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/businesses.md#72-xác-định-cơ-sở-làm-việc-sau-đăng-nhập

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/product/business-rules/authentication/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/auth.md)
