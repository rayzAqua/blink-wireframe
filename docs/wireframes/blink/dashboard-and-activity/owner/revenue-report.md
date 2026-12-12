# Báo cáo doanh thu theo kỳ

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** BE đã có báo cáo theo kỳ, gồm doanh thu terminal trong
>   BBN-148.

[← Mục lục nghiệp vụ](../README.md)

**Điểm vào.** Từ doanh thu trên trang chủ hoặc mục Báo cáo. Màn cần
quyền `report:revenue:read` tại cơ sở đang chọn.

1. Mặc định chọn ngày vận hành hiện tại. Khi chọn kỳ, yêu cầu cả hai
   ngày, tối đa 90 ngày và đến hôm nay theo ngày vận hành của cơ sở.
2. Hiện tổng doanh thu VND, số bill đã chốt, tổng giờ, dãy doanh thu
   theo ngày và bảng doanh thu theo phòng hoặc bàn. Hiện riêng số
   bill chờ chốt để người xem biết phần chưa được cộng.
3. Chú thích doanh thu tính theo ngày mở phòng của hóa đơn đã chốt.
   Bảng theo phòng quy doanh thu về phòng hoặc bàn cuối cùng.
4. Phân biệt kỳ hợp lệ có doanh thu bằng 0 với lỗi tải, thiếu quyền
   hoặc giờ hoạt động chưa cấu hình. Khi đổi cơ sở, tải lại theo quyền
   và ngày vận hành của cơ sở mới.

## Doanh thu trên terminal Thu ngân

1. Từ bàn làm việc Thu ngân, chọn **Doanh thu** khi thiết bị đã đăng
   nhập, có lượt trực và được cấp `cashier:revenue:read`. Phạm vi báo
   cáo là cơ sở của terminal.
2. Mặc định hiện ngày vận hành hiện tại. Khi chọn kỳ, gửi cả ngày bắt
   đầu và kết thúc, tối đa 90 ngày và không vượt ngày vận hành hiện
   tại. Giữ kỳ đã nhập nếu backend báo lỗi ngày.
3. Hiển thị tổng, số bill đã chốt, tổng giờ, doanh thu theo ngày và
   theo phòng hoặc bàn. Hiện riêng bill chờ chốt. Ngày doanh thu tính
   theo ngày mở phòng của bill đã chốt, áp dụng cho cả hai loại cơ sở.
4. Nếu phiên hết hạn, đưa người dùng về màn đăng nhập terminal. Nếu
   lượt trực đã kết thúc, về màn chọn người vào ca. Nếu lượt trực
   vẫn hợp lệ nhưng thiếu quyền, đóng báo cáo và hiện lý do. Lỗi tải
   tạm thời cho thử lại với kỳ đã chọn.

[Hợp đồng doanh thu Thu ngân](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/cashier.md#doanh-thu-ca-thu-ngân--bbn-148).

[Tài liệu đối chiếu](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/api/client/reference/reports.md#doanh-thu-theo-khoảng-ngày-cơ-sở--bfr-136)
