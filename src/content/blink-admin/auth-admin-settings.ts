import { action, adminFlow, adminScreen, details, note, reason, table } from './helpers.ts';

const policies = [
  { id: 'AUTH-REGISTER', title: 'Đồng ý điều khoản khi đăng ký', enabled: true,
    readiness: 'Đã có Điều khoản sử dụng và Chính sách quyền riêng tư bắt buộc đang hiệu lực.',
    on: 'Người dùng mới phải chấp thuận văn bản bắt buộc trong danh mục đăng ký.',
    off: 'Đăng ký tiếp tục theo cấu hình đã lưu mà không yêu cầu bước chấp thuận này.' },
  { id: 'AUTH-PHONE', title: 'Bổ sung số điện thoại cho tài khoản mạng xã hội cũ', enabled: false,
    readiness: 'Dịch vụ gửi mã xác minh đã sẵn sàng.',
    on: 'Tài khoản mạng xã hội cũ thiếu số điện thoại phải bổ sung và xác minh số.',
    off: 'Tắt yêu cầu bổ sung số điện thoại theo chính sách này.' },
  { id: 'AUTH-EMAIL', title: 'Đăng ký và đăng nhập email kiểu cũ', enabled: true,
    readiness: 'Luồng email sẵn sàng.',
    on: 'Người dùng được phép đăng ký và đăng nhập qua luồng email kiểu cũ.',
    off: 'Đóng đăng ký và đăng nhập qua luồng email kiểu cũ.' },
  { id: 'AUTH-02', title: 'Xác nhận lại chính sách pháp lý', enabled: false,
    readiness: 'Danh mục xác nhận lại có đủ phiên bản bắt buộc đang hiệu lực.',
    on: 'Tài khoản thiếu chấp thuận phải xác nhận lại trước khi sử dụng nghiệp vụ.',
    off: 'Gỡ yêu cầu xác nhận lại khỏi luồng sử dụng nghiệp vụ.' },
];

const status = (enabled: boolean) => enabled ? 'Bật' : 'Tắt';

function policyScreens(policy: typeof policies[number], enabled = policy.enabled) {
  const detailId = enabled === policy.enabled ? policy.id : `${policy.id}-UPDATED`;
  const confirmId = enabled === policy.enabled && policy.id === 'AUTH-02' ? 'AUTH-03' : `${detailId}-CONFIRM`;
  const resultId = confirmId === 'AUTH-03' ? 'AUTH-04' : `${detailId}-RESULT`;
  const updatedDetailId = enabled === policy.enabled ? `${policy.id}-UPDATED` : policy.id;
  const change = enabled ? policy.off : policy.on;
  return [
    adminScreen({
      id: detailId, title: policy.title, entryPoint: 'Luồng xác thực → Chọn chính sách',
      objective: 'Xem giá trị hiệu lực, điều kiện sẵn sàng và tác động.',
      visibleData: ['Đã lưu', 'Có hiệu lực', 'Sẵn sàng', 'Tác động'],
      blocks: [details(['Đã lưu', status(enabled)], ['Có hiệu lực', status(enabled)], ['Sẵn sàng', policy.readiness]),
        note(policy.on), note(policy.off)],
      actions: [action(`${status(!enabled)} chính sách`, confirmId), action('Về danh sách', 'AUTH-01', 'secondary')],
    }),
    adminScreen({
      id: confirmId, title: 'Xác nhận thay đổi', entryPoint: 'Chi tiết chính sách → Bật hoặc tắt',
      objective: 'Kiểm tra giá trị mới và ghi lý do.',
      visibleData: ['Hiện tại', 'Sau thay đổi', 'Lý do'],
      blocks: [details(['Chính sách', policy.title], ['Hiện tại', status(enabled)], ['Sau thay đổi', status(!enabled)]),
        note(change), reason('Nhập từ 5 đến 500 ký tự.')],
      actions: [{ ...action('Xác nhận thay đổi', resultId), requiresFilled: ['Lý do'] }, action('Hủy', detailId, 'secondary')],
      errorsOrOutcomes: ['Lý do ngoài độ dài cho phép: giữ giá trị cũ và hiển thị lỗi cạnh trường.', 'Chưa đủ điều kiện: giữ giá trị cũ và nêu lý do.', 'Có cập nhật mới: tải lại trước khi thử.', 'Thiếu quyền: hiển thị quyền còn thiếu.'],
    }),
    adminScreen({
      id: resultId, title: 'Đã lưu cấu hình xác thực', entryPoint: 'Xác nhận thay đổi → Thành công',
      objective: 'Kiểm tra giá trị mới đã lưu và đang có hiệu lực.',
      visibleData: ['Chính sách', 'Đã lưu', 'Có hiệu lực'],
      blocks: [note('Đã lưu thay đổi.', 'success'), details(['Chính sách', policy.title], ['Đã lưu', status(!enabled)], ['Có hiệu lực', status(!enabled)])],
      actions: [action('Về chi tiết chính sách', updatedDetailId)],
      auditNote: 'Lưu người thực hiện, giá trị trước/sau và lý do.',
    }),
  ];
}

export const authAdminSettings = adminFlow('auth-admin-settings', 'Cấu hình luồng xác thực', 'authentication',
  'Xem trạng thái hiệu lực và điều chỉnh bốn chính sách xác thực đã được backend hỗ trợ.', [
    adminScreen({
      id: 'AUTH-01', title: 'Luồng xác thực', entryPoint: 'Cấu hình hệ thống → Luồng xác thực',
      objective: 'Phân biệt giá trị đã lưu với trạng thái thực tế và mức sẵn sàng.',
      visibleData: ['Chính sách', 'Đã lưu', 'Có hiệu lực', 'Sẵn sàng', 'Cập nhật gần nhất'],
      blocks: [table(['Chính sách', 'Đã lưu', 'Có hiệu lực', 'Sẵn sàng', 'Cập nhật gần nhất'],
        ...policies.map((policy) => [policy.title, status(policy.enabled), status(policy.enabled), 'Có', 'Thu Hà · 01/12']))],
      actions: [action(policies[0].title, policies[0].id), ...policies.slice(1).map((policy) => action(policy.title, policy.id, 'secondary'))],
      errorsOrOutcomes: ['Nếu cấu hình động bị tắt ở cấp hệ thống, hiển thị banner đang dùng giá trị an toàn mặc định.'],
    }),
    ...policies.flatMap((policy) => [...policyScreens(policy), ...policyScreens(policy, !policy.enabled)]),
  ]);
