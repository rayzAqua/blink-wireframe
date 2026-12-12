import type { Block, Flow } from '../../domain/types.ts';
import { action, adminScreen, details, note, reason, table } from './helpers.ts';

const identity = details(
  ['Họ tên', 'Nguyễn Minh An'],
  ['Ngày sinh', '15/06/1995'],
  ['Giới tính', 'Nam'],
  ['Số định danh', '•••• •••• 0123'],
  ['Số CMND cũ', 'Chưa cung cấp'],
  ['Ngày cấp', '20/03/2023'],
  ['Nơi thường trú', 'Quận 3, TP. Hồ Chí Minh'],
);

const evidence = (portrait: string): Block => table(
  ['Ảnh trong bản nộp', 'Tình trạng'],
  ['CCCD mặt trước', 'Đã nộp · Còn hạn'],
  ['CCCD mặt sau', 'Đã nộp · Còn hạn'],
  ['Ảnh chân dung', portrait],
);

const decisions = [
  { key: 'APPROVE', label: 'Duyệt hồ sơ', result: 'Đã xác minh', description: 'Cấp tích xanh và xác lập số CCCD của tài khoản.' },
  { key: 'SUPPLEMENT', label: 'Yêu cầu bổ sung', result: 'Cần bổ sung hồ sơ', description: 'Gửi lý do và mục cần chụp lại. Người dùng vẫn sử dụng Blink.' },
  { key: 'AGE', label: 'Vô hiệu hóa do chưa đủ 18 tuổi', result: 'Đã vô hiệu hóa do chưa đủ tuổi', description: 'Người dùng không thể tiếp tục sử dụng Blink và phiên bị kết thúc.' },
  { key: 'MISMATCH', label: 'Khóa vì ảnh không cùng người', result: 'Đã khóa vì ảnh không cùng người', description: 'Khóa tài khoản theo kết quả đối chiếu và kết thúc phiên.' },
] as const;

