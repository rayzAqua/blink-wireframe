import type { Block, Flow } from '../../domain/types.ts';
import { action, adminScreen, details, field, note, reason, select, table } from './helpers.ts';

const features = ['Tạo tài khoản', 'Đặt phòng trước', 'Gửi/nhận phiếu mời', 'Nhóm CTV', 'Mời quanh đây'];

const systemSettings = (): Block[] => [
  details(['Tổng hệ thống', 'Tắt']),
  table(['Chức năng', 'Toàn hệ thống', 'Nhóm thử'],
    ...features.map((feature, index) => [feature, index === 1 || index === 2 ? 'Bật' : 'Tắt',
      index === 1 || index === 2 || index === 3 ? 'Bật' : 'Tắt'])),
];

const businessSettings = (protectedBusiness = false): Block[] => [
  details(['Cơ sở', protectedBusiness ? 'Karaoke Hoàng Gia' : 'Karaoke Ánh Dương'],
    ['Tổng cơ sở', 'Tắt'], ['Khóa bảo vệ', protectedBusiness ? 'Bật · Được bảo vệ' : 'Tắt']),
  table(['Chức năng', 'Tại cơ sở'],
    ...features.map((feature, index) => [feature, index === 1 ? 'Bật' : 'Tắt'])),
  ...(protectedBusiness ? [note('Cơ sở được bảo vệ. Các công tắc thường bị bỏ qua với tài khoản ngoài nhóm thử.')] : []),
  note('Nhóm CTV tại cơ sở chỉ áp dụng cho hợp tác nhóm–cơ sở. Thao tác tạo hoặc vào nhóm xét cấu hình tổng và chức năng toàn hệ thống hoặc cấu hình nhóm thử phù hợp với tài khoản.'),
];

const draftSummary = (labels: string[]): Block => ({
  type: 'keyValue',
  rows: labels.map(label => ({ label, value: '', fromField: label })),
});

const registrations = [
  { code: 'FEATURE', title: 'Thay đổi công tắc chức năng',
    fields: [select('Chức năng', ...features), select('Phạm vi', 'Toàn hệ thống', 'Nhóm thử'), select('Cấu hình mới', 'Bật', 'Tắt')],
    labels: ['Chức năng', 'Phạm vi', 'Cấu hình mới'], back: 'CFEATURE-OVERVIEW' },
  { code: 'BUSINESS', title: 'Thay đổi công tắc tại cơ sở',
    fields: [select('Cơ sở', 'Karaoke Ánh Dương', 'Karaoke Hoàng Gia'), select('Công tắc', 'Tổng cơ sở', 'Khóa bảo vệ', ...features), select('Cấu hình mới', 'Bật', 'Tắt')],
    labels: ['Cơ sở', 'Công tắc', 'Cấu hình mới'], back: 'CFEATURE-BUSINESS' },
  { code: 'BULK', title: 'Áp dụng thay đổi cho nhiều cơ sở',
    fields: [select('Công tắc', 'Tổng cơ sở', 'Khóa bảo vệ', ...features), select('Cấu hình mới', 'Bật', 'Tắt')],
    labels: ['Công tắc', 'Cấu hình mới'], back: 'CFEATURE-BUSINESS' },
  { code: 'TRIAL', title: 'Đổi thành viên nhóm thử',
    fields: [select('Tài khoản thử nghiệm', 'Nguyễn Thị Hà', 'Trần Minh An'), select('Thao tác', 'Xóa khỏi nhóm thử')],
    labels: ['Tài khoản thử nghiệm', 'Thao tác'], back: 'CFEATURE-TRIAL' },
  { code: 'ADD', title: 'Chọn tài khoản thử nghiệm',
    fields: [select('Tài khoản thử nghiệm', 'Lê Mai Linh', 'Phạm Thu An'), select('Thao tác', 'Thêm vào nhóm thử')],
    labels: ['Tài khoản thử nghiệm', 'Thao tác'], back: 'CFEATURE-TRIAL-AVAILABLE' },
] as const;

