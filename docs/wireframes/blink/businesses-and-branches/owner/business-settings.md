# Hồ sơ và giờ hoạt động của cơ sở

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** Đã có mã BE cho luồng mô tả.

[← Mục lục](../README.md)

**Điểm vào.** Cài đặt của cơ sở đang chọn. Hiện hành động theo quyền của
người dùng trên chính cơ sở đó.

1. Hiện tên, địa chỉ, hotline, ảnh và trạng thái vận hành. Cho sửa các
   trường được phép. Báo lỗi hotline trùng ở trường nhập. Ảnh mới chỉ
   được gắn khi đã xử lý xong.
2. Trong mục giờ hoạt động, hiện giờ mở cửa và thời điểm kết thúc ngày
   hoạt động tiếp theo. Trước khi lưu, thông báo tác động đến bảng giá
   của cơ sở đặt phòng. Nếu ngày nghiệp vụ hiện tại đã phát sinh đơn,
   hiển thị lý do backend từ chối đổi giờ. Khi lưu thành công, tải lại giờ
   và bảng giá mới.
3. Với người có quyền, mở xác nhận khi tạm dừng, ngừng hoặc bật lại
   hoạt động. Hiện trạng thái sẽ áp dụng trước khi xác nhận. Trạng thái
   hậu kiểm của Blink hiển thị riêng theo dữ liệu trả về. Sau thao tác,
   tải lại kết quả tại cơ sở đang chọn.

## Tài khoản ngân hàng

Tải danh sách tài khoản thuộc cơ sở đang chọn. Người có quyền ngân hàng
mở biểu mẫu thêm mới hoặc chỉnh sửa từ danh sách. Khi lưu thành công tải
lại danh sách. Hiện trạng thái và dấu mặc định theo phản hồi. Cho đặt
mặc định với tài khoản đang hoạt động. Khi vô hiệu hóa, xác nhận và
thông báo dấu mặc định sẽ được gỡ nếu có. Nếu backend từ chối cập nhật
do cơ sở bị giới hạn, giữ trạng thái chỉ xem và hiển thị lý do.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/product/business-rules/businesses-and-branches/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/partners.md)