export const identityReview: Flow = {
  id: 'identity-review',
  title: 'Xét duyệt hồ sơ danh tính',
  role: 'blink-admin',
  summary: 'Đối chiếu bản nộp, ghi nhận quyết định và tra lại bằng chứng theo quyền.',
  actors: ['Blink Admin có quyền xét duyệt', 'Blink Admin có quyền đối chiếu sự cố'],
  environments: ['ADMIN_UI'],
  source: 'docs/wireframes/admin/blink-age-eligibility/reviewer/identity-review.md',
  screens: [
    adminScreen({
      id: 'IDENTITY-QUEUE', title: 'Hàng đợi xét duyệt',
      entryPoint: 'Blink Admin → Hồ sơ danh tính',
      objective: 'Xem hồ sơ, trạng thái và hạn xử lý trước khi mở bản nộp.',
      visibleData: ['Hồ sơ', 'Thời điểm nộp', 'Trạng thái', 'Hạn xử lý'],
      blocks: [table(['Hồ sơ', 'Thời điểm nộp', 'Trạng thái', 'Hạn xử lý'],
        ['Nguyễn Minh An', '10/12/2026 09:15', 'Chờ xét duyệt', '15/12/2026'],
        ['Trần Thu Hà', '09/12/2026 14:00', 'Đã xử lý', 'Đã hoàn tất']),
      ],
      actions: [
        action('Mở hồ sơ', 'IDENTITY-COMPARE'),
        action('Xem hồ sơ đã xử lý', 'IDENTITY-CURRENT', 'secondary'),
        action('Đối chiếu sự cố', 'IDENTITY-INCIDENT', 'secondary'),
      ],
      errorsOrOutcomes: ['Nếu hồ sơ đã xử lý, làm mới hàng đợi và hiện kết quả hiện tại.'],
    }),
    adminScreen({
      id: 'IDENTITY-COMPARE', title: 'Đối chiếu hồ sơ',
      entryPoint: 'Hàng đợi xét duyệt → Mở hồ sơ',
      objective: 'So sánh thông tin trên Blink với cả ba ảnh trong cùng bản nộp.',
      visibleData: ['Họ tên', 'Ngày sinh', 'Giới tính', 'Số định danh', 'CMND cũ', 'Ngày cấp', 'Nơi thường trú', 'Tình trạng từng ảnh'],
      blocks: [
        table(['Thông tin người dùng thấy trên Blink', 'Ảnh đối chiếu cùng bản nộp'],
          ['Họ tên: Nguyễn Minh An · Ngày sinh: 15/06/1995', 'CCCD mặt trước · Đã nộp, còn hạn'],
          ['Giới tính: Nam · Số định danh: •••• •••• 0123', 'CCCD mặt sau · Đã nộp, còn hạn'],
          ['Số CMND cũ: Chưa cung cấp · Ngày cấp: 20/03/2023', 'Ảnh chân dung · Đã nộp, còn hạn'],
          ['Nơi thường trú: Quận 3, TP. Hồ Chí Minh', 'Tất cả ảnh thuộc cùng bản nộp']),
        note('Nếu ảnh thiếu, không rõ hoặc hết hạn, yêu cầu bổ sung và ghi lý do.'),
      ],
      actions: [
        action('Duyệt hồ sơ', 'IDENTITY-CONFIRM-APPROVE'),
        action('Xem trường hợp ảnh cần bổ sung', 'IDENTITY-INCOMPLETE', 'secondary'),
        action('Xem trường hợp chưa đủ tuổi', 'IDENTITY-AGE-EVIDENCE', 'secondary'),
        action('Xem trường hợp ảnh không cùng người', 'IDENTITY-MISMATCH-EVIDENCE', 'secondary'),
        action('Xem trường hợp hồ sơ vừa đổi', 'IDENTITY-STALE', 'secondary'),
        action('Về hàng đợi', 'IDENTITY-QUEUE', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'IDENTITY-INCOMPLETE', title: 'Bằng chứng cần bổ sung',
      entryPoint: 'Đối chiếu hồ sơ → Ảnh thiếu, không rõ hoặc hết hạn',
      objective: 'Yêu cầu bổ sung đúng mục không đủ điều kiện xét duyệt.',
      visibleData: ['Hồ sơ', 'Tình trạng từng ảnh'],
      blocks: [identity, evidence('Không rõ'), note('Cần chụp lại ảnh chân dung.', 'warning')],
      actions: [
        action('Yêu cầu bổ sung', 'IDENTITY-CONFIRM-SUPPLEMENT'),
        action('Về hàng đợi', 'IDENTITY-QUEUE', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'IDENTITY-AGE-EVIDENCE', title: 'Đối chiếu độ tuổi',
      entryPoint: 'Đối chiếu hồ sơ → Không đủ tuổi',
      objective: 'Xác nhận tuổi theo ngày sinh trên giấy tờ.',
      visibleData: ['Ngày sinh trên Blink', 'Ngày sinh đối chiếu từ CCCD', 'Kết quả xác định độ tuổi'],
      blocks: [
        details(['Ngày sinh người dùng thấy trên Blink', '15/06/1995'], ['Ngày sinh đối chiếu từ CCCD', '15/06/2010']),
        evidence('Đã nộp · Còn hạn'),
        note('Kết quả đối chiếu xác định người dùng chưa đủ 18 tuổi.', 'danger'),
      ],
      actions: [
        action('Vô hiệu hóa do chưa đủ 18 tuổi', 'IDENTITY-CONFIRM-AGE', 'danger'),
        action('Về hàng đợi', 'IDENTITY-QUEUE', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'IDENTITY-MISMATCH-EVIDENCE', title: 'Đối chiếu ảnh không cùng người',
      entryPoint: 'Đối chiếu hồ sơ → Ảnh không cùng người',
      objective: 'Kiểm tra kết quả đối chiếu ảnh trước khi quyết định khóa.',
      visibleData: ['Ảnh mặt trước CCCD', 'Ảnh chân dung', 'Kết quả đối chiếu'],
      blocks: [
        evidence('Không cùng người với ảnh trên CCCD'),
        note('Đây là kết quả xác định sai người sau khi đối chiếu, khác với ảnh không đủ rõ.', 'danger'),
      ],
      actions: [
        action('Khóa vì ảnh không cùng người', 'IDENTITY-CONFIRM-MISMATCH', 'danger'),
        action('Về hàng đợi', 'IDENTITY-QUEUE', 'secondary'),
      ],
    }),
    ...decisions.flatMap(decision => {
      const approval = decision.key === 'APPROVE';
      const supplement = decision.key === 'SUPPLEMENT';
      const returnToComparison = approval ? 'IDENTITY-COMPARE'
        : supplement ? 'IDENTITY-INCOMPLETE' : `IDENTITY-${decision.key}-EVIDENCE`;
      return [
        adminScreen({
          id: `IDENTITY-CONFIRM-${decision.key}`, title: decision.label,
          entryPoint: 'Đối chiếu hồ sơ → Chọn quyết định',
          objective: 'Kiểm tra kết quả đối chiếu trước khi xác nhận quyết định.',
          visibleData: ['Hồ sơ', 'Quyết định', 'Tác động', ...(supplement ? ['Lý do và mục cần bổ sung'] : [])],
          blocks: [
            details(['Hồ sơ', 'Nguyễn Minh An'], ['Quyết định', decision.label]),
            note(decision.description, approval || supplement ? 'info' : 'danger'),
            ...(supplement ? [reason('Nêu lý do và mục ảnh cần chụp lại.')] : []),
          ],
          actions: [
            {
              ...action('Xác nhận', `IDENTITY-RESULT-${decision.key}`, approval || supplement ? 'primary' : 'danger'),
              ...(supplement ? { requiresFilled: ['Lý do'], carryFields: ['Lý do'] } : {}),
            },
            ...(approval ? [action('Xem trường hợp số CCCD xung đột', 'IDENTITY-CONFLICT', 'secondary')] : []),
            action('Hủy', returnToComparison, 'secondary'),
          ],
          auditNote: 'Ghi nhận quyết định xét duyệt.',
        }),
        adminScreen({
          id: `IDENTITY-RESULT-${decision.key}`, title: decision.result,
          entryPoint: 'Xác nhận quyết định → Kết quả',
          objective: 'Xem kết quả do hệ thống ghi nhận trước khi quay lại hàng đợi.',
          visibleData: ['Trạng thái mới', 'Tác động'],
          blocks: [
            note(decision.description, approval ? 'success' : 'info'),
            ...(supplement ? [{ type: 'keyValue' as const, rows: [{ label: 'Lý do', value: '', fromField: 'Lý do' }] }] : []),
          ],
          actions: [action('Về hàng đợi', 'IDENTITY-QUEUE')],
        }),
      ];
    }),
    adminScreen({
      id: 'IDENTITY-CONFLICT', title: 'Số CCCD đã được xác minh',
      entryPoint: 'Duyệt hồ sơ → Backend phát hiện xung đột',
      objective: 'Giữ hồ sơ để xử lý số CCCD đã gắn với tài khoản khác.',
      visibleData: ['Thông báo xung đột', 'Trạng thái hồ sơ vẫn chờ xử lý'],
      blocks: [note('Số CCCD đã được xác minh cho tài khoản khác. Hồ sơ vẫn chờ xử lý.', 'danger')],
      actions: [action('Về hàng đợi', 'IDENTITY-QUEUE'), action('Đối chiếu lại', 'IDENTITY-COMPARE', 'secondary')],
    }),
    adminScreen({
      id: 'IDENTITY-STALE', title: 'Hồ sơ đã thay đổi',
      entryPoint: 'Đối chiếu hồ sơ → Phát hiện bản nộp thay đổi',
      objective: 'Tải lại bản nộp mới nhất trước khi ra quyết định.',
      visibleData: ['Thông báo bản nộp đã thay đổi'],
      blocks: [note('Hồ sơ đã thay đổi khi đang mở. Tải lại trước khi ra quyết định.', 'warning')],
      actions: [action('Tải lại hồ sơ', 'IDENTITY-COMPARE'), action('Về hàng đợi', 'IDENTITY-QUEUE', 'secondary')],
    }),
    adminScreen({
      id: 'IDENTITY-CURRENT', title: 'Kết quả hiện tại',
      entryPoint: 'Hàng đợi → Hồ sơ đã được xử lý',
      objective: 'Xem kết quả mới nhất và tránh ra quyết định lần nữa.',
      visibleData: ['Hồ sơ', 'Kết quả hiện tại'],
      blocks: [details(['Hồ sơ', 'Trần Thu Hà'], ['Kết quả hiện tại', 'Đã xác minh'])],
      actions: [action('Làm mới hàng đợi', 'IDENTITY-QUEUE')],
    }),
    adminScreen({
      id: 'IDENTITY-INCIDENT', title: 'Đối chiếu sự cố',
      entryPoint: 'Hồ sơ liên quan → Đối chiếu sự cố, cần quyền tương ứng',
      objective: 'Tra ảnh còn hạn từ đúng hồ sơ trong phạm vi quyền được cấp.',
      visibleData: ['Hồ sơ liên quan', 'Tình trạng bằng chứng', 'Kết quả xét duyệt'],
      blocks: [details(['Hồ sơ liên quan', 'Nguyễn Minh An'], ['Phạm vi', 'Admin có quyền đối chiếu sự cố']),
        evidence('Đã nộp · Còn hạn')],
      actions: [
        action('Mở bằng chứng còn hạn', 'IDENTITY-EVIDENCE'),
        action('Xem trường hợp ảnh hết hạn', 'IDENTITY-EXPIRED', 'secondary'),
        action('Về hàng đợi', 'IDENTITY-QUEUE', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'IDENTITY-EVIDENCE', title: 'Bằng chứng còn hạn',
      entryPoint: 'Đối chiếu sự cố → Mở bằng chứng',
      objective: 'Xem các ảnh thuộc bản nộp liên quan.',
      visibleData: ['CCCD hai mặt', 'Ảnh chân dung', 'Thời hạn ảnh'],
      blocks: [evidence('Đã nộp · Còn hạn'), note('Các ô ảnh là dữ liệu minh họa trong wireframe.')],
      actions: [action('Về sự cố', 'IDENTITY-INCIDENT')],
    }),
    adminScreen({
      id: 'IDENTITY-EXPIRED', title: 'Ảnh đã hết hạn',
      entryPoint: 'Đối chiếu sự cố → Bằng chứng hết hạn',
      objective: 'Thông báo ảnh hết hạn và giữ đường tra cứu kết quả hoặc lịch sử.',
      visibleData: ['Thông báo hết hạn', 'Kết quả hoặc lịch sử trong phạm vi quyền'],
      blocks: [note('Ảnh đã hết hạn. Bạn vẫn có thể tra cứu kết quả hoặc lịch sử trong phạm vi quyền được cấp.', 'warning')],
      actions: [
        action('Xem kết quả và lịch sử', 'IDENTITY-HISTORY'),
        action('Về sự cố', 'IDENTITY-INCIDENT', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'IDENTITY-HISTORY', title: 'Kết quả và lịch sử xét duyệt',
      entryPoint: 'Đối chiếu sự cố → Kết quả và lịch sử',
      objective: 'Tra quyết định đã ghi nhận khi Admin có quyền xem.',
      visibleData: ['Kết quả', 'Lịch sử quyết định'],
      blocks: [table(['Thời điểm', 'Quyết định'], ['10/12/2026 10:30', 'Đã xác minh'])],
      actions: [action('Về sự cố', 'IDENTITY-INCIDENT')],
    }),
  ],
};
