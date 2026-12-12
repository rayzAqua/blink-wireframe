import type { Block, ButtonSpec, Flow, Screen } from '../../domain/types.ts';
import { bar, buttons } from '../helpers.ts';
import { alert, check, empty, info, input, menu, select } from './layout.ts';

const team = 'Nhóm Ánh Sao';
const leader = 'Trưởng nhóm';
const member = 'Thành viên';
const collaborator = 'Cộng tác viên Blink';
const manager = 'Chủ cơ sở hoặc quản lý có quyền';
const name = 'Tên nhóm';
const avatar = 'Ảnh đại diện';
const consent = 'Tôi đã đọc và đồng ý nội quy hiện hành';
const business = 'Nhà hàng An Phú';
const exampleInvite = 'https://blinkgo.tech/invite/nhom-anh-sao-mau';
const rules = 'Một nhóm có tối đa 50 người, gồm trưởng nhóm. Thành viên chỉ thuộc một nhóm đang hoạt động. Trưởng nhóm quản lý tối đa 5 nhóm đang hoạt động và không làm thành viên nhóm khác.';
const teamInfo: Block = { type: 'hero', title: team, logo: true };
const scopeNote = 'Chỉ gồm đơn gắn nhóm của thành viên hiện tại từ lần gia nhập gần nhất. Quyền xem kết thúc khi thành viên rời nhóm.';

const go = (label: string, goto: string, variant?: ButtonSpec['variant']): ButtonSpec => ({ label, goto, variant });
const back = (goto: string): ButtonSpec => go('Quay lại', goto, 'secondary');
const paragraph = (text: string): Block => ({ type: 'text', text });
const teamRow = { title: team, icon: 'users' as const, description: 'Trưởng nhóm: Linh · Từ 01/12/2026', chevron: true };
const ranking: Block[] = [
  select('Tháng', '12/2026', '11/2026'),
  paragraph('Tính theo ngày nhận phòng hoặc nhận bàn, giờ Việt Nam. Chỉ tính đơn đã nhận đang sử dụng hoặc đã hoàn tất.'),
  { type: 'table', columns: ['Hạng', 'Biệt danh', 'Số đơn'], rows: [['1', 'Linh', '12'], ['2', 'Minh', '8'], ['3', 'An', '6']] },
];
const stats = { type: 'table', columns: ['Quán', 'Giờ đặt', 'Trạng thái'], rows: [
  [business, '20:00 · 14/12', 'Đang sử dụng'],
  ['Karaoke Hòa Bình', '19:00 · 05/12', 'Đã hoàn tất'],
] } satisfies Block;

function screen(
  id: string, title: string, actor: string, entryPoint: string, objective: string, visibleData: string[],
  layout: Block[], primary: ButtonSpec, secondary: ButtonSpec[] = [],
  environment: Screen['environment'] = 'FLUTTER_APP',
  errorsOrOutcomes?: string[],
): Screen {
  return {
    id, title, actor, entryPoint, objective, visibleData, environment, errorsOrOutcomes,
    primaryAction: primary.label, nextScreen: primary.goto,
    secondaryActions: secondary.map(({ label }) => label),
    layout: [bar(title, environment !== 'WEB_PUBLIC'), ...layout, buttons(primary, ...secondary)],
  };
}

