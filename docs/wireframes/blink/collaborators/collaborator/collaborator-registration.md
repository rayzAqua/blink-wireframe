# Luồng đăng ký CTV — bàn giao nghiệp vụ

> - **Ngày tạo tài liệu:** 30/10/2026 (`e8a21e75`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

Đăng ký CTV hỗ trợ luồng trực tiếp, QR dùng chung và
[luồng mời một lần](../owner/single-use-invitation.md). Luồng đăng ký
trực tiếp bắt đầu sau khi đăng nhập.

## Chủ/Quản lý quán — APP/PWA đã đăng nhập

Màn QR đăng ký CTV: chưa có thì nút Tạo QR, có thì hiện mã từ shareUrl với
Sao chép link/Chia sẻ. Thể hiện rõ đang bật hay đã tắt, không có đếm ngược hết
hạn. Nút Tắt QR cần xác nhận; Đổi QR nhắc mã đã in/chia sẻ trước đó mất hiệu
lực và cần in/gửi lại. Gọi lại Tạo không tự bật mã cũ đã tắt; Đổi QR cấp mã mới.
Khi tọa độ quán thay đổi, resolve vẫn trả tọa độ mới dù QR đã in còn dữ liệu cũ.
Thiếu quyền hoặc quán không hoạt động thì hiển thị lý do phù hợp, không thao tác.


## 1. Quét QR dùng chung của quán — PUBLIC → APP/PWA

Mở link thấy tên quán, địa chỉ, logo nếu có; chưa ghi nhận quán nguồn. Khi có
Flutter, chuyển vào app; chưa có thì dùng React PWA. Giữ mã/quán nguồn qua
đăng nhập, không yêu cầu quét lại. Trang public không chứa hồ sơ cá nhân.

App xin vị trí rồi tự tính km dựa trên tọa độ quán từ API. Không cấp quyền
hoặc thiếu tọa độ: bỏ km, không chặn đăng ký. Không coi tọa độ trong link là
dữ liệu hiện hành. Sau đăng nhập, hiện quán nguồn và cho xác nhận chủ động,
nhập biệt danh/ảnh, đồng ý điều khoản và hoàn tất theo luồng chung.

QR bị tắt/đã thay hoặc quán ngừng hoạt động: báo không sử dụng được link này;
không gắn quán, có thể quay lại đăng ký trực tiếp. Bấm lại không tạo hồ sơ trùng.
Theo thiết kế BBN-122 đã duyệt, người đã là CTV không dùng thao tác hợp tác hoặc đăng ký lại hồ sơ. Chưa có nguồn thì xác nhận chọn nguồn; đã có nguồn thì giữ nguyên, không đổi bằng QR khác. Xem [quán nguồn](collaborator-source-business.md). Universal link và giao diện cần FE/hosting nối riêng.

## Link invitation một lần — giữ cho giai đoạn sau

Người nhận mở link, thấy tên quán và thời hạn sử dụng. Chọn đăng ký để chuyển
sang đăng nhập/tạo tài khoản Blink. Link hết hạn/đã dùng báo rõ và cho quay về
đăng ký trực tiếp. Không hiển thị thông tin tài khoản hay giấy tờ.

## 2. Hoàn thiện đăng ký — REACT PWA / FLUTTER APP

Người đã đăng nhập thấy số điện thoại đã xác minh. Bắt buộc nhập biệt danh và
chọn ảnh đại diện công việc; đoạn giới thiệu bản thân tùy chọn, không có mã giới
thiệu. Không dùng ảnh chân dung xác minh thay cho ảnh đại diện công việc.

Hồ sơ danh tính có sẵn thì hiển thị để xem, không yêu cầu nhập lại. Chưa có hoặc
còn thiếu thì hiện “Bổ sung sau”, không chặn bước tiếp theo. Không đặt ô sửa họ
tên/ngày sinh riêng trong form đăng ký CTV.

Nếu chọn bổ sung CCCD, chuyển sang luồng hồ sơ danh tính dùng chung trong app/PWA:
FE đọc dữ liệu từ thẻ/ảnh rồi gọi API chung; tải ảnh riêng, xem thông tin, gửi
duyệt khi đủ điều kiện. Đọc ảnh lỗi do FE xử lý, không hiển thị “BE đang đọc ảnh”.
Chưa gửi hoặc đang chờ duyệt vẫn được quay lại hoàn tất đăng ký CTV. Rút tiền là
nghiệp vụ sau, không thêm màn rút tiền vào luồng này.

**Trạng thái bàn giao:** API CTV đã sửa ngày 06/11/2026, chưa nối giao diện FE
theo [kế hoạch](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/initiatives/collaborator-registration/registration-profile-plan.md).

Đăng ký trực tiếp có thể chọn quán nguồn hoặc bỏ qua. Đi từ link thì quán nguồn
được giữ sẵn. Người đang giữ vai trò nghiệp vụ khác được thông báo chưa đủ điều
kiện đăng ký CTV; không tự kết thúc vai trò đó.

## 3. Điều khoản — REACT PWA / FLUTTER APP

Hiển thị điều khoản CTV hiện hành; người dùng mở đọc và chủ động đồng ý. Nếu
phiên bản đổi trong lúc đăng ký, yêu cầu đọc và đồng ý bản mới. Điều khoản rút
tiền không nằm trong bước này.

## 4. Hoàn tất — REACT PWA / FLUTTER APP

Hiển thị tư cách CTV đã kích hoạt và quán nguồn nếu đã chọn. Bấm gửi nhiều lần
không tạo nhiều hồ sơ. Khi mất kết nối sau gửi, đọc lại kết quả đăng ký thay vì
mở tài khoản mới. Ảnh không hợp lệ phải chọn/tải lại; đăng ký chưa hoàn tất giữ
người dùng ở bước đang sửa. UI và CTV booking integration được thực hiện riêng.

## Bổ sung đã duyệt: gợi ý quán — FLUTTER APP / REACT PWA

Sau khi hoàn thiện thông tin, hiện “Gợi ý quán nguồn”. Mỗi thẻ có tên quán,
địa chỉ, logo nếu có và khoảng cách km nếu tính được. Có vị trí thì ưu tiên gần;
không có thì gợi ý ngẫu nhiên. Không có quán vẫn có nút tiếp tục.

Người dùng chủ động chọn một quán hoặc bấm “Bỏ qua”. Không đánh dấu chọn sẵn.
Chỉ xem thẻ chưa ghi nhận quán nguồn. Khi gửi hoàn tất mới ghi nhận lựa chọn;
nếu quán không còn hoạt động, báo chọn lại hoặc bỏ qua, giữ thông tin đã nhập.
Không cấp vị trí vẫn dùng được bước này. Đây là thao tác trong app/PWA đã
đăng nhập, không phải trang public. Dùng API GET /collaborators/registration/businesses trước khi hoàn tất đăng ký.
API đã bổ sung ở Backend; nối giao diện Flutter/PWA thực hiện riêng.
