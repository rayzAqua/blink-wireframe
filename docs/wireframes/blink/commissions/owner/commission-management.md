# Cấu hình và đối soát hoa hồng cơ sở

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Trạng thái BE:** BE đã có cấu hình và báo cáo phải trả, gồm hoa hồng CTV
>   từ BBN-153.

[← Mục lục](../README.md)

**Điểm vào.** Quản lý cơ sở → Hoa hồng. Chỉ hiện thao tác có quyền tại cơ sở
đang chọn.

## Cấu hình

1. Hiện các phần mặc định cơ sở, tỷ lệ CTV, tỷ lệ Owner và tỷ lệ từng nhân
   sự theo quyền. Chọn nhân sự trong phạm vi cấp quyền.
2. Nhập đủ tỷ lệ phòng và món, từ 0 đến 100%, tối đa hai chữ số thập phân.
   Ghi rõ tỷ lệ áp dụng cho đơn tạo sau khi lưu.
3. Với tỷ lệ riêng, phân biệt “Dùng mặc định” và “Đã cấu hình”. Lưu 0% vẫn
   là cấu hình riêng. Bỏ cấu hình riêng yêu cầu xác nhận rồi tải lại mức
   áp dụng.

## Khoản cơ sở phải trả

1. Chọn khoảng ngày kết bill. Hiện người hưởng, hoa hồng phòng, hoa hồng
   món và tổng theo dữ liệu API, gồm các khoản CTV thuộc bên trả cơ sở.
2. Hiện trạng thái tải, không có khoản trong kỳ và lỗi tải riêng biệt.
   Khi thiếu tên người hưởng, giữ dòng số tiền và hiện tên dự phòng.

Khoản hiển thị là số đã ghi sổ. Các thao tác chi trả, bảng kê tháng và rút
tiền đang chờ nghiệp vụ tương ứng.

## Tài liệu đối chiếu

- [Nghiệp vụ](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/product/business-rules/commissions/README.md)
- [Hợp đồng API](https://github.com/Nexlink-group/nexlink-blink-backend/blob/d6120b837a9bdc223558163381ff99cc6462dc7c/docs/api/client/reference/bills.md)
