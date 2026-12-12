import type { EnvironmentId } from '../../domain/types.ts';
import { buttons } from '../helpers.ts';
import { act, alert, check, choices, flow, info, input, menu, password, submit } from './layout.ts';

const account = 'account-profile/PROFILE-01';
const signIn = 'phone-entry/AUTH-01';
const terms = 'auth-policy-reconsent/CONSENT-04';
const deletionUrl = 'https://blinkgo.tech/account/delete';
const ageConfirmation = 'Tôi xác nhận đã đủ 18 tuổi trở lên';

function accountDeletionSteps(channel: 'app' | 'web') {
  const environment: EnvironmentId = channel === 'app' ? 'FLUTTER_APP' : 'WEB_AUTHENTICATED';
  const previewUrl = channel === 'web' ? deletionUrl : undefined;
  const prefix = channel === 'app' ? 'DEL-APP' : 'DEL-WEB';
  const id = (step: string) => `${prefix}-${step}`;
  const exit = channel === 'app' ? 'DEL-SECURITY' : 'DEL-PUBLIC';
  return [
    {
      id: id('WARNING'),
      title: 'Cảnh báo xóa tài khoản',
      environment, previewUrl,
      from: channel === 'app' ? 'Tài khoản → Bảo mật → Xóa tài khoản' : 'Trang xóa tài khoản sau khi đăng nhập',
      goal: 'Xác nhận người dùng hiểu hậu quả trước khi kiểm tra điều kiện xóa.',
      data: ['Thao tác vĩnh viễn', 'Quay lại hoặc tiếp tục'],
      action: 'Tiếp tục',
      next: id('VERIFY'),
      layout: [
        alert('Bạn có chắc muốn xóa tài khoản?', 'Thao tác này là vĩnh viễn.', 'danger'),
        choices(['Tiếp tục', id('VERIFY')], ['Quay lại', exit]),
        menu({ title: 'Kết quả mô phỏng', description: 'Tài khoản chưa đủ điều kiện', goto: id('BLOCKED') }),
      ],
    },
    {
      id: id('BLOCKED'),
      title: 'Chưa thể xóa',
      environment, previewUrl,
      from: 'Kết quả kiểm tra điều kiện xóa',
      goal: 'Hiển thị những lý do đang áp dụng cùng cách xử lý.',
      data: ['Cơ sở chưa chấm dứt hợp tác', 'Đơn chưa kết thúc', 'Ca thu ngân đang mở'],
      action: 'Kiểm tra lại',
      next: id('WARNING'),
      layout: [
        alert('Tài khoản chưa đủ điều kiện', 'Xử lý các mục đang áp dụng rồi quay lại kiểm tra.'),
        menu(
          { title: 'Bạn còn đứng tên cơ sở chưa chấm dứt hợp tác với Blink.', description: 'Hoàn tất việc chấm dứt qua quy trình của cơ sở.' },
          { title: 'Bạn còn đơn do mình tạo chưa kết thúc.', description: 'Xử lý các đơn này ở màn hình quản lý đơn.' },
          { title: 'Bạn còn ca thu ngân đang mở.', description: 'Kết thúc ca tại quầy thu ngân.' },
        ),
        choices(['Kiểm tra lại', id('WARNING')], ['Quay lại', exit]),
      ],
    },
    {
      id: id('VERIFY'),
      title: 'Xác minh để xóa tài khoản',
      environment, previewUrl,
      from: 'Kiểm tra điều kiện thành công',
      goal: 'Cho người dùng chọn trong các phương thức xác minh khả dụng.',
      data: ['Mật khẩu', 'Mã gửi tới số điện thoại'],
      action: 'Chọn cách xác minh',
      layout: [
        menu(
          { title: 'Nhập mật khẩu', goto: id('PASSWORD') },
          { title: 'Nhập mã gửi tới số điện thoại', description: '090 ••• •• 68', goto: id('OTP') },
        ),
        act('Quay lại', id('WARNING')),
      ],
    },
    {
      id: id('PASSWORD'),
      title: 'Nhập mật khẩu',
      environment, previewUrl,
      from: 'Xác minh để xóa tài khoản',
      goal: 'Xác minh chính chủ trước khi gửi yêu cầu xóa.',
      data: ['Mật khẩu hiện tại', 'Thao tác xóa vĩnh viễn'],
      action: 'Xóa tài khoản',
      next: id('PENDING'),
      errors: ['Mật khẩu sai hiển thị tại trường. Điều kiện thay đổi đưa về màn Chưa thể xóa.'],
      layout: [
        password('Mật khẩu hiện tại'),
        buttons({ label: 'Xóa tài khoản', goto: id('PENDING'), variant: 'danger', requiresFilled: ['Mật khẩu hiện tại'] }),
        act('Đổi phương thức', id('VERIFY')),
      ],
    },
    {
      id: id('OTP'),
      title: 'Nhập mã xác minh',
      environment, previewUrl,
      from: 'Chọn xác minh số điện thoại',
      goal: 'Nhập mã được gửi tới số điện thoại đã xác minh.',
      data: ['Số đã che', 'Mã xác minh', 'Gửi mã mới'],
      action: 'Xóa tài khoản',
      next: id('PENDING'),
      errors: ['Mã sai hiện lỗi tại trường. Mã hết hạn cho yêu cầu mã mới. Nếu điều kiện thay đổi, quay về màn Chưa thể xóa.'],
      layout: [
        info(['Gửi mã đến', '090 ••• •• 68']),
        input('Mã xác minh'),
        buttons(
          { label: 'Xóa tài khoản', goto: id('PENDING'), variant: 'danger', requiresFilled: ['Mã xác minh'] },
          { label: 'Gửi mã mới', variant: 'secondary', feedback: 'Đã yêu cầu mã mới trong bản mô phỏng.' },
        ),
        act('Đổi phương thức', id('VERIFY')),
      ],
    },
    {
      id: id('PENDING'),
      title: 'Đang xử lý yêu cầu xóa',
      environment, previewUrl,
      from: 'Yêu cầu xóa đã được tiếp nhận',
      goal: 'Cho biết yêu cầu đang xử lý khi chưa có kết quả hoàn tất.',
      data: ['Đang xử lý yêu cầu xóa'],
      action: 'Xem kết quả mô phỏng',
      next: id('DONE'),
      errors: ['Nếu kết quả gửi chưa rõ, kiểm tra trạng thái theo API trước khi thông báo thành công.'],
      layout: [
        alert('Đang xử lý yêu cầu xóa', 'Yêu cầu đã được tiếp nhận.', 'info'),
        menu({ title: 'Trạng thái mô phỏng · Đã hoàn tất', goto: id('DONE') }),
      ],
      back: false,
    },
    {
      id: id('DONE'),
      title: 'Tài khoản của bạn đã được xóa',
      environment, previewUrl,
      from: 'Hệ thống xác nhận đã hoàn tất',
      goal: 'Kết thúc luồng sau khi quyền truy cập đã bị thu hồi.',
      data: ['Tài khoản của bạn đã được xóa'],
      action: 'Về trang đăng nhập',
      next: signIn,
      errors: ['Hợp đồng API sẽ xác định cách xem kết quả sau khi phiên bị thu hồi.'],
      layout: [alert('Tài khoản của bạn đã được xóa', 'Phiên đăng nhập đã kết thúc.', 'success'), act('Về trang đăng nhập', signIn)],
      back: false,
    },
  ];
}

