# Bản mô tả wireframe đặt phòng và vận hành phòng cơ sở

> - **Ngày tạo tài liệu:** 27/10/2026 (`8489630e`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.

## 1. Mục đích

Tài liệu này chuyển thiết kế nghiệp vụ đã duyệt thành các màn hình và thao tác
dễ hiểu để Figma Designer dựng giao diện mà không cần đọc mã Backend.

Tài liệu không quyết định màu sắc, phông chữ hoặc phong cách hình ảnh. Tài liệu
chỉ trả lời: ai đang thao tác, đang ở đâu, nhìn thấy gì, được bấm gì và sau đó
đi đến đâu.

## 2. Chú thích nơi hiển thị

| Nhãn                 | Ý nghĩa                                                                            |
| -------------------- | ---------------------------------------------------------------------------------- |
| 🌐 **WEB CÔNG KHAI** | Trang mở từ đường link nhân viên chia sẻ. Khách không cần tài khoản hay đăng nhập. |
| 📱 **FLUTTER APP**   | Màn hình trong ứng dụng Flutter của nhân sự quán.                                  |
| 🖥️ **REACT PWA**     | Màn hình trong React PWA của nhân sự quán.                                         |

Màn hình nằm trên cả Flutter và React PWA phải có cùng nội dung và cùng quy tắc.
Cách bố trí có thể khác để phù hợp từng nền tảng. Mọi màn hình nhân sự dùng được
trên điện thoại cầm tay, vì nhân viên thao tác khi đang đứng tại quầy hoặc ở cửa
phòng.

## 3. Người sử dụng

- **Nhân viên Booking:** tạo đơn đặt trước và theo dõi đơn do mình tạo.
- **Quản lý (Owner, Manager, Vice):** tạo đơn, vận hành và theo dõi đơn trong
  phạm vi quản lý.
- **Thu ngân đang trực:** tạo đơn Hotline/vãng lai và vận hành đơn theo quyền.
- **Lễ tân:** chỉ xem dữ liệu trong phạm vi được cấp.
- **TableHost (nhân viên phục vụ):** đón khách, mở phòng, chuyển phòng, mở phòng
  cho khách vãng lai và xem mọi đơn đang hoạt động của quán.
- **Khách:** chỉ mở link xác nhận. Khách thường không rành công nghệ hoặc đang
  say, nên mọi thao tác phía khách phải tối giản.

Ai được bấm nút nào xem bảng ở mục 5.

## 4. Quy tắc chung cho mọi màn hình

- Mọi trạng thái dùng cách gọi thân thiện: **Chờ xác nhận**, **Đã xác nhận**,
  **Đang sử dụng**, **Hoàn tất**, **Đã huỷ**. Không hiển thị tên kỹ thuật.
- Một phòng có thể bán nhiều khung giờ trong ngày. Khi xem lịch phải thấy rõ
  phòng đã có đơn vào những giờ nào.
- Mọi giờ trong đơn là **giờ dự kiến**. Khách có thể đến sớm, muộn hoặc chơi quá
  giờ. Chỉ giờ mở phòng và giờ kết thúc thực tế mới dùng để tính tiền sau này.
- Giờ bắt đầu hiển thị là **giờ vào dự kiến**, giờ kết thúc hiển thị là **giờ ra
  dự kiến**. Không ghi "giờ đệm" cho nhân viên; thay vào đó hiển thị "Phòng được
  giữ đến HH:mm".
- Đặt trước tối đa 3 ngày. Màn chọn ngày chỉ cho chọn trong khoảng này.
- Khách không đến thì **huỷ đơn**, không có thao tác "khách không đến".
- Thao tác không hoàn tác được (mở phòng, kết thúc phòng) phải có một bước xác
  nhận ngắn gọn.
- Mọi lỗi phải nói rõ nguyên nhân và bước tiếp theo bằng ngôn ngữ nghiệp vụ.

## 5. Ai được bấm gì

| Thao tác                    | Booking      | TableHost                         | Thu ngân                   | Quản lý (Owner, Manager, Vice)         |
| --------------------------- | ------------ | --------------------------------- | -------------------------- | -------------------------------------- |
| Tạo đơn đặt trước           | Có           | Không mặc định                    | Không mặc định             | Có                                     |
| Tạo đơn hotline             | Không        | Không                             | Có                         | Có                                     |
| Mở phòng cho khách vãng lai | Không        | Có                                | Có                         | Có                                     |
| Xem đơn                     | Đơn mình tạo | Mọi đơn đang hoạt động + đơn mình | Theo quyền được cấp        | Toàn quán                              |
| Mở phòng (khách đến)        | Không        | Có, với mọi đơn                   | Có                         | Có                                     |
| Chuyển phòng                | Không        | Đơn mình tạo hoặc mình mở         | Có                         | Có                                     |
| Kết thúc phòng              | Không        | Không                             | Có                         | Có                                     |
| Sửa, đổi lịch, huỷ đơn      | Đơn mình tạo | Đơn mình tạo                      | Có                         | Có                                     |
| Xác nhận đặt nhanh của CTV  | Không        | Không                             | Có, tại terminal đang trực | Không qua tài khoản quản lý            |
| Cấp lại link Booking        | Theo quyền   | Theo quyền                        | Theo quyền                 | Theo quyền                             |
| Cấu hình đặt phòng          | Không        | Không                             | Không                      | Owner, Manager; Vice khi được cấp thêm |

Nếu một người không có quyền, nút tương ứng không hiển thị thay vì hiển thị mờ.

Cột **Thu ngân** là quyền mặc định của vị trí thu ngân; vẫn chịu cấu hình quyền
tại cơ sở. API Thu ngân đã được triển khai, dùng cùng quy tắc Hotline BBN-115.
Wireframe riêng của vị trí này nằm ở
[nghiệp vụ Thu ngân](../../../cashier/cashier-and-payment/cashier/cashier-operations.md).

## 6. Bản đồ luồng tổng quát

```text
BOOKING THƯỜNG — APP/PWA của nhân sự
Tạo đơn → "Chờ xác nhận" → Chia sẻ link
                                   ↓
                      Khách xác nhận ở WEB CÔNG KHAI
                                   ↓
                           "Đã xác nhận"
                                   ↓
                      Khách đến → Mở phòng → "Đang hát"

HOTLINE — APP/PWA của quản lý hoặc giao diện Thu ngân
Tạo đơn → "Đã xác nhận" → Khách đến → Mở phòng → "Đang hát"
          Không chia sẻ link, không mã check-in, không chờ khách xác nhận.

KHÁCH VÃNG LAI — APP/PWA hoặc giao diện Thu ngân
Khách đã đến → Chọn phòng trống → Mở phòng ngay → "Đang hát"

Mọi đơn đang hát → Kết thúc phòng → "Hoàn tất" → Hóa đơn chờ chốt
Phòng đang có khách khác → Chọn/chuyển sang phòng phù hợp trước khi mở.
```

Booking chờ xác nhận hết hạn thì tự huỷ. Booking/Hotline đã xác nhận mà khách
quá hạn đến cũng có thể tự huỷ. Hotline không có hạn chờ xác nhận; đây là hai
loại thời hạn khác nhau. Việc mở Booking chưa xác nhận theo công tắc hiện có vẫn
tuân thủ cảnh báo và quyền ở mục 7.6, không áp dụng cho Hotline mới.

## 7. Màn hình

### 7.1. Tạo đơn đặt phòng

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** Booking, quản
lý, thu ngân (hotline).

**Cách vào:** nút "Tạo đơn" trên danh sách đơn hoặc từ một phòng trống trên lịch
phòng.

**Nội dung hiển thị:**

- Loại đơn: Đặt trước (có hoa hồng) hoặc Hotline. Người không có quyền hotline
  không thấy lựa chọn này.
- Ngày vào, giờ vào dự kiến (từ hiện tại đến hết ngày thứ 3 theo giờ của cơ sở).
- Thời lượng chơi: có thể để trống để dùng 4 giờ, giữ phòng đến giờ ra dự kiến.
  Chọn thời lượng 30–720 phút thì phòng được giữ thêm 15 phút sau giờ ra dự
  kiến. Hiển thị riêng giờ ra và giờ giữ phòng.
- Số khách, tên khách (bắt buộc), số điện thoại (không bắt buộc), ghi chú.
- Danh sách phòng trống cho khung giờ đã chọn, kèm sức chứa. Phòng không đủ chỗ
  hoặc đã có đơn trong khung giờ đó hiển thị rõ lý do.

**Thao tác và kết quả:**

- Với Booking thường: chọn phòng, bấm "Tạo đơn" → màn chia sẻ link (7.2), trạng
  thái **Chờ xác nhận**.
- Với Hotline (BBN-115): bấm "Tạo đơn" → màn thành công, trạng thái **Đã xác
  nhận**, có phòng và giờ vào dự kiến, nút **Xem chi tiết đơn**. Không có QR,
  link chia sẻ, mã check-in hoặc đồng hồ chờ xác nhận. Khách đến thì mở đơn để
  nhận phòng; chưa mở phòng ngay lúc tạo. Toàn bộ thao tác này ở APP/PWA, không
  có bước web công khai dành cho khách Hotline.
- Đổi giờ hoặc thời lượng → danh sách phòng trống tự tải lại.

**Lỗi có thể thử lại:** phòng vừa bị người khác đặt ("Phòng vừa có người đặt,
chọn phòng khác"), giờ vào đã qua hoặc quá giới hạn 3 ngày.

### 7.2. Chia sẻ link xác nhận

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA.

**Nội dung hiển thị:** tóm tắt đơn (phòng, giờ vào, giờ ra dự kiến, tên khách);
lời nhắc "Nếu khách không xác nhận, đơn sẽ tự huỷ sau X phút"; link xác nhận; mã
QR.

**Thao tác:** Sao chép link, Chia sẻ (qua ứng dụng nhắn tin của điện thoại),
Hiện QR cho khách quét. Nút "Xong" quay về chi tiết đơn.

**Ghi chú:** hệ thống không tự gửi tin nhắn cho khách; nhân viên tự chia sẻ.

#### Chia sẻ lại hoặc cấp link mới

- **Chia sẻ lại:** Mở link xác nhận còn hiệu lực của đơn để sao chép, chia sẻ
  hoặc hiện QR. Thao tác này giữ nguyên link đang dùng.
- **Cấp lại:** Chỉ hiện khi backend trả thao tác cấp lại cho đơn đặt thường. Hộp
  xác nhận báo link và QR cũ sẽ mất hiệu lực. Hạn xác nhận và thời gian giữ
  phòng vẫn theo đơn hiện tại.
- Sau khi cấp thành công, hiện link và QR mới để nhân viên gửi lại cho khách.
  Nếu kết quả gửi chưa rõ do lỗi mạng, thử lại cùng yêu cầu. Nếu đơn đã hết hạn
  hoặc kết thúc, tải lại chi tiết và hiện trạng thái hiện tại.

[Hợp đồng cấp lại link][booking-link-rotation].

[booking-link-rotation]:
  https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/bookings.md#bbn-115-phân-biệt-xác-nhận-đặt-nhanh-và-cấp-lại-link

### 7.3. Trang xác nhận của khách

**Nơi hiển thị:** 🌐 WEB CÔNG KHAI.

**Cách vào:** khách mở link do nhân viên gửi. Không cần đăng nhập.

**Nội dung hiển thị:** tên quán, tên và ảnh phòng, ngày giờ, tên khách (rút
gọn), một nút lớn "Xác nhận đặt phòng". Không hiển thị số điện thoại, ghi chú
nội bộ hay tên nhân viên. Sau khi xác nhận, trang nhắc khách giờ nhận phòng cuối
cùng (ví dụ "Vui lòng đến trước 20:00, quá giờ này đơn sẽ tự huỷ").

**Thẻ Booking:** Khi API trả thông tin Booking, hiện nhãn **Booking**, biệt danh
và ảnh công việc đã ghi nhận trên đơn. Dùng nhãn **Booking** và ảnh thay thế cho
trường thiếu hoặc bị che theo phản hồi. Chỉ hiện thông tin công việc mà API trả
cho trang công khai.

**Kết quả:**

- Xác nhận thành công: thông báo "Đã xác nhận" kèm mã check-in 6 ký tự để khách
  đưa khi đến quán.
- Bấm lặp lại: vẫn hiện "Đã xác nhận", không tạo thêm gì.
- Link hết hạn, đơn đã mở phòng hoặc đã bị huỷ: nói rõ "Link đã hết hạn, vui
  lòng liên hệ nhân viên đặt phòng".

**[CHƯA TRIỂN KHAI BACKEND — CẦN PHÂN TÍCH LẠI]** Trang xác nhận riêng cho đơn
tạo từ lời mời quà. Hiện dùng trang xác nhận đặt phòng cho đơn thường.

### 7.4. Lịch phòng và danh sách đơn

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** mọi nhân sự có
quyền xem đơn.

**Nội dung hiển thị:**

- Hai cách xem: **Theo phòng** (mỗi phòng một dòng thời gian, thấy các khung giờ
  đã đặt trong 3 ngày) và **Danh sách đơn** (lọc theo trạng thái, ngày, tìm theo
  tên hoặc mã).
- Mỗi đơn hiển thị: trạng thái, phòng, giờ vào và giờ ra dự kiến, tên khách, số
  khách.
- Các nhãn đặc biệt:
  - **Quá giờ X phút** cho đơn Đang sử dụng đã vượt giờ ra dự kiến.
  - **Phòng được giữ đến HH:mm** cho đơn Đang sử dụng.
  - **Tự huỷ nếu chưa mở phòng lúc HH:mm** cho đơn Đã xác nhận (giờ nhận phòng
    cuối cùng). Đơn bị huỷ vì quá giờ hiển thị **Đã huỷ tự động (khách không
    đến)**.
  - **Có nguy cơ trùng với đơn HH:mm** khi hệ thống không thể giữ thêm phòng vì
    đã có đơn sau. Đây là cảnh báo để TableHost chuẩn bị chuyển phòng.
  - **Mở khi khách chưa xác nhận** trên đơn đã được mở phòng từ Chờ xác nhận.
- Với phòng đang quá giờ, lịch hiển thị rõ khung giờ sau đó còn trống từ lúc nào
  (kèm ghi chú "chưa chắc chắn" nếu khách vẫn đang sử dụng).

**Thao tác:** bấm một đơn để vào chi tiết; bấm một phòng trống để tạo đơn hoặc
mở phòng cho khách vãng lai (nếu có quyền).

### 7.5. Chi tiết đơn

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA.

**Nội dung hiển thị:** trạng thái, phòng, giờ vào dự kiến, giờ ra dự kiến, giờ
mở phòng thực tế và người mở phòng (khi có), tên và số điện thoại khách, số
khách, ghi chú, người tạo đơn, lịch sử thao tác.

**Các nút theo trạng thái** (chỉ hiện nút người đó được phép bấm):

| Trạng thái       | Nút hiển thị                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| Chờ xác nhận     | Mở phòng (khi quán bật cho phép và đơn còn hạn), Sửa, Đổi lịch, Chuyển phòng, Huỷ đơn, Cấp lại link Booking còn hạn |
| Đã xác nhận      | Mở phòng, Sửa, Đổi lịch, Chuyển phòng, Huỷ đơn                                                                      |
| Đang sử dụng     | Gắn nhãn, Chuyển phòng, Kết thúc phòng                                                                              |
| Hoàn tất, Đã huỷ | Chỉ xem                                                                                                             |

**Đổi lịch:** màn con cho phép đổi giờ vào, thời lượng và phòng. Đơn Đã xác nhận
đổi lịch vẫn là Đã xác nhận; khách không phải xác nhận lại. Phòng và khung giờ
trống được kiểm tra lại trước khi lưu.

### 7.6. Mở phòng cho khách đã đặt

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** TableHost, thu
ngân, quản lý.

**Cách vào:** nút "Mở phòng" ở chi tiết đơn, hoặc tìm đơn bằng mã check-in khách
đưa. Mã chỉ giúp tìm nhanh; không nhập mã vẫn mở phòng được.

**Trường hợp đơn Đã xác nhận:** hiển thị hộp xác nhận ngắn "Mở phòng X cho khách
Y?". Bấm "Mở phòng" → đơn chuyển Đang sử dụng và giờ mở phòng được ghi lại.

**Trường hợp đơn Chờ xác nhận** (khách chưa bấm link):

- Nếu quán **đã bật** cho mở phòng khi khách chưa xác nhận: hiển thị cảnh báo
  nổi bật "Khách chưa xác nhận đơn. Thao tác này sẽ mở phòng và không thể hoàn
  tác." với nút "Vẫn mở phòng" và "Quay lại". Chọn "Vẫn mở phòng" mới tiếp tục.
- Nếu quán **tắt**: hiển thị "Quán yêu cầu khách xác nhận trước khi mở phòng."
  Hướng dẫn khách xác nhận bằng link còn hiệu lực. Nếu là đơn đặt nhanh, hướng
  dẫn liên hệ Thu ngân đang trực.

**Khách đến sớm hoặc muộn:** đến sớm, nếu phòng trống thì mở được ngay. Đến muộn
trong hạn nhận phòng thì vẫn mở được. Giờ ra dự kiến và giờ giữ phòng có thể dời
theo số phút đến muộn nếu không trùng lịch kế tiếp. Nếu trùng, vẫn mở phòng với
hai mốc giờ được giữ nguyên. Nếu đã quá giờ nhận phòng cuối cùng, đơn đã tự huỷ
và hiển thị "Đơn đã hết hạn nhận phòng. Có thể mở phòng cho khách vãng lai nếu
phòng còn trống." kèm nút "Khách vãng lai".

**Khi phòng đang có khách khác:** xem màn 7.8.

### 7.7. Mở phòng cho khách vãng lai

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** TableHost, thu
ngân, quản lý.

**Cách vào:** nút "Khách vãng lai" hoặc bấm vào một phòng trống trên lịch phòng.

**Nội dung nhập:** chọn một phòng trống (ngay lúc này), số khách, thời lượng dự
kiến (mặc định 4 giờ), ghi chú. Tên và số điện thoại tùy chọn. Nếu bỏ trống tên,
đơn hiển thị “Khách vãng lai”.

**Kết quả:** bấm "Mở phòng" → đơn **Đang sử dụng** bắt đầu từ lúc bấm. Hiển thị
phòng và giờ ra dự kiến. Người có quyền có thể thêm món ngay từ đơn vừa tạo.

**Lỗi:** phòng đang có khách hoặc có đơn đặt sắp đến ("Phòng 101 đã có đơn lúc
19:00, chọn thời lượng ngắn hơn hoặc phòng khác").

### 7.8. Phòng đang có khách khác

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA.

**Cách vào:** khi mở phòng cho đơn B mà phòng vẫn còn khách của đơn A đang sử
dụng (hoặc khi chuyển một đơn vào phòng đó).

**Nội dung hiển thị:** "Phòng 101 đang có khách (đơn A, giờ ra dự kiến 21:00,
quá giờ 20 phút)", tóm tắt hai đơn A và B.

**Hai hướng xử lý** (hai nút):

1. **Chuyển đơn đang chờ sang phòng trống khác:** mở danh sách phòng trống ngay
   lúc này và chuyển đơn B (xem 7.9).
2. **Mời khách đang sử dụng đổi phòng:** mở danh sách phòng trống và chuyển đơn
   A sang phòng khác để dành phòng cho đơn B.

Không có nút "ép khách ra". Nếu không còn phòng trống nào, hiển thị "Hiện không
còn phòng trống, vui lòng chờ hoặc huỷ đơn" và cho phép huỷ đơn B kèm lý do.

### 7.9. Chuyển phòng

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** TableHost, thu
ngân, quản lý.

**Nội dung hiển thị:** đơn đang chuyển, phòng hiện tại, danh sách phòng trống
kèm sức chứa. Với đơn Đang sử dụng, danh sách là các phòng trống từ bây giờ.

**Thao tác:** chọn phòng → hộp xác nhận "Chuyển đơn của khách Y từ phòng 101
sang phòng 102?" → chọn lý do bắt buộc, nhập ghi chú nếu cần → bấm "Chuyển
phòng".

**Kết quả:**

- Toàn bộ thông tin đơn giữ nguyên, giờ ra dự kiến không đổi. Với đơn Đang sử
  dụng, đồng hồ tính giờ tiếp tục không gián đoạn.
- Lịch giữ của đơn được giải phóng khỏi phòng cũ. Tình trạng phòng cũ được tính
  lại theo các đơn còn hiệu lực.
- Lịch sử đơn ghi phòng cũ, phòng mới, người chuyển, giờ chuyển và lý do. Đơn
  đang sử dụng cũng đóng đoạn chơi ở phòng cũ và mở đoạn mới cùng lúc.
  [Lịch sử sử dụng phòng](../../booking-operations/staff/booking-room-usage.md)

**Lỗi có thể thử lại:** phòng đích vừa có người đặt ("Phòng vừa có đơn khác,
chọn phòng khác").

### 7.10. Kết thúc phòng (check-out)

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** thu ngân, quản
lý.

**Cách vào:** nút "Kết thúc phòng" ở chi tiết đơn Đang sử dụng.

**Nội dung hiển thị:** hộp xác nhận "Kết thúc phòng 101? Thao tác này không thể
hoàn tác." kèm giờ mở phòng, giờ kết thúc (bây giờ) và tổng thời gian đã dùng.

**Kết quả:** đơn chuyển **Hoàn tất**, giải phóng phòng và tạo hóa đơn chờ chốt.
Nếu còn món đã gọi chưa xử lý, báo người dùng xử lý món trước khi kết thúc. Tại
cơ sở đủ điều kiện và đang kết nối Max360, check-out vẫn tiếp tục và Max360 quản
lý trạng thái món.
[Chốt hóa đơn](../../../cashier/cashier-and-payment/cashier/bill-settlement.md)

### 7.11. Huỷ đơn

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA.

**Nội dung hiển thị:** danh sách lý do (Khách không đến, Khách đổi ý, Nhập nhầm,
Lý do khác) và ô ghi chú. Bắt buộc chọn lý do.

**Kết quả:** đơn chuyển **Đã huỷ**, trả lịch giữ, vô hiệu link và xóa mã
check-in nếu có. Tình trạng phòng được tính lại theo các đơn còn hiệu lực. Chỉ
huỷ được đơn Chờ xác nhận và Đã xác nhận.

### 7.12. Cấu hình đặt phòng

**Nơi hiển thị:** 📱 FLUTTER APP và 🖥️ REACT PWA. **Người dùng:** Owner, Manager
và Vice khi được cấp quyền.

**Nội dung hiển thị và nhập:**

- **Thời gian giữ chỗ chờ xác nhận:** 5–120 phút, mặc định 15 phút.
- **Cho phép mở phòng khi khách chưa xác nhận:** mặc định tắt. Khi bật, nhân
  viên vẫn phải xác nhận cảnh báo và đơn phải còn cả hạn xác nhận lẫn hạn đến.

**Kết quả:** bấm "Lưu" → thông báo đã lưu. Nếu người khác vừa cập nhật cấu hình,
báo tải lại trước khi sửa tiếp. Giờ chờ khách đến muộn áp dụng theo nguồn đơn:
10 phút với CTV, 30 phút với các nguồn còn lại, trong thời gian giữ phòng. CTV
có thể chọn “Đợi khách” một lần để cộng 30 phút trong giới hạn giữ phòng.
[Lịch đặt phòng và khoảng đệm](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/booking-creation/scheduling.md)

## 8. Cảnh báo trong lịch và chi tiết đơn

Hiển thị cảnh báo quá giờ, nguy cơ trùng và kết quả tự huỷ trên lịch và chi tiết
đơn. Khi Max360 mở phòng hợp lệ trùng lịch, đánh dấu những đơn bị ảnh hưởng để
nhân sự xử lý bằng chuyển hoặc giải phóng phòng. Người tạo đơn và quản lý nhận
thông báo.
[Nghiệp vụ thông báo](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/notifications/README.md)

## 9. Trường hợp cần Designer lưu ý

- Màn chọn thời lượng phải thao tác nhanh bằng một ngón tay; mặc định phải rõ để
  nhân viên không phải chọn lại mỗi lần.
- Cảnh báo "khách chưa xác nhận" phải nổi bật hơn hộp xác nhận thông thường,
  nhưng không gây sợ hãi; mục tiêu là làm nhân viên dừng lại một nhịp.
- Phòng quá giờ và phòng có nguy cơ trùng cần nhìn thấy ngay trên lịch phòng mà
  không phải mở từng đơn.
- Danh sách phòng trống khi chuyển phòng phải ưu tiên phòng đủ sức chứa và gần
  phòng hiện tại (nếu có thông tin tầng).
- Tên khách có thể rất dài hoặc có dấu; số điện thoại để trống phải hiển thị tự
  nhiên.

### Đính chính thao tác xác nhận — BBN-115

- Trong app Flutter/React PWA của nhân sự: Booking thường chỉ có chia sẻ/gửi lại
  link. Khi gửi nhầm hoặc nghi bị lộ, người có quyền chọn cấp link mới; cảnh báo
  link cũ sẽ mất hiệu lực, hạn xác nhận không thay đổi. Không có nút xác nhận
  thay khách.
- Trong giao diện Thu ngân có người đang trực: đặt nhanh hiển thị “Đang chờ cơ
  sở xác nhận”. Sau khi liên hệ CTV, người trực có thể xác nhận nếu thao tác
  được bật; đơn chuyển sang “Đã đặt”. BE sinh link xem thông tin đơn để CTV chia
  sẻ cho khách. Link không xác nhận lại và không mở phòng. Khách đến mới mở
  phòng.
- Hotline đã xác nhận khi tạo; không hiển thị nút xác nhận hoặc cấp lại link.
