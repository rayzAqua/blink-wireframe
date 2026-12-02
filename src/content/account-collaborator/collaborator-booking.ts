import type { Block } from '../../domain/types.ts';
import { buttons } from '../helpers.ts';
import { act, alert, check, choices, empty, flow, info, input, menu, select, submit } from './layout.ts';

export const acceptCollaboratorTerms = 'Tôi đã đọc và đồng ý điều khoản CTV';
export const collaboratorTerms: Block[] = [
  info(['Điều khoản CTV', 'Bản 2 · 02/12/2026 · Tóm tắt để xem thử']),
  { type: 'heading', text: 'Đặt phòng và sử dụng dữ liệu khách' },
  { type: 'text', text: 'Dùng thông tin khách để thực hiện đơn do bạn tạo. Chỉ lưu vào danh bạ khi bạn chọn lưu và đơn được tạo thành công.' },
  { type: 'heading', text: 'Quán nguồn và điều kiện hoạt động' },
  { type: 'text', text: 'Chọn quán nguồn sau khi xác nhận. Quán phải đủ điều kiện nhận đặt. Khi bị quán chặn, bạn vẫn có thể đọc đơn đã phát sinh theo quyền hiện hành.' },
];
const rooms = 'collaborator-room-availability/ROOM-01';
const booking = 'collaborator-booking';
const hours = () => [input('Giờ đến', '20:30'), input('Giờ kết thúc', '00:30 ngày mai')];
const customer = () => [
  input('Tên khách', 'Bảo Ngọc'),
  input('Điện thoại', '0900000268'),
  input('Số khách', '8'),
];
const bookingDetails = (room = '101') =>
  info(
    ['Cơ sở', 'Ánh Sao · Quận 3'],
    ['Phòng', room],
    ['Giờ dự kiến', '20:30 – 00:30 ngày mai'],
  );
const details = bookingDetails();
const contactFields = ['Tên khách', 'Điện thoại', 'Số khách', 'Ghi chú'];
const scheduleFields = ['Giờ đến', 'Giờ kết thúc'];
const editFields = [...contactFields, ...scheduleFields];
const requiredEditFields = editFields.filter(label => label !== 'Ghi chú');
const editableBookingDetails = (room: string): Block => ({
  type: 'keyValue',
  rows: [
    { label: 'Cơ sở', value: 'Ánh Sao · Quận 3' },
    { label: 'Phòng', value: room },
    { label: 'Giờ đến', value: '20:30', fromField: 'Giờ đến' },
    { label: 'Giờ kết thúc', value: '00:30 ngày mai', fromField: 'Giờ kết thúc' },
  ],
});
const editedCustomer: Block = {
  type: 'keyValue',
  rows: [
    { label: 'Tên khách', value: 'Bảo Ngọc', fromField: 'Tên khách' },
    { label: 'Điện thoại', value: '0900000268', fromField: 'Điện thoại' },
    { label: 'Số khách', value: '8', fromField: 'Số khách' },
    { label: 'Ghi chú', value: '', fromField: 'Ghi chú' },
  ],
};
const orderDetails = (room: string) => [editableBookingDetails(room), editedCustomer];
const publicActions = (label: string, goto: string) => buttons({ label, goto, carryFields: scheduleFields });
export const contactDraft = contactFields;
const standardForm = (fromContacts = false) => [
  details,
  input('Tên khách', fromContacts ? 'Bảo Ngọc' : ''),
  input('Điện thoại', fromContacts ? '0900000268' : ''),
  input('Số khách', '8'),
  input('Ghi chú'),
  check('Lưu khách vào danh bạ'),
  submit('Tạo đơn', 'BOOK-03', 'Tên khách', 'Điện thoại', 'Số khách'),
  buttons(
    { label: 'Chọn từ danh bạ', goto: 'collaborator-customer-contacts/CONT-04', carryFields: contactDraft },
    { label: 'Chọn lại phòng', goto: rooms },
  ),
  menu({ title: 'Kết quả khi đã có đơn chưa kết thúc', goto: 'BOOK-14' }),
];

