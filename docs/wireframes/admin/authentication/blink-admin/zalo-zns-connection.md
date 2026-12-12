# Kết nối Zalo để gửi mã xác thực

> - **Ngày tạo tài liệu:** 07/11/2026 (`f35cd66a`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Vai trò: Blink Admin. Thiết kế: [BBN-103](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/zalo-zns/design.md).
Giao diện: React admin-ui trên máy tính. Không có thao tác kết nối ở Flutter
hoặc PWA dành người dùng thông thường.

## Bản đồ màn hình

Quản trị Blink → Kết nối Zalo → cấp quyền trên trang Zalo → trở về Kết nối
Zalo và thấy kết quả. Người dùng Blink vẫn nhập số điện thoại/OTP như trước.

## 1. Màn hình Kết nối Zalo

```text
Kết nối Zalo
Gửi mã xác thực số điện thoại cho người dùng Blink

Chế độ gửi: Giả lập / Gửi qua Zalo
Trạng thái: Chưa kết nối / Đã kết nối / Cần kết nối lại
Tài khoản Zalo OA: ...
Kết nối lần gần nhất: ...
Quyền gửi hiện tại có hạn đến: ...

Hệ thống tự gia hạn quyền gửi khi cần.
[ Kết nối Zalo ] hoặc [ Kết nối lại ]           [ Tải lại ]
```

- Có quyền xem nhưng không có quyền kết nối: vẫn thấy thông tin, không có
  nút Kết nối/Kết nối lại. Không có quyền xem: báo không có quyền theo quy
  tắc dành Admin; không hiển thị dữ liệu kết nối.
- Thiếu cấu hình kỹ thuật: hiện Chưa sẵn sàng kết nối, liên hệ kỹ thuật.
  Không có form nhập khóa bí mật, mã kết nối hoặc sửa cấu hình dịch vụ.
- Giả lập: nhắc rõ Không gửi tin nhắn Zalo thật. Việc OA đã kết nối không
  có nghĩa ứng dụng đang gửi tin thật khi chế độ gửi vẫn là giả lập.
- Quyền gửi hiện tại hết hạn không tự đồng nghĩa mất kết nối: hệ thống
  còn có thể tự gia hạn. Nếu cần người quản trị cấp quyền lại thì hiện rõ.
- Tải lỗi: giữ thông tin trước đó nhưng báo chưa cập nhật được; không dùng
  dữ liệu cũ để thông báo thao tác kết nối vừa thành công.

## 2. Bắt đầu kết nối

Admin bấm Kết nối/Kết nối lại → nút đổi thành Đang chuyển sang Zalo…,
không cho bấm liên tục. Không bật thông báo đã kết nối ngay khi bấm.
Nếu quyền Admin đã bị thu hồi, báo không được phép và tải lại thông tin.
Lỗi mạng: giữ nguyên màn hình, cho thử lại, không xóa kết nối đang dùng.

## 3. Trang cấp quyền Zalo — nằm ngoài Blink

Trình duyệt chuyển sang trang Zalo chính thức. Admin đăng nhập nếu cần,
kiểm tra OA Blink và chấp nhận hoặc hủy. Trang này do Zalo cung cấp; Designer
chỉ cần mô tả điểm chuyển tiếp, không vẽ lại màn hình đăng nhập Zalo.
Không yêu cầu người dùng copy mã/token về ứng dụng Blink.

## 4. Trở về Admin Blink

Bước chuyển tiếp qua địa chỉ Backend không có màn hình thao tác công khai
cho người dùng. Sau xử lý, trình duyệt trở về trang Kết nối Zalo trong Admin.
Nếu phiên Blink đã hết hiệu lực thì yêu cầu đăng nhập lại; không coi là đã
kết nối thành công. Các mã/token nội bộ không được xuất hiện trên giao diện.

| Kết quả | Nội dung hiển thị | Thao tác tiếp |
| --- | --- | --- |
| Thành công | Đã kết nối Zalo hoặc Đã kết nối lại Zalo | Tải thông tin OA mới |
| Admin hủy trên Zalo | Bạn đã hủy kết nối Zalo | Giữ thông tin cũ, có thể thử lại |
| Quá thời gian thao tác | Yêu cầu đã hết hạn, vui lòng kết nối lại | Bắt đầu lại từ nút kết nối |
| Chọn sai OA | Tài khoản OA không khớp cấu hình Blink | Thử lại với đúng tài khoản |
| Quyền/phiên Blink thay đổi | Bạn không còn quyền thực hiện kết nối | Đăng nhập hoặc liên hệ quản trị |
| Dịch vụ tạm lỗi | Chưa thể hoàn tất kết nối, vui lòng thử lại | Giữ thông tin cũ |
| Lần kết nối cũ đã bị thay thế | Yêu cầu này không còn hiệu lực | Tải lại trạng thái hiện tại |

Nếu một lần kết nối lại thất bại, không đổi nhãn thành Chưa kết nối nếu
vẫn đang có kết nối cũ. Khả năng gửi tiếp phụ thuộc quyền cũ còn hợp lệ.
Không có nút Ngắt kết nối hoặc Xem token.

## 5. Lịch sử thao tác

Dùng màn hình Audit Admin hiện có để xem ai kết nối/kết nối lại, OA nào,
thời gian và kết quả an toàn. Không tạo trang lịch sử riêng cho cơ sở,
không hiển thị token hoặc khóa trong lịch sử. Việc tự gia hạn quyền gửi
không được gán thành thao tác của Owner hoặc Admin bất kỳ.

## Các trường hợp Designer cần thể hiện

Đang tải; chưa kết nối; đã kết nối; cần kết nối lại; thiếu cấu hình;
chỉ có quyền xem; lỗi tải; đang chuyển sang Zalo; hủy; hết hạn; sai OA;
kết nối thành công; không được phép; tài khoản vẫn ở chế độ giả lập.
