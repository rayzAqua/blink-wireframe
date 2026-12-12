# Màn hình quản lý món ăn

> - **Ngày tạo tài liệu:** 29/10/2026 (`1a228b15`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 01/12/2026 (`28c6bcdd`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.
>
> **Cập nhật BBN-149 (28/11/2026):** Không còn vai trò hay cơ sở "Restaurant".
> Màn hình này nay là màn hình quản lý món của **mỗi cơ sở** (đặt phòng hoặc đặt
> bàn), dành cho Owner và Manager (Vice Manager chỉ xem). Phần bên dưới giữ
> nguyên bố cục đã duyệt. Xem
> [ADR-BBN-149](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/decisions/ADR-BBN-149-business-model.md) và
> [nghiệp vụ mục 16](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/product/business-rules/menu-and-food-orders/README.md).

Trạng thái: theo design.md đã duyệt; chưa triển khai giao diện. Tất cả thao tác
nằm trong App Flutter hoặc PWA React của cơ sở đã đăng nhập, không có màn hình
public hay link lời mời trong luồng này.

## 1. Danh sách món

Tên cơ sở đang thao tác → ô tìm tên → bộ lọc Tất cả / Đang bán / Ngừng bán. Mỗi
dòng: ảnh hoặc hình thay thế, tên món, giá có đơn vị đ, trạng thái. Có tải
thêm/chuyển trang, trạng thái danh sách rỗng và lỗi tải. Owner và Manager có nút
**Thêm món**. Vice Manager chỉ xem. Chọn dòng mở chi tiết, không đổi trạng thái
ngay khi chạm vào thẻ.

## 2. Thêm món

Tên món _, giá VND_, mô tả, nhóm món và một ảnh tùy chọn. Mặc định Đang bán. Tên
tối đa 120 ký tự và duy nhất trong cơ sở sau khi bỏ khoảng trắng hai đầu và so
sánh không phân biệt hoa thường. Giá là số nguyên VND từ 1 đến 999.999.999. Mô
tả tối đa 2.000 ký tự. Ảnh đang tải chưa được lưu; lỗi tải cho thử lại/gỡ ảnh.
Nút Lưu vô hiệu khi đang gửi; lỗi tên trùng giữ nguyên dữ liệu để người dùng sửa
tên. Quản lý danh mục riêng và combo chưa triển khai.

## 3. Chi tiết và chỉnh sửa

Hiển thị thông tin món, nhóm món và lý do ngừng bán nếu có. Owner và Manager
thấy nút **Chỉnh sửa**, **Ngừng bán/Bán lại** và **Xóa món**. Đổi trạng thái chỉ
thay khả năng bán, không xóa dữ liệu. Cho thay/gỡ ảnh. Nếu dữ liệu đã được người
khác thay đổi: thông báo và yêu cầu tải lại trước khi lưu, không ghi đè tự động.
Hủy chỉnh sửa giữ nguyên món đã lưu.

## 4. Xóa món

Hộp xác nhận có tên món; giải thích món không còn trong danh sách hiện tại, lịch
sử được giữ. Thành công quay về danh sách. Không có nút xóa hàng loạt.

## 5. Quyền, trạng thái cơ sở và lịch sử

Thiếu quyền: “Bạn không có quyền truy cập”. Cơ sở bị chặn thao tác hiển thị lý
do phù hợp từ quyết định hoạt động hiện có, không cho bấm lưu để vượt chặn. Ghi
Audit mỗi lần tạo/sửa/đổi trạng thái/xóa, gồm người thao tác và thay đổi. Nhật
ký hệ thống dành cho Blink Admin ở giao diện Audit hiện có; task này không tạo
màn hình Audit hoặc cấp quyền xem Audit cho cơ sở.