export const collaboratorBooking = flow(
  booking,
  'CTV đặt phòng',
  'collaborator-booking-capacity/collaborator/collaborator-booking',
  'Tìm cơ sở, đặt thường hoặc đặt nhanh và theo dõi đơn do chính CTV tạo.',
  'collaborator',
  [
    {
      id: 'BOOK-01',
      title: 'Tìm cơ sở đặt phòng',
      from: 'Khu vực CTV',
      goal: 'Ưu tiên quán nguồn đủ điều kiện, sau đó xếp gần đến xa nếu có vị trí.',
      data: ['Tên, địa chỉ và khoảng cách khi có dữ liệu'],
      action: 'Chọn cơ sở',
      next: rooms,
      errors: [
        'Từ chối vị trí vẫn cho tìm. Nếu không còn nhận đặt thì chọn nơi khác. Với nhà hàng dùng nhãn bàn theo dữ liệu cơ sở.',
      ],
      layout: [
        input('Tên cơ sở hoặc địa chỉ'),
        check('Dùng vị trí hiện tại'),
        menu(
          { title: 'Ánh Sao', description: 'Quận 3 · 1,2 km', badge: 'Quán nguồn', goto: rooms },
          { title: 'Sông Xanh', description: 'Quận 7 · 3,5 km', goto: 'BOOK-15' },
        ),
        choices(
          ['Đơn của tôi', 'BOOK-05'],
          ['Quán nguồn của tôi', 'collaborator-source-business/SRC-01'],
        ),
      ],
    },
    {
      id: 'BOOK-02',
      title: 'Thông tin đặt phòng',
      from: 'Chọn giờ và phòng trống',
      goal: 'Tạo đơn thường với thông tin khách và lịch đã chọn.',
      data: ['Phòng và giờ dự kiến', 'Tên/số điện thoại, số khách, ghi chú'],
      action: 'Tạo đơn',
      next: 'BOOK-03',
      errors: [
        'Nếu phòng vừa được đặt, giữ biểu mẫu và cho chọn lại. Số khách từ 1 đến 1.000 và không quá sức chứa +10. Danh bạ chỉ lưu khi đã chọn và đơn tạo thành công.',
      ],
      layout: standardForm(),
    },
    {
      id: 'BOOK-03',
      title: 'Đơn đặt phòng BK0268',
      from: 'Tạo đơn thường hoặc mở từ Đơn của tôi',
      goal: 'Xem thông tin, chia sẻ link khách và quản lý đơn trước nhận phòng.',
      data: ['Quán, phòng, khung giờ, khách, lịch sử nghiệp vụ', 'Tên và ảnh công việc CTV'],
      action: 'Mở trang khách xác nhận',
      next: 'BOOK-04',
      errors: [
        'Sau nhận phòng hoặc khi kết thúc thì chỉ xem. Khi bị quán chặn, đơn đã phát sinh vẫn còn trong lịch sử nhưng chỉ đọc theo quyền.',
      ],
      layout: [
        ...orderDetails('101'),
        info(
          ['CTV', 'Minh An'],
          ['Trạng thái', 'Chờ khách xác nhận'],
          ['Lịch sử', '20:07 · Minh An tạo đơn'],
        ),
        buttons(
          { label: 'Mở trang khách xác nhận', goto: 'BOOK-04', carryFields: scheduleFields },
          { label: 'Sửa thông tin hoặc đổi lịch', goto: 'BOOK-06', carryFields: editFields },
          { label: 'Hủy đơn', goto: 'BOOK-07' },
        ),
      ],
    },
    {
      id: 'BOOK-04',
      title: 'Xác nhận đặt phòng',
      environment: 'WEB_PUBLIC',
      actor: 'Khách',
      from: 'Link CTV gửi khách cho đơn thường',
      goal: 'Xem và xác nhận thông tin đơn theo link công khai.',
      data: ['Quán, phòng, giờ, biệt danh công khai của CTV'],
      action: 'Xác nhận đơn',
      next: 'BOOK-17',
      errors: ['Link hết hạn hoặc đơn đã đổi thì thông báo theo trạng thái hiện tại.'],
      layout: [editableBookingDetails('101'), info(['Mã đơn', 'BK0268'], ['CTV', 'Minh An']), publicActions('Xác nhận đơn', 'BOOK-17')],
    },
    {
      id: 'BOOK-05',
      title: 'Đơn của tôi',
      from: 'Khu vực CTV hoặc tài khoản',
      goal: 'Tra cứu đơn tự tạo tại mọi cơ sở, mới nhất trước.',
      data: ['Tên quán, phòng, mã, khách, giờ dự kiến và trạng thái'],
      action: 'Mở đơn',
      errors: [
        'Chưa có đơn phù hợp cho bỏ lọc. Tải thêm giữ bộ lọc. Tạm khóa giữ quyền đọc nếu đủ điều kiện; chấm dứt tư cách thì dừng quyền đọc.',
      ],
      layout: [
        select('Quán', 'Tất cả quán', 'Ánh Sao', 'Sông Xanh'),
        select(
          'Trạng thái',
          'Tất cả',
          'Đang chờ',
          'Đã xác nhận',
          'Đang sử dụng',
          'Đã hủy',
          'Hoàn thành',
        ),
        select('Ngày tạo', '7 ngày qua', '30 ngày qua'),
        menu(
          {
            title: 'BK0268 · Phòng 101',
            description: 'Ánh Sao · Bảo Ngọc · 20:30',
            badge: 'Đặt thường',
            goto: 'BOOK-03',
          },
          {
            title: 'BK0267 · Phòng 101',
            description: 'Ánh Sao · 20:30 · Đã xác nhận',
            badge: 'Đặt nhanh',
            goto: 'BOOK-10',
          },
          {
            title: 'BK0266 · Đã hủy',
            description: 'Sông Xanh · Bảo Ngọc · 19:00',
            goto: 'BOOK-20',
          },
        ),
      ],
    },
    {
      id: 'BOOK-06',
      title: 'Sửa đơn đặt phòng',
      from: 'Chi tiết đơn chưa nhận phòng',
      goal: 'Sửa thông tin khách hoặc đổi lịch/phòng cùng quán.',
      data: ['Giá trị hiện tại, lịch và phòng'],
      action: 'Lưu thay đổi',
      next: 'BOOK-03',
      errors: [
        'Tải lại nếu dữ liệu vừa đổi. Trùng lịch hoặc phòng không đủ chỗ thì giữ biểu mẫu để chọn lại. Giữ phòng cũ vẫn cần kiểm tra lịch mới.',
      ],
      layout: [
        info(['Mã đơn', 'BK0268'], ['Cơ sở', 'Ánh Sao · Quận 3'], ['Phòng hiện tại', '101']),
        ...customer(),
        ...hours(),
        input('Ghi chú'),
        buttons(
          { label: 'Lưu thay đổi', goto: 'BOOK-03', carryFields: editFields, requiresFilled: requiredEditFields },
          { label: 'Đổi phòng cùng quán', goto: 'BOOK-18', carryFields: editFields },
          { label: 'Quay lại', goto: 'BOOK-03' },
        ),
      ],
    },
    {
      id: 'BOOK-07',
      title: 'Hủy đơn BK0268',
      from: 'Chi tiết đơn trước khi nhận phòng',
      goal: 'Nhập lý do và xác nhận hủy.',
      data: ['Mã đơn và lý do bắt buộc'],
      action: 'Xác nhận hủy',
      next: 'BOOK-13',
      errors: ['Đơn vừa nhận phòng thì tải lại và báo không thể hủy. Lịch sử đơn vẫn được lưu.'],
      layout: [
        details,
        { type: 'field', kind: 'textarea', label: 'Lý do hủy', helper: 'Bắt buộc' },
        submit('Xác nhận hủy', 'BOOK-13', 'Lý do hủy'),
        act('Giữ đơn', 'BOOK-03'),
      ],
    },
    {
      id: 'BOOK-08',
      title: 'Xác nhận đặt nhanh',
      from: 'Nút Đặt nhanh tại cơ sở',
      goal: 'Xác nhận để hệ thống tự chọn phòng và khung giờ.',
      data: ['Cơ sở', 'Thời lượng dự kiến 4 giờ'],
      action: 'Xác nhận',
      next: 'BOOK-09',
      errors: [
        'Đang gửi khóa nút. Nếu chưa rõ kết quả, kiểm tra cùng yêu cầu. Hết phòng hoặc đã có đơn chưa kết thúc thì hiển thị kết quả tương ứng.',
      ],
      layout: [
        info(['Cơ sở', 'Ánh Sao'], ['Thời lượng dự kiến', '4 giờ']),
        alert('Phòng được chọn tự động', 'Cơ sở sẽ xác nhận sau khi nhận được yêu cầu.', 'info'),
        choices(['Xác nhận', 'BOOK-09'], ['Quay lại', rooms]),
        menu(
          { title: 'Kết quả khi đã có đơn chưa kết thúc', goto: 'BOOK-14' },
          { title: 'Kết quả khi không còn phòng', goto: 'collaborator-room-availability/ROOM-03' },
          { title: 'Kết quả khi mất kết nối', goto: 'BOOK-16' },
        ),
      ],
    },
    {
      id: 'BOOK-09',
      title: 'Đang chờ cơ sở xác nhận',
      from: 'Backend đã tạo đơn đặt nhanh',
      goal: 'Hiển thị kết quả giữ phòng và hạn xác nhận riêng biệt.',
      data: ['Mã đơn, phòng, thời gian giữ và hạn xác nhận'],
      action: 'Xem đơn của tôi',
      next: 'BOOK-05',
      errors: [
        'Link khách chỉ xuất hiện sau khi cơ sở xác nhận. Quá hạn thì tải lại trạng thái hủy.',
      ],
      layout: [
        details,
        info(['Mã đơn', 'BK0267'], ['Hạn cơ sở xác nhận', '20:17']),
        alert('Đang chờ cơ sở xác nhận', 'Bạn sẽ nhận thông báo khi cơ sở xác nhận.', 'info'),
        choices(['Xem đơn của tôi', 'BOOK-05'], ['Nhận xác nhận từ cơ sở', 'BOOK-10']),
      ],
    },
    {
      id: 'BOOK-10',
      title: 'Đơn nhanh đã xác nhận',
      from: 'Cơ sở xác nhận hoặc thông báo được mở',
      goal: 'Xem trạng thái mới và chia sẻ trang xem đơn cho khách.',
      data: ['Đã xác nhận, chưa sử dụng', 'Mã đơn, phòng, lịch và CTV'],
      action: 'Mở link xem đơn',
      next: 'BOOK-11',
      errors: ['Đã xác nhận hay đang sử dụng vẫn giới hạn một đơn chưa kết thúc tại quán.'],
      layout: [
        details,
        info(
          ['Mã đơn', 'BK0267'],
          ['Trạng thái', 'Đã xác nhận'],
          ['Lịch sử', '20:12 · Cơ sở xác nhận'],
        ),
        choices(['Mở link xem đơn', 'BOOK-11'], ['Đơn của tôi', 'BOOK-05']),
      ],
    },
    {
      id: 'BOOK-11',
      title: 'Thông tin phòng đã đặt',
      environment: 'WEB_PUBLIC',
      actor: 'Khách',
      from: 'Link xem đơn nhanh đã xác nhận',
      goal: 'Cho khách xem lịch đặt đã được xác nhận.',
      data: ['Quán, phòng, giờ và trạng thái'],
      action: 'Xem thông tin',
      layout: [
        details,
        info(['Mã đơn', 'BK0267']),
        alert('Cơ sở đã xác nhận', 'Bạn có thể đến theo khung giờ đã đặt.', 'success'),
      ],
    },
    {
      id: 'BOOK-12',
      title: 'Cập nhật điều khoản CTV',
      from: 'Phòng tại Ánh Sao → Đặt nhanh yêu cầu chấp thuận điều khoản mới',
      goal: 'Chấp thuận phiên bản hiện hành trước thao tác.',
      data: ['Tiêu đề, phiên bản và tài liệu'],
      action: 'Đồng ý và tiếp tục',
      next: 'BOOK-08',
      errors: [
        'Nếu phiên bản vừa đổi, tải và đọc lại. Thoát giữ hồ sơ và đơn; chấp thuận không khôi phục tư cách bị khóa.',
      ],
      layout: [
        ...collaboratorTerms,
        check(acceptCollaboratorTerms),
        {
          type: 'actions',
          buttons: [
            {
              label: 'Đồng ý và tiếp tục',
              goto: 'BOOK-08',
              requiresChecked: [acceptCollaboratorTerms],
            },
            { label: 'Thoát về hồ sơ công việc', goto: 'collaborator-work-profile/WORK-01' },
          ],
        },
      ],
    },
    {
      id: 'BOOK-13',
      title: 'Đơn đã hủy',
      from: 'Chi tiết đơn hủy hoặc hết hạn',
      goal: 'Xem kết quả cuối và tra lại lịch sử.',
      data: ['Mã đơn, lý do, lịch sử'],
      action: 'Đặt phòng khác',
      next: 'BOOK-01',
      layout: [
        info(['Mã đơn', 'BK0268'], ['Trạng thái', 'Đã hủy'], ['Lý do', 'Khách thay đổi kế hoạch']),
        choices(['Đặt phòng khác', 'BOOK-01'], ['Về Đơn của tôi', 'BOOK-05']),
      ],
    },
    {
      id: 'BOOK-14',
      title: 'Bạn đã có đơn chưa kết thúc',
      from: 'Cơ sở từ chối tạo thêm đơn',
      goal: 'Mở đơn hiện tại tại cùng cơ sở hoặc quay lại.',
      data: ['Quán và đơn đang hoạt động'],
      action: 'Mở đơn',
      next: 'BOOK-10',
      errors: [
        'Áp dụng với cả đơn thường và đặt nhanh. Đơn đã hủy, hết hạn hoặc kết thúc cho phép tạo đơn tiếp theo.',
      ],
      layout: [
        info(['Cơ sở', 'Ánh Sao · Quận 3'], ['Đơn hiện tại', 'BK0267 · Đã xác nhận']),
        alert('Bạn đã có một đơn chưa kết thúc tại quán này', 'Mở đơn hiện tại để xem chi tiết.'),
        choices(['Mở đơn', 'BOOK-10'], ['Quay lại', 'BOOK-01']),
      ],
    },
    {
      id: 'BOOK-15',
      title: 'Cơ sở chưa nhận đặt',
      from: 'Cơ sở vừa thay đổi khả dụng',
      goal: 'Chọn nơi khác khi nơi vừa mở không còn nhận đặt.',
      data: ['Tên cơ sở và trạng thái'],
      action: 'Chọn cơ sở khác',
      next: 'BOOK-01',
      layout: [
        alert('Sông Xanh hiện chưa nhận đặt', 'Bạn có thể tìm cơ sở khác.'),
        act('Chọn cơ sở khác', 'BOOK-01'),
      ],
    },
    {
      id: 'BOOK-16',
      title: 'Chưa rõ kết quả đặt nhanh',
      from: 'Kết nối gián đoạn trong lúc tạo đơn',
      goal: 'Kiểm tra kết quả yêu cầu đang có trước khi tiếp tục.',
      data: ['Yêu cầu gửi chưa có phản hồi'],
      action: 'Kiểm tra lại',
      next: 'BOOK-09',
      errors: [
        'Thử lại cùng yêu cầu để tránh tạo đơn thứ hai. Nếu hết phòng, tải lại ở quán đang xem.',
      ],
      layout: [
        alert('Chưa xác định được kết quả', 'Kiểm tra yêu cầu trước khi đặt lại.'),
        choices(['Kiểm tra lại', 'BOOK-09'], ['Đơn của tôi', 'BOOK-05']),
      ],
    },
    {
      id: 'BOOK-17',
      title: 'Đơn đã xác nhận',
      environment: 'WEB_PUBLIC',
      actor: 'Khách',
      from: 'Khách xác nhận đơn thường thành công',
      goal: 'Hiển thị thông tin đã xác nhận.',
      data: ['Trạng thái và lịch đặt'],
      action: 'Xem giờ đến',
      layout: [
        editableBookingDetails('101'),
        info(['Mã đơn', 'BK0268']),
        alert('Đã xác nhận', 'Cơ sở ghi nhận thông tin đặt phòng của bạn.', 'success'),
      ],
    },
    {
      id: 'BOOK-18',
      title: 'Chọn phòng khác cho BK0268',
      from: 'Sửa đơn BK0268 → Đổi phòng cùng quán',
      goal: 'Tìm phòng trống cùng quán cho đơn đang sửa.',
      data: ['Mã đơn, cơ sở, giờ và phòng khả dụng'],
      action: 'Chọn phòng trống',
      next: 'BOOK-19',
      layout: [
        editableBookingDetails('101'),
        info(['Mã đơn', 'BK0268']),
        info(['Phòng 103', 'Tầng 1 · 14 khách · Còn trống']),
        buttons(
          { label: 'Chọn phòng 103', goto: 'BOOK-19', carryFields: editFields },
          { label: 'Giữ phòng 101', goto: 'BOOK-06', carryFields: editFields },
        ),
      ],
    },
    {
      id: 'BOOK-19',
      title: 'Cập nhật phòng cho BK0268',
      from: 'Chọn phòng 103 cùng quán',
      goal: 'Giữ thông tin khách và cập nhật phòng của đơn đã có.',
      data: ['Mã đơn, phòng mới, thông tin khách và lịch'],
      action: 'Lưu thay đổi',
      next: 'BOOK-21',
      layout: [
        info(['Mã đơn', 'BK0268'], ['Cơ sở', 'Ánh Sao · Quận 3'], ['Phòng', '103']),
        ...customer(),
        ...hours(),
        input('Ghi chú'),
        buttons(
          { label: 'Lưu thay đổi', goto: 'BOOK-21', carryFields: editFields, requiresFilled: requiredEditFields },
          { label: 'Chọn phòng khác', goto: 'BOOK-27', carryFields: editFields },
        ),
      ],
    },
    {
      id: 'BOOK-20',
      title: 'Đơn BK0266 đã hủy',
      from: 'Đơn của tôi → BK0266',
      goal: 'Xem kết quả cuối của đơn đã hủy tại Sông Xanh.',
      data: ['Mã đơn, quán, lý do, trạng thái'],
      action: 'Về Đơn của tôi',
      next: 'BOOK-05',
      layout: [
        info(['Mã đơn', 'BK0266'], ['Cơ sở', 'Sông Xanh'], ['Trạng thái', 'Đã hủy'], ['Lý do', 'Khách thay đổi kế hoạch']),
        act('Về Đơn của tôi', 'BOOK-05'),
      ],
    },
    {
      id: 'BOOK-21',
      title: 'Đơn đặt phòng BK0268 đã cập nhật',
      from: 'Lưu thay đổi phòng trong BK0268',
      goal: 'Hiển thị trạng thái và phòng mới của cùng đơn.',
      data: ['Mã đơn, phòng cập nhật và trạng thái'],
      action: 'Mở trang khách xác nhận',
      next: 'BOOK-23',
      layout: [
        ...orderDetails('103'),
        info(['Mã đơn', 'BK0268'], ['Trạng thái', 'Chờ khách xác nhận'], ['Lịch sử', 'Minh An đổi phòng 101 sang 103']),
        buttons(
          { label: 'Mở trang khách xác nhận', goto: 'BOOK-23', carryFields: scheduleFields },
          { label: 'Sửa thông tin hoặc đổi lịch', goto: 'BOOK-19', carryFields: editFields },
        ),
      ],
    },
    {
      id: 'BOOK-22',
      title: 'Thông tin đặt phòng',
      from: 'Chọn Bảo Ngọc từ danh bạ',
      goal: 'Điền thông tin liên hệ vào biểu mẫu hiện tại.',
      data: ['Phòng và giờ dự kiến', 'Tên và số của liên hệ đã chọn'],
      action: 'Tạo đơn',
      next: 'BOOK-03',
      layout: standardForm(true),
    },
    {
      id: 'BOOK-23',
      title: 'Xác nhận đặt phòng',
      environment: 'WEB_PUBLIC',
      actor: 'Khách',
      from: 'Link đơn BK0268 sau khi đổi phòng',
      goal: 'Xác nhận đơn có phòng đã cập nhật.',
      data: ['Mã đơn, phòng cập nhật, giờ và biệt danh CTV'],
      action: 'Xác nhận đơn',
      next: 'BOOK-24',
      layout: [
        editableBookingDetails('103'),
        info(['Mã đơn', 'BK0268'], ['CTV', 'Minh An']),
        publicActions('Xác nhận đơn', 'BOOK-24'),
      ],
    },
    {
      id: 'BOOK-24',
      title: 'Đơn đã xác nhận',
      environment: 'WEB_PUBLIC',
      actor: 'Khách',
      from: 'Khách xác nhận đơn sau đổi phòng',
      goal: 'Hiển thị phòng đã đổi của cùng đơn.',
      data: ['Mã đơn, trạng thái và lịch đặt'],
      action: 'Xem giờ đến',
      layout: [
        editableBookingDetails('103'),
        info(['Mã đơn', 'BK0268']),
        alert('Đã xác nhận', 'Cơ sở ghi nhận thông tin đặt phòng của bạn.', 'success'),
      ],
    },
    {
      id: 'BOOK-25',
      title: 'Đơn đã phát sinh',
      from: 'Tài khoản tạm khóa hoặc mất quán nguồn',
      goal: 'Tra cứu đơn đã phát sinh trong phạm vi chỉ đọc.',
      data: ['Mã đơn, cơ sở, lịch, trạng thái'],
      action: 'Xem lịch sử đơn',
      layout: [
        info(['BK0268', 'Ánh Sao · Phòng 101 · 20:30']),
        act('Xem chi tiết BK0268', 'BOOK-26'),
      ],
    },
    {
      id: 'BOOK-26',
      title: 'Lịch sử đơn BK0268',
      from: 'Đơn đã phát sinh → BK0268',
      goal: 'Hiển thị lịch sử đơn theo quyền chỉ đọc.',
      data: ['Mã đơn, khách, lịch sử nghiệp vụ'],
      action: 'Về đơn đã phát sinh',
      next: 'BOOK-25',
      layout: [
        details,
        info(['Mã đơn', 'BK0268'], ['Khách', 'Bảo Ngọc'], ['Lịch sử', 'Minh An tạo đơn']),
        act('Về đơn đã phát sinh', 'BOOK-25'),
      ],
    },
    {
      id: 'BOOK-27',
      title: 'Chọn phòng khác cho BK0268',
      from: 'Sửa đơn BK0268 tại phòng 103 → Chọn phòng khác',
      goal: 'Đổi phòng cùng quán và giữ biểu mẫu đang sửa.',
      data: ['Mã đơn, phòng hiện tại và phòng khả dụng'],
      action: 'Chọn phòng',
      next: 'BOOK-06',
      layout: [
        editableBookingDetails('103'),
        info(['Mã đơn', 'BK0268'], ['Phòng có thể chọn', '101 · Tầng 1 · 12 khách']),
        buttons(
          { label: 'Chọn phòng 101', goto: 'BOOK-06', carryFields: editFields },
          { label: 'Giữ phòng 103', goto: 'BOOK-19', carryFields: editFields },
        ),
      ],
    },
  ],
  'setup',
);