export const collaboratorGroupManagement: Flow = {
  id: 'collaborator-group-management',
  title: 'Nhóm CTV',
  role: 'collaborator',
  section: 'account',
  summary: 'Tạo và gia nhập nhóm qua lời mời, quản lý thành viên, hợp tác với quán và xem thống kê theo vai trò.',
  source: 'docs/wireframes/blink/collaborator-groups/collaborator/group-management.md',
  actors: [collaborator, leader, member, 'Người nhận lời mời'],
  environments: ['FLUTTER_APP', 'REACT_PWA', 'WEB_PUBLIC', 'TRANSITION'],
  screens: [
    screen('CGR-01', 'Nhóm CTV', collaborator, 'Tài khoản → Nhóm CTV', 'Xem nhóm đang tham gia và vào luồng tạo nhóm.',
      ['Nhóm hiện tại và tư cách trong nhóm'], [
        menu({ ...teamRow, badge: 'Trưởng nhóm', goto: 'CGR-05' },
          { title: 'Xem với tư cách thành viên', goto: 'CGR-06' }),
      ], go('Tạo nhóm', 'CGR-02')),
    screen('CGR-02', 'Tạo nhóm', collaborator, 'Nhóm CTV', 'Đặt tên và đồng ý nội quy trước khi tạo nhóm.',
      ['Tên, ảnh tùy chọn, nội quy, xác nhận'], [
        input(name, '', 'Từ 2 đến 50 ký tự.'),
        buttons({ ...go('Chọn ảnh nhóm (tùy chọn)', 'CGR-25', 'secondary'), carryFields: [name] }),
        { type: 'keyValue', rows: [{ label: 'Ảnh nhóm', value: 'Chưa chọn ảnh', fromField: avatar, fallbackWhenBlank: true }] },
        paragraph(rules),
        check(consent),
      ], { ...go('Tạo nhóm', 'CGR-05'), requiresChecked: [consent], requiresFilled: [name], carryFields: [name, avatar] },
      [back('CGR-01'), go('Chưa đủ điều kiện', 'CGR-13', 'secondary'), go('Chức năng chưa mở', 'CGR-14', 'secondary')]),
    screen('CGR-03', 'Xem trước lời mời', 'Người nhận lời mời', 'Mở link hoặc quét QR do trưởng nhóm gửi',
      'Nhận biết nhóm trước khi tiếp tục. Xem trước không giữ chỗ trong nhóm.',
      ['Tên và ảnh nhóm'], [teamInfo, paragraph('Đăng nhập Blink để đọc nội quy và phản hồi lời mời.')],
      go('Tiếp tục', 'CGR-04'), [go('Lời mời hết hiệu lực', 'CGR-15', 'secondary')], 'WEB_PUBLIC'),
    screen('CGR-04', 'Tiếp tục với Blink', 'Người nhận lời mời', 'Trang xem trước lời mời',
      'Giữ ngữ cảnh lời mời qua đăng nhập và mở trên kênh phù hợp.',
      ['Nhóm được mời và đích mở Blink'], [teamInfo, paragraph('Nếu chưa đăng nhập, Blink sẽ yêu cầu đăng nhập trước khi vào nhóm.')],
      go('Mở ứng dụng Blink', 'CGR-07'), [go('Tiếp tục trên Blink Web', 'CGR-26', 'secondary')], 'TRANSITION'),
    screen('CGR-05', 'Trang nhóm', leader, 'Danh sách nhóm hoặc tạo nhóm thành công',
      'Xem thông tin nhóm và các thao tác quản lý của trưởng nhóm.',
      ['Tên, ảnh, danh sách thành viên và tư cách'], [
        { type: 'keyValue', rows: [{ label: 'Nhóm', value: team, fromField: name, fallbackWhenBlank: true }] },
        { type: 'keyValue', rows: [{ label: 'Ảnh nhóm', value: 'Ảnh minh họa Ánh Sao', fromField: avatar, fallbackWhenBlank: true }] },
        info(['Tư cách', leader], ['Thành viên', '3 / 50']),
        menu({ title: 'Linh', badge: 'Trưởng nhóm' }, { title: 'Minh' }, { title: 'An', badge: 'Bị khóa' }),
        menu({ title: 'Lời mời và thành viên', goto: 'CGR-08', chevron: true },
          { title: 'Hợp tác với cơ sở', goto: 'CGR-09', chevron: true },
          { title: 'Thống kê nhóm', goto: 'CGR-10', chevron: true }),
      ], back('CGR-01'), [go('Nội quy vừa cập nhật', 'CGR-35', 'secondary')]),
    screen('CGR-06', 'Trang nhóm · Thành viên', member, 'Danh sách nhóm hoặc vào nhóm thành công',
      'Xem tư cách và các thao tác dành cho thành viên.',
      ['Tên, ảnh, danh sách thành viên và tư cách'], [
        teamInfo, info(['Tư cách', member], ['Thành viên', '3 / 50']),
        menu({ title: 'Linh', badge: 'Trưởng nhóm' }, { title: 'Minh', badge: 'Bạn' }, { title: 'An' }),
      ], go('Thống kê nhóm', 'CGR-11'), [go('Rời nhóm', 'CGR-17', 'danger'), back('CGR-01'), go('Nội quy vừa cập nhật', 'CGR-29', 'secondary')]),
    screen('CGR-07', 'Vào nhóm', collaborator, 'Tiếp tục theo lời mời trên ứng dụng',
      'Đọc và đồng ý nội quy trước khi gia nhập.',
      ['Tên, ảnh và nội quy nhóm'], [teamInfo, paragraph(rules), check(consent)],
      { ...go('Đồng ý và vào nhóm', 'CGR-06'), requiresChecked: [consent] },
      [go('Chưa đủ điều kiện', 'CGR-13', 'secondary'), go('Chức năng chưa mở', 'CGR-14', 'secondary'), go('Nhóm tạm dừng nhận thành viên', 'CGR-37', 'secondary')], 'FLUTTER_APP',
      ['Nếu đã thuộc nhóm khác hoặc nhóm đủ người, giữ nguyên tư cách hiện tại.']),
    screen('CGR-08', 'Lời mời và thành viên', leader, 'Trang nhóm', 'Quản lý đường dẫn, mã QR và thành viên đang hoạt động.',
      ['Lời mời hiện hành và danh sách thành viên'], [
        info(['Link lời mời', exampleInvite]),
        menu({ title: 'Mã QR của nhóm', icon: 'qr-code', description: 'Minh họa · mở cùng link lời mời', goto: 'CGR-03', chevron: true }),
        buttons({ label: 'Sao chép link', copyText: exampleInvite, feedback: 'Đã sao chép link' },
          go('Xem trước lời mời', 'CGR-03', 'secondary')),
        menu({ title: 'Đổi hoặc thu hồi link', goto: 'CGR-18', chevron: true },
          { title: 'Minh', description: 'Thành viên', goto: 'CGR-19', chevron: true },
          { title: 'An', description: 'Thành viên' }),
      ], go('Đóng nhóm', 'CGR-20', 'danger'), [back('CGR-05')]),
    screen('CGR-09', 'Hợp tác với cơ sở', leader, 'Trang nhóm', 'Xem hợp tác hiện tại và mở thao tác tìm cơ sở.',
      ['Danh sách cơ sở và trạng thái hợp tác'], [
        menu({ title: business, description: 'Bắt đầu 01/12/2026', badge: 'Đang hợp tác', goto: 'CGR-21', chevron: true }),
      ], go('Tìm cơ sở', 'CGR-12'), [back('CGR-05')]),
    screen('CGR-10', 'Thống kê nhóm · Trưởng nhóm', leader, 'Trang nhóm', 'Xem tổng nhóm và mở đơn đủ phạm vi của từng thành viên.',
      ['Tháng, tổng hoa hồng đã ghi sổ và danh sách thành viên hiện tại'], [
        select('Tháng', '12/2026', '11/2026'),
        info(['Tổng hoa hồng tháng', '320.000 ₫'], ['Cách tính', 'Khoản đã ghi sổ theo ngày tạo đơn']),
        paragraph(scopeNote),
      ], go('Xem đơn của Minh', 'CGR-22'), [go('Xếp hạng · Giai đoạn 3', 'CGR-23', 'secondary'), back('CGR-05')]),
    screen('CGR-11', 'Thống kê nhóm · Thành viên', member, 'Trang nhóm', 'Xem tổng hoa hồng nhóm và mở bảng xếp hạng ở giai đoạn 3.',
      ['Tháng và tổng hoa hồng đã ghi sổ'], [
        select('Tháng', '12/2026', '11/2026'),
        info(['Tổng hoa hồng tháng', '320.000 ₫'], ['Cách tính', 'Khoản đã ghi sổ theo ngày tạo đơn']),
      ], go('Xếp hạng · Giai đoạn 3', 'CGR-36'), [back('CGR-06')]),
    screen('CGR-12', 'Tìm cơ sở', leader, 'Hợp tác với cơ sở', 'Chọn quán đang mở chức năng hợp tác cho trưởng nhóm.',
      ['Từ khóa tên quán và kết quả đủ điều kiện'], [
        input('Tên quán', 'Hòa Bình', 'Chỉ hiện quán đang mở chức năng Nhóm CTV cho bạn.'),
        menu({ title: 'Karaoke Hòa Bình', goto: 'CGR-24', chevron: true }),
      ], go('Xem kết quả trống', 'CGR-16', 'secondary'), [back('CGR-09')]),
    screen('CGR-13', 'Chưa đủ điều kiện', collaborator, 'Tạo hoặc vào nhóm', 'Xem những điều kiện cần hoàn tất và giữ nguyên tư cách hiện tại.',
      ['Điều kiện CTV và giới hạn nhóm'], [
        alert('Bạn chưa thể tạo hoặc gia nhập nhóm', 'Bạn cần là CTV đang hoạt động, đã chấp thuận điều khoản CTV, xác nhận đủ 18 tuổi, có hồ sơ danh tính đã xác minh và Mã CTV còn hiệu lực.'),
        paragraph('Nếu đã thuộc nhóm khác, vượt giới hạn số nhóm hoặc nhóm đã đủ người, tư cách hiện có của bạn được giữ nguyên.'),
      ], go('Quay về Nhóm CTV', 'CGR-01')),
    screen('CGR-14', 'Sắp ra mắt', collaborator, 'Tạo hoặc vào nhóm khi C1 đang khóa', 'Thông báo trạng thái khả dụng và giữ đường quản lý nhóm hiện hữu.',
      ['Thông báo Sắp ra mắt'], [
        alert('Sắp ra mắt', 'Tạo và vào nhóm hiện chưa mở. Bạn vẫn có thể xem, rời hoặc đóng nhóm hiện có theo quyền của mình.', 'info'),
      ], go('Quay về Nhóm CTV', 'CGR-01')),
    screen('CGR-15', 'Lời mời hết hiệu lực', 'Người nhận lời mời', 'Mở link đã thay, bị thu hồi hoặc nhóm đã đóng',
      'Biết cần lấy link mới từ trưởng nhóm nếu nhóm còn hoạt động.',
      ['Trạng thái lời mời'], [empty('Lời mời đã hết hiệu lực', 'Liên hệ trưởng nhóm để nhận link mới nếu nhóm vẫn hoạt động.')],
      go('Về trang đăng nhập Blink', 'phone-entry/AUTH-01'), [], 'WEB_PUBLIC'),
    screen('CGR-16', 'Không tìm thấy quán phù hợp', leader, 'Tìm cơ sở không có kết quả',
      'Cho phép đổi từ khóa khi không có cơ sở đủ điều kiện.',
      ['Từ khóa và trạng thái rỗng'], [input('Tên quán'), empty('Không tìm thấy quán phù hợp', 'Hãy thử tên quán khác.')],
      go('Đổi từ khóa', 'CGR-12')),
    screen('CGR-17', 'Rời nhóm', member, 'Trang nhóm của thành viên', 'Xác nhận rời và biết cách xem lại đơn, hoa hồng cá nhân.',
      ['Nhóm đang rời và quyền xem dữ liệu'], [
        alert('Rời Nhóm Ánh Sao?', 'Quyền xem dữ liệu nhóm sẽ kết thúc. Đơn và hoa hồng cá nhân vẫn xem được ở màn hình cá nhân.'),
      ], go('Xác nhận rời nhóm', 'CGR-28', 'danger'), [go('Hủy', 'CGR-06', 'secondary')]),
    screen('CGR-18', 'Thay đổi lời mời', leader, 'Lời mời và thành viên',
      'Đổi link hoặc thu hồi để link và QR cũ hết hiệu lực.',
      ['Link hiện hành và tác động'], [info(['Link hiện hành', exampleInvite]), paragraph('Link và mã QR cũ sẽ không còn dùng được.')],
      go('Đổi link', 'CGR-27'), [go('Thu hồi link', 'CGR-30', 'danger'), go('Hủy', 'CGR-08', 'secondary')]),
    screen('CGR-19', 'Xóa thành viên', leader, 'Danh sách thành viên → Minh',
      'Xác nhận kết thúc tư cách thành viên của Minh.',
      ['Tên thành viên, nhóm và tác động'], [teamInfo, alert('Xóa Minh khỏi nhóm?', 'Đơn và hoa hồng cá nhân của Minh vẫn được lưu.')],
      go('Xác nhận xóa', 'CGR-31', 'danger'), [go('Hủy', 'CGR-08', 'secondary')]),
    screen('CGR-20', 'Đóng nhóm', leader, 'Lời mời và thành viên', 'Xác nhận đóng nhóm và kết thúc quyền xem dữ liệu.',
      ['Tên nhóm, link bị thu hồi và tư cách thành viên kết thúc'], [
        alert('Đóng Nhóm Ánh Sao?', 'Lời mời sẽ bị thu hồi và tư cách thành viên kết thúc. Đơn, hoa hồng cá nhân vẫn xem được ở màn hình cá nhân.'),
      ], go('Xác nhận đóng nhóm', 'CGR-28', 'danger'), [go('Hủy', 'CGR-08', 'secondary')]),
    screen('CGR-21', 'Kết thúc hợp tác', leader, 'Hợp tác với cơ sở → Nhà hàng An Phú',
      'Xác nhận kết thúc hợp tác và làm rõ ảnh hưởng đến đơn mới.',
      ['Tên cơ sở và thời điểm áp dụng'], [info(['Cơ sở', business]), paragraph('Áp dụng ngay cho các đơn tạo sau khi kết thúc hợp tác. Các đơn đã gắn nhóm vẫn giữ lịch sử hiện có.')],
      go('Xác nhận kết thúc', 'CGR-32', 'danger'), [go('Hủy', 'CGR-09', 'secondary')]),
    screen('CGR-22', 'Đơn gắn nhóm của Minh', leader, 'Thống kê nhóm → Minh', 'Đối chiếu các đơn thuộc phạm vi mà trưởng nhóm được xem.',
      ['Tên quán, giờ đặt và trạng thái'], [paragraph(scopeNote), stats], back('CGR-10')),
    screen('CGR-23', 'Xếp hạng · Giai đoạn 3', leader, 'Thống kê nhóm',
      'Minh họa xếp hạng tháng theo số đơn đủ điều kiện của từng thành viên.',
      ['Tháng, biệt danh, hạng và số đơn'], ranking, back('CGR-10')),
    screen('CGR-24', 'Đăng ký hợp tác', leader, 'Tìm cơ sở → Karaoke Hòa Bình',
      'Xác nhận hợp tác để áp dụng ngay với các đơn đủ điều kiện tiếp theo.',
      ['Nhóm, tên quán và tác động'], [teamInfo, info(['Cơ sở', 'Karaoke Hòa Bình']), paragraph('Hợp tác có hiệu lực ngay sau khi đăng ký thành công.')],
      go('Xác nhận đăng ký', 'CGR-33'), [go('Cơ sở vừa đóng chức năng', 'CGR-34', 'secondary'), back('CGR-12')]),
    screen('CGR-25', 'Ảnh nhóm', collaborator, 'Tạo nhóm → Ảnh nhóm', 'Minh họa chọn ảnh đại diện tùy chọn.',
      ['Khu vực chọn ảnh đại diện'], [select(avatar, 'Không dùng ảnh', 'Ảnh minh họa Ánh Sao')],
      { ...go('Dùng ảnh đã chọn', 'CGR-02'), carryFields: [name, avatar] }),
    screen('CGR-26', 'Vào nhóm', collaborator, 'Tiếp tục theo lời mời trên Blink Web',
      'Đọc và đồng ý nội quy trước khi gia nhập trên Blink Web.',
      ['Tên, ảnh và nội quy nhóm'], [teamInfo, paragraph(rules), check(consent)],
      { ...go('Đồng ý và vào nhóm', 'CGR-06'), requiresChecked: [consent] },
      [go('Chưa đủ điều kiện', 'CGR-13', 'secondary'), go('Chức năng chưa mở', 'CGR-14', 'secondary'), go('Nhóm tạm dừng nhận thành viên', 'CGR-37', 'secondary')], 'REACT_PWA'),
    screen('CGR-27', 'Đã đổi lời mời', leader, 'Thay đổi lời mời',
      'Cung cấp link mới cho trưởng nhóm sau khi link cũ hết hiệu lực.',
      ['Link và mã QR mới'], [
        info(['Link mới', exampleInvite + '-moi'], ['Mã QR', 'Đã cấp lại theo link mới']),
        buttons({ label: 'Sao chép link mới', copyText: exampleInvite + '-moi', feedback: 'Đã sao chép link mới' }),
      ], back('CGR-05')),
    screen('CGR-28', 'Nhóm CTV', collaborator, 'Rời hoặc đóng nhóm thành công',
      'Về danh sách nhóm và giữ lối vào lịch sử cá nhân.',
      ['Trạng thái nhóm, lối vào đơn và hoa hồng cá nhân'], [
        empty('Bạn chưa có nhóm đang hoạt động', 'Bạn vẫn có thể xem đơn và hoa hồng cá nhân.'),
        menu({ title: 'Đơn cá nhân', goto: 'collaborator-booking/BOOK-05', chevron: true },
          { title: 'Hoa hồng cá nhân', goto: 'commission-history/COMM-02', chevron: true }),
      ], go('Tạo nhóm', 'CGR-02')),
    screen('CGR-29', 'Nội quy Nhóm CTV đã cập nhật', member, 'Thao tác yêu cầu nội quy hiện hành',
      'Cho thành viên đọc nội quy mới hoặc rời nhóm.',
      ['Nội quy hiện hành và xác nhận'], [paragraph(rules), check(consent)],
      { ...go('Đồng ý và tiếp tục', 'CGR-06'), requiresChecked: [consent] }, [go('Rời nhóm', 'CGR-17', 'danger')]),
    screen('CGR-30', 'Đã thu hồi lời mời', leader, 'Thay đổi lời mời', 'Xác nhận link và mã QR cũ đã hết hiệu lực.',
      ['Trạng thái link lời mời'], [empty('Chưa có lời mời đang hoạt động', 'Link và mã QR trước đó đã bị thu hồi.')],
      go('Tạo link mới', 'CGR-27'), [back('CGR-05')]),
    screen('CGR-31', 'Thành viên đã cập nhật', leader, 'Xóa Minh khỏi nhóm', 'Xem danh sách mới sau khi xóa thành viên.',
      ['Danh sách thành viên hiện tại'], [alert('Đã xóa Minh khỏi nhóm', 'Tư cách thành viên đã kết thúc.', 'success'),
        menu({ title: 'Linh', badge: 'Trưởng nhóm' }, { title: 'An', description: 'Thành viên' })],
      back('CGR-05')),
    screen('CGR-32', 'Hợp tác với cơ sở', leader, 'Kết thúc hợp tác thành công', 'Xem danh sách sau khi làm mới.',
      ['Danh sách hợp tác hiện tại'], [empty('Chưa có hợp tác đang hiệu lực', 'Hợp tác với Nhà hàng An Phú đã kết thúc.')],
      go('Tìm cơ sở', 'CGR-12'), [back('CGR-05')]),
    screen('CGR-33', 'Hợp tác với cơ sở', leader, 'Đăng ký hợp tác thành công', 'Xem kết quả ngay trên danh sách mới.',
      ['Cơ sở và trạng thái'], [menu(
        { title: 'Karaoke Hòa Bình', badge: 'Đang hợp tác', description: 'Vừa đăng ký' },
        { title: business, badge: 'Đang hợp tác', description: 'Từ 01/12/2026', goto: 'CGR-21', chevron: true },
      )], back('CGR-05')),
    screen('CGR-34', 'Cơ sở không còn khả dụng', leader, 'Cơ sở vừa đóng chức năng lúc đăng ký',
      'Hướng dẫn làm mới kết quả và chọn lại.',
      ['Thông báo không khả dụng'], [alert('Chức năng hiện không khả dụng tại cơ sở này', 'Hãy làm mới danh sách để chọn cơ sở khác.')],
      go('Làm mới danh sách', 'CGR-16')),
    screen('CGR-35', 'Nội quy Nhóm CTV đã cập nhật', leader, 'Thao tác yêu cầu nội quy hiện hành',
      'Cho trưởng nhóm đọc nội quy mới hoặc đóng nhóm theo quyền.',
      ['Nội quy hiện hành và xác nhận'], [paragraph(rules), check(consent)],
      { ...go('Đồng ý và tiếp tục', 'CGR-05'), requiresChecked: [consent] }, [go('Đóng nhóm', 'CGR-20', 'danger')]),
    screen('CGR-36', 'Xếp hạng · Giai đoạn 3', member, 'Thống kê nhóm',
      'Minh họa xếp hạng tháng theo số đơn đủ điều kiện của từng thành viên.',
      ['Tháng, biệt danh, hạng và số đơn'], ranking, back('CGR-11')),
    screen('CGR-37', 'Nhóm tạm dừng nhận thành viên', collaborator, 'Gia nhập khi trưởng nhóm đang bị khóa',
      'Thông báo việc gia nhập tạm thời bị chặn và giữ nguyên tư cách hiện tại.',
      ['Tên nhóm và trạng thái nhận thành viên'],
      [teamInfo, alert('Nhóm tạm dừng nhận thành viên mới', 'Bạn có thể mở lại lời mời khi nhóm nhận thành viên trở lại.')],
      go('Quay về Nhóm CTV', 'CGR-01')),
  ],
};

