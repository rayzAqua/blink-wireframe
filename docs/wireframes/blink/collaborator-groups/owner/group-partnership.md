# Cơ sở quản lý hợp tác với Nhóm CTV (C3)

[← Mục lục Nhóm CTV](../README.md)

**Người dùng và nơi hiển thị** · Chủ cơ sở, Quản lý · FLUTTER APP, REACT PWA.

1. Từ khu vực quản lý CTV của cơ sở đang chọn, mở danh sách nhóm hợp tác. Mỗi
   dòng hiển thị tên và ảnh nhóm, biệt danh trưởng nhóm, thời điểm bắt đầu hợp
   tác. Danh sách trống hiển thị rằng cơ sở chưa có nhóm hợp tác.
2. Người có quyền chọn **Kết thúc hợp tác** trên dòng tương ứng. Hộp xác nhận
   nêu tên nhóm và việc kết thúc áp dụng ngay cho các đơn tạo sau đó. Người dùng
   có thể hủy để quay về danh sách.
3. Khi thành công, làm mới danh sách. Đơn đã gắn nhóm vẫn hiển thị theo phạm vi
   lịch sử hiện có.

Nếu thiếu quyền, hiển thị trạng thái phù hợp và chặn thao tác. Nếu hợp tác đã
kết thúc từ phía trưởng nhóm, làm mới danh sách để phản ánh trạng thái hiện tại.
