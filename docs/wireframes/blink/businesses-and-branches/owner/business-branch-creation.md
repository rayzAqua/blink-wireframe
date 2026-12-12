# Wireframe tạo chi nhánh

> - **Ngày tạo tài liệu:** 25/10/2026 (`79858153`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

## 1. Bề mặt và điểm bắt đầu

Luồng nằm trong **ứng dụng quản lý của Owner**. Chỉ Owner đang hoạt động và có
quyền tạo chi nhánh mới thấy hành động này.

- **Người sử dụng:** Owner của chuỗi cơ sở.
- **Nơi hiển thị:** 📱 **FLUTTER APP** hoặc 🖥️ **REACT PWA**.
- **Điểm vào:** Cơ sở của tôi → Tạo chi nhánh.

## 2. Danh mục màn hình

Trước khi nhập thông tin và tải ảnh, người dùng chọn loại cơ sở **Đặt phòng**
hoặc **Đặt bàn**. Giữ lựa chọn trong toàn bộ luồng.

| Mã    | Nội dung/đầu vào                                                   | Hành động và bước tiếp theo                           | Lỗi và kết quả                                           |
| ----- | ------------------------------------------------------------------ | ----------------------------------------------------- | -------------------------------------------------------- |
| BR-01 | Danh sách các chi nhánh cùng cấp của Owner                         | **Tạo chi nhánh** → BR-02; chọn cơ sở → trang quản lý | Thiếu quyền: không cho bắt đầu                           |
| BR-02 | Tên, địa chỉ, hotline tùy chọn, giờ hoạt động, logo và ảnh bìa     | **Tiếp tục** → BR-03; **Hủy** → BR-01                 | Trùng hotline, dữ liệu sai hoặc ảnh lỗi: giữ để sửa      |
| BR-03 | Gói, thời hạn, giới hạn và giá                                     | **Chọn gói** → BR-04; **Quay lại** → BR-02            | Gói vừa ngừng bán: tải lại                               |
| BR-04 | Tầng và phòng tùy chọn; **Tạo chi nhánh** ở cuối bước              | **Tạo chi nhánh** → BR-05; **Quay lại** → BR-03       | Cấu trúc sai: chỉ rõ mục cần sửa; không tạo chi nhánh dở |
| BR-05 | Chi nhánh hoạt động và chờ hậu kiểm                                | **Vào quản lý chi nhánh** → trang cơ sở               | Thất bại thì không hiện trạng thái thành công            |
| BR-06 | Các lỗi chính (thiếu quyền, gói ngừng cung cấp, dữ liệu đã đổi...) | **Quay lại** → BR-01                                  | Mỗi lỗi nói rõ cách xử lý                                |

Không có màn xác nhận riêng: bấm **Tạo chi nhánh** ở BR-04 là gửi và tạo thành
công luôn. Tất cả màn BR nằm trong Flutter/PWA sau đăng nhập.

## 3. Bản đồ luồng

```text
[Danh sách cơ sở của tôi]
  → [Tạo chi nhánh]
  → [Chọn loại cơ sở: đặt phòng hoặc đặt bàn]
  → [Thông tin chi nhánh và hình ảnh]
  → [Chọn gói]
  → [Tầng và phòng — có thể bỏ qua]
  → [Tạo chi nhánh]
  → [Chi nhánh hoạt động]
```

## 4. Cách trình bày chuỗi và chi nhánh

Màn hình đầu hiển thị Owner sở hữu một chuỗi và danh sách các chi nhánh cùng
cấp. Người dùng không chọn một chi nhánh làm “cơ sở cha” và giao diện không vẽ
quan hệ ông–cha–con.

Chi nhánh mới không tự sao chép gói, nhân sự, Manager, phòng hoặc cấu hình từ
chi nhánh khác.

## 5. Thông tin chi nhánh và hình ảnh

Thông tin chi nhánh và hình ảnh nằm trong **cùng một bước** (BR-02).

### Thông tin có thể bổ sung sau — BBN-120

Chọn loại cơ sở (đặt phòng hoặc đặt bàn) và gói nhân sự là bắt buộc. Tên, địa
chỉ và giờ đều có thể bỏ qua. Không nhập tên dùng mã cơ sở, không nhập giờ dùng
00:00. Có thể bỏ qua phòng hoặc bàn ban đầu. Nếu thêm, tên và bảng giá có thể để
trống. Bàn không có bảng giá. Áp dụng
[luồng bổ sung thông tin sau](../../partner-registration/owner/business-progressive-registration.md)
cho các thay đổi này.

### Không bắt buộc

- Hotline riêng, nhưng phải duy nhất nếu nhập.
- Logo và ảnh bìa.
- Số tầng và phòng ban đầu (ở bước kế tiếp).

Thông tin ảnh dùng cùng trạng thái **chưa chọn / đang xử lý / sẵn sàng** như
luồng đăng ký đối tác. Không cho đi tiếp khi ảnh đang xử lý hoặc đã lỗi.

## 6. Chọn gói

Chi nhánh chủ động chọn một gói và thời hạn đang được cung cấp. Giao diện hiển
thị giá, ưu đãi, giá cuối, thời hạn và giới hạn nhân sự. Không mặc định kế thừa
gói của chi nhánh khác và không cho client tự quyết định giá cuối.

## 7. Tầng và phòng tùy chọn

Owner có thể:

- bỏ qua và cấu hình sau;
- tạo tầng trước rồi gắn phòng;
- không dùng tầng và tạo danh sách phòng thẳng;
- tải ảnh cho từng phòng hoặc bàn và nhập bảng giá nếu là cơ sở đặt phòng. Khi
  dùng tầng, mỗi phòng hoặc bàn phải được gắn vào một tầng đã khai báo.

**Tối đa 5 ảnh thường mỗi phòng hoặc bàn** ở bước này. Đủ 5 ảnh thì khóa nút
thêm ảnh và báo giới hạn; khi chọn nhiều ảnh thì chỉ nhận số lượng còn trống và
báo **Mỗi phòng hoặc bàn tối đa 5 ảnh**. Muốn thêm ảnh khác thì xóa một ảnh.

Không hiển thị loại phòng legacy, trạng thái dọn phòng hoặc bảo trì phòng.

## 8. Tạo chi nhánh và kết quả

Bước cuối: bấm **Tạo chi nhánh** ở cuối BR-04 gửi toàn bộ (thông tin, hình ảnh,
gói, tầng và phòng). Không có màn xác nhận hay tóm tắt riêng. Khi gửi, nút bị
khóa và việc gửi lại cùng thao tác phải trả về kết quả cũ thay vì tạo trùng.

Sau thành công (BR-05):

- chi nhánh có trạng thái **Đang hoạt động — chờ Blink hậu kiểm**;
- chi nhánh xuất hiện ngang hàng trong danh sách cơ sở của Owner;
- hiển thị nút vào quản lý chi nhánh;
- gợi ý cấu hình phần đã bỏ qua.

Backend tự cấp thông tin đăng nhập terminal Thu ngân khi tạo chi nhánh. Kết quả
không tạo Manager hoặc hồ sơ nhân sự.

## 9. Lỗi chính

- Không phải Owner hoặc thiếu quyền tạo chi nhánh.
- Gói hay thời hạn vừa ngừng cung cấp.
- Hotline bị trùng.
- Ảnh chưa sẵn sàng.
- Dữ liệu tầng, phòng hoặc giá không hợp lệ.
- Dữ liệu đã thay đổi trong lúc nhập: yêu cầu tải lại trước khi gửi.
