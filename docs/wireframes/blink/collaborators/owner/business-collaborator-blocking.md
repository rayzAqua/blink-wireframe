# Quản lý CTV nguồn và chặn tại quán — BBN-122

> - **Ngày tạo tài liệu:** 16/11/2026 (`4a935e3f`)
> - **Chỉnh sửa tài liệu:** 02/12/2026
> - **Mốc Git trước cập nhật:** 02/12/2026 (`2325de29`)
> - **Trạng thái BE:** Triển khai một phần. Xem phạm vi và ngoại lệ trong nội
>   dung.

**Actor:** Owner hoặc Manager có quyền tại chi nhánh đang thao tác. **Nơi hiển
thị:** Flutter app hoặc React PWA đã đăng nhập, không phải web công khai.
**Thiết kế:**
[design BBN-122](https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/docs/initiatives/collaborator-contract-completion/design.md).
Vice không có quyền mặc định. Không có thao tác hợp tác/ngừng hợp tác/khôi phục
quan hệ hoặc xử lý khiếu nại.

## 1. Danh sách CTV tại quán

Vào từ Quản trị cơ sở → Cộng tác viên. Luôn hiện rõ tên chi nhánh.

Hai danh mục:

- CTV nguồn: những người hiện có quán nguồn tại đây.
- Đã chặn: những người quán đã chặn, kể cả đã mất nguồn hoặc có nguồn ở quán
  khác.

Có tìm biệt danh, phân trang/tải thêm, trạng thái tải/rỗng/Thử lại. Mỗi dòng gồm
ảnh đại diện, biệt danh, nhãn Quán nguồn nếu đúng và Bị chặn nếu có. Không hiển
thị danh tính, CCCD hoặc số tiền.

Không có danh sách mọi CTV của Blink. CTV ngoài nguồn chỉ được mở từ đơn họ đã
đặt tại quán hoặc từ danh mục Đã chặn.

## 2. Chi tiết CTV

Hiện ảnh đại diện, biệt danh, đây có phải quán nguồn hiện tại không, trạng thái
chặn và lý do gần nhất phù hợp.

- Chưa chặn: nút Chặn tại quán nếu có quyền.
- Đang chặn: nút Gỡ chặn nếu có quyền.
- Không đủ quyền: chỉ xem phần được phép, không hiện thao tác giả.
- Không có căn cứ thuộc quán: báo không tìm thấy thông tin, không lộ hồ sơ toàn
  nền tảng.

Không có nút sửa hồ sơ CTV, ngừng hợp tác hoặc thay quán nguồn. Không có thống
kê tiền chờ duyệt/đã trả trong task này.

### Thống kê từ chi tiết CTV

1. Từ chi tiết CTV, chọn **Thống kê** khi có quyền `business:collaborators:read`
   tại cơ sở đang chọn.
2. Chọn ngày bắt đầu và kết thúc rồi tải thống kê cho đúng CTV và cơ sở. Ngày
   bắt đầu phải trước hoặc bằng ngày kết thúc. Khi API báo kỳ sai, giữ giá trị
   đã nhập và báo lỗi ở bộ lọc.
3. Hiện tổng đơn tạo, đơn hoàn tất, đơn đã hủy và phân bố theo trạng thái theo
   phản hồi. Khi API cho hiển thị hoa hồng, hiện phần phòng, phần món và tổng đã
   ghi sổ bằng VND. Dữ liệu bị ẩn theo quyền để trống, còn kết quả hợp lệ bằng 0
   hiển thị là 0.
4. Phân biệt đang tải, kỳ không phát sinh và lỗi tải. Khi đổi CTV, cơ sở hoặc
   kỳ, tải lại theo lựa chọn mới và bỏ qua kết quả của lựa chọn cũ.

[Hợp đồng thống kê CTV][collaborator-summary].

[collaborator-summary]:
  https://github.com/Nexlink-group/nexlink-blink-backend/blob/b686db3134b1f7452e74bf17952cda0fc50e6efc/src/modules/business-collaborators/controllers/business-collaborators.controller.ts

## 3. Chặn CTV

Bấm Chặn tại quán → hộp xác nhận:

- Tên CTV và tên quán.
- Giải thích không thể đặt/thao tác tại quán; nếu đây là quán nguồn thì người đó
  mất nguồn.
- Nêu rõ đơn còn chờ xác nhận sẽ bị hủy; đơn đã xác nhận, đang sử dụng và hoa
  hồng đã phát sinh được giữ.
- Ô Lý do bắt buộc. Khoảng trắng không được coi là lý do.
- Nút Quay lại và Xác nhận chặn.

Đang gửi thì tránh bấm lặp. Thành công → cập nhật chi tiết và danh mục Đã chặn.
Nếu CTV vừa mất nguồn, không giữ dòng như nguồn đang hoạt động.

Nếu có người quản lý khác vừa thay đổi: báo dữ liệu đã thay đổi, tải bản mới để
người dùng xem lại; không tự áp lại quyết định cũ.

## 4. Gỡ chặn

Bấm Gỡ chặn → nhập lý do bắt buộc → xác nhận. Giải thích “Gỡ chặn không khôi
phục quán nguồn hoặc đơn đã hủy”.

Thành công → trạng thái Đã gỡ chặn, không tự hiện CTV trong danh mục nguồn. Nếu
người đó đã chọn nguồn khác, giữ nguyên nguồn khác.

## 5. Từ đơn của CTV ngoài nguồn

Mở đơn tại đúng quán → khu vực người tạo có lối Xem CTV nếu quản lý có quyền.
Chi tiết ghi “Không phải CTV nguồn của quán”. Chặn từ đây áp dụng giống mục 3,
không chuyển người đó thành CTV nguồn.

Không thay trạng thái đơn đang xem chỉ để mở chi tiết. Đơn khách đã xác nhận vẫn
được giữ khi chặn.

## 6. Lý do và lịch sử

Hiện lý do chặn/gỡ chặn cần thiết cho workflow ở đúng quán; không mở màn Admin
Audit cho Owner/Manager. Hệ thống vẫn ghi người thao tác, thời điểm và lý do để
truy vết. Khi lỗi gửi, không hiện thành công và không tự mất nội dung lý do đã
nhập.

Không có màn hoặc nút Khiếu nại trong giai đoạn này.