export const accountDeletion = flow(
  'account-deletion',
  'Xóa tài khoản',
  'authentication/common/account-deletion',
  'Bản bàn giao xóa tài khoản cá nhân từ Bảo mật hoặc trang web công khai.',
  'blink-common',
  [
    {
      id: 'DEL-SECURITY', title: 'Bảo mật', from: 'Tài khoản → Bảo mật',
      goal: 'Mở các cài đặt bảo mật và luồng xóa tài khoản.',
      data: ['Đổi mật khẩu', 'Thiết bị đăng nhập', 'Xóa tài khoản'],
      action: 'Xóa tài khoản', next: 'DEL-APP-WARNING',
      layout: [
        menu(
          { title: 'Đổi mật khẩu', goto: 'password-recovery/PASS-03' },
          { title: 'Thiết bị đăng nhập', goto: 'sign-in-sessions/SESS-01' },
          { title: 'Xóa tài khoản', badge: 'Bản bàn giao', tone: 'danger', goto: 'DEL-APP-WARNING' },
        ),
        act('Xem cửa vào từ web', 'DEL-PUBLIC'),
      ],
    },
    {
      id: 'DEL-PUBLIC', title: 'Xóa tài khoản Blink', environment: 'WEB_PUBLIC',
      from: deletionUrl, previewUrl: deletionUrl, goal: 'Yêu cầu đăng nhập trước khi mở thao tác xóa.',
      data: ['Blink', 'Đăng nhập để tiếp tục'], action: 'Đăng nhập để tiếp tục',
      next: 'DEL-RETURN',
      layout: [act('Đăng nhập để tiếp tục', 'DEL-RETURN')],
      back: false,
    },
    {
      id: 'DEL-RETURN', title: 'Tiếp tục xóa tài khoản', environment: 'TRANSITION',
      from: 'Đăng nhập từ trang xóa tài khoản Blink', previewUrl: deletionUrl, goal: 'Trở về đúng trang xóa sau khi đăng nhập.',
      data: ['Trạng thái đăng nhập', 'Đích /account/delete'], action: 'Quay lại trang xóa',
      next: 'DEL-WEB-WARNING',
      layout: [
        alert('Mô phỏng phiên đăng nhập', 'Sau khi đăng nhập, Blink quay lại đúng trang xóa tài khoản.', 'info'),
        act('Quay lại trang xóa', 'DEL-WEB-WARNING'),
      ],
    },
    ...accountDeletionSteps('app'),
    ...accountDeletionSteps('web'),
  ],
);

