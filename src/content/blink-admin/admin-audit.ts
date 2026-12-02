import { action, adminFlow, adminScreen, details, field, note, table } from './helpers.ts';

export const adminAudit = adminFlow('admin-audit', 'Nhật ký kiểm toán', 'automation-and-data-safety',
  'Tra cứu sự kiện toàn nền tảng theo hành động hoặc người thực hiện. Yêu cầu quyền admin:audit:read.', [
    adminScreen({
      id: 'AUD-01', title: 'Nhật ký kiểm toán', entryPoint: 'Quản trị hệ thống → Nhật ký kiểm toán',
      objective: 'Tra cứu sự kiện theo thời gian mới nhất, mỗi trang 30 mục.',
      visibleData: ['Thời gian', 'Người thực hiện', 'Mã hành động', 'Đối tượng'],
      blocks: [
        field('Mã hành động', 'subscription_plan.fallback_set'),
        field('Người thực hiện'),
        table(['Thời gian', 'Người thực hiện', 'Mã hành động', 'Đối tượng'],
          ['02/12/2026 09:18', 'Nguyễn Thu Hà', 'subscription_plan.fallback_set', 'Gói BASIC']),
      ],
      actions: [action('Chi tiết', 'AUD-02'), { ...action('Áp dụng bộ lọc', 'AUD-03', 'secondary'), carryFields: ['Mã hành động', 'Người thực hiện'] }, action('Trang tiếp theo', 'AUD-04', 'secondary'), action('Mô phỏng lỗi tải', 'AUD-05', 'ghost')],
      errorsOrOutcomes: ['Chưa có sự kiện phù hợp.', 'Lỗi tải: thử lại.', 'Thiếu quyền: admin:audit:read.'],
    }),
    adminScreen({
      id: 'AUD-02', title: 'Chi tiết sự kiện', entryPoint: 'Nhật ký kiểm toán → Chi tiết',
      objective: 'Đọc metadata an toàn của một sự kiện.',
      visibleData: ['Thời gian', 'Người thực hiện', 'Mã hành động', 'Giá trị trước và sau'],
      blocks: [details(['Thời gian', '02/12/2026 09:18'], ['Người thực hiện', 'Nguyễn Thu Hà'],
        ['Hành động', 'subscription_plan.fallback_set'], ['Đối tượng', 'Gói BASIC'],
        ['Trước', 'BASIC_2025'], ['Sau', 'BASIC'])],
      actions: [action('Đóng chi tiết', 'AUD-01')],
      errorsOrOutcomes: ['Chỉ đọc. Metadata hiển thị loại bỏ mật khẩu, OTP, token và URL riêng tư.'],
    }),
    adminScreen({
      id: 'AUD-03', title: 'Kết quả lọc nhật ký', entryPoint: 'Nhật ký kiểm toán → Áp dụng bộ lọc',
      objective: 'Kiểm tra bộ lọc đã gửi và đọc kết quả trang đầu.',
      visibleData: ['Mã hành động', 'Người thực hiện', 'Trang'],
      blocks: [{ type: 'keyValue', rows: [
        { label: 'Mã hành động', value: 'subscription_plan.fallback_set', fromField: 'Mã hành động' },
        { label: 'Người thực hiện', value: 'Tất cả', fromField: 'Người thực hiện' },
        { label: 'Trang', value: '1' },
      ] }, table(['Thời gian', 'Mã hành động', 'Đối tượng'], ['02/12/2026 09:18', 'subscription_plan.fallback_set', 'Gói BASIC'])],
      actions: [action('Xem chi tiết', 'AUD-02'), action('Sửa bộ lọc', 'AUD-01', 'secondary')],
    }),
    adminScreen({
      id: 'AUD-04', title: 'Nhật ký kiểm toán · Trang 2', entryPoint: 'Nhật ký kiểm toán → Trang tiếp theo',
      objective: 'Tra cứu sự kiện cũ hơn.', visibleData: ['Thời gian', 'Mã hành động', 'Đối tượng'],
      blocks: [table(['Thời gian', 'Mã hành động', 'Đối tượng'],
        ['30/11/2026 11:05', 'subscription_plan.fallback_set', 'Gói BASIC_2025'])],
      actions: [action('Trang trước', 'AUD-01')],
    }),
    adminScreen({
      id: 'AUD-05', title: 'Chưa tải được nhật ký', entryPoint: 'Nhật ký kiểm toán → Lỗi tải',
      objective: 'Thử tải lại nhật ký.', visibleData: ['Thông báo lỗi'],
      blocks: [note('Chưa tải được nhật ký kiểm toán. Vui lòng thử lại.', 'warning')],
      actions: [action('Thử lại', 'AUD-01')],
    }),
  ]);
