import type { Block, ButtonSpec, Flow, Screen, SectionId } from '../../domain/types.ts';
import { bar, buttons } from '../helpers.ts';

const owner = 'Chủ cơ sở hoặc quản lý có quyền';
const branch = 'Nhà hàng An Phú';

function screen(
  id: string, title: string, entryPoint: string, objective: string,
  visibleData: string[], layout: Block[], primary: ButtonSpec,
  secondary: ButtonSpec[] = [], environment: Screen['environment'] = 'FLUTTER_APP',
  actor = owner,
): Screen {
  return {
    id, title, environment, actor, entryPoint, objective, visibleData,
    primaryAction: primary.label,
    secondaryActions: secondary.map(action => action.label),
    nextScreen: primary.goto,
    layout: [bar(title, true), ...layout, buttons(primary, ...secondary)],
  };
}

const action = (label: string, goto?: string): ButtonSpec => ({ label, goto });
const back = (goto: string): ButtonSpec => ({ label: 'Quay lại', variant: 'secondary', goto });
const field = (label: string, value?: string, helper?: string): Block => ({ type: 'field', kind: 'input', label, value, helper });
const note = (text: string): Block => ({ type: 'text', text, muted: true });
const alert = (text: string, variant: 'info' | 'warning' | 'danger' | 'success' = 'info'): Block => ({ type: 'alert', text, variant });
const values = (...entries: [string, string][]): Block => ({
  type: 'keyValue', rows: entries.map(([label, value]) => ({ label, value })),
});
const menu = (...entries: [string, string][]): Block => ({
  type: 'listGroup', rows: entries.map(([title, goto]) => ({ title, goto, chevron: true })),
});

const businessStatus = 'Trạng thái vận hành';
const statusChoice = 'Trạng thái áp dụng';
const profileFields = [businessStatus, 'Giờ mở cửa'];
const businessStatusChanges = [
  { choice: 'Tạm dừng', status: 'Đã tạm dừng', target: 'BIZ-14' },
  { choice: 'Ngừng hoạt động', status: 'Đã ngừng hoạt động', target: 'BIZ-15' },
  { choice: 'Bật lại', status: 'Đang hoạt động', target: 'BIZ-16' },
] as const;
const dateRange = ['Từ ngày', 'Đến ngày'];

function ownerFlow(id: string, section: SectionId, path: string, summary: string, screens: Screen[]): Flow {
  return {
    id, section, role: 'karaoke-owner', title: screens[0].title, summary,
    actors: [...new Set(screens.map(item => item.actor))],
    environments: [...new Set(screens.map(item => item.environment))],
    source: `docs/wireframes/${path}.md`, screens,
  };
}