function registrationSteps(environment: 'FLUTTER_APP' | 'REACT_PWA', prefix: string) {
  const otp = `${prefix}-OTP`;
  const complete = `${prefix}-COMPLETE`;
  const ready = `${prefix}-READY`;
  const name = 'Mật khẩu mới';
  const acceptTerms = 'Tôi đồng ý Điều khoản sử dụng';
  const acceptPrivacy = 'Tôi đồng ý Chính sách quyền riêng tư';
  return [
    {
      id: otp, title: 'Xác minh số điện thoại', environment,
      from: 'Đăng ký bằng điện thoại hoặc cần tạo tài khoản khi đăng nhập liên kết',
      goal: 'Xác minh số mới trước khi tạo tài khoản.',
      data: ['Số điện thoại đã che', 'Mã OTP'], action: 'Tiếp tục', next: complete,
      errors: ['Mã sai hoặc hết hạn có thể nhập lại hoặc yêu cầu gửi lại.'],
      layout: [
        info(['Gửi mã đến', '090 ••• •• 68']),
        input('Mã OTP'),
        submit('Tiếp tục', complete, 'Mã OTP'),
        buttons({ label: 'Gửi lại mã', variant: 'secondary', feedback: 'Đã yêu cầu gửi lại mã trong bản mô phỏng.' }),
      ],
    },
    {
      id: complete, title: 'Hoàn tất đăng ký', environment,
      from: 'Số điện thoại đã được xác minh',
      goal: 'Ghi nhận xác nhận đủ 18 tuổi khi tạo tài khoản.',
      data: ['Thông tin tài khoản', 'Điều khoản sử dụng', 'Ô xác nhận chưa được chọn'],
      action: 'Tạo tài khoản', next: ready,
      errors: ['Thiếu xác nhận: hiện lỗi tại ô và giữ thông tin đã nhập. Nếu xuất phát từ lời mời, khôi phục đúng lời mời sau khi tạo.'],
      layout: [
        password(name),
        menu({ title: 'Đọc điều khoản sử dụng', goto: terms }),
        check(acceptTerms),
        check(acceptPrivacy),
        check(ageConfirmation),
        buttons({ label: 'Tạo tài khoản', goto: ready, requiresChecked: [acceptTerms, acceptPrivacy, ageConfirmation], requiresFilled: [name] }),
      ],
    },
    {
      id: ready, title: 'Đã tạo tài khoản Blink', environment, back: false,
      from: 'Hoàn tất đăng ký', goal: 'Vào Blink sau khi đã ghi nhận xác nhận đủ tuổi.',
      data: ['Tài khoản đã tạo', 'Có thể bổ sung hồ sơ danh tính sau'], action: 'Vào Blink',
      next: 'phone-entry/AUTH-11',
      layout: [alert('Đã tạo tài khoản', 'Bạn có thể dùng Blink ngay và bổ sung hồ sơ danh tính sau.', 'success'), act('Vào Blink', 'phone-entry/AUTH-11')],
    },
  ];
}

