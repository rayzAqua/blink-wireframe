# Hành vi màn hình khi dữ liệu thay đổi

> - **Ngày tạo tài liệu:** 04/11/2026 (`a40f31e7`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.

Bàn giao hành vi màn hình theo
[nghiệp vụ realtime](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/product/business-rules/notifications/README.md#cập-nhật-dữ-liệu-theo-thời-gian-thực-bbn-099).
Backend phát tín hiệu tải lại sau khi lưu thành công. Tín hiệu mang mã định
danh an toàn. Màn hình tải lại qua API đọc để Backend áp dụng quyền hiện tại.
Web và Flutter chưa nối các sự kiện mới.

| Nơi dùng                                       | Tình huống                               | Giao diện cần làm                                                                                           |
| ---------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Owner — Flutter/PWA — Gói cơ sở                | Admin duyệt/từ chối                      | Tải lại yêu cầu và thẻ gói, hiển thị kết quả hiện tại; yêu cầu chờ không đổi quyền lợi                      |
| Admin — admin-ui — Yêu cầu gói                 | Owner gửi/sửa/rút                        | Cập nhật danh sách/chi tiết đang xem; dữ liệu thay đổi trong lúc chuẩn bị duyệt thì yêu cầu kiểm tra lại    |
| Người tải ảnh — Flutter/PWA                    | Ảnh xử lý xong hoặc lỗi                  | Đổi Đang xử lý sang ảnh đã sẵn sàng hoặc lỗi có thể thử lại; không lấy ảnh riêng tư từ tín hiệu nhận được   |
| Quản lý — Flutter/PWA — Nhân sự/lời mời        | Máy khác cập nhật                        | Tải lại danh sách và chi tiết có quyền; giữ bộ lọc đang dùng                                                |
| Nhân sự — Flutter/PWA — Tài khoản/lời mời      | Lời mời hoặc hồ sơ bản thân thay đổi     | Tải lại nội dung của chính mình; không chặn vào app nếu đã có công việc hoàn tất                            |
| Quản lý — Flutter/PWA — Trang chủ/báo cáo      | Đơn mở/hoàn thành/hủy, đổi ngày vận hành | Tải lại hai chỉ số trang chủ hoặc báo cáo đang mở; giữ khoảng ngày đang chọn                                |
| Cơ sở — Flutter/PWA — Món trên đơn             | Đang thêm/sửa/thay/xóa trên form         | Chỉ thay bản đang soạn trên máy đó; máy khác chưa thay đổi                                                  |
| Cơ sở — Flutter/PWA — Xác nhận món             | Lưu thành công                           | Hiển thị bản đã lưu; các máy có quyền của cơ sở tải lại đơn                                                 |
| Cơ sở — Flutter/PWA — Xác nhận món             | API từ chối hoặc mất mạng                | Giữ nội dung đang soạn, hiển thị lỗi để xử lý; không báo cho máy khác như đã thành công                     |
| Cơ sở — Flutter/PWA — Chọn món                 | Muốn lấy danh mục mới                    | Bấm Tải lại hoặc mở lại màn hình; không tự thay bản đang soạn                                               |
| Cơ sở — Flutter/PWA — Xác nhận món             | Món đã ngưng bán                         | BE từ chối; giữ bản đang soạn, báo tải lại và chọn món khác                                                 |
| Owner/Manager/Vice — Flutter/PWA — Xem đơn món | Nhân sự thêm/sửa/gỡ món                  | Tải lại đơn món của cơ sở; không thêm nút thao tác trạng thái (BBN-149: không còn Restaurant xem đơn riêng) |
| Mọi màn hình trong phạm vi                     | Mất mạng rồi kết nối lại                 | Đọc dữ liệu mới; không làm mất bản đang soạn và không tự gửi lại thay người dùng                            |

Terminal Thu ngân dùng phiên thiết bị và lượt trực hợp lệ. Backend kiểm
quyền khi đăng ký và gửi cập nhật: `room:read` cho bảng phòng, `booking:read`
cho danh sách/chi tiết đơn và món, `cashier:shift-report:read` cho báo cáo
ca. Khi đổi quyền hoặc lượt trực mất hiệu lực, giao diện xử lý tín hiệu đổi
quyền hoặc ngắt kết nối theo
[hợp đồng Thu ngân](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/cashier.md#realtime-cho-terminal).
Khi người trực tự thoát ca, chuyển màn hình theo kết quả thao tác.