export const ownerBackendFlows: Flow[] = [
  ownerFlow('business-settings', 'setup', 'blink/businesses-and-branches/owner/business-settings',
    'Quản lý thông tin, giờ hoạt động và tài khoản ngân hàng theo cơ sở.', [
    screen('BIZ-01', 'Hồ sơ và giờ hoạt động', 'Cài đặt cơ sở', 'Xem thông tin của cơ sở đang chọn',
      ['Tên, địa chỉ, hotline, ảnh và trạng thái vận hành', 'Trạng thái hậu kiểm Blink'], [
      { type: 'hero', title: branch, cover: true, lines: ['12 Nguyễn Huệ, TP.HCM', '0901 234 567'] },
      { type: 'keyValue', rows: [
        { label: 'Trạng thái vận hành', value: 'Đang hoạt động', fromField: businessStatus },
        { label: 'Hậu kiểm Blink', value: 'Đã duyệt' },
        { label: 'Giờ mở cửa', value: '08:00', fromField: 'Giờ mở cửa' },
      ] },
      note('Ngày hoạt động kết thúc vào cùng giờ ngày hôm sau.'),
      menu(['Tài khoản ngân hàng', 'BIZ-05']),
    ], { label: 'Sửa hồ sơ', goto: 'BIZ-02', carryFields: profileFields }, [
      { label: 'Giờ hoạt động', goto: 'BIZ-03', carryFields: profileFields },
      { label: 'Đổi trạng thái hoạt động', goto: 'BIZ-04', carryFields: profileFields },
      { label: 'Cơ sở không cấp quyền đổi trạng thái', goto: 'BIZ-18', carryFields: profileFields },
    ]),
    screen('BIZ-02', 'Sửa hồ sơ cơ sở', 'Hồ sơ và giờ hoạt động', 'Cập nhật hồ sơ công khai',
      ['Tên, địa chỉ, hotline và ảnh'], [
      field('Tên cơ sở', branch), field('Địa chỉ', '12 Nguyễn Huệ, TP.HCM'),
      field('Hotline', '0901 234 567', 'Nếu hotline trùng, hãy nhập một số khác.'),
      note('Ảnh mới hiển thị sau khi xử lý xong.'),
      menu(['Thay ảnh cơ sở', 'BIZ-10']),
    ], { label: 'Lưu hồ sơ', goto: 'BIZ-01', carryFields: profileFields }, [{ ...back('BIZ-01'), carryFields: profileFields }, action('Xem trạng thái cơ sở bị giới hạn', 'BIZ-09')]),
    screen('BIZ-03', 'Giờ hoạt động', 'Hồ sơ và giờ hoạt động', 'Xem tác động trước khi lưu giờ mới',
      ['Giờ mở cửa và giờ kết thúc ngày vận hành'], [
      field('Giờ mở cửa', '09:00'), values(['Kết thúc ngày hoạt động', '09:00 hôm sau']),
      alert('Đổi giờ mở cửa sẽ dịch bảng giá của cơ sở đặt phòng.', 'warning'),
      menu(['Ngày hoạt động đã phát sinh đơn', 'BIZ-13']),
    ], { label: 'Lưu và xem giờ mới', goto: 'BIZ-17', requiresFilled: ['Giờ mở cửa'], carryFields: profileFields }, [{ ...back('BIZ-01'), carryFields: profileFields }]),
    screen('BIZ-04', 'Đổi trạng thái hoạt động', 'Hồ sơ và giờ hoạt động', 'Xác nhận trạng thái sẽ áp dụng',
      ['Cơ sở, trạng thái sẽ áp dụng và hậu kiểm'], [
      values(['Cơ sở', branch], ['Hậu kiểm Blink', 'Đã duyệt']),
      { type: 'keyValue', rows: [{ label: 'Trạng thái hiện tại', value: 'Đang hoạt động', fromField: businessStatus }] },
      { type: 'field', kind: 'select', label: statusChoice, value: 'Chọn trạng thái', options: ['Chọn trạng thái', ...businessStatusChanges.map(change => change.status)], disabledOptions: ['Chọn trạng thái'] },
      alert('Thao tác áp dụng cho cơ sở đang chọn.', 'warning'),
    ], {
      label: 'Xác nhận tạm dừng', goto: 'BIZ-14', requiresSelection: { field: statusChoice, value: 'Đã tạm dừng' }, carryFields: ['Giờ mở cửa'],
    }, [
      { label: 'Xác nhận ngừng hoạt động', variant: 'danger', goto: 'BIZ-15', requiresSelection: { field: statusChoice, value: 'Đã ngừng hoạt động' }, carryFields: ['Giờ mở cửa'] },
      { label: 'Xác nhận bật lại', goto: 'BIZ-16', requiresSelection: { field: statusChoice, value: 'Đang hoạt động' }, carryFields: ['Giờ mở cửa'] },
      { ...back('BIZ-01'), carryFields: profileFields },
    ]),
    screen('BIZ-05', 'Tài khoản ngân hàng cơ sở', 'Hồ sơ và giờ hoạt động', 'Quản lý tài khoản nhận tiền',
      ['Tài khoản đang hoạt động, mặc định và đã vô hiệu hóa'], [
      { type: 'listGroup', rows: [
        { title: 'Vietcombank •••• 2034', badge: 'Mặc định', description: 'Đang hoạt động', goto: 'BIZ-06', chevron: true },
        { title: 'ACB •••• 1580', description: 'Đang hoạt động', goto: 'BIZ-11', chevron: true },
      ] },
    ], action('Thêm tài khoản', 'BIZ-07'), [back('BIZ-01')]),
    screen('BIZ-06', 'Sửa tài khoản ngân hàng', 'Danh sách tài khoản ngân hàng', 'Chỉnh sửa tài khoản cơ sở',
      ['Ngân hàng, số tài khoản và chủ tài khoản'], [
      field('Ngân hàng', 'Vietcombank'), field('Số tài khoản', '•••• 2034'), field('Chủ tài khoản', branch),
      menu(['Vô hiệu hóa tài khoản', 'BIZ-08']),
    ], action('Lưu thay đổi', 'BIZ-05'), [back('BIZ-05')]),
    screen('BIZ-07', 'Thêm tài khoản ngân hàng', 'Danh sách tài khoản ngân hàng', 'Thêm tài khoản nhận tiền cho cơ sở',
      ['Ngân hàng, số tài khoản, chủ tài khoản và tùy chọn mặc định'], [
      field('Ngân hàng'), field('Số tài khoản'), field('Chủ tài khoản'),
      { type: 'field', kind: 'checkbox', label: 'Đặt làm mặc định' },
    ], action('Lưu tài khoản', 'BIZ-05'), [back('BIZ-05')]),
    screen('BIZ-08', 'Vô hiệu hóa tài khoản', 'Sửa tài khoản ngân hàng', 'Xác nhận ngừng dùng tài khoản',
      ['Tài khoản và dấu mặc định'], [alert('Vietcombank •••• 2034 sẽ bị vô hiệu hóa và được gỡ dấu mặc định.', 'warning')],
    { label: 'Xác nhận vô hiệu hóa', variant: 'danger', goto: 'BIZ-05' }, [back('BIZ-06')]),
    screen('BIZ-09', 'Cơ sở đang bị giới hạn', 'Cập nhật thông tin cơ sở', 'Giữ chế độ chỉ xem khi không được sửa',
      ['Thông tin hiện hành và lý do giới hạn'], [alert('Cơ sở đang bị giới hạn. Bạn có thể xem thông tin hiện tại.', 'warning')],
    back('BIZ-01')),
    screen('BIZ-10', 'Cập nhật ảnh cơ sở', 'Sửa hồ sơ cơ sở', 'Xem tiến độ xử lý ảnh mới',
      ['Ảnh đang dùng và trạng thái ảnh mới'], [
      values(['Ảnh mới', 'Đang xử lý'], ['Ảnh đang hiển thị', 'Ảnh hiện tại của cơ sở']),
      note('Ảnh hiện tại vẫn hiển thị trong khi hệ thống xử lý ảnh mới.'),
    ], action('Xem lại hồ sơ', 'BIZ-02')),
    screen('BIZ-11', 'Tài khoản ngân hàng đang hoạt động', 'Tài khoản ngân hàng cơ sở', 'Xem lựa chọn mặc định',
      ['Ngân hàng, tài khoản và trạng thái'], [
      values(['Ngân hàng', 'ACB'], ['Số tài khoản', '•••• 1580'], ['Trạng thái', 'Đang hoạt động']),
    ], action('Đặt làm mặc định', 'BIZ-12'), [back('BIZ-05')]),
    screen('BIZ-12', 'Đã đổi tài khoản mặc định', 'Đặt làm mặc định', 'Hiển thị tài khoản sau khi cập nhật',
      ['Tài khoản đang hoạt động và dấu mặc định'], [
      alert('Đã đặt ACB •••• 1580 làm tài khoản mặc định.', 'success'),
      values(['ACB •••• 1580', 'Mặc định'], ['Vietcombank •••• 2034', 'Đang hoạt động']),
    ], back('BIZ-01')),
    screen('BIZ-13', 'Chưa thể đổi giờ hoạt động', 'Giờ hoạt động', 'Giải thích vì sao ngày hiện tại bị khóa',
      ['Giờ mở cửa hiện tại và lý do từ chối'], [
      { type: 'field', kind: 'input', label: 'Giờ mở cửa', value: '08:00', disabled: true },
      alert('Ngày hoạt động hiện tại đã phát sinh đơn. Giờ mở cửa vẫn là 08:00.', 'warning'),
    ], back('BIZ-03')),
    ...businessStatusChanges.map(({ choice, status, target }) =>
      screen(target, status, 'Đổi trạng thái hoạt động', 'Xem trạng thái mới của cơ sở',
        ['Trạng thái vận hành và trạng thái hậu kiểm'], [
        { type: 'hero', title: branch },
        { type: 'field', kind: 'input', label: businessStatus, value: status, disabled: true },
        values(['Hậu kiểm Blink', 'Đã duyệt']),
        alert(`Đã cập nhật: ${choice}.`, 'success'),
      ], { label: 'Về hồ sơ cơ sở', goto: 'BIZ-01', carryFields: [businessStatus, 'Giờ mở cửa'] }, [
        { label: 'Đổi trạng thái hoạt động', goto: 'BIZ-04', carryFields: [businessStatus, 'Giờ mở cửa'] },
      ])),
    screen('BIZ-17', 'Đã lưu giờ mở cửa', 'Giờ hoạt động', 'Kiểm tra giờ mở cửa vừa áp dụng',
      ['Giờ mở cửa đã cập nhật'], [
      { type: 'keyValue', rows: [{ label: 'Giờ mở cửa', value: '09:00', fromField: 'Giờ mở cửa' }] },
      note('Ngày hoạt động kết thúc vào cùng giờ ngày hôm sau. Bảng giá của cơ sở đặt phòng đã dịch theo giờ mới.'),
    ], { label: 'Về hồ sơ cơ sở', goto: 'BIZ-01', carryFields: profileFields }),
    screen('BIZ-18', 'Trạng thái chỉ xem', 'Hồ sơ và giờ hoạt động', 'Giải thích giới hạn quyền vận hành',
      ['Trạng thái hiện tại và lý do chỉ xem'], [
      { type: 'keyValue', rows: [
        { label: 'Trạng thái vận hành', value: 'Đang hoạt động', fromField: businessStatus },
        { label: 'Hậu kiểm Blink', value: 'Đã duyệt' },
      ] },
      alert('Bạn có quyền xem hồ sơ nhưng chưa có quyền đổi trạng thái hoạt động của cơ sở này.', 'warning'),
    ], { ...back('BIZ-01'), carryFields: profileFields }),
  ]),
  ownerFlow('owner-max360-connection', 'setup', 'blink/businesses-and-branches/owner/max360-connection',
    'Kết nối cơ sở, theo dõi nhịp tim và thu hồi liên kết Max360.', [
    screen('MAX-01', 'Kết nối Max360', 'Cài đặt cơ sở', 'Kiểm tra trạng thái kết nối',
      ['Mã cơ sở, phiên bản, thiết bị và nhịp tim gần nhất'], [
      values(['Cơ sở', branch], ['Mã cơ sở', 'BIZ000123'], ['Kết nối', 'Đang trực tuyến'],
        ['Thiết bị', 'Máy thu ngân 01'], ['Phiên bản', '2.4.0'], ['Nhịp tim gần nhất', 'Hôm nay, 10:42']),
      menu(['Xem trạng thái chưa kết nối', 'MAX-02'], ['Thu hồi kết nối', 'MAX-05']),
    ], action('Gửi yêu cầu kiểm tra', 'MAX-04')),
    screen('MAX-02', 'Chưa kết nối Max360', 'Kết nối Max360', 'Bắt đầu liên kết nếu gói hỗ trợ',
      ['Mã cơ sở và quyền lợi Max360'], [
      values(['Mã cơ sở', 'BIZ000123'], ['Kết nối', 'Chưa kết nối']),
      note('Nếu gói không hỗ trợ Max360, mục cấp khóa sẽ bị giới hạn.'),
    ], action('Cấp khóa cấu hình', 'MAX-03'), [back('MAX-01')]),
    screen('MAX-03', 'Khóa cấu hình Max360', 'Chưa kết nối Max360', 'Cấu hình thiết bị bằng khóa chưa dùng',
      ['Khóa minh họa và trạng thái chờ kết nối'], [
      values(['Khóa cấu hình', 'BZK-••••••'], ['Trạng thái', 'Chờ lần gọi đầu tiên']),
      alert('Nhập khóa trên Max360 để hoàn tất kết nối.'),
    ], action('Kiểm tra lại trạng thái', 'MAX-01')),
    screen('MAX-04', 'Kiểm tra kết nối', 'Gửi yêu cầu kiểm tra', 'Xem phản hồi từ thiết bị',
      ['Trạng thái chờ, phản hồi hoặc hết hạn'], [
      values(['Thiết bị', 'Máy thu ngân 01'], ['Yêu cầu', 'Đang chờ phản hồi']),
      note('Kết quả sẽ hiển thị Đã phản hồi hoặc Hết hạn khi có cập nhật.'),
    ], back('MAX-01')),
    screen('MAX-05', 'Thu hồi kết nối', 'Kết nối Max360', 'Xác minh trước khi thu hồi',
      ['Ảnh hưởng đến đồng bộ và bước xác minh'], [
      alert('Max360 sẽ ngừng đồng bộ với cơ sở này sau khi thu hồi.', 'warning'),
      { type: 'field', kind: 'input', inputType: 'password', label: 'Mã xác minh', helper: 'Xác minh lại trước khi gửi yêu cầu.' },
    ], { label: 'Xác nhận thu hồi', variant: 'danger', goto: 'MAX-06', requiresFilled: ['Mã xác minh'] }, [back('MAX-01')]),
    screen('MAX-06', 'Đã thu hồi kết nối', 'Xác nhận thu hồi', 'Xem kết quả cập nhật',
      ['Trạng thái kết nối sau thu hồi'], [values(['Kết nối', 'Đã thu hồi'])],
    action('Về kết nối Max360', 'MAX-02')),
  ]),
  ownerFlow('commission-management', 'report', 'blink/commissions/owner/commission-management',
    'Cấu hình tỷ lệ và tra cứu hoa hồng cơ sở phải trả.', [
    screen('COM-01', 'Hoa hồng cơ sở', 'Quản lý cơ sở', 'Chọn cấu hình hoặc khoản phải trả',
      ['Mặc định nhân sự, CTV, Owner và từng nhân sự'], [
      values(['Cơ sở đang xem', branch]),
      menu(['Tỷ lệ mặc định', 'COM-02'], ['Tỷ lệ CTV', 'COM-02'], ['Tỷ lệ Owner và từng nhân sự', 'COM-03']),
    ], action('Xem khoản cơ sở phải trả', 'COM-05')),
    screen('COM-02', 'Cấu hình tỷ lệ hoa hồng', 'Hoa hồng cơ sở', 'Lưu tỷ lệ phòng và món áp dụng cho đơn mới',
      ['Đối tượng và hai tỷ lệ từ 0% đến 100%'], [
      { type: 'field', kind: 'select', label: 'Đối tượng', options: ['Mặc định nhân sự', 'Cộng tác viên'] },
      field('Hoa hồng phòng (%)', '5', 'Tối đa hai chữ số thập phân.'),
      field('Hoa hồng món (%)', '3', 'Tối đa hai chữ số thập phân.'),
      note('Tỷ lệ mới áp dụng cho các đơn tạo sau khi lưu.'),
    ], action('Lưu tỷ lệ', 'COM-01'), [back('COM-01')]),
    screen('COM-03', 'Tỷ lệ riêng', 'Hoa hồng cơ sở', 'Cấu hình theo người được cấp quyền',
      ['Nhân sự, mức áp dụng và trạng thái cấu hình'], [
      { type: 'field', kind: 'select', label: 'Người hưởng', options: ['Chủ cơ sở', 'Trần Minh, nhân sự Booking'] },
      values(['Mức áp dụng', 'Đã cấu hình']), field('Hoa hồng phòng (%)', '0'), field('Hoa hồng món (%)', '0'),
      note('Mức 0% vẫn là cấu hình riêng.'),
      menu(['Bỏ cấu hình riêng', 'COM-04']),
    ], action('Lưu tỷ lệ riêng', 'COM-01'), [back('COM-01')]),
    screen('COM-04', 'Dùng lại mức mặc định', 'Tỷ lệ riêng', 'Xác nhận bỏ cấu hình riêng',
      ['Người hưởng và tỷ lệ áp dụng sau khi bỏ'], [
      alert('Bỏ cấu hình riêng của Trần Minh. Các đơn mới sẽ dùng mức mặc định của cơ sở.', 'warning'),
    ], action('Xác nhận', 'COM-01'), [back('COM-03')]),
    screen('COM-05', 'Khoản cơ sở phải trả', 'Hoa hồng cơ sở', 'Tra cứu số đã ghi sổ theo ngày kết bill',
      ['Người hưởng, hoa hồng phòng, món và tổng'], [
      field('Từ ngày', '01/12/2026'), field('Đến ngày', '02/12/2026'),
      { type: 'table', columns: ['Người hưởng', 'Phòng', 'Món', 'Tổng'], rows: [
        ['Linh · CTV', '60.000 ₫', '20.000 ₫', '80.000 ₫'],
        ['Nhân sự chưa có tên', '20.000 ₫', '10.000 ₫', '30.000 ₫'],
      ] },
      note('Số tiền đã ghi sổ. Đối soát kỳ và chi trả đang chờ triển khai.'),
      menu(['Trạng thái kỳ không phát sinh', 'COM-06'], ['Trạng thái lỗi tải', 'COM-07']),
    ], { label: 'Xem báo cáo', requiresFilled: dateRange, feedback: 'Đã chọn kỳ trong bản xem trước. Bảng hiển thị số liệu minh họa.' }, [back('COM-01')]),
    screen('COM-06', 'Không có khoản phải trả', 'Khoản cơ sở phải trả', 'Hiển thị kỳ hợp lệ không phát sinh',
      ['Khoảng ngày đã chọn'], [{ type: 'empty', title: 'Kỳ này chưa có hoa hồng ghi sổ' }],
    back('COM-05')),
    screen('COM-07', 'Chưa tải được hoa hồng', 'Khoản cơ sở phải trả', 'Cho thử lại với kỳ đã chọn',
      ['Khoảng ngày đã chọn và lỗi tải'], [alert('Chưa tải được khoản phải trả. Hãy thử lại.', 'danger')],
    action('Thử lại', 'COM-05')),
  ]),
  ownerFlow('business-collaborator-blocking', 'staff', 'blink/collaborators/owner/business-collaborator-blocking',
    'Quản lý CTV nguồn và quyền cộng tác tại từng cơ sở.', [
    screen('CTV-01', 'CTV tại cơ sở', 'Quản trị cơ sở', 'Tìm CTV nguồn hoặc CTV đã chặn',
      ['Cơ sở, ảnh đại diện, biệt danh và trạng thái'], [
      values(['Cơ sở', branch]), field('Tìm theo biệt danh'),
      menu(['Linh · Quán nguồn', 'CTV-02'], ['Danh sách đã chặn', 'CTV-05'],
        ['QR đăng ký CTV', 'collaborator-registration/CTV-07'],
        ['Nhóm CTV hợp tác', 'business-group-partnership/CGP-01']),
    ], action('Mời cộng tác viên', 'single-use-invitation/INV-01')),
    screen('CTV-02', 'Chi tiết cộng tác viên', 'Danh sách CTV hoặc đơn của CTV', 'Xem quan hệ tại cơ sở',
      ['Biệt danh, quán nguồn và trạng thái chặn'], [
      { type: 'profile', name: 'Linh', subtitle: 'CTV nguồn của Nhà hàng An Phú' },
      values(['Trạng thái tại quán', 'Đang cộng tác']),
      menu(['Thống kê', 'CTV-07']),
    ], action('Chặn tại quán', 'CTV-03'), [action('Xem trường hợp CTV ngoài nguồn', 'CTV-09'), back('CTV-01')]),
    screen('CTV-03', 'Chặn CTV tại quán', 'Chi tiết cộng tác viên', 'Xác nhận tác động và lý do',
      ['Biệt danh, cơ sở và đơn bị ảnh hưởng'], [
      alert('Linh sẽ mất quán nguồn tại Nhà hàng An Phú. Đơn chờ xác nhận sẽ bị hủy. Đơn đã xác nhận, đơn đang sử dụng và hoa hồng đã phát sinh được giữ.', 'warning'),
      field('Lý do bắt buộc', '', 'Nhập nội dung có ít nhất một ký tự khác dấu cách.'),
    ], { label: 'Xác nhận chặn', variant: 'danger', goto: 'CTV-05', requiresFilled: ['Lý do bắt buộc'] }, [back('CTV-02')]),
    screen('CTV-05', 'CTV đã chặn', 'Quản trị cơ sở hoặc xác nhận chặn', 'Xem các CTV đã bị chặn tại cơ sở',
      ['Danh mục Đã chặn và lý do gần nhất'], [
      values(['Cơ sở', branch]),
      { type: 'listGroup', rows: [{ title: 'Linh', description: 'Đã chặn · Không còn là CTV nguồn', goto: 'CTV-06', chevron: true }] },
    ], action('Về danh sách CTV nguồn', 'CTV-01')),
    screen('CTV-06', 'Gỡ chặn CTV', 'Danh sách Đã chặn', 'Nhập lý do để gỡ chặn',
      ['CTV, lý do và tác động'], [
      { type: 'profile', name: 'Linh', subtitle: 'Đã chặn tại Nhà hàng An Phú' },
      alert('Gỡ chặn không khôi phục quán nguồn hoặc đơn đã hủy.'),
      field('Lý do bắt buộc'),
    ], { label: 'Xác nhận gỡ chặn', goto: 'CTV-08', requiresFilled: ['Lý do bắt buộc'] }, [back('CTV-05')]),
    screen('CTV-07', 'Thống kê cộng tác viên', 'Chi tiết cộng tác viên', 'Xem số đơn và hoa hồng theo kỳ nếu có quyền',
      ['Số đơn theo trạng thái và hoa hồng đã ghi sổ'], [
      field('Từ ngày', '01/12/2026'), field('Đến ngày', '02/12/2026', 'Ngày kết thúc phải từ ngày bắt đầu trở đi.'),
      values(['Đã tạo', '6'], ['Hoàn tất', '4'], ['Đã hủy', '1'], ['Đang xử lý', '1'],
        ['Hoa hồng phòng', '60.000 ₫'], ['Hoa hồng món', '20.000 ₫'], ['Tổng', '80.000 ₫']),
    ], { label: 'Xem thống kê', requiresFilled: dateRange, feedback: 'Đã chọn kỳ trong bản xem trước. Thống kê hiển thị số liệu minh họa.' }, [back('CTV-02')]),
    screen('CTV-08', 'Đã gỡ chặn', 'Xác nhận gỡ chặn', 'Tải lại danh sách sau thay đổi',
      ['Trạng thái và phạm vi áp dụng'], [alert('Đã gỡ chặn Linh tại Nhà hàng An Phú.', 'success')],
    back('CTV-01')),
    screen('CTV-09', 'CTV ngoài nguồn', 'Người tạo trên chi tiết đơn', 'Xem quan hệ tại đúng cơ sở',
      ['Biệt danh, trạng thái chặn và quán nguồn'], [
      { type: 'profile', name: 'Linh', subtitle: 'Không phải CTV nguồn của quán' },
      values(['Trạng thái tại quán', 'Chưa chặn']),
    ], action('Chặn tại quán', 'CTV-10')),
    screen('CTV-10', 'Chặn CTV ngoài nguồn', 'Chi tiết CTV ngoài nguồn', 'Xác nhận chặn tại cơ sở',
      ['Biệt danh, cơ sở và tác động lên đơn'], [
      alert('Linh không thể tiếp tục đặt đơn tại quán. Đơn đang chờ xác nhận sẽ bị hủy.', 'warning'),
      field('Lý do bắt buộc'),
    ], { label: 'Xác nhận chặn', variant: 'danger', goto: 'CTV-05', requiresFilled: ['Lý do bắt buộc'] }, [back('CTV-09')]),
  ]),
  ownerFlow('single-use-invitation', 'staff', 'blink/collaborators/owner/single-use-invitation',
    'Tạo link một lần để khách đăng nhập và đăng ký làm CTV.', [
    screen('INV-01', 'Mời CTV bằng link một lần', 'Khu vực đăng ký CTV của cơ sở', 'Tạo lời mời tại cơ sở đang chọn',
      ['Tên cơ sở và hạn dùng'], [
      values(['Cơ sở', branch], ['Hạn sử dụng', '7 ngày'], ['Lượt sử dụng', '1 lượt']),
    ], action('Tạo link mời', 'INV-02')),
    screen('INV-02', 'Đã tạo link mời', 'Tạo link mời', 'Chia sẻ link với người được mời',
      ['Link và hạn dùng'], [
      values(['Link minh họa', 'blink.nexlink.vn/loi-moi-ctv/vi-du'], ['Hạn sử dụng', '7 ngày']),
    ], action('Xem trang công khai', 'INV-PUB'), [{ label: 'Sao chép link', copyText: 'https://blink.nexlink.vn/loi-moi-ctv/vi-du' }, action('Xem phản hồi sau khi sao chép', 'INV-03'), back('INV-01')]),
    screen('INV-03', 'Đã sao chép link mời', 'Sao chép link', 'Xem phản hồi khi sao chép',
      ['Link mời và thời hạn'], [values(['Hạn sử dụng', '7 ngày']), { type: 'toast', text: 'Đã sao chép link mời' }],
    back('INV-02')),
    screen('INV-PUB', 'Lời mời đăng ký CTV', 'Mở link công khai', 'Kiểm tra trạng thái lời mời',
      ['Cơ sở mời và hạn dùng'], [
      values(['Cơ sở mời', branch], ['Trạng thái', 'Còn hiệu lực']),
    ], action('Đăng nhập để tiếp tục', 'INV-TRANS'), [action('Link hết hạn', 'INV-ERR'), action('Link đã sử dụng', 'INV-USED'), action('Link không hợp lệ', 'INV-BAD')], 'WEB_PUBLIC', 'Người được mời'),
    screen('INV-ERR', 'Link mời không còn hiệu lực', 'Mở link hết hạn, đã sử dụng hoặc sai', 'Cho biết vì sao không thể đăng ký',
      ['Trạng thái lời mời'], [alert('Lời mời đã hết hạn. Hãy liên hệ cơ sở để nhận link mới.', 'warning')],
    back('INV-PUB'), [], 'WEB_PUBLIC', 'Người được mời'),
    screen('INV-USED', 'Link mời đã sử dụng', 'Mở lại link sau khi đã đăng ký', 'Hiển thị link đã dùng hết lượt',
      ['Trạng thái lời mời'], [alert('Link mời này đã được sử dụng. Liên hệ cơ sở nếu cần lời mời mới.', 'warning')],
    back('INV-PUB'), [], 'WEB_PUBLIC', 'Người được mời'),
    screen('INV-BAD', 'Link mời không hợp lệ', 'Mở link sai', 'Hướng dẫn kiểm tra lại lời mời',
      ['Trạng thái lời mời'], [alert('Không tìm thấy lời mời. Kiểm tra lại link bạn nhận được.', 'danger')],
    back('INV-PUB'), [], 'WEB_PUBLIC', 'Người được mời'),
    screen('INV-TRANS', 'Tiếp tục với Blink', 'Đăng nhập từ link mời', 'Chuyển sang bước đăng ký sau khi đăng nhập',
      ['Cơ sở mời'], [values(['Cơ sở mời', branch])],
    action('Mở ứng dụng', 'INV-04'), [back('INV-PUB')], 'TRANSITION', 'Người được mời'),
    screen('INV-04', 'Đăng ký cộng tác viên', 'Sau khi đăng nhập từ link mời', 'Hoàn thành hồ sơ CTV',
      ['Cơ sở mời và thông tin hồ sơ'], [
      values(['Cơ sở mời', branch]), field('Biệt danh công việc'),
      { type: 'field', kind: 'checkbox', label: 'Tôi đã đọc và đồng ý điều khoản cộng tác viên' },
      note('Nếu hồ sơ chưa hợp lệ, sửa thông tin được đánh dấu và gửi lại.'),
    ], { label: 'Gửi đăng ký', goto: 'INV-05', requiresChecked: ['Tôi đã đọc và đồng ý điều khoản cộng tác viên'] }, [], 'FLUTTER_APP', 'Người được mời'),
    screen('INV-05', 'Đã đăng ký cộng tác viên', 'Sau khi Blink xác nhận đăng ký', 'Xem kết quả đăng ký',
      ['Vai trò và quán nguồn'], [
      alert('Đăng ký thành công.', 'success'), values(['Quán nguồn', branch]),
    ], action('Xem hồ sơ công việc', 'collaborator-work-profile/WORK-01'), [], 'FLUTTER_APP', 'Cộng tác viên'),
  ]),
  ownerFlow('staff-profile-moderation', 'staff', 'blink/employment/owner/staff-profile-moderation',
    'Rà soát biệt danh và ảnh công việc theo quyền tại cơ sở.', [
    screen('MOD-01', 'Rà soát hồ sơ công việc', 'Chi tiết nhân sự', 'Xem thông tin công việc hiện tại',
      ['Nhân sự, biệt danh, ảnh và nội dung thay thế nếu có'], [
      { type: 'profile', name: 'Trần Minh', subtitle: 'Biệt danh hiện tại: Minh' },
      values(['Ảnh công việc', 'Đang sử dụng'], ['Trạng thái làm việc', 'Đang làm việc']),
      menu(['Có nội dung thay thế cần xử lý', 'MOD-03']),
    ], action('Đánh dấu vi phạm', 'MOD-02')),
    screen('MOD-02', 'Đánh dấu vi phạm', 'Rà soát hồ sơ công việc', 'Chọn trường và giải thích lý do',
      ['Trường bị đánh dấu và lý do'], [
      { type: 'field', kind: 'select', label: 'Thông tin vi phạm', options: ['Biệt danh', 'Ảnh công việc'] },
      field('Lý do bắt buộc'), note('Trạng thái làm việc của nhân sự được giữ.'),
    ], action('Xác nhận đánh dấu', 'MOD-03'), [back('MOD-01')]),
    screen('MOD-03', 'Xử lý hồ sơ đã đánh dấu', 'Chi tiết hồ sơ đang rà soát', 'Xem nội dung thay thế hoặc gỡ đánh dấu',
      ['Biệt danh hiện tại, nội dung thay thế và lý do đánh dấu'], [
      values(['Biệt danh hiện tại', 'Minh'], ['Nội dung thay thế', 'Minh An'], ['Trạng thái', 'Chờ xử lý']),
      note('Nếu thao tác bị từ chối, trạng thái hiện tại được giữ và bạn có thể tải lại.'),
    ], action('Áp dụng nội dung thay thế', 'MOD-01'), [action('Gỡ đánh dấu', 'MOD-01'), back('MOD-01')]),
  ]),
  ownerFlow('business-progressive-registration', 'start', 'blink/partner-registration/owner/business-progressive-registration',
    'Tạo cơ sở với thông tin tối thiểu và bổ sung bảng giá khi sẵn sàng.', [
    screen('PRO-01', 'Đăng ký với thông tin tối thiểu', 'Đăng ký đối tác hoặc tạo chi nhánh', 'Chọn gói và thời hạn đang áp dụng',
      ['Gói, thời hạn và loại cơ sở'], [
      { type: 'stepper', steps: ['Gói', 'Cơ sở', 'Phòng hoặc bàn'], current: 0 },
      { type: 'field', kind: 'radio', label: 'Chọn gói', value: 'BASIC · Miễn phí', options: ['BASIC · Miễn phí'] },
      note('Nếu gói đã thay đổi, hãy tải lại danh sách và chọn gói đang áp dụng.'),
    ], action('Tiếp tục với cơ sở đặt phòng', 'PRO-02'), [action('Tiếp tục với cơ sở đặt bàn', 'PRO-09')]),
    screen('PRO-02', 'Thông tin cơ sở', 'Chọn gói', 'Ghi thông tin có sẵn hoặc bổ sung sau',
      ['Loại cơ sở, tên, địa chỉ, hotline, vị trí, ảnh và giờ mở cửa'], [
      { type: 'stepper', steps: ['Gói', 'Cơ sở', 'Phòng hoặc bàn'], current: 1 },
      values(['Loại cơ sở', 'Đặt phòng']),
      field('Tên cơ sở', '', 'Bỏ trống để dùng mã cơ sở.'), field('Địa chỉ'), field('Hotline'), field('Vị trí'),
      field('Giờ mở cửa', '00:00', 'Ngày vận hành kéo dài đủ 24 giờ.'), field('Số tầng'),
      note('Ảnh và các thông tin còn thiếu có thể bổ sung sau.'),
    ], action('Thêm phòng hoặc bàn', 'PRO-03'), [action('Tạo cơ sở chưa có phòng hoặc bàn', 'PRO-04'), back('PRO-01')]),
    screen('PRO-03', 'Phòng hoặc bàn ban đầu', 'Thông tin cơ sở', 'Tùy chọn thêm đơn vị đặt chỗ',
      ['Tên, tầng, sức chứa, ảnh và bảng giá nếu đặt phòng'], [
      { type: 'stepper', steps: ['Gói', 'Cơ sở', 'Phòng hoặc bàn'], current: 2 },
      field('Tên phòng hoặc bàn', '', 'Bỏ trống để dùng mã.'), field('Sức chứa'),
      field('Tầng', '', 'Chọn tầng nếu cơ sở đã nhập số tầng.'),
      note('Tối đa 5 ảnh thường mỗi phòng hoặc bàn. Cơ sở đặt bàn chỉ tính tiền món.'),
      alert('Có thể bổ sung bảng giá sau. Phòng thiếu bảng giá chưa thể phục vụ đơn đặt.', 'warning'),
    ], action('Lưu phòng chưa có bảng giá', 'PRO-08'), [action('Nhập bảng giá ban đầu', 'PRO-14'), back('PRO-02')]),
    screen('PRO-14', 'Nhập bảng giá ban đầu', 'Thêm phòng cho cơ sở đặt phòng', 'Tùy chọn nhập giá phủ đủ ngày vận hành',
      ['Giờ bắt đầu, giờ kết thúc và giá theo giờ'], [
      field('Từ giờ', '00:00'), field('Đến giờ', '00:00 hôm sau'),
      field('Giá mỗi giờ', '250.000 ₫', 'Bảng giá phải phủ đủ 24 giờ của ngày vận hành.'),
    ], action('Lưu phòng có bảng giá', 'PRO-15'), [back('PRO-03')]),
    screen('PRO-15', 'Phòng đã có bảng giá', 'Lưu phòng có bảng giá', 'Kiểm tra phòng trước khi tạo cơ sở',
      ['Phòng vừa nhập và bảng giá'], [values(['Phòng', 'Phòng 101'], ['Bảng giá', '250.000 ₫/giờ'])],
    action('Hoàn tất tạo cơ sở', 'PRO-16'), [action('Thêm phòng', 'PRO-03')]),
    screen('PRO-16', 'Đã tạo cơ sở đặt phòng', 'Tạo cơ sở cùng phòng đã có giá', 'Xem kết quả sau khi tạo',
      ['Mã cơ sở, phòng và giá'], [alert('Đã tạo cơ sở.', 'success'), values(['Mã cơ sở', 'BIZ000123'], ['Phòng', 'Phòng 101'], ['Giá phòng', '250.000 ₫/giờ'])],
    action('Về hồ sơ cơ sở', 'business-settings/BIZ-01')),
    screen('PRO-08', 'Phòng và bàn đã thêm', 'Lưu phòng hoặc bàn ban đầu', 'Kiểm tra danh sách trước khi tạo cơ sở',
      ['Các phòng và bàn đã nhập'], [values(['Phòng', 'Phòng 101'], ['Bảng giá', 'Chưa cấu hình'])],
    action('Hoàn tất tạo cơ sở', 'PRO-04'), [action('Thêm phòng hoặc bàn', 'PRO-03')]),
    screen('PRO-04', 'Đã tạo cơ sở', 'Sau khi hệ thống lưu thành công', 'Xem cơ sở và hoàn thiện thông tin',
      ['Mã cơ sở, gói và danh sách phòng nếu có'], [
      alert('Đã tạo cơ sở.', 'success'), values(['Mã cơ sở', 'BIZ000123'], ['Gói', 'BASIC']),
      menu(['Mở phòng chưa cấu hình giá', 'PRO-05'], ['Thêm phòng sau', 'karaoke-room-management/ROOM-01']),
    ], action('Về hồ sơ cơ sở', 'business-settings/BIZ-01')),
    screen('PRO-05', 'Phòng chưa có bảng giá', 'Bấm phòng chưa có giá trên bảng phòng', 'Giải thích vì sao chưa thể thao tác',
      ['Tên phòng, trạng thái và điều kiện mở đặt chỗ'], [
      values(['Phòng', 'Phòng 101'], ['Bảng giá', 'Chưa có cấu hình giá phòng']),
      alert('Phòng chưa có bảng giá nên chưa thể đặt phòng, mở phòng hoặc chuyển khách vào phòng này.', 'warning'),
    ], action('Cấu hình bảng giá', 'PRO-06'), [back('karaoke-room-management/ROOM-01')]),
    screen('PRO-06', 'Bổ sung bảng giá', 'Phòng chưa có bảng giá', 'Nhập đủ giá cho ngày vận hành',
      ['Các khung giá, giờ bắt đầu, giờ kết thúc'], [
      field('Từ giờ', '08:00'), field('Đến giờ', '08:00 hôm sau'),
      field('Giá mỗi giờ', '250.000 ₫', 'Điền đủ các khung giá phủ ngày vận hành.'),
      note('Lưu bảng giá giữ nguyên việc đóng hoặc mở phòng thủ công.'),
    ], action('Lưu bảng giá', 'PRO-07'), [back('PRO-05')]),
    screen('PRO-09', 'Thông tin cơ sở đặt bàn', 'Chọn gói cho cơ sở đặt bàn', 'Ghi thông tin có sẵn hoặc bổ sung sau',
      ['Loại cơ sở, tên, địa chỉ, hotline và giờ mở cửa'], [
      { type: 'stepper', steps: ['Gói', 'Cơ sở', 'Bàn'], current: 1 },
      values(['Loại cơ sở', 'Đặt bàn']), field('Tên cơ sở', '', 'Bỏ trống để dùng mã cơ sở.'),
      field('Địa chỉ'), field('Hotline'), field('Vị trí (tùy chọn)'), field('Giờ mở cửa', '00:00'), field('Số tầng (tùy chọn)'),
      { type: 'field', kind: 'select', label: 'Logo và ảnh bìa (tùy chọn)', options: ['Chưa chọn ảnh', 'Dùng ảnh mẫu'] },
    ], action('Thêm bàn', 'PRO-10'), [action('Tạo cơ sở chưa có bàn', 'PRO-12'), back('PRO-01')]),
    screen('PRO-10', 'Bàn ban đầu', 'Thông tin cơ sở đặt bàn', 'Thêm bàn cho cơ sở',
      ['Tên bàn, tầng, sức chứa và ảnh tùy chọn'], [
      { type: 'stepper', steps: ['Gói', 'Cơ sở', 'Bàn'], current: 2 },
      field('Tên bàn', '', 'Bỏ trống để dùng mã.'), field('Sức chứa'), field('Tầng'),
      { type: 'field', kind: 'select', label: 'Ảnh bàn (tùy chọn)', options: ['Chưa chọn ảnh', 'Dùng ảnh mẫu'] },
      note('Tối đa 5 ảnh thường mỗi bàn. Hóa đơn của cơ sở đặt bàn chỉ tính tiền món.'),
    ], action('Lưu bàn', 'PRO-11'), [back('PRO-09')]),
    screen('PRO-11', 'Bàn đã thêm', 'Lưu bàn ban đầu', 'Kiểm tra danh sách bàn trước khi tạo cơ sở',
      ['Tên bàn và sức chứa'], [values(['Bàn', 'Bàn 01'], ['Sức chứa', '6 khách'])],
    action('Hoàn tất tạo cơ sở đặt bàn', 'PRO-13'), [action('Thêm bàn', 'PRO-10')]),
    screen('PRO-12', 'Đã tạo cơ sở đặt bàn', 'Tạo cơ sở chưa có bàn', 'Xem cơ sở vừa tạo',
      ['Mã cơ sở, loại cơ sở và gói'], [
      alert('Đã tạo cơ sở.', 'success'), values(['Mã cơ sở', 'BIZ000124'], ['Loại cơ sở', 'Đặt bàn'], ['Gói', 'BASIC']),
      { type: 'empty', title: 'Chưa có bàn', actionLabel: 'Quản lý bàn', goto: 'PRO-17' },
    ], action('Về hồ sơ cơ sở', 'business-settings/BIZ-01')),
    screen('PRO-13', 'Đã tạo cơ sở và bàn', 'Hoàn tất tạo cơ sở đặt bàn', 'Xem cơ sở và bàn ban đầu',
      ['Mã cơ sở, loại cơ sở, gói và danh sách bàn'], [
      alert('Đã tạo cơ sở.', 'success'), values(['Mã cơ sở', 'BIZ000124'], ['Loại cơ sở', 'Đặt bàn'], ['Gói', 'BASIC'], ['Danh sách bàn', 'Bàn 01']),
    ], action('Về hồ sơ cơ sở', 'business-settings/BIZ-01')),
    screen('PRO-17', 'Quản lý bàn', 'Đã tạo cơ sở đặt bàn', 'Thêm bàn sau khi tạo cơ sở',
      ['Cơ sở đặt bàn và danh sách trống'], [
      values(['Loại cơ sở', 'Đặt bàn']),
      { type: 'empty', title: 'Chưa có bàn' },
    ], action('Thêm bàn', 'PRO-18'), [back('PRO-12')]),
    screen('PRO-18', 'Thông tin bàn', 'Quản lý bàn', 'Thêm hoặc sửa thông tin bàn',
      ['Tên, tầng, sức chứa và ảnh tùy chọn'], [
      field('Tên bàn', '', 'Bỏ trống để dùng mã bàn.'), field('Tầng (tùy chọn)'), field('Sức chứa (tùy chọn)'),
      { type: 'field', kind: 'select', label: 'Ảnh bàn (tùy chọn)', options: ['Chưa chọn ảnh', 'Dùng ảnh mẫu'] },
    ], { label: 'Lưu bàn', goto: 'PRO-19', carryFields: ['Tên bàn'] }, [back('PRO-17')]),
    screen('PRO-19', 'Đã lưu bàn', 'Lưu bàn', 'Xem bàn vừa lưu trong danh sách',
      ['Loại cơ sở và bàn vừa lưu'], [
      values(['Loại cơ sở', 'Đặt bàn']),
      { type: 'keyValue', rows: [{ label: 'Tên bàn', value: 'Bàn 01', fromField: 'Tên bàn', fallbackWhenBlank: true }] },
    ], { label: 'Sửa thông tin bàn', goto: 'PRO-18', carryFields: ['Tên bàn'] }),
    screen('PRO-07', 'Đã lưu bảng giá', 'Bổ sung bảng giá', 'Xem giá vừa cập nhật',
      ['Giá mới và trạng thái đặt phòng'], [
      values(['Phòng', 'Phòng 101'], ['Giá', '250.000 ₫/giờ']),
      note('Phòng có thể đặt khi cơ sở, tầng và phòng đều cho phép.'),
    ], action('Về hồ sơ cơ sở', 'business-settings/BIZ-01')),
  ]),
  ownerFlow('home-api-summary', 'account', 'blink/dashboard-and-activity/owner/home-api-summary',
    'Trang chủ cơ sở theo vai trò và phạm vi xem phòng.', [
    screen('HOM-01', 'Trang chủ cơ sở', 'Sau đăng nhập hoặc đổi cơ sở', 'Xem doanh thu và trạng thái phòng theo quyền',
      ['Cơ sở, doanh thu ngày vận hành, gói Owner và số phòng theo tầng'], [
      { type: 'hero', title: branch, planTag: 'BASIC', status: 'Đang hoạt động' },
      values(['Doanh thu hôm nay', '4.250.000 ₫'], ['So với hôm qua', 'Chưa có dữ liệu so sánh']),
      { type: 'field', kind: 'select', label: 'Tầng', options: ['Tầng 1', 'Tầng 2'] },
      values(['Trống', '2'], ['Đã đặt', '1'], ['Đang sử dụng', '1']),
      { type: 'cardList', items: [
        { title: 'Phòng 102', subtitle: 'Đang sử dụng · 00:42', badge: 'Đang sử dụng', tone: 'info' },
        { title: 'Phòng 103', badge: 'Đã đặt', tone: 'warning' },
      ] },
    ], action('Xem báo cáo doanh thu', 'revenue-report/REV-01'), [action('Xem Home nhân sự và CTV', 'HOM-02'), action('Xem trạng thái lỗi tải', 'HOM-03')]),
    screen('HOM-02', 'Trang chủ nhân sự và CTV', 'Sau đăng nhập tại cơ sở', 'Theo dõi các đơn của mình',
      ['Đơn đã tạo hôm nay và đơn đang xử lý tại quán'], [
      values(['Đơn tôi tạo hôm nay', '3'], ['Đơn tôi đang xử lý', '2']),
      { type: 'cardList', items: [
        { title: 'Phòng 102', subtitle: 'Đơn của tôi · 00:42', badge: 'Đang sử dụng', tone: 'info' },
        { title: 'Phòng 103', badge: 'Đang sử dụng', tone: 'info' },
      ] },
      note('Top 3 hiển thị với vai trò Booking. CTV thấy đồng hồ trên phòng có đơn đang sử dụng do mình tạo.'),
    ], back('HOM-01'), [], 'FLUTTER_APP', 'Nhân sự hoặc CTV'),
    screen('HOM-03', 'Chưa tải được trang chủ', 'Khi đổi cơ sở hoặc tải trang chủ', 'Cho thử lại theo quyền tại cơ sở đang chọn',
      ['Cơ sở được chọn và lỗi tải'], [alert('Chưa tải được dữ liệu của Nhà hàng An Phú. Hãy thử lại.', 'danger')],
    action('Thử lại', 'HOM-01')),
  ]),
  ownerFlow('revenue-report', 'report', 'blink/dashboard-and-activity/owner/revenue-report',
    'Doanh thu theo ngày vận hành và phòng hoặc bàn cuối cùng.', [
    screen('REV-01', 'Báo cáo doanh thu', 'Trang chủ hoặc Báo cáo', 'Xem doanh thu theo kỳ của cơ sở',
      ['Khoảng ngày, doanh thu VND, số bill đã chốt, bill chờ chốt và tổng giờ'], [
      field('Từ ngày', '02/12/2026'), field('Đến ngày', '02/12/2026', 'Tối đa 90 ngày và đến ngày vận hành hiện tại.'),
      values(['Doanh thu', '4.250.000 ₫'], ['Bill đã chốt', '6'], ['Bill chờ chốt', '2'], ['Tổng giờ', '11 giờ 30 phút']),
      { type: 'table', columns: ['Ngày vận hành', 'Doanh thu'], rows: [['02/12/2026', '4.250.000 ₫']] },
      { type: 'table', columns: ['Phòng cuối cùng', 'Doanh thu'], rows: [['Phòng 101', '2.150.000 ₫'], ['Phòng 102', '2.100.000 ₫']] },
      note('Doanh thu theo ngày mở phòng của bill đã chốt, quy về phòng hoặc bàn cuối cùng. Bill chờ chốt chưa được cộng.'),
      menu(['Kỳ có doanh thu bằng 0', 'REV-02'], ['Lỗi tải báo cáo', 'REV-03']),
    ], { label: 'Áp dụng kỳ', requiresFilled: dateRange, feedback: 'Đã chọn kỳ trong bản xem trước. Bảng hiển thị số liệu minh họa.' }, [back('home-api-summary/HOM-01')]),
    screen('REV-02', 'Doanh thu kỳ này bằng 0', 'Báo cáo doanh thu', 'Hiển thị kỳ hợp lệ chưa phát sinh',
      ['Tổng doanh thu, bill đã chốt và bill chờ chốt'], [
      values(['Doanh thu', '0 ₫'], ['Bill đã chốt', '0'], ['Bill chờ chốt', '0']),
      { type: 'empty', title: 'Kỳ này chưa có doanh thu' },
    ], back('REV-01')),
    screen('REV-03', 'Chưa tải được doanh thu', 'Báo cáo doanh thu', 'Thử lại hoặc trở về Home nếu mất quyền',
      ['Kỳ đang chọn và lý do không hiển thị'], [
      alert('Chưa tải được báo cáo. Kiểm tra giờ hoạt động và quyền xem doanh thu tại cơ sở.', 'warning'),
    ], action('Thử lại với kỳ đã chọn', 'REV-01'), [back('home-api-summary/HOM-01')]),
  ]),
];