export const ageRegistration = flow(
  'age-eligibility-registration',
  'Đăng ký và xác nhận đủ 18 tuổi',
  'blink-age-eligibility/common/registration',
  'Bản bàn giao xác minh số điện thoại và ghi nhận xác nhận đủ tuổi khi tạo tài khoản.',
  'blink-common',
  [...registrationSteps('FLUTTER_APP', 'AGE-APP'), ...registrationSteps('REACT_PWA', 'AGE-WEB')],
  'start',
);

const identityFields = info(
  ['Họ tên', 'Nguyễn Minh An'], ['Ngày sinh', '24/05/1994'], ['Giới tính', 'Nam'],
  ['Số định danh', '•••• •••• 0123'], ['Số CMND cũ', 'Chưa có'],
  ['Ngày cấp', '18/03/2022'], ['Nơi thường trú', 'Hồ Chí Minh'],
);
const photoFront = 'CCCD mặt trước';
const photoBack = 'CCCD mặt sau';
const photoPortrait = 'Ảnh chân dung';

function ageReverificationSteps(environment: 'FLUTTER_APP' | 'REACT_PWA', prefix: string) {
  const id = (step: string) => `${prefix}-${step}`;
  const steps: Parameters<typeof flow>[5] = [    {
      id: id('RECHECK'), title: 'Xác nhận độ tuổi', back: false,
      from: 'Mở Blink bằng phiên hiện hữu chưa xác nhận đủ tuổi',
      goal: 'Ghi nhận xác nhận đủ tuổi một lần trước khi trở lại ứng dụng.',
      data: ['Thông báo 18+', 'Điều khoản sử dụng', 'Ô xác nhận chưa được chọn'],
      action: 'Tiếp tục', next: account,
      layout: [
        alert('Điều kiện sử dụng', 'Blink chỉ dành cho người từ 18 tuổi trở lên.', 'info'),
        menu({ title: 'Đọc điều khoản sử dụng', goto: terms }),
        check(ageConfirmation),
        buttons({ label: 'Tiếp tục', goto: account, requiresChecked: [ageConfirmation] }, { label: 'Đăng xuất', goto: signIn, variant: 'secondary' }),
      ],
    },
    {
      id: id('PROFILE'), title: 'Hồ sơ danh tính', from: 'Tài khoản → Hồ sơ danh tính',
      goal: 'Xem dữ liệu và trạng thái hồ sơ trước khi gửi xét duyệt.',
      data: ['Thông tin danh tính', 'Trạng thái hai mặt CCCD', 'Yêu cầu bổ sung nếu có'],
      action: 'Bổ sung hồ sơ', next: id('SUBMIT'),
      layout: [
        identityFields,
        info(['CCCD mặt trước', 'Chưa nộp'], ['CCCD mặt sau', 'Chưa nộp'], ['Ảnh chân dung', 'Chưa nộp']),
        alert('Chưa nộp hồ sơ', 'Bạn vẫn có thể sử dụng Blink.', 'info'),
        act('Bổ sung hồ sơ', id('SUBMIT')),
      ],
    },
    {
      id: id('SUBMIT'), title: 'Bổ sung hồ sơ', from: 'Hồ sơ danh tính chưa nộp hoặc được yêu cầu bổ sung',
      goal: 'Thu ba ảnh bắt buộc và thông tin đọc từ CCCD để gửi cùng hồ sơ.',
      data: ['Mục đích thu ảnh', 'Thông báo quyền riêng tư', 'Trạng thái ba ảnh', 'Thông tin đọc từ CCCD'],
      action: 'Gửi xét duyệt', next: id('PENDING'),
      errors: ['Hiện lỗi theo từng ảnh nếu ảnh thiếu hoặc tải không thành công.'],
      layout: [
        { type: 'text', text: 'Blink sử dụng ảnh để đối chiếu hồ sơ danh tính.' },
        menu({ title: 'Thông báo quyền riêng tư', goto: 'auth-policy-reconsent/CONSENT-05' }),
        input(photoFront, '', 'Chưa tải ảnh'), input(photoBack, '', 'Chưa tải ảnh'), input(photoPortrait, '', 'Chưa tải ảnh'),
        identityFields,
        submit('Gửi xét duyệt', id('PENDING'), photoFront, photoBack, photoPortrait),
      ],
    },
    {
      id: id('PENDING'), title: 'Đang chờ duyệt', from: 'Gửi đủ hồ sơ danh tính',
      goal: 'Theo dõi hạn xử lý và xem các kết quả xét duyệt có thể xảy ra.',
      data: ['Đang chờ duyệt', 'Tối đa 3 ngày làm việc'], action: 'Về tài khoản',
      next: account,
      layout: [
        alert('Đang chờ duyệt', 'Hồ sơ được xử lý trong tối đa 3 ngày làm việc.', 'info'),
        act('Về tài khoản', account),
        { type: 'heading', text: 'Kết quả mô phỏng' },
        choices(['Cần chụp lại', id('RETAKE')], ['Đã xác minh', id('VERIFIED')], ['Không thể dùng Blink', id('BLOCKED')]),
      ],
    },
    {
      id: id('RETAKE'), title: 'Cần chụp lại', from: 'Admin yêu cầu bổ sung đúng mục bị lỗi',
      goal: 'Thay ảnh được yêu cầu và gửi lại hồ sơ.',
      data: ['Lý do và ảnh được yêu cầu chụp lại'], action: 'Gửi lại', next: id('PENDING'),
      errors: ['Ảnh mới tải thất bại cho thử lại. Người dùng vẫn dùng Blink trong lúc bổ sung.'],
      layout: [
        alert('CCCD mặt sau bị lóa', 'Chỉ cần chụp lại mặt sau. Bạn vẫn có thể sử dụng Blink.'),
        input('Chụp lại CCCD mặt sau'),
        submit('Gửi lại', id('PENDING'), 'Chụp lại CCCD mặt sau'),
      ],
    },
    {
      id: id('VERIFIED'), title: 'Đã xác minh', from: 'Admin duyệt hồ sơ',
      goal: 'Xem hồ sơ đã được xác minh và ảnh chân dung hồ sơ.',
      data: ['Tích xanh', 'Ảnh chân dung', 'Thông tin đã đối chiếu'], action: 'Về tài khoản', next: account,
      layout: [
        { type: 'profile', name: 'Nguyễn Minh An', subtitle: 'Ảnh chân dung hồ sơ · Đã xác minh', verified: true },
        identityFields,
        act('Về tài khoản', account),
      ],
    },
    {
      id: id('BLOCKED'), title: 'Không thể dùng Blink', from: 'Admin xác định chưa đủ tuổi hoặc ảnh không cùng người',
      goal: 'Hiển thị lý do phù hợp với quyết định và kết thúc phiên.',
      data: ['Chưa đủ 18 tuổi hoặc bị khóa do ảnh không cùng người'], action: 'Về trang đăng nhập',
      next: signIn, back: false,
      layout: [
        alert('Tài khoản chưa đủ 18 tuổi', 'Tài khoản đã bị vô hiệu hóa. Phiên đăng nhập đã kết thúc.', 'danger'),
        menu({ title: 'Trạng thái mô phỏng · Khóa vì ảnh không cùng người', goto: id('LOCKED') }),
        act('Về trang đăng nhập', signIn),
      ],
    },
    {
      id: id('LOCKED'), title: 'Tài khoản đã bị khóa', from: 'Admin xác nhận ảnh trong hồ sơ không cùng người',
      goal: 'Thông báo quyết định riêng với trường hợp chưa đủ tuổi.',
      data: ['Ảnh không cùng người', 'Phiên đã kết thúc'], action: 'Về trang đăng nhập',
      next: signIn, back: false,
      layout: [
        alert('Ảnh trong hồ sơ không cùng người', 'Tài khoản đã bị khóa. Phiên đăng nhập đã kết thúc.', 'danger'),
        act('Về trang đăng nhập', signIn),
      ],
    },
  ];
  return steps.map(step => ({ ...step, environment }));
}

export const ageReverification = flow(
  'age-eligibility-reverification',
  'Xác nhận lại độ tuổi và hồ sơ danh tính',
  'blink-age-eligibility/common/reverification',
  'Bản bàn giao xác nhận đủ tuổi cho tài khoản hiện hữu và bổ sung hồ sơ riêng để xét duyệt.',
  'blink-common',
  [...ageReverificationSteps('FLUTTER_APP', 'AGE'), ...ageReverificationSteps('REACT_PWA', 'AGE-WEB')],
);