const overview = 'CFEATURE-OVERVIEW';

export const c1FeatureSwitch: Flow = {
  id: 'c1-feature-switch',
  title: 'Công tắc Mở cho khách (C1)',
  role: 'blink-admin',
  summary: 'Xem và quản lý khả dụng của năm chức năng theo toàn hệ thống, cơ sở và nhóm thử.',
  actors: ['Blink Admin có quyền xem hoặc cập nhật công tắc C1'],
  environments: ['ADMIN_UI'],
  source: 'docs/wireframes/admin/c1-feature-switch/README.md',
  screens: [
    adminScreen({
      id: overview, title: 'Công tắc C1',
      entryPoint: 'Blink Admin → Công tắc C1',
      objective: 'Xem cấu hình hiện hành ở các phạm vi toàn hệ thống, nhóm thử và cơ sở.',
      visibleData: ['Tổng hệ thống', '5 công tắc toàn hệ thống', '5 công tắc nhóm thử', 'Cấu hình cơ sở', 'Số tài khoản thử nghiệm'],
      blocks: [
        note('Trạng thái công tắc bên dưới là dữ liệu minh họa.'),
        ...systemSettings(),
        { type: 'heading', text: 'Cơ sở' },
        ...businessSettings(),
        details(['Tài khoản thử nghiệm', '12 / 12']),
      ],
      actions: [
        action('Bật tổng hệ thống', 'CFEATURE-CONFIRM-TOTAL'),
        action('Đổi công tắc chức năng', 'CFEATURE-EDIT-FEATURE', 'secondary'),
        action('Chọn cơ sở', 'CFEATURE-BUSINESS', 'secondary'),
        action('Chọn tài khoản thử nghiệm', 'CFEATURE-TRIAL', 'secondary'),
        action('Xem với quyền chỉ đọc', 'CFEATURE-READ', 'secondary'),
        action('Mở nhật ký quản trị', 'admin-audit/AUD-01', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'CFEATURE-CONFIRM-TOTAL', title: 'Bật công tắc tổng hệ thống',
      entryPoint: 'Công tắc C1 → Bật tổng hệ thống',
      objective: 'Giải thích tác động và yêu cầu lý do trước khi lưu.',
      visibleData: ['Tổng hệ thống · Tắt → Bật', 'Tổng cơ sở hiện có', 'Lý do thay đổi'],
      blocks: [note('Công tắc tổng của các cơ sở hiện có sẽ được bật. Các lựa chọn từng chức năng giữ nguyên.'), reason()],
      actions: [
        { ...action('Xác nhận', 'CFEATURE-TOTAL-SAVED'), requiresFilled: ['Lý do'] },
        action('Hủy', overview, 'secondary'),
        { ...action('Xem khi lưu bị từ chối', 'CFEATURE-REJECTED', 'secondary'), requiresFilled: ['Lý do'] },
      ],
      auditNote: 'Lưu quyết định vào nhật ký quản trị hiện có.',
    }),
    adminScreen({
      id: 'CFEATURE-TOTAL-SAVED', title: 'Đã cập nhật tổng hệ thống',
      entryPoint: 'Bật tổng hệ thống → Xác nhận',
      objective: 'Hiện cấu hình cuối cùng do Backend xác nhận.',
      visibleData: ['Tổng hệ thống đã bật', 'Tổng cơ sở hiện có đã bật', 'Cấu hình riêng từng chức năng giữ nguyên'],
      blocks: [
        note('Đã bật tổng hệ thống và tổng của các cơ sở hiện có.', 'success'),
        details(['Tổng hệ thống', 'Bật'], ['Chức năng riêng', 'Giữ nguyên cấu hình']),
      ],
      actions: [
        action('Về cấu hình', overview),
        action('Mở nhật ký quản trị', 'admin-audit/AUD-01', 'secondary'),
      ],
    }),
    adminScreen({
      id: 'CFEATURE-BUSINESS', title: 'Chọn cơ sở để cấu hình',
      entryPoint: 'Công tắc C1 → Cơ sở',
      objective: 'Tra cứu một cơ sở hoặc chọn nhiều cơ sở để áp dụng cùng thay đổi.',
      visibleData: ['Tên cơ sở', 'Trạng thái bảo vệ', 'Cấu hình theo cơ sở đã chọn'],
      blocks: [
        field('Tìm theo tên cơ sở'),
        { type: 'listGroup', rows: [
          { title: 'Karaoke Ánh Dương', description: 'Cơ sở thường', goto: 'CFEATURE-BUSINESS-STANDARD' },
          { title: 'Karaoke Hoàng Gia', badge: 'Được bảo vệ', goto: 'CFEATURE-BUSINESS-PROTECTED' },
        ] },
        { type: 'field', kind: 'checkbox', label: 'Chọn Karaoke Ánh Dương' },
        { type: 'field', kind: 'checkbox', label: 'Chọn Karaoke Hoàng Gia' },
      ],
      actions: [
        { ...action('Áp dụng cho hai cơ sở đã chọn', 'CFEATURE-EDIT-BULK'), requiresChecked: ['Chọn Karaoke Ánh Dương', 'Chọn Karaoke Hoàng Gia'] },
        action('Về công tắc C1', overview, 'secondary'),
      ],
    }),
    ...[false, true].map(protectedBusiness => adminScreen({
      id: protectedBusiness ? 'CFEATURE-BUSINESS-PROTECTED' : 'CFEATURE-BUSINESS-STANDARD',
      title: protectedBusiness ? 'Karaoke Hoàng Gia' : 'Karaoke Ánh Dương',
      entryPoint: 'Công tắc C1 → Chọn cơ sở',
      objective: 'Xem các công tắc đang áp dụng cho cơ sở được chọn.',
      visibleData: ['Tổng cơ sở', 'Khóa bảo vệ', 'Chức năng theo cơ sở'],
      blocks: businessSettings(protectedBusiness),
      actions: [action('Đổi công tắc', 'CFEATURE-EDIT-BUSINESS'), action('Chọn cơ sở khác', 'CFEATURE-BUSINESS', 'secondary')],
    })),
    adminScreen({
      id: 'CFEATURE-TRIAL', title: 'Tài khoản thử nghiệm',
      entryPoint: 'Công tắc C1 → Chọn tài khoản thử nghiệm',
      objective: 'Xem số tài khoản trong nhóm và giới hạn.',
      visibleData: ['12 / 12 tài khoản', 'Danh sách thành viên thử nghiệm'],
      blocks: [
        details(['Đã chọn', '12 / 12 tài khoản']),
        note('Nhóm đã đạt giới hạn 12 tài khoản. Xóa tài khoản khỏi nhóm trước khi thêm tài khoản mới.', 'warning'),
        table(['Tài khoản', 'Tư cách'], ['Nguyễn Thị Hà', 'Nhóm thử'], ['Trần Minh An', 'Nhóm thử']),
      ],
      actions: [
        action('Xóa tài khoản khỏi nhóm thử', 'CFEATURE-EDIT-TRIAL'),
        action('Xem trường hợp còn chỗ', 'CFEATURE-TRIAL-AVAILABLE', 'secondary'),
        action('Về công tắc C1', overview, 'secondary'),
      ],
    }),
    adminScreen({
      id: 'CFEATURE-TRIAL-AVAILABLE', title: 'Nhóm thử còn chỗ',
      entryPoint: 'Tài khoản thử nghiệm → Còn chỗ',
      objective: 'Cho phép chọn tài khoản mới khi chưa đạt giới hạn 12.',
      visibleData: ['11 / 12 tài khoản'],
      blocks: [details(['Đã chọn', '11 / 12 tài khoản']), note('Còn 1 chỗ trong nhóm thử.')],
      actions: [action('Chọn tài khoản', 'CFEATURE-EDIT-ADD'), action('Về công tắc C1', overview, 'secondary')],
    }),
    ...registrations.flatMap(edit => [
      adminScreen({
        id: `CFEATURE-EDIT-${edit.code}`, title: edit.title,
        entryPoint: 'Công tắc C1 → Thay đổi cấu hình',
        objective: 'Chọn thay đổi để xem lại trước khi lưu.',
        visibleData: [...edit.labels],
        blocks: [
          ...(edit.code === 'BULK' ? [details(['Cơ sở đã chọn', 'Karaoke Ánh Dương, Karaoke Hoàng Gia'])] : []),
          ...edit.fields,
        ],
        actions: [
          { ...action('Tiếp tục', `CFEATURE-CONFIRM-${edit.code}`), carryFields: [...edit.labels] },
          action('Hủy', edit.back, 'secondary'),
        ],
      }),
      adminScreen({
        id: `CFEATURE-CONFIRM-${edit.code}`, title: 'Xác nhận thay đổi',
        entryPoint: 'Thay đổi cấu hình → Tiếp tục',
        objective: 'Xem đối tượng áp dụng, cấu hình mới và nhập lý do.',
        visibleData: [...edit.labels, 'Lý do thay đổi'],
        blocks: [
          ...(edit.code === 'BULK' ? [details(['Cơ sở đã chọn', 'Karaoke Ánh Dương, Karaoke Hoàng Gia'])] : []),
          draftSummary([...edit.labels]),
          reason(),
        ],
        actions: [
          { ...action('Xác nhận', `CFEATURE-SAVED-${edit.code}`), requiresFilled: ['Lý do'], carryFields: [...edit.labels] },
          action('Hủy', edit.back, 'secondary'),
          { ...action('Xem khi lưu bị từ chối', 'CFEATURE-REJECTED', 'secondary'), requiresFilled: ['Lý do'] },
        ],
        auditNote: 'Lưu thay đổi và lý do vào luồng nhật ký quản trị hiện có.',
      }),
      adminScreen({
        id: `CFEATURE-SAVED-${edit.code}`, title: 'Đã lưu cấu hình C1',
        entryPoint: 'Xác nhận thay đổi → Backend báo thành công',
        objective: 'Hiện cấu hình cuối cùng và liên kết nhật ký.',
        visibleData: ['Kết quả lưu', ...edit.labels],
        blocks: [
          note('Đã cập nhật cấu hình.', 'success'),
          ...(edit.code === 'TRIAL' ? [details(['Đã chọn', '11 / 12 tài khoản'])] : []),
          ...(edit.code === 'ADD' ? [details(['Đã chọn', '12 / 12 tài khoản'])] : []),
          draftSummary([...edit.labels]),
        ],
        actions: [action('Về công tắc C1', overview), action('Mở nhật ký quản trị', 'admin-audit/AUD-01', 'secondary')],
      }),
    ]),
    adminScreen({
      id: 'CFEATURE-REJECTED', title: 'Không thể lưu thay đổi',
      entryPoint: 'Xác nhận thay đổi → API từ chối',
      objective: 'Thông báo thất bại và giữ cấu hình đã lưu.',
      visibleData: ['Lỗi lưu', 'Cấu hình đã được xác nhận gần nhất'],
      blocks: [note('Không thể lưu thay đổi. Cấu hình đã được Backend xác nhận gần nhất vẫn được giữ.', 'danger')],
      actions: [action('Tải lại cấu hình', overview)],
    }),
    adminScreen({
      id: 'CFEATURE-READ', title: 'Công tắc C1 · Chỉ xem',
      entryPoint: 'Blink Admin có quyền xem, thiếu quyền cập nhật',
      objective: 'Xem trạng thái theo quyền được cấp.',
      visibleData: ['Tổng hệ thống', 'Các công tắc chức năng', 'Cấu hình cơ sở', 'Số tài khoản nhóm thử'],
      blocks: [
        note('Bạn có quyền xem cấu hình C1. Các thao tác thay đổi cần quyền cập nhật.'),
        ...systemSettings(),
        ...businessSettings(),
        details(['Tài khoản thử nghiệm', '12 / 12']),
      ],
      actions: [action('Tải lại cấu hình', 'CFEATURE-READ')],
    }),
  ],
};