export const businessGroupPartnership: Flow = {
  id: 'business-group-partnership',
  title: 'Nhóm CTV hợp tác với cơ sở',
  role: 'karaoke-owner',
  section: 'staff',
  summary: 'Xem các nhóm CTV đang hợp tác với cơ sở và kết thúc hợp tác theo quyền.',
  source: 'docs/wireframes/blink/collaborator-groups/owner/group-partnership.md',
  actors: [manager],
  environments: ['FLUTTER_APP', 'REACT_PWA'],
  screens: [
    screen('CGP-01', 'Nhóm CTV hợp tác với cơ sở', manager, 'CTV tại cơ sở → Nhóm CTV hợp tác',
      'Xem các nhóm đang hợp tác với cơ sở được chọn.',
      ['Cơ sở, tên và ảnh nhóm, biệt danh trưởng nhóm, thời điểm bắt đầu'], [
        info(['Cơ sở đang chọn', business]),
        menu({ ...teamRow, goto: 'CGP-02' }),
      ], go('Kết thúc hợp tác', 'CGP-02', 'danger'),
      [go('Cơ sở chưa có nhóm', 'CGP-03', 'secondary'), go('Trạng thái thiếu quyền', 'CGP-04', 'secondary')]),
    screen('CGP-02', 'Kết thúc hợp tác với Nhóm Ánh Sao', manager, 'Danh sách nhóm hợp tác',
      'Xác nhận việc kết thúc tại đúng cơ sở và đúng nhóm.',
      ['Nhóm, cơ sở và thời điểm áp dụng'], [info(['Cơ sở', business], ['Nhóm', team]),
        alert('Thay đổi áp dụng ngay', 'Chỉ ảnh hưởng đến các đơn tạo sau thời điểm kết thúc. Đơn đã gắn nhóm vẫn hiển thị theo phạm vi lịch sử hiện có.')],
      go('Xác nhận kết thúc hợp tác', 'CGP-05', 'danger'),
      [go('Hủy', 'CGP-01', 'secondary'), go('Nhóm đã kết thúc hợp tác', 'CGP-06', 'secondary')]),
    screen('CGP-03', 'Nhóm CTV hợp tác với cơ sở', manager, 'Danh sách tại cơ sở chưa có nhóm hợp tác',
      'Hiển thị trạng thái rỗng của cơ sở.',
      ['Cơ sở và trạng thái rỗng'], [info(['Cơ sở đang chọn', business]),
        empty('Cơ sở chưa có nhóm hợp tác', 'Nhóm đăng ký hợp tác thành công sẽ xuất hiện tại đây.')],
      go('Về quản lý CTV', 'business-collaborator-blocking/CTV-01')),
    screen('CGP-04', 'Bạn chưa có quyền kết thúc hợp tác', manager, 'Danh sách dành cho người có quyền xem',
      'Cho phép đọc danh sách mà không thể thực hiện thay đổi.',
      ['Cơ sở, danh sách nhóm và giới hạn quyền'], [info(['Cơ sở đang chọn', business]),
        menu({ ...teamRow, chevron: false }),
        alert('Bạn chưa có quyền kết thúc hợp tác', 'Liên hệ quản lý có quyền để thực hiện thay đổi.')],
      go('Về quản lý CTV', 'business-collaborator-blocking/CTV-01')),
    screen('CGP-05', 'Nhóm CTV hợp tác với cơ sở', manager, 'Xác nhận kết thúc',
      'Trở về danh sách đã làm mới sau khi kết thúc hợp tác.',
      ['Thông báo thành công và danh sách mới'], [
        alert('Đã kết thúc hợp tác với Nhóm Ánh Sao', 'Các đơn đã gắn nhóm vẫn giữ thông tin lịch sử.', 'success'),
        empty('Cơ sở chưa có nhóm hợp tác', 'Danh sách đã được cập nhật.'),
      ], go('Về quản lý CTV', 'business-collaborator-blocking/CTV-01')),
    screen('CGP-06', 'Hợp tác đã kết thúc', manager, 'Trưởng nhóm đã kết thúc trước lúc xác nhận',
      'Làm mới danh sách để phản ánh trạng thái do phía trưởng nhóm cập nhật.',
      ['Thông báo và danh sách mới'], [
        alert('Hợp tác đã kết thúc từ phía trưởng nhóm', 'Danh sách đã được làm mới để phản ánh trạng thái hiện tại.', 'info'),
        empty('Cơ sở chưa có nhóm hợp tác', 'Các đơn cũ vẫn hiển thị theo phạm vi hiện có.'),
      ], go('Về quản lý CTV', 'business-collaborator-blocking/CTV-01')),
  ],
};
