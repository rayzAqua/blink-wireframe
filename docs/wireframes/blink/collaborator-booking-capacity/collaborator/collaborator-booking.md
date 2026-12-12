# Luồng màn hình đặt phòng cho CTV — BBN-085

> - **Ngày tạo tài liệu:** 30/10/2026 (`3b26f5ef`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.

Tất cả màn hình dưới đây thuộc Flutter app/React PWA sau đăng nhập, trừ trang
khách xác nhận đơn đã có là web công khai. Task này chỉ xây API, không sửa
client.

1. **Chọn quán:** tìm quán đang nhận đặt phòng. Ưu tiên quán nguồn nếu đủ điều
   kiện; vẫn cho chọn quán khác. Chọn quán để xem phòng. Quán không còn nhận đặt
   thì thông báo chọn quán khác.
2. **Tìm phòng:** nhập giờ đến/giờ kết thúc và số khách (1–1.000). Hiển thị
   phòng, sức chứa danh nghĩa, giá theo khung giờ và khả năng nhận đặt. Phòng có
   sức chứa nhận tối đa sức chứa + 10, không quá 1.000. Chọn phòng để đặt.
3. **Tạo đơn:** nhập tên/số điện thoại khách, số khách, thời lượng, ghi chú; xác
   nhận tạo. Thành công mở chi tiết đơn và link gửi khách xác nhận. Nếu phòng
   vừa có người đặt, giữ form và yêu cầu chọn lại. Không tự lưu danh bạ.
4. **Đơn của tôi:** danh sách đơn CTV tự tạo tại mọi quán, lọc theo quán, trạng
   thái hoặc khoảng ngày tạo; không hiển thị đơn của người khác. Chọn đơn để xem
   chi tiết.
5. **Chi tiết:** quán/phòng, giờ, khách, trạng thái, lịch sử an toàn, link gửi
   khách. Khi chưa nhận phòng có Sửa thông tin, Đổi lịch/phòng và Hủy. Khi đã
   nhận phòng/đã kết thúc chỉ xem. Không có nút nhận phòng hoặc checkout.
6. **Sửa:** giữ dữ liệu hiện hành, sửa khách/số khách/ghi chú hoặc lịch/phòng
   trong cùng quán. Lưu thành công trở về chi tiết; nếu dữ liệu đã thay đổi, tải
   lại và báo rõ, không ghi đè. Không đủ chỗ hoặc trùng lịch thì chọn lại.
7. **Hủy:** nhập lý do bắt buộc, xác nhận, trở về chi tiết đã hủy. Nếu quán vừa
   nhận phòng thì tải lại và báo không thể hủy. Không xóa lịch sử đơn.

Nếu hồ sơ CTV không hoạt động hoặc điều khoản mới chưa được đồng ý, chặn thao
tác và hướng dẫn quay lại hồ sơ/điều khoản. Trang khách mở từ link vẫn dùng
luồng xác nhận công khai hiện hành, không nhận quyền truy cập danh sách CTV.

## Đồng ý điều khoản mới — Flutter app/React PWA, không phải web public

- Khi vào chức năng CTV và cần đồng ý lại, mở màn hình “Điều khoản CTV”. Hiển
  thị tiêu đề, phiên bản và nội dung/đường dẫn tài liệu đang có hiệu lực.
- Người dùng đánh dấu đồng ý rồi bấm “Đồng ý và tiếp tục”. Không đánh dấu thì
  chưa cho tiếp tục; có thể thoát, không xóa hồ sơ hoặc dữ liệu đơn.
- Thành công quay lại màn hình định mở. Không bắt nhập lại hồ sơ/đăng ký CTV.
- Nếu nội dung vừa được cập nhật, tải lại và yêu cầu đọc/đồng ý phiên bản mới;
  không tự gửi xác nhận bản mới mà người dùng chưa đọc.
- Nếu tài khoản/hồ sơ bị chặn thì hiển thị thông báo phù hợp; đồng ý điều khoản
  không tự khôi phục tài khoản hoặc tư cách CTV đã ngừng hoạt động.
- Chức năng đồng ý điều khoản chỉ có trong app/PWA đã đăng nhập. Link khách xác
  nhận đặt phòng vẫn là web public và không có quyền chấp nhận thay CTV.

## Đơn của tôi trên mọi quán — Flutter app và React PWA

Vào mục “Đơn của tôi” sẽ xem các đơn mình tạo tại mọi quán, mới nhất trước. Mỗi
thẻ có tên quán, tên phòng, mã đơn, khách, giờ dự kiến và trạng thái. Bộ lọc
quán mặc định “Tất cả quán”; có thể chọn một quán, trạng thái và khoảng ngày
tạo. Các thẻ có tên quán để giao diện có thể gom theo quán. Khi tải thêm, tiếp
tục danh sách đơn phù hợp bộ lọc đang chọn. Không có đơn thì hiển thị “Chưa có
đơn phù hợp”, cho phép bỏ bộ lọc. Chọn thẻ để vào chi tiết đơn hiện có. Khi quán
chặn CTV, các đơn đã phát sinh vẫn có trong lịch sử nhưng chỉ đọc. CTV bị Blink
tạm khóa vẫn xem được lịch sử nếu tài khoản còn hoạt động, còn vai trò CTV, số
đăng nhập đã xác minh và đã đồng ý điều khoản hiện hành. CTV đã bị Blink chấm
dứt không còn quyền xem lịch sử bằng tư cách CTV. Đây là màn hình đã đăng nhập,
không phải trang khách mở từ link xác nhận.

## Đặt phòng nhanh — bàn giao luồng màn hình

Bản bổ sung ngày 06/11/2026 sau triển khai BE. Đây là mô tả cho Figma Designer,
chưa phải UI đã nối. Quy tắc cuối:
[thiết kế](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/collaborator-booking/quick-booking-design.md).

### Bề mặt sử dụng và nhân vật

| Bề mặt                                                  | Ai dùng                | Phạm vi                                                         |
| ------------------------------------------------------- | ---------------------- | --------------------------------------------------------------- |
| Flutter app / React PWA đã đăng nhập                    | CTV                    | Chọn quán, xác nhận đặt nhanh, xem/sửa/hủy đơn của mình         |
| React Thu ngân trên máy tính/tablet, có người đang trực | Nhân sự cơ sở          | Nhận việc cần gọi, xem liên hệ CTV, cập nhật và xử lý đơn       |
| App/PWA quản lý                                         | Người quản lý có quyền | Nhận thông báo, mở chi tiết và xử lý theo quyền                 |
| Web công khai                                           | Khách                  | Xem thông tin đơn từ link CTV chia sẻ sau khi Thu ngân xác nhận |

### CTV: chọn quán → xác nhận → chờ kết quả

```text
Quán đang chọn            Xác nhận đặt nhanh          Kết quả
Cơ sở Ánh Sao           Cơ sở Ánh Sao             Đơn BK… · Phòng 101
Danh sách phòng           Tự chọn phòng phù hợp       20:30 → 00:30
[Đặt nhanh]        →      Dự kiến 4 giờ       →      Đang chờ cơ sở xác nhận
                         [Xác nhận] [Quay lại]        Hạn xác nhận: 20:17
                                                     [Xem đơn]
```

Ví dụ: bấm xác nhận lúc 20:07; hệ thống làm tròn giờ vào lên 20:30. Thời lượng
là 4 giờ, giữ chỗ đến 00:30. Nếu quán đặt hạn chờ xác nhận 10 phút, hạn xác nhận
là 20:17. Hiển thị hai mốc riêng.

| Màn hình                        | Hiển thị và thao tác                                                        | Đi tiếp hoặc lỗi có thể xử lý                                           |
| ------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Quán đang chọn                  | Tên quán rõ ràng, nút Đặt nhanh ngoài từng thẻ phòng                        | Bấm mở xác nhận; chưa tạo đơn/chưa giữ phòng. Đổi quán đổi đúng phạm vi |
| Xác nhận                        | Tên quán, hệ thống tự chọn phòng, thời lượng dự kiến; Xác nhận / Quay lại   | Không bắt nhập khách, phòng, giờ hoặc CCCD. Quay lại không tạo đơn      |
| Đang gửi                        | Giữ hộp, khóa nút gửi đang xử lý                                            | Không cho bấm tạo liên tiếp; không tuyên bố đã giữ phòng trước phản hồi |
| Thành công                      | Mã đơn, phòng, giờ vào/ra, hạn xác nhận và đúng câu Đang chờ cơ sở xác nhận | Xem đơn; không có nút chia sẻ link xác nhận cho khách                   |
| Đã có đơn chưa kết thúc         | Bạn đã có một đơn chưa kết thúc tại quán này; Mở đơn / Quay lại             | Mở đúng đơn của mình. Đơn đã xác nhận/đang sử dụng vẫn chặn đặt tiếp    |
| Không còn phòng phù hợp         | Chưa tạo được đơn; Thử lại / Quay lại                                       | Không hiện thành công, không tự đổi quán hoặc tự tạo lại                |
| Không rõ kết quả do mất mạng    | Chưa xác định được kết quả; Kiểm tra lại                                    | Kiểm tra yêu cầu cũ trước, không âm thầm tạo lần mới                    |
| Mất quyền/tài khoản bị tạm khóa | Thông báo không có quyền phù hợp, Quay lại                                  | Không lộ danh sách mã quyền hay dữ liệu đơn người khác                  |

Đơn của tôi cần phân biệt đơn đặt nhanh với đơn thường. Sau xác nhận bởi cơ sở,
hiển thị Đã xác nhận và cho chia sẻ link xem thông tin đơn. Khách mở link để
xem, không xác nhận hoặc mở phòng từ đó. Sau khi nhân sự mở phòng, hiển thị Đang
sử dụng. Hai trạng thái này vẫn không cho CTV tạo thêm đơn tại cùng quán. Giới
hạn một đơn chưa kết thúc tính cả đặt thường và đặt nhanh. Chỉ khi đơn hủy/hết
hạn/hoàn thành/ kết thúc bắt buộc mới được đặt tiếp. Quán khác được chọn độc
lập.

### Thu ngân: nhận nhắc → gọi CTV → xử lý đơn

```text
Danh sách cần liên hệ       Nhắc đơn mới              Chi tiết đơn nhanh
Đơn cũ nhất ở trên          CTV An đặt nhanh          Phòng 101 · 20:30–00:30
Phòng 101 · CTV An    →     Phòng 101 · khung giờ →   Liên hệ CTV: An
Phòng 202 · CTV Bình        [Gọi CTV] [Sao chép số]    Số CTV riêng
                            [Mở đơn] [Đóng]           Thông tin khách có thể sửa
                                                     [Lưu thông tin]
                                                     [Xác nhận] [Hủy đơn]
```

| Màn hình                        | Nội dung và thao tác                                                             | Đi tiếp hoặc lỗi có thể xử lý                                                                                  |
| ------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Bàn Thu ngân                    | Tên quán, tên người trực; mục đơn nhanh cần liên hệ                              | Chỉ hiện dữ liệu đúng quán/người trực. Chưa vào ca thì dùng luồng vào ca hiện có                               |
| Nhắc đơn mới                    | Biệt danh CTV, phòng, giờ và hạn; Gọi CTV / Sao chép số / Mở đơn / Đóng          | Không tự biến mất trước khi người dùng xử lý; không đồng nghĩa đã giữ quyền gọi cho một người                  |
| Danh sách cần liên hệ           | Đơn còn chờ và còn hạn, từ cũ tới mới, có trang tiếp; có thể nhận phòng ngày sau | Đã đọc/đóng hộp vẫn giữ trong danh sách nếu đơn chưa xử lý                                                     |
| Gọi CTV                         | Hiển thị số CTV; mở trình gọi của thiết bị nếu có                                | Máy không gọi được thì dùng Sao chép số/gọi bằng điện thoại khác. Không báo cuộc gọi thành công chỉ vì bấm nút |
| Chi tiết đơn                    | Mã đơn, phòng/giờ; liên hệ CTV riêng; tên/số khách/số lượng khách tạm            | Cho sửa thông tin theo quyền. Đổi số điện thoại khách thật không thay số liên hệ CTV                           |
| Lưu thông tin                   | Lưu các trường khách đã trao đổi, giữ màn hình                                   | Lỗi nhập liệu chỉ rõ trường; dữ liệu chưa lưu không phát sang máy khác                                         |
| Xác nhận đơn                    | Người có quyền chủ động xác nhận sau khi trao đổi                                | Thành công chuyển Đã xác nhận, rời danh sách cần gọi; không tự mở phòng                                        |
| Hủy đơn                         | Dùng hộp xác nhận/lý do của luồng hủy hiện có                                    | Thành công chuyển Đã hủy, trả phòng và quyền tạo đơn mới                                                       |
| Đơn đã quá hạn/máy khác vừa sửa | Báo trạng thái mới hoặc dữ liệu đã thay đổi                                      | Tải lại trước khi thao tác tiếp; không tiếp tục xác nhận theo nội dung cũ                                      |
| Danh sách rỗng                  | Không có đơn nhanh cần liên hệ                                                   | Không biến thành lỗi tải dữ liệu; vẫn vận hành các đơn khác bình thường                                        |

Không thêm màn hình Đã gọi, quản lý cuộc gọi, phân công người gọi hoặc nghe lại.
Bấm gọi/đã đọc/đóng hộp không xác nhận hay hủy đơn. Nếu chưa liên hệ được, đơn
tiếp tục chờ trong thời hạn; hết hạn thì chuyển kết quả hủy theo quy tắc chung.

### Mất mạng, nhiều máy và quyền thao tác

- Mở màn hình, quay lại app hoặc kết nối lại: tải danh sách mới nhất. Dữ liệu đã
  lưu tại BE là căn cứ, không chỉ dựa thông báo chưa đọc hay tín hiệu đã nhận.
- Nhận cập nhật từ máy khác: làm mới đơn/danh sách; không ghi đè biểu mẫu đang
  sửa âm thầm. Trước khi lưu, xử lý cảnh báo dữ liệu đã thay đổi nếu có.
- Mất kết nối: đánh dấu dữ liệu có thể cũ, cho kiểm tra lại; chưa nhận kết quả
  không hiện xác nhận/hủy thành công. Không tự chạy lại hành động bằng một yêu
  cầu mới.
- Đổi người trực/mất quyền/hết phiên: dừng dữ liệu cũ; theo luồng xác thực/ca
  hiện có để vào lại. Không dùng tài khoản Owner thay phiên thiết bị.
- Chỉ hiện nút có quyền và đúng trạng thái; BE vẫn kiểm tra lại. Thông báo thiếu
  quyền của nhân sự dùng câu chung, không hiển thị mã quyền kỹ thuật.

### Khi xác nhận sát hạn

Nếu còn cả hạn xác nhận và hạn nhận phòng, xác nhận và cấp link xem đơn. Nếu còn
hạn xác nhận nhưng đã quá hạn nhận phòng, đơn bị hủy và trả lịch giữ. Báo “Đơn
đã quá hạn nhận phòng” và hướng dẫn Thu ngân liên hệ lại CTV. Nếu đã hết hạn xác
nhận, từ chối xác nhận và hiển thị kết quả tự hủy khi tải lại. Cả hai trường hợp
quá hạn đều không có link mới.

### Tên và ảnh CTV trong chi tiết đơn

Hiển thị tên và ảnh công việc tại lúc tạo đơn. Tên ưu tiên biệt danh, rồi họ
tên, rồi “Cộng tác viên”. Đơn cũ thiếu tên lấy từ hồ sơ hiện tại theo cùng thứ
tự. Thiếu ảnh hoặc ảnh không còn khả dụng dùng ảnh mặc định. Trang xác nhận công
khai vẫn dùng biệt danh công khai đã lưu.
[Nghiệp vụ tên và ảnh](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/collaborator-booking-capacity/README.md#tên-và-ảnh-ctv-trên-chi-tiết-đơn)

### Lịch sử và kết quả cuối

Chi tiết đơn dùng Lịch sử thao tác nghiệp vụ hiện có: ai tạo, sửa, xác nhận,
hủy, nhận phòng hoặc hoàn thành và thời điểm. Không thêm lịch sử cuộc gọi không
được BE ghi nhận và không mở màn hình Admin Audit cho Thu ngân/CTV.

- **Đang chờ:** CTV thấy đơn đang chờ cơ sở xác nhận. Thu ngân thấy đơn trong
  danh sách cần liên hệ.
- **Đã xác nhận:** CTV chưa thể đặt thêm tại cơ sở. Thu ngân theo dõi khách đến.
- **Đang sử dụng:** CTV chưa thể đặt thêm tại cơ sở. Thu ngân vận hành đơn theo
  quyền hiện có.
- **Hủy hoặc hết hạn:** CTV thấy kết quả, lý do có sẵn và có thể đặt lại. Thu
  ngân không còn thao tác xác nhận đơn cũ.
- **Hoàn thành hoặc kết thúc bắt buộc:** CTV có thể đặt lại. Cả hai bên vẫn tra
  cứu được lịch sử theo quyền.

Tài liệu kỹ thuật cho người nối giao diện:
[API đặt nhanh](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/quick-bookings.md).

## Thông báo xác nhận đặt nhanh từ cơ sở

Trong Flutter hoặc React PWA đã đăng nhập, CTV nhận thông báo: “Cơ sở đã xác
nhận đơn đặt nhanh tại Phòng 101”. Bấm thông báo mở chi tiết đơn của chính CTV;
màn hình hiển thị đã xác nhận đặt phòng, chưa đang sử dụng. Nhân sự xác nhận
thất bại thì không hiện thông báo thành công. Một lần xác nhận không tạo nhiều
thông báo dù mạng gián đoạn hoặc máy gửi lại thao tác. Nếu chưa mở ứng dụng, đọc
thông báo trong mục thông báo khi quay lại; việc nhận thông báo đẩy phụ thuộc
quyền thông báo và thiết bị đã đăng ký.

## Chọn cơ sở để đặt

Trong bước tìm cơ sở, cho dùng vị trí hiện tại nếu CTV đồng ý. Hiện khoảng cách
khi API trả. Giữ thứ tự cơ sở nguồn trước, rồi gần đến xa khi có vị trí. Nếu CTV
từ chối cấp vị trí, vẫn cho tìm cơ sở và ẩn khoảng cách chưa có. Hiện trạng thái
rỗng hoặc lỗi tải phù hợp.

Sau khi chọn, dùng loại cơ sở trong phản hồi để hiển thị **phòng** hoặc **bàn**.
Chọn cơ sở để đặt là thao tác trên đơn đang tạo.
