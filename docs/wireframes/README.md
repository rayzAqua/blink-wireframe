# Mục lục wireframe Blink

> - **Ngày tạo tài liệu:** 01/12/2026 (`28c6bcdd`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Mục lục tra cứu. Trạng thái theo từng tài liệu được
>   dẫn.

- [Blink](blink/README.md) — Web, Flutter và các trang công khai.
- [Admin](admin/README.md) — Cổng quản trị Blink Admin.
- [Cashier](cashier/README.md) — Terminal Thu ngân và phần cấu hình.

Xem [mốc thay đổi Backend][backend-timeline] để đối chiếu ngày vào dev.

[backend-timeline]: https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/implementation-status/README.md#mốc-thay-đổi-backend-trên-dev

Đối chiếu quy tắc tại [mục lục nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/README.md).
Đặt wireframe tại `<nhóm>/<nghiệp-vụ>/<vai-trò>/<màn-hình>.md` và cập nhật
mục lục nhóm cùng mục lục nghiệp vụ.

## Nội dung bàn giao Figma

Mỗi wireframe mô tả màn hình, người dùng, điểm vào, nội dung hiển thị, thao tác,
màn hình tiếp theo, lỗi có thể xử lý và kết quả cuối cùng. Ghi rõ từng màn hình
thuộc web công khai, ứng dụng Flutter, React PWA hay bước chuyển giữa các kênh.
Dùng ngôn ngữ người dùng gặp trên giao diện. Trạng thái backend, API và chi tiết
lưu trữ chỉ dùng khi cần giải thích thêm.

Có thể bổ sung `wireframe-flow.html` theo thiết kế đã duyệt. Công việc chỉ liên
quan đến hạ tầng không cần wireframe hoặc bản HTML.

## Nguồn tài liệu

Đồng bộ ngày 12/12/2026 từ nhánh `dev` của Backend
([commit `b686db31`](https://github.com/Nexlink-group/nexlink-blink-backend/commit/b686db3134b1f7452e74bf17952cda0fc50e6efc)).
Các liên kết đến nghiệp vụ, API và hồ sơ triển khai tham chiếu đúng mốc này.

- [Nghiệp vụ Backend](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/README.md)
- [Tài liệu API cho client](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/README.md)
- [Wireframe luồng nhà hàng cũ trong kho lưu trữ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/archive/product/roles/restaurant/wireframes/restaurant-existing-flows.md)

### Chênh lệch trạng thái tại mốc đồng bộ

Tài liệu [nghiệp vụ C1](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/customer-feature-switch/README.md)
ghi “chưa triển khai”. Nhánh Backend `dev` tại mốc trên đã tích hợp bộ đánh
giá khả dụng, API trạng thái cho client, API quản trị và trang công tắc C1
trong Admin UI qua [PR #268](https://github.com/Nexlink-group/nexlink-blink-backend/pull/268). Mốc này xác nhận mã đã vào
`dev`. Trạng thái phát hành được theo dõi riêng.

Wireframe gắn nhãn và vận hành dùng quyền TableHost theo
[nghiệp vụ tạo đơn](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/booking-creation/README.md)
và [thay đổi Backend](https://github.com/Nexlink-group/nexlink-blink-backend/commit/69a0b5c6f078f3774239f3c287f2b2dd03e50b63).
Bàn giao gắn nhãn ngày 02/12 còn giới hạn TableHost theo người tạo hoặc mở đơn.
Quyền đã cập nhật cho phép gắn nhãn mọi đơn đang sử dụng trong cùng cơ sở và
chuyển phòng cho mọi đơn thỏa điều kiện chuyển.

Luồng xác nhận tuổi và bổ sung danh tính áp dụng
[bàn giao C6-A ngày 07/12](blink/blink-age-eligibility/README.md). Tài liệu
BBN-100 cũ ghi ảnh chân dung là tùy chọn. C6-A yêu cầu đủ hai mặt CCCD và
ảnh chân dung khi gửi xét duyệt, đồng thời chưa có thao tác tự thay hoặc
xóa ảnh chân dung sau khi đã xác minh.
