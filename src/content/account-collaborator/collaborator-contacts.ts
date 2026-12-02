import { buttons } from '../helpers.ts';
import { contactDraft } from './collaborator-booking.ts';
import { act, alert, choices, confirm, empty, flow, info, input, menu, submit } from './layout.ts';

const bookingForm = 'collaborator-booking/BOOK-02';
const terms = 'collaborator-booking/BOOK-12';
const signIn = 'phone-entry/AUTH-01';

export const collaboratorContacts = flow(
  'collaborator-customer-contacts',
  'Danh bạ khách hàng CTV',
  'collaborator-contacts/collaborator/collaborator-customer-contacts',
  'Quản lý liên hệ cá nhân và dùng tên, số điện thoại khách khi đặt phòng.',
  'collaborator',
  [
    {
      id: 'CONT-01',
      title: 'Danh bạ khách hàng',
      from: 'Khu vực CTV → Danh bạ',
      goal: 'Tìm theo tên hoặc số điện thoại trong danh bạ của chính CTV.',
      data: ['Tên, số, ghi chú và trang tiếp nếu có'],
      action: 'Thêm khách hàng',
      next: 'CONT-02',
      errors: [
        'Tải lỗi cho thử lại. Hết phiên về đăng nhập và mở lại danh bạ. Thiếu chấp thuận chuyển điều khoản CTV.',
      ],
      layout: [
        input('Tìm tên hoặc số điện thoại'),
        menu({
          title: 'Bảo Ngọc',
          description: '0900000268 · Thường đặt cuối tuần',
          goto: 'CONT-03',
        }),
        act('Thêm khách hàng', 'CONT-02'),
        menu(
          { title: 'Không có quyền hoặc phiên hết hạn', goto: 'CONT-06' },
          { title: 'Danh bạ chưa có liên hệ', goto: 'CONT-07' },
          { title: 'Không tìm thấy theo từ khóa', goto: 'CONT-08' },
        ),
      ],
    },
    {
      id: 'CONT-02',
      title: 'Thêm khách hàng',
      from: 'Danh bạ khách hàng',
      goal: 'Lưu tên và số, có thể thêm ghi chú.',
      data: ['Tên, số điện thoại và ghi chú tùy chọn'],
      action: 'Lưu khách hàng',
      next: 'CONT-01',
      errors: [
        'Trùng số báo tại trường. Thêm lại số từng xóa dùng thông tin mới. Lỗi giữ biểu mẫu và cho lưu lại.',
      ],
      layout: [
        input('Tên khách'),
        input('Điện thoại'),
        { type: 'field', kind: 'textarea', label: 'Ghi chú', helper: 'Không bắt buộc' },
        submit('Lưu khách hàng', 'CONT-01', 'Tên khách', 'Điện thoại'),
        act('Hủy', 'CONT-01'),
      ],
    },
    {
      id: 'CONT-03',
      title: 'Sửa liên hệ',
      from: 'Mở khách hàng từ danh bạ',
      goal: 'Cập nhật giá trị đã lưu hoặc mở xác nhận xóa.',
      data: ['Tên, số điện thoại và ghi chú hiện tại'],
      action: 'Lưu thay đổi',
      next: 'CONT-01',
      errors: ['Nếu liên hệ vừa bị xóa, tải lại danh sách. Hủy giữ nội dung đã lưu.'],
      layout: [
        input('Tên khách', 'Bảo Ngọc'),
        input('Điện thoại', '0900000268'),
        input('Ghi chú', 'Thường đặt cuối tuần'),
        choices(['Lưu thay đổi', 'CONT-01'], ['Xóa liên hệ', 'CONT-05'], ['Hủy', 'CONT-01']),
      ],
    },
    {
      id: 'CONT-04',
      title: 'Chọn khách từ danh bạ',
      from: 'Biểu mẫu đặt phòng của CTV',
      goal: 'Chọn một liên hệ để điền tên và số rồi về biểu mẫu đang soạn.',
      data: ['Tên, số, ghi chú'],
      action: 'Chọn khách',
      next: 'collaborator-booking/BOOK-22',
      errors: [
        'Nếu liên hệ thay đổi hoặc bị xóa sau khi chọn, dữ liệu hợp lệ trên biểu mẫu vẫn dùng cho đơn. Không sửa hoặc khôi phục liên hệ từ biểu mẫu cũ.',
      ],
      layout: [
        input('Tìm tên hoặc số điện thoại'),
        info(['Bảo Ngọc', '0900000268']),
        buttons(
          { label: 'Chọn Bảo Ngọc', goto: 'collaborator-booking/BOOK-22', carryFields: ['Số khách', 'Ghi chú'] },
          { label: 'Quay lại đặt phòng', goto: bookingForm, carryFields: contactDraft },
        ),
      ],
    },
    {
      id: 'CONT-05',
      title: 'Xóa liên hệ',
      from: 'Sửa liên hệ',
      goal: 'Xác nhận xóa khỏi danh bạ cá nhân.',
      data: ['Tên và số của liên hệ đã chọn'],
      action: 'Xóa',
      next: 'CONT-07',
      errors: ['Lỗi mạng giữ liên hệ và cho thử lại. Nếu liên hệ không còn, làm mới danh sách.'],
      layout: [
        info(['Khách hàng', 'Bảo Ngọc · 0900000268']),
        confirm(
          'Xóa liên hệ này khỏi danh bạ?',
          'Thông tin trên các đơn đã tạo được giữ nguyên.',
          ['Xóa', 'CONT-07'],
          ['Hủy', 'CONT-03'],
        ),
      ],
    },
    {
      id: 'CONT-06',
      title: 'Không thể mở danh bạ',
      from: 'Không còn quyền hoặc phiên hết hạn',
      goal: 'Đưa người dùng về phù hợp với trạng thái tài khoản.',
      data: ['Thông báo quyền hoặc phiên'],
      action: 'Về tài khoản',
      next: 'account-profile/PROFILE-01',
      errors: [
        'Dữ liệu đã lưu được giữ. Nếu chỉ thiếu điều khoản thì đọc và đồng ý điều khoản để tiếp tục.',
      ],
      layout: [
        alert(
          'Bạn chưa thể dùng danh bạ',
          'Kiểm tra quyền CTV hoặc đăng nhập lại khi phiên đã hết.',
        ),
        choices(
          ['Về tài khoản', 'account-profile/PROFILE-01'],
          ['Đăng nhập lại', signIn],
          ['Xem điều khoản CTV', terms],
        ),
      ],
    },
    {
      id: 'CONT-07',
      title: 'Danh bạ trống',
      from: 'Chưa từng lưu hoặc đã xóa mọi liên hệ',
      goal: 'Thêm liên hệ đầu tiên.',
      data: ['Danh sách rỗng'],
      action: 'Thêm khách hàng',
      next: 'CONT-02',
      layout: [
        empty('Bạn chưa lưu khách hàng nào', 'Thêm khách để chọn nhanh khi đặt phòng.'),
        act('Thêm khách hàng', 'CONT-02'),
      ],
    },
    {
      id: 'CONT-08',
      title: 'Không tìm thấy khách hàng',
      from: 'Từ khóa không có kết quả',
      goal: 'Giữ từ khóa và cho xóa bộ lọc hoặc thêm khách.',
      data: ['Từ khóa đang tìm'],
      action: 'Xóa từ khóa',
      next: 'CONT-01',
      layout: [
        input('Tìm tên hoặc số điện thoại', '0909999999'),
        empty('Không tìm thấy liên hệ', 'Kiểm tra lại tên hoặc số điện thoại.'),
        choices(['Xóa từ khóa', 'CONT-01'], ['Thêm khách hàng', 'CONT-02']),
      ],
    },
  ],
);
