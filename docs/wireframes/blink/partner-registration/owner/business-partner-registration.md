# Wireframe đăng ký đối tác cơ sở

> - **Ngày tạo tài liệu:** 25/10/2026 (`79858153`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

## 1. Bề mặt và điểm bắt đầu

Luồng diễn ra trong **ứng dụng Blink đã đăng nhập**. Người dùng phải có tài
khoản đang hoạt động và số điện thoại đã xác minh.

- **Người sử dụng:** người đăng ký làm Owner cơ sở đầu tiên.
- **Nơi hiển thị:** 📱 **FLUTTER APP** hoặc 🖥️ **REACT PWA**.
- **Điểm vào:** Đăng ký đối tác → chọn loại cơ sở (đặt phòng hoặc đặt bàn).

## 2. Danh mục màn hình

Trước khi nhập thông tin và tải ảnh, người dùng chọn loại cơ sở **Đặt phòng**
hoặc **Đặt bàn**. Giữ lựa chọn trong toàn bộ luồng.

| Mã     | Nội dung/đầu vào                                                                   | Hành động và bước tiếp theo                   | Lỗi và kết quả                                                                                       |
| ------ | ---------------------------------------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| REG-01 | Danh sách gói, thời hạn, giới hạn nhân sự và giá                                   | **Chọn gói** → REG-02; **Hủy** → trang trước  | Gói ngừng bán: tải lại danh mục                                                                      |
| REG-02 | Tên, địa chỉ, hotline tùy chọn, giờ hoạt động, logo và ảnh bìa trong cùng một bước | **Tiếp tục** → REG-03; **Quay lại** → REG-01  | Trùng hotline hoặc dữ liệu sai: giữ biểu mẫu để sửa; ảnh lỗi hoặc chưa sẵn sàng: thay hoặc chờ xử lý |
| REG-03 | Tầng và phòng ban đầu, đều có thể bỏ qua; **Tạo cơ sở** ở cuối bước                | **Tạo cơ sở** → REG-04; **Quay lại** → REG-02 | Cấu trúc tầng/phòng/giá sai: chỉ rõ mục cần sửa; mất mạng: gửi lại an toàn, không tạo cơ sở dở       |
| REG-04 | Cơ sở đã hoạt động, gói và nội dung chờ hậu kiểm                                   | **Vào quản lý cơ sở** → trang cơ sở           | Nếu thất bại không hiển thị kết quả thành công                                                       |
| REG-05 | Các lỗi chính (tài khoản chưa đủ điều kiện, đã có hồ sơ, gói ngừng cung cấp...)    | **Quay lại** → REG-01                         | Mỗi lỗi nói rõ cách xử lý                                                                            |

Không có màn xác nhận riêng: bấm **Tạo cơ sở** ở REG-03 là gửi đăng ký và đăng
ký thành công luôn. Tất cả màn REG nằm trong Flutter/PWA sau đăng nhập; không có
public web trong luồng này.

## 3. Bản đồ luồng

```text
[Bắt đầu đăng ký]
  → [Chọn loại cơ sở: đặt phòng hoặc đặt bàn]
  → [Chọn gói]
  → [Thông tin cơ sở và hình ảnh]
  → [Tầng và phòng — có thể bỏ qua]
  → [Tạo cơ sở]
  → [Cơ sở hoạt động]
```

## 4. Chọn gói

Mỗi thẻ gói hiển thị tên, thời hạn, giới hạn nhân sự, giá niêm yết, ưu đãi và
giá cuối. Nếu gói có nhiều thời hạn, người dùng chọn thời hạn trước khi tiếp
tục. Giao diện không gửi hoặc tự tính giá cuối.

Khi chưa có thanh toán, môi trường thật chỉ cho tiếp tục với lựa chọn có giá
cuối bằng 0 đồng. Đây là bước sử dụng danh mục gói, không phải màn quản trị gói.

## 5. Thông tin cơ sở và hình ảnh

Thông tin cơ sở và hình ảnh nằm trong **cùng một bước** (REG-02).

### Thông tin có thể bổ sung sau — BBN-120

Chọn loại cơ sở (đặt phòng hoặc đặt bàn) và gói nhân sự là bắt buộc. Tên, địa
chỉ và giờ đều có thể bỏ qua. Không nhập tên dùng mã cơ sở, không nhập giờ dùng
00:00. Có thể bỏ qua phòng hoặc bàn ban đầu. Nếu thêm, tên và bảng giá có thể để
trống. Bàn không có bảng giá. Áp dụng
[luồng bổ sung thông tin sau](business-progressive-registration.md) cho các thay
đổi này.

### Không bắt buộc

- Hotline.
- Logo và ảnh bìa.
- Số tầng và danh sách phòng ban đầu (ở bước kế tiếp).

Số điện thoại Owner là thông tin cá nhân đã có trên tài khoản, không được nhập
như hotline của cơ sở. Hotline phải duy nhất nếu được cung cấp.

Người dùng chỉ chọn một giờ mở cửa; giao diện hiển thị dòng giải thích giờ đóng
cửa là cùng giờ đó của ngày hôm sau (ADR-027). Không còn nhãn **Mở cửa cả ngày**
và không có trường `closeTime` hay `openAllDay`.

### Logo, ảnh bìa và ảnh phòng

Mỗi vùng ảnh có ba trạng thái dễ hiểu:

1. chưa chọn ảnh;
2. đang tải hoặc đang xử lý;
3. sẵn sàng, có ảnh xem trước và nút thay/xóa.

Không cho đi tiếp hoặc gửi đăng ký khi ảnh được chọn vẫn đang xử lý hoặc đã lỗi.
Giao diện chỉ giữ mã ảnh do Media trả về; không hiển thị object key hay URL nội
bộ.

## 6. Tầng và phòng ban đầu

Người dùng có thể bỏ qua toàn bộ bước này.

- Nếu nhập số tầng, giao diện tạo danh sách tầng để người dùng đặt tên và gắn
  phòng vào tầng.
- Nếu không tạo tầng, phòng được hiển thị thành một danh sách thẳng.
- Tên và sức chứa có thể bỏ trống. Khi dùng tầng, mỗi phòng hoặc bàn phải được
  gắn vào một tầng đã khai báo. Nếu bỏ tên, phòng dùng mã phòng, bàn dùng tên
  mặc định theo thứ tự (Bàn 1, Bàn 2…).
- **Tối đa 5 ảnh thường mỗi phòng hoặc bàn** ở bước này. Đủ 5 ảnh thì khóa nút
  thêm ảnh và báo giới hạn; khi chọn nhiều ảnh thì chỉ nhận số lượng còn trống
  và báo **Mỗi phòng hoặc bàn tối đa 5 ảnh**. Muốn thêm ảnh khác thì xóa một
  ảnh.
- Không có loại phòng, trạng thái dọn phòng hoặc trạng thái bảo trì.

## 7. Tạo cơ sở

Đây là bước cuối: bấm **Tạo cơ sở** ở cuối REG-03 gửi toàn bộ đăng ký (gói,
thông tin, hình ảnh, tầng và phòng). Không có màn xác nhận hay tóm tắt riêng.

Khi gửi:

- khóa nút để tránh bấm lặp;
- nếu request được gửi lại do mất mạng, hiển thị đúng kết quả đã tạo thay vì tạo
  thêm cơ sở;
- nếu một phần thất bại, không hiển thị cơ sở được tạo dở;
- thành công thì sang kết quả ngay (REG-04).

## 8. Kết quả

Sau thành công, hiển thị:

- tên và địa chỉ cơ sở;
- gói và ngày hết hạn;
- trạng thái **Đang hoạt động — chờ Blink hậu kiểm**;
- nút vào trang quản lý cơ sở;
- gợi ý bổ sung logo, tầng hoặc phòng nếu đã bỏ qua.

Không có màn chờ Admin duyệt trước khi sử dụng.

## 9. Lỗi chính

- Tài khoản hoặc số điện thoại chưa đủ điều kiện.
- Người dùng đã có hồ sơ và phải dùng luồng tạo chi nhánh.
- Gói hoặc thời hạn vừa ngừng cung cấp.
- Hotline đã được dùng.
- Ảnh chưa sẵn sàng hoặc không thuộc người đăng ký.
- Dữ liệu tầng, phòng hoặc giá không hợp lệ.