export const collaboratorRoomDisplay = flow(
  'collaborator-room-availability',
  'Phòng CTV có thể đặt',
  'collaborator-room-availability/collaborator/collaborator-room-display',
  'Xem phòng tại cơ sở đang chọn, lọc và đặt thường hoặc đặt nhanh.',
  'collaborator',
  [
    {
      id: 'ROOM-01',
      title: 'Ánh Sao · Danh sách phòng',
      from: 'Tìm cơ sở hoặc xem quán nguồn',
      goal: 'Xem phòng có thể nhận đặt và khởi tạo đặt thường hoặc đặt nhanh.',
      data: ['Phòng, ảnh, giá giờ và trạng thái hiển thị'],
      action: 'Chọn phòng trống',
      next: 'ROOM-02',
      errors: [
        'Ẩn phòng/tầng đóng. Phòng không mở theo chính sách hiển thị giống Đã đặt. Tìm kiếm, lọc tầng và phân trang giữ nhóm phòng mở đặt.',
      ],
      layout: [
        input('Tìm phòng'),
        select('Lọc tầng', 'Tất cả tầng', 'Tầng 1', 'Tầng 2'),
        {
          type: 'cardList',
          items: [
            {
              title: 'Phòng 101',
              subtitle: 'Tầng 1 · 12 khách · 320.000 ₫/giờ',
              badge: 'Trống',
              tone: 'success',
              goto: 'ROOM-02',
            },
            {
              title: 'Phòng 102',
              subtitle: 'Tầng 1 · 16 khách · 390.000 ₫/giờ',
              badge: 'Đã đặt',
              tone: 'neutral',
            },
          ],
        },
        choices(['Đặt nhanh', `${booking}/BOOK-08`], ['Đổi cơ sở', `${booking}/BOOK-01`]),
        act('Điều khoản mới trước khi đặt nhanh', `${booking}/BOOK-12`),
      ],
    },
    {
      id: 'ROOM-02',
      title: 'Chọn giờ đặt Phòng 101',
      from: 'Chọn phòng trống',
      goal: 'Kiểm tra khả năng đặt theo giờ và số khách.',
      data: ['Sức chứa danh nghĩa, giá theo giờ và lịch'],
      action: 'Tiếp tục nhập khách',
      next: `${booking}/BOOK-02`,
      errors: [
        'Nhận tối đa sức chứa + 10 và không quá 1.000 khách. Tải lại khi lịch đổi; nếu phòng không còn phù hợp thì chọn lại.',
      ],
      layout: [
        info(['Sức chứa danh nghĩa', '12 khách'], ['Giá khung giờ tối', '320.000 ₫/giờ']),
        ...hours(),
        input('Số khách', '8'),
        choices(['Tiếp tục nhập khách', `${booking}/BOOK-02`], ['Chọn phòng khác', 'ROOM-01']),
      ],
    },
    {
      id: 'ROOM-03',
      title: 'Hiện không có phòng phù hợp',
      from: 'Kết quả tìm phòng trống hoặc đặt nhanh thất bại',
      goal: 'Thử lại ở cơ sở đang chọn.',
      data: ['Không có phòng phù hợp'],
      action: 'Tải lại',
      next: 'ROOM-01',
      errors: ['Nếu mất phản hồi của đặt nhanh thì kiểm tra cùng yêu cầu trước khi thử lại.'],
      layout: [
        empty(
          'Hiện không có phòng phù hợp để đặt',
          'Tải lại danh sách để kiểm tra tình trạng mới nhất.',
        ),
        choices(['Tải lại', 'ROOM-01'], ['Kiểm tra yêu cầu đặt nhanh', `${booking}/BOOK-16`]),
      ],
    },
  ],
  'setup',
);
