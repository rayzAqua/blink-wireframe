# Backend wireframe coverage implementation plan

**Goal** — Make the current backend handoffs browsable as interactive wireframes.
**Source** — Backend dev at `c9519102`, mirrored in [docs/wireframes](../../wireframes/README.md).
**Architecture** — Each screen handoff maps to typed catalog data and reusable `Block` layouts. Keep the viewer in React and use the existing design tokens and components.

## Phạm vi và tiêu chí

- Đi theo tài liệu màn hình trong Blink, Admin và Cashier. Mục lục dùng để tra cứu. Tài liệu chỉ mô tả hành vi dùng chung được áp dụng vào màn hình liên quan.
- Dùng dữ liệu minh họa và tiếng Việt theo vai trò. Phản ánh hiện trạng backend và ghi rõ các phần dự kiến. Giữ ID hiện hành nếu còn phù hợp và làm rõ chuyển tiếp từ link công khai.
- Mỗi luồng có đường dẫn tài liệu, điểm vào, thao tác chính, đích điều hướng và trạng thái lỗi hoặc giới hạn có trong đặc tả.
- Các agent sở hữu file nội dung riêng. Điều phối viên nối catalog, vai trò và kiểm chứng. Giữ các thay đổi tài liệu đang có trong workspace.

## Công việc

- [x] **Admin** — Đọc toàn bộ handoff Admin, bổ sung luồng thiếu và dựng layout cho luồng hiện có. Sở hữu `src/content/blink-admin/`.
- [x] **Vận hành** — Dựng booking, vận hành phòng, hoạt động nhân sự, báo cáo nhân sự, món và Cashier. Sở hữu file mới thuộc các nhóm này. Bàn giao danh sách màn dùng chung.
- [x] **Tài khoản và CTV** — Dựng xác thực, hồ sơ cá nhân, CTV, thông báo và hoa hồng cá nhân. Sở hữu file mới thuộc các nhóm này.
- [x] **Owner và tích hợp** — Đối chiếu luồng Owner hiện có, dựng phần mới cho cơ sở, gói, quyền, nhân sự, báo cáo và hoa hồng. Cập nhật catalog và sidebar với role phù hợp.
- [x] **Kiểm chứng** — Đối chiếu các nguồn vào catalog, kiểm tra đường dẫn hành động và trạng thái, chạy `npm run check:content`, `npm run lint`, `npm run build`, và mở các luồng đại diện trên trình duyệt.

## Kết quả triển khai

- Ba agent phụ trách Admin, Vận hành và Tài khoản/CTV. Điều phối viên dựng và rà soát phần Owner, tích hợp catalog và kiểm thử.
- Tất cả 71 tài liệu màn hình có luồng tương ứng. Catalog dùng layout cho toàn bộ màn hình. Các mục lục tiếp tục dùng để tra cứu.
- Màn hình mô phỏng từng trạng thái bằng dữ liệu mẫu. Các điều kiện chấp thuận và điều hướng được kiểm tra trong trình xem. Dữ liệu nhập và thao tác ghi được mô phỏng tại chỗ.
- Rà soát tích hợp đã dẫn đến các chỉnh sửa cho hóa đơn, điều hướng CTV, xác nhận điều khoản, ô mật khẩu và focus của hộp thoại.
