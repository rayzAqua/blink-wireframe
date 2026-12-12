import type { Block, Flow, Screen } from '../../domain/types.ts';

const hero = (extra?: Partial<Extract<Block, { type: 'hero' }>>): Block => ({
  type: 'hero',
  title: 'Karaoke Blink Sài Gòn',
  verified: true,
  planTag: 'Gói Pro',
  planGoto: 'subscriptions-owner-management/SUB-01',
  cover: true,
  logo: true,
  lines: [
    '123 Nguyễn Thị Minh Khai, Quận 1',
    'Hotline 0901 234 567 · Mở cửa 11:00 (ngày hoạt động 24 giờ)',
  ],
  status: 'Đang hoạt động',
  goto: 'ACC-10',
  action: { label: 'Đổi chi nhánh', goto: 'ACC-02' },
  ...extra,
});

/** The four menu groups of the account screen. */
const menu: Block[] = [
  {
    type: 'listGroup',
    label: 'Vận hành quán',
    rows: [
      { icon: 'settings', title: 'Thiết lập quán hát', goto: 'ACC-11' },
      {
        icon: 'users',
        title: 'Quản lý nhân sự',
        goto: 'karaoke-staff-management/STF-01',
      },
      {
        icon: 'git-branch',
        title: 'Quản lý chi nhánh',
        goto: 'karaoke-branch-creation/BR-01',
      },
      {
        icon: 'key-round',
        title: 'Thu ngân',
        goto: 'cashier-terminal-authentication/CSH-01',
      },
      {
        icon: 'wallet',
        title: 'Gói nhân sự',
        goto: 'subscriptions-owner-management/SUB-01',
      },
      { icon: 'handshake', title: 'Cộng tác viên', goto: 'business-collaborator-blocking/CTV-01' },
      { title: 'Mời cộng tác viên', goto: 'single-use-invitation/INV-01' },
      { title: 'Hồ sơ và giờ hoạt động', goto: 'business-settings/BIZ-01' },
      { title: 'Kết nối Max360', goto: 'owner-max360-connection/MAX-01' },
      { icon: 'qr-code', title: 'QR phòng', badge: 'Sắp có', goto: 'ACC-03' },
    ],
  },
  {
    type: 'listGroup',
    label: 'Khách hàng và kinh doanh',
    rows: [
      { title: 'Cấu hình hoa hồng', goto: 'commission-management/COM-01' },
      { icon: 'book-user', title: 'Danh bạ khách hàng', goto: 'customer-contacts/DB-02' },
      { icon: 'gift', title: 'Quà tặng', badge: 'Sắp có', goto: 'ACC-03' },
      { icon: 'mail', title: 'Lời mời phòng', badge: 'Sắp có', goto: 'ACC-03' },
    ],
  },
  {
    type: 'listGroup',
    label: 'Cài đặt',
    rows: [
      { icon: 'bell', title: 'Thông báo', goto: 'notification-inbox/NOTIF-01' },
      {
        icon: 'help-circle',
        title: 'Trợ giúp & hỗ trợ',
        badge: 'Sắp có',
        goto: 'ACC-03',
      },
    ],
  },
  {
    type: 'listGroup',
    label: 'Tài khoản',
    rows: [
      { icon: 'user', title: 'Cập nhật thông tin tài khoản', goto: 'ACC-12' },
      { icon: 'lock', title: 'Phương thức đăng nhập', goto: 'ACC-27' },
      { title: 'Thiết bị đăng nhập', goto: 'sign-in-sessions/SESS-01' },
      { icon: 'lock', title: 'Bảo mật', goto: 'account-deletion/DEL-SECURITY' },
      { icon: 'log-out', title: 'Đăng xuất', tone: 'danger', goto: 'ACC-04' },
    ],
  },
];

const appBar: Block = { type: 'appBar', title: 'Tài khoản', actions: [{ icon: 'bell', label: 'Thông báo', goto: 'notification-inbox/NOTIF-01' }] };

/** The Owner's own account: avatar and full name; tapping opens the account update screen. */
const profile: Block = {
  type: 'profile',
  name: 'Nguyễn Văn Owner',
  subtitle: 'Chủ cơ sở · chạm để cập nhật thông tin tài khoản',
  goto: 'ACC-12',
};

const common = {
  environment: 'FLUTTER_APP' as const,
  actor: 'Owner Karaoke',
};

const screens: Screen[] = [
  {
    ...common,
    id: 'ACC-01',
    title: 'Tài khoản Owner',
    entryPoint: 'Thẻ Tài khoản trong thanh điều hướng của ứng dụng',
    objective:
      'Xem thông tin chi nhánh đang chọn, đổi chi nhánh và mở các chức năng vận hành, kinh doanh, cài đặt và tài khoản.',
    visibleData: [
      'Thông tin tài khoản của Owner: avatar và họ và tên (chạm để cập nhật)',
      'Ảnh bìa, logo, tên cơ sở, tích xanh hậu kiểm, nhãn tên gói',
      'Địa chỉ, hotline, giờ mở cửa, trạng thái vận hành',
      'Bốn nhóm nút: Vận hành quán, Khách hàng và kinh doanh, Cài đặt, Tài khoản',
    ],
    primaryAction: 'Chạm thẻ cơ sở → ACC-10',
    secondaryActions: [
      'Đổi chi nhánh → ACC-02',
      'Thiết lập quán hát → ACC-11',
      'Đăng xuất → ACC-04',
    ],
    nextScreen: 'ACC-10',
    layout: [
      appBar,
      profile,
      hero(),
      ...menu,
      {
        type: 'listGroup',
        label: 'Trạng thái trong bản xem trước',
        rows: [
          { title: 'Đang tải thông tin cơ sở', goto: 'ACC-05' },
          { title: 'Không tải được thông tin cơ sở', goto: 'ACC-06' },
          { title: 'Blink yêu cầu bổ sung hồ sơ', goto: 'ACC-07' },
          { title: 'Trạng thái hậu kiểm', goto: 'ACC-13' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-02',
    title: 'Chọn chi nhánh',
    entryPoint: 'Nút Đổi chi nhánh trên thẻ cơ sở',
    objective:
      'Chuyển sang chi nhánh khác của Owner. Mỗi dòng có logo, tên, địa chỉ ngắn, nhãn trạng thái và dấu chọn ở chi nhánh đang dùng.',
    visibleData: [
      'Danh sách chi nhánh của Owner',
      'Logo và nhãn trạng thái từng chi nhánh',
      'Nút Thêm chi nhánh',
    ],
    primaryAction: 'Chọn chi nhánh → ACC-01',
    secondaryActions: ['Thêm chi nhánh (sang luồng tạo chi nhánh)'],
    nextScreen: 'ACC-01',
    errorsOrOutcomes: [
      'Chi nhánh không còn khả dụng: báo và tự chuyển sang chi nhánh còn lại',
    ],
    layout: [
      appBar,
      profile,
      hero(),
      {
        type: 'bottomSheet',
        title: 'Chọn chi nhánh',
        blocks: [
          {
            type: 'cardList',
            items: [
              {
                icon: 'building',
                title: 'Karaoke Blink Sài Gòn',
                subtitle: 'Quận 1 · đang chọn',
                badge: 'Đang hoạt động',
                tone: 'success',
                goto: 'ACC-01',
              },
              {
                icon: 'building',
                title: 'Karaoke Blink Quận 7',
                subtitle: 'Quận 7',
                badge: 'Hạn chế',
                tone: 'warning',
                goto: 'ACC-08',
              },
              {
                icon: 'building',
                title: 'Karaoke Blink Thủ Đức',
                subtitle: 'Thủ Đức',
                badge: 'Chấm dứt',
                tone: 'danger',
                goto: 'ACC-09',
              },
            ],
          },
          {
            type: 'actions',
            buttons: [
              {
                label: 'Thêm chi nhánh',
                variant: 'secondary',
                goto: 'karaoke-branch-creation/BR-01',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-03',
    title: 'Chức năng sắp có',
    entryPoint: 'Chạm QR phòng, Quà tặng, Lời mời phòng hoặc Trợ giúp & hỗ trợ',
    objective: 'Báo ngắn rằng chức năng chưa có, không mở màn hình mới.',
    visibleData: [
      'Thông báo ngắn "Sắp có" ở cuối màn hình',
      'Nhãn "Sắp có" ở cuối các dòng chưa dùng được',
    ],
    primaryAction: 'Thông báo tự tắt → ACC-01',
    nextScreen: 'ACC-01',
    previewTimeout: { afterMs: 2200, goto: 'ACC-01' },
    layout: [
      appBar,
      profile,
      hero(),
      ...menu,
      { type: 'toast', text: 'Sắp có' },
    ],
  },
  {
    ...common,
    id: 'ACC-04',
    title: 'Xác nhận đăng xuất',
    entryPoint: 'Dòng Đăng xuất',
    objective: 'Xác nhận kết thúc phiên trên thiết bị này.',
    visibleData: [
      'Câu hỏi "Đăng xuất khỏi Blink trên thiết bị này?"',
      'Nút Đăng xuất và nút Huỷ',
    ],
    primaryAction: 'Đăng xuất → quay về đăng nhập',
    secondaryActions: ['Huỷ → ACC-01'],
    nextScreen: 'Màn hình đăng nhập',
    errorsOrOutcomes: [
      'Mất kết nối: vẫn thoát khỏi ứng dụng, phiên trên máy chủ được dọn khi có mạng',
      'Thiết bị ngừng nhận thông báo riêng của tài khoản và xoá chi nhánh đã nhớ',
    ],
    layout: [
      appBar,
      profile,
      hero(),
      ...menu,
      {
        type: 'modal',
        title: 'Đăng xuất khỏi Blink trên thiết bị này?',
        blocks: [
          {
            type: 'text',
            text: 'Bạn sẽ ngừng nhận thông báo của tài khoản này trên thiết bị.',
            muted: true,
          },
        ],
        buttons: [
          { label: 'Đăng xuất', variant: 'danger', goto: 'phone-entry/AUTH-01' },
          { label: 'Huỷ', variant: 'secondary', goto: 'ACC-01' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-05',
    title: 'Đang tải thông tin cơ sở',
    entryPoint: 'Mở màn hình Tài khoản hoặc đổi chi nhánh',
    objective: 'Cho biết đang tải; các nút Cài đặt và Tài khoản vẫn dùng được.',
    visibleData: [
      'Khung chờ thay cho thẻ cơ sở',
      'Các nút Cài đặt và Tài khoản',
    ],
    primaryAction: 'Tải xong → ACC-01',
    nextScreen: 'ACC-01',
    previewTimeout: { afterMs: 1500, goto: 'ACC-01' },
    layout: [appBar, profile, { type: 'skeleton', lines: 3 }, menu[2], menu[3]],
  },
  {
    ...common,
    id: 'ACC-06',
    title: 'Không tải được thông tin cơ sở',
    entryPoint: 'Mất mạng hoặc lỗi khi tải',
    objective:
      'Báo lỗi tại thẻ cơ sở và cho thử lại; phần còn lại của màn hình vẫn dùng được.',
    visibleData: [
      'Thông báo lỗi kèm nút Thử lại',
      'Các nút Cài đặt và Tài khoản',
    ],
    primaryAction: 'Thử lại → ACC-05',
    secondaryActions: ['Đăng xuất → ACC-04'],
    nextScreen: 'ACC-05',
    layout: [
      appBar,
      profile,
      {
        type: 'alert',
        variant: 'danger',
        title: 'Không tải được thông tin cơ sở',
        text: 'Kiểm tra kết nối rồi thử lại.',
        actionLabel: 'Thử lại',
        goto: 'ACC-05',
      },
      menu[2],
      menu[3],
    ],
  },
  {
    ...common,
    id: 'ACC-07',
    title: 'Blink yêu cầu bổ sung hồ sơ',
    entryPoint:
      'Chi nhánh đang chọn có kết quả hậu kiểm Yêu cầu bổ sung hoặc Không đạt',
    objective:
      'Cho Owner thấy nội dung Blink yêu cầu và đưa tới màn hình cập nhật hồ sơ.',
    visibleData: [
      'Banner nội dung yêu cầu và thời điểm gửi',
      'Nút Cập nhật hồ sơ',
      'Không có tích xanh cạnh tên',
    ],
    primaryAction: 'Cập nhật hồ sơ → ACC-10',
    nextScreen: 'ACC-10',
    errorsOrOutcomes: [
      'Sau khi gửi bổ sung: banner đổi thành "Đã gửi — đang chờ Blink kiểm tra", không còn nút',
    ],
    layout: [
      appBar,
      profile,
      {
        type: 'alert',
        variant: 'warning',
        title: 'Blink cần bạn cập nhật thông tin cơ sở',
        text: 'Bổ sung địa chỉ chi nhánh. Gửi lúc 09:30 ngày 03/11.',
        actionLabel: 'Cập nhật hồ sơ',
        goto: 'ACC-10',
      },
      hero({ verified: false }),
      ...menu,
    ],
  },
  {
    ...common,
    id: 'ACC-08',
    title: 'Cơ sở bị hạn chế bởi Blink',
    entryPoint: 'Chi nhánh đang chọn bị hạn chế hoặc tạm ngưng trên nền tảng',
    objective:
      'Cho biết cơ sở bị hạn chế; hồ sơ và trạng thái vận hành vẫn sửa được, nhiều thiết lập bị khoá.',
    visibleData: [
      'Dải thông báo đầu trang',
      'Nhãn trạng thái trên thẻ cơ sở',
      'Các nút vẫn mở được nhưng thiết lập bên trong bị khoá',
    ],
    primaryAction: 'Cập nhật hồ sơ → ACC-10',
    nextScreen: 'ACC-10',
    layout: [
      appBar,
      profile,
      {
        type: 'alert',
        variant: 'danger',
        title: 'Cơ sở đang bị hạn chế bởi Blink',
        text: 'Giờ mở cửa, ngân hàng, phòng và giá, cấu hình đặt phòng, quản lý Thu ngân đang bị khoá.',
      },
      hero({ status: 'Hạn chế', statusTone: 'warning' }),
      ...menu,
    ],
  },
  {
    ...common,
    id: 'ACC-09',
    title: 'Cơ sở đã chấm dứt hợp tác',
    entryPoint: 'Chi nhánh đang chọn đã chấm dứt hoặc đã xoá',
    objective:
      'Chỉ xem; mọi nút thao tác ghi bị mờ. Vẫn đổi được sang chi nhánh khác và đăng xuất được.',
    visibleData: [
      'Dải thông báo cơ sở đã chấm dứt hợp tác',
      'Các nút thao tác bị mờ',
      'Nút Đổi chi nhánh và Đăng xuất vẫn dùng được',
    ],
    primaryAction: 'Đổi chi nhánh → ACC-02',
    nextScreen: 'ACC-02',
    layout: [
      appBar,
      profile,
      {
        type: 'alert',
        variant: 'neutral',
        title: 'Cơ sở đã chấm dứt hợp tác',
        text: 'Bạn chỉ xem được thông tin. Hãy chọn chi nhánh khác để tiếp tục vận hành.',
        actionLabel: 'Đổi chi nhánh',
        goto: 'ACC-02',
      },
      hero({
        status: 'Đã chấm dứt',
        statusTone: 'neutral',
        verified: false,
        goto: undefined,
      }),
      {
        type: 'listGroup',
        label: 'Vận hành quán',
        rows: [
          { icon: 'settings', title: 'Thiết lập quán hát', disabled: true },
          { icon: 'users', title: 'Quản lý nhân sự', disabled: true },
          { icon: 'key-round', title: 'Thu ngân', disabled: true },
        ],
      },
      menu[3],
    ],
  },
  {
    ...common,
    id: 'ACC-10',
    title: 'Cập nhật thông tin cơ sở',
    entryPoint: 'Thẻ cơ sở, nhãn trạng thái vận hành hoặc nút Cập nhật hồ sơ',
    objective:
      'Sửa hồ sơ cơ sở: hình ảnh, thông tin chung, giờ mở cửa, tài khoản ngân hàng và trạng thái vận hành.',
    visibleData: [
      'Ảnh bìa, logo và ảnh liên quan',
      'Tên, địa chỉ, hotline, thông tin liên hệ',
      'Một mốc giờ mở cửa; giờ đóng cửa là cùng giờ đó của ngày hôm sau',
      'Tài khoản ngân hàng',
      'Trạng thái vận hành: Đang hoạt động, Tạm dừng, Ngừng',
    ],
    userInput: [
      'Tên',
      'Địa chỉ',
      'Hotline',
      'Giờ mở cửa',
      'Tài khoản ngân hàng',
      'Trạng thái vận hành',
    ],
    primaryAction: 'Lưu → ACC-01',
    secondaryActions: ['Huỷ → ACC-01'],
    nextScreen: 'ACC-01',
    errorsOrOutcomes: [
      'Hotline trùng: báo ngay tại ô nhập và giữ nguyên dữ liệu',
      'Đổi hotline thì số đăng nhập Thu ngân đổi theo; gỡ hotline thì dùng số điện thoại của Owner',
      'Đổi giờ mở cửa bị chặn nếu ngày nghiệp vụ hiện tại đã có đơn',
      'Cơ sở bị Blink hạn chế: giờ mở cửa và tài khoản ngân hàng bị khoá kèm giải thích',
    ],
    layout: [
      { type: 'appBar', title: 'Cập nhật thông tin cơ sở', back: true },
      { type: 'heading', text: 'Hình ảnh' },
      {
        type: 'keyValue',
        rows: [
          { label: 'Ảnh bìa', value: 'Đã có' },
          { label: 'Logo', value: 'Đã có' },
          { label: 'Ảnh liên quan', value: '4 ảnh' },
        ],
      },
      { type: 'heading', text: 'Thông tin chung' },
      {
        type: 'field',
        kind: 'input',
        label: 'Tên cơ sở',
        value: 'Karaoke Blink Sài Gòn',
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Địa chỉ',
        value: '123 Nguyễn Thị Minh Khai, Quận 1',
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Hotline',
        value: '0901 234 567',
        error: 'Số hotline đã được cơ sở khác sử dụng.',
      },
      { type: 'heading', text: 'Giờ mở cửa' },
      {
        type: 'field',
        kind: 'input',
        label: 'Giờ mở cửa',
        value: '11:00',
        helper:
          'Giờ đóng cửa là 11:00 ngày hôm sau. Đổi giờ sẽ dịch bảng giá của mọi phòng.',
      },
      { type: 'heading', text: 'Tài khoản ngân hàng' },
      {
        type: 'field',
        kind: 'input',
        label: 'Số tài khoản',
        value: '0123 456 789 · Vietcombank',
      },
      { type: 'heading', text: 'Trạng thái vận hành' },
      {
        type: 'field',
        kind: 'radio',
        label: 'Trạng thái',
        value: 'Đang hoạt động',
        options: ['Đang hoạt động', 'Tạm dừng', 'Ngừng'],
        helper:
          'Tạm dừng hoặc Ngừng: cơ sở không hiện khi khách chọn quán và Thu ngân không đăng nhập được.',
      },
      {
        type: 'actions',
        buttons: [
          { label: 'Lưu', goto: 'ACC-01' },
          { label: 'Huỷ', variant: 'secondary', goto: 'ACC-01' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-11',
    title: 'Thiết lập quán',
    entryPoint: 'Nút Thiết lập quán hát',
    objective:
      'Danh mục các thiết lập của cơ sở: phòng và giá, tầng, giờ mở cửa, đặt phòng, nhãn đơn, hoa hồng, ngân hàng.',
    visibleData: [
      'Phòng và giá',
      'Tầng',
      'Giờ mở cửa',
      'Cấu hình đặt phòng',
      'Nhãn đơn',
      'Hoa hồng',
      'Tài khoản ngân hàng',
    ],
    primaryAction: 'Chọn một dòng thiết lập',
    secondaryActions: ['Quay lại → ACC-01'],
    nextScreen: 'ACC-01',
    errorsOrOutcomes: [
      'Cơ sở bị Blink hạn chế: các dòng phòng và giá, đặt phòng, giờ mở cửa, ngân hàng bị khoá',
    ],
    layout: [
      { type: 'appBar', title: 'Thiết lập quán', back: true },
      {
        type: 'listGroup',
        rows: [
          {
            icon: 'door-open',
            title: 'Phòng và giá',
            description: 'Phòng, ảnh, bảng giá, nhận đặt từng phòng',
            goto: 'karaoke-room-management/ROOM-01',
          },
          {
            icon: 'layers',
            title: 'Tầng',
            description: 'Số tầng, đóng hoặc mở từng tầng',
            goto: 'karaoke-floors/FLR-01',
          },
          {
            icon: 'clock',
            title: 'Giờ mở cửa',
            description: 'Một mốc giờ dùng chung cả tuần',
            goto: 'business-settings/BIZ-03',
          },
          {
            icon: 'calendar',
            title: 'Cấu hình đặt phòng',
            description:
              'Thời gian giữ chỗ, hạn nhận phòng, thời lượng mặc định',
            goto: 'ACC-14',
          },
          {
            icon: 'tag',
            title: 'Nhãn đơn',
            description: 'Tạo, sửa, ngừng dùng nhãn',
            goto: 'booking-tagging/TAG-01',
          },
          {
            icon: 'percent',
            title: 'Hoa hồng',
            description: 'Tỷ lệ hoa hồng phòng và món, tối đa 50%',
            goto: 'ACC-15',
          },
          { icon: 'landmark', title: 'Tài khoản ngân hàng', goto: 'business-settings/BIZ-05' },
        ],
      },
      { type: 'actions', buttons: [{ label: 'Về Tài khoản', variant: 'secondary', goto: 'ACC-01' }] },
    ],
  },
  {
    ...common,
    id: 'ACC-12',
    title: 'Cập nhật thông tin tài khoản',
    entryPoint:
      'Chạm phần thông tin tài khoản (avatar và họ tên) ở đầu màn Tài khoản, hoặc dòng Cập nhật thông tin tài khoản',
    objective:
      'Xem và sửa hồ sơ cá nhân của Owner: avatar, họ và tên, ngày sinh, giới tính, biệt danh, email; mở xác minh danh tính CCCD.',
    visibleData: [
      'Avatar và họ và tên',
      'Ngày sinh, giới tính (Nam hoặc Nữ; có thể để trống)',
      'Biệt danh, email',
      'Trạng thái xác minh danh tính CCCD',
    ],
    userInput: [
      'Avatar',
      'Họ và tên',
      'Ngày sinh',
      'Giới tính',
      'Biệt danh',
      'Email',
    ],
    primaryAction: 'Lưu → ACC-01',
    secondaryActions: ['Huỷ → ACC-01'],
    nextScreen: 'ACC-01',
    errorsOrOutcomes: [
      'Sau khi tài khoản đã có số định danh, họ tên, ngày sinh và giới tính chỉ đổi được bằng cách quét lại CCCD',
      'Thay đổi thật các thông tin đã xác minh sẽ gỡ tích xanh danh tính cá nhân',
    ],
    layout: [
      { type: 'appBar', title: 'Thông tin tài khoản', back: true },
      {
        type: 'profile',
        name: 'Nguyễn Văn Owner',
        subtitle: 'Chạm để đổi ảnh đại diện',
        verified: true,
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Họ và tên',
        value: 'Nguyễn Văn Owner',
      },
      { type: 'field', kind: 'input', label: 'Ngày sinh', value: '15/06/1985' },
      {
        type: 'field',
        kind: 'select',
        label: 'Giới tính',
        value: 'Nam',
        options: ['Nam', 'Nữ'],
      },
      { type: 'field', kind: 'input', label: 'Biệt danh', value: 'Anh Owner' },
      {
        type: 'field',
        kind: 'input',
        label: 'Email',
        value: 'owner@example.com',
      },
      {
        type: 'listGroup',
        rows: [
          {
            icon: 'badge-check',
            title: 'Xác minh danh tính CCCD',
            description: 'Đã xác minh',
            goto: 'identity-profile-verification/IDEN-06',
          },
        ],
      },
      {
        type: 'alert',
        variant: 'info',
        text: 'Họ tên, ngày sinh và giới tính của tài khoản đã xác minh chỉ đổi được bằng cách quét lại CCCD. Thay đổi thật sẽ gỡ tích xanh danh tính.',
      },
      {
        type: 'actions',
        buttons: [
          { label: 'Lưu', goto: 'ACC-01' },
          { label: 'Huỷ', variant: 'secondary', goto: 'ACC-01' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-13',
    title: 'Trạng thái hậu kiểm cạnh tên cơ sở',
    entryPoint:
      'Chi nhánh đang chọn đang được Blink kiểm tra, không đạt hoặc đã gửi bổ sung',
    objective:
      'Cho Owner biết kết quả hậu kiểm bằng chữ ngay cạnh tên cơ sở. Chưa kiểm tra và Đạt (tích xanh) đã có ở màn chính; màn này vẽ ba trường hợp còn lại.',
    visibleData: [
      'Đang kiểm tra: không có tích xanh, nhãn "Blink đang kiểm tra"',
      'Không đạt: không có tích xanh, nhãn "Chưa đạt kiểm tra" và nội dung Blink nêu',
      'Đã gửi bổ sung: banner "Đã gửi — đang chờ Blink kiểm tra", không còn nút',
      'Kết quả hậu kiểm không làm cơ sở ngừng hoạt động; các nút bên dưới vẫn dùng đầy đủ',
    ],
    primaryAction: 'Chạm nhãn kết quả → xem giải thích ngắn',
    secondaryActions: ['Cập nhật hồ sơ → ACC-10', 'Quay lại → ACC-01'],
    nextScreen: 'ACC-10',
    layout: [
      appBar,
      profile,
      hero({
        verified: false,
        status: 'Blink đang kiểm tra',
        statusTone: 'info',
      }),
      { type: 'heading', text: 'Không đạt' },
      hero({
        verified: false,
        status: 'Chưa đạt kiểm tra',
        statusTone: 'danger',
        action: undefined,
      }),
      {
        type: 'alert',
        variant: 'danger',
        title: 'Nội dung Blink nêu',
        text: 'Địa chỉ chi nhánh chưa khớp với thực tế. Hãy cập nhật hồ sơ.',
        actionLabel: 'Cập nhật hồ sơ',
        goto: 'ACC-10',
      },
      { type: 'heading', text: 'Đã gửi bổ sung' },
      {
        type: 'alert',
        variant: 'info',
        title: 'Đã gửi — đang chờ Blink kiểm tra',
      },
      { type: 'actions', buttons: [{ label: 'Về Tài khoản', variant: 'secondary', goto: 'ACC-01' }] },
    ],
  },
  {
    ...common,
    id: 'ACC-14',
    title: 'Cấu hình đặt phòng',
    entryPoint: 'Thiết lập quán → Cấu hình đặt phòng',
    objective:
      'Chỉnh thời gian giữ chỗ, hạn nhận phòng, thời lượng mặc định và việc mở phòng khi đơn còn chờ xác nhận. Khoảng đệm 60 phút giữa hai lượt đặt là cố định, chỉ hiển thị để biết.',
    visibleData: [
      'Thời gian giữ chỗ chờ khách xác nhận: 5 đến 120 phút, mặc định 15',
      'Hạn nhận phòng sau giờ hẹn: 15 đến 240 phút, mặc định 60',
      'Thời lượng chơi mặc định (khách đến trực tiếp): 30 đến 720 phút, mặc định 120',
      'Cho phép mở phòng khi đơn còn chờ xác nhận: bật hoặc tắt, mặc định tắt',
      'Khoảng đệm 60 phút giữa hai lượt đặt: cố định, không chỉnh được',
    ],
    userInput: [
      'Thời gian giữ chỗ',
      'Hạn nhận phòng',
      'Thời lượng mặc định',
      'Cho phép mở phòng khi chờ xác nhận',
    ],
    primaryAction: 'Lưu → ACC-11',
    secondaryActions: ['Huỷ → ACC-11'],
    nextScreen: 'ACC-11',
    errorsOrOutcomes: [
      'Giá trị ngoài khoảng cho phép: báo ngay tại ô nhập và giữ nguyên dữ liệu',
      'Cấu hình vừa được đổi ở thiết bị khác: báo và tải lại, không ghi đè',
      'Hạn nhận phòng áp dụng cả cho đơn đã xác nhận trước đó; thời gian giữ chỗ chỉ áp dụng cho đơn tạo sau khi đổi',
      'Cơ sở bị Blink hạn chế: các ô bị khoá kèm giải thích',
    ],
    layout: [
      { type: 'appBar', title: 'Cấu hình đặt phòng', back: true },
      {
        type: 'field',
        kind: 'input',
        label: 'Thời gian giữ chỗ chờ khách xác nhận (phút)',
        value: '15',
        helper: 'Từ 5 đến 120 phút. Chỉ áp dụng cho đơn tạo sau khi đổi.',
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Hạn nhận phòng sau giờ hẹn (phút)',
        value: '300',
        error: 'Chỉ được từ 15 đến 240 phút.',
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Thời lượng chơi mặc định cho khách đến trực tiếp (phút)',
        value: '120',
        helper: 'Từ 30 đến 720 phút.',
      },
      {
        type: 'field',
        kind: 'switch',
        label: 'Cho phép mở phòng khi đơn còn chờ xác nhận',
        checked: false,
      },
      {
        type: 'keyValue',
        rows: [
          { label: 'Khoảng đệm giữa hai lượt đặt', value: '60 phút (cố định)' },
        ],
      },
      {
        type: 'alert',
        variant: 'warning',
        title: 'Cấu hình vừa được đổi ở thiết bị khác',
        text: 'Tải lại để xem bản mới nhất rồi lưu lại.',
      },
      {
        type: 'actions',
        buttons: [
          { label: 'Lưu', goto: 'ACC-11' },
          { label: 'Huỷ', variant: 'secondary', goto: 'ACC-11' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-15',
    title: 'Hoa hồng',
    entryPoint: 'Thiết lập quán → Hoa hồng',
    objective:
      'Xem tỷ lệ hoa hồng phòng và hoa hồng món của từng nhân sự và mở để chỉnh. Mỗi loại tối đa 50%. Owner không có tỷ lệ riêng vì Owner không phải nhân sự.',
    visibleData: [
      'Danh sách nhân sự chưa nghỉ việc (đang làm hoặc đang tạm dừng) kèm tỷ lệ phòng và món',
      'Tỷ lệ chưa cấu hình hiển thị 0%',
      'Mức hoa hồng chung của cơ sở (tối đa 50%): sắp có',
    ],
    primaryAction: 'Chọn nhân sự → ACC-16',
    secondaryActions: ['Quay lại → ACC-11'],
    nextScreen: 'ACC-16',
    errorsOrOutcomes: [
      'Hoa hồng chỉ được ghi khi đơn hoàn thành thanh toán; phần ghi nhận và chi trả chưa triển khai',
    ],
    layout: [
      { type: 'appBar', title: 'Hoa hồng', back: true },
      {
        type: 'alert',
        variant: 'info',
        text: 'Mỗi loại tối đa 50%. Hoa hồng chỉ được ghi khi đơn hoàn thành thanh toán.',
      },
      {
        type: 'listGroup',
        label: 'Mức chung của cơ sở',
        rows: [
          {
            icon: 'percent',
            title: 'Hoa hồng phòng và món chung của cơ sở',
            description: 'Tối đa 50% mỗi loại',
            badge: 'Sắp có',
          },
        ],
      },
      {
        type: 'cardList',
        items: [
          {
            icon: 'user',
            title: 'An Booking · 01',
            subtitle: 'Phòng 10% · Món 5%',
            goto: 'ACC-16',
          },
          {
            icon: 'user',
            title: 'Bình Lễ tân · 02',
            subtitle: 'Phòng 0% · Món 0%',
            badge: 'Đang tạm dừng',
            tone: 'warning',
            goto: 'ACC-16',
          },
        ],
      },
      { type: 'actions', buttons: [{ label: 'Về Thiết lập quán', variant: 'secondary', goto: 'ACC-11' }] },
    ],
  },
  {
    ...common,
    id: 'ACC-16',
    title: 'Chỉnh hoa hồng của nhân sự',
    entryPoint: 'ACC-15 → chọn một nhân sự',
    objective:
      'Đặt tỷ lệ hoa hồng phòng và hoa hồng món cho một nhân sự. Mỗi lần lưu phải gửi đủ cả hai loại.',
    visibleData: [
      'Nhân sự và vị trí',
      'Hoa hồng phòng (0% đến 50%, tối đa 2 chữ số thập phân)',
      'Hoa hồng món (0% đến 50%, tối đa 2 chữ số thập phân)',
    ],
    userInput: ['Hoa hồng phòng', 'Hoa hồng món'],
    primaryAction: 'Lưu → ACC-15',
    secondaryActions: ['Huỷ → ACC-15'],
    nextScreen: 'ACC-15',
    errorsOrOutcomes: [
      'Vượt 50% hoặc nhiều hơn 2 chữ số thập phân: báo tại ô nhập',
      'Chỉ nhân sự chưa nghỉ việc mới chỉnh được',
      'Đơn nguồn Booking lưu tỷ lệ hoa hồng phòng của người tạo tại thời điểm tạo đơn',
    ],
    layout: [
      { type: 'appBar', title: 'An Booking', back: true },
      {
        type: 'keyValue',
        rows: [
          { label: 'Vị trí', value: 'Booking' },
          { label: 'Mã nhân sự', value: '01' },
        ],
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Hoa hồng phòng (%)',
        value: '10',
        helper: 'Từ 0 đến 50, tối đa 2 chữ số thập phân.',
      },
      {
        type: 'field',
        kind: 'input',
        label: 'Hoa hồng món (%)',
        value: '55',
        error: 'Tối đa 50%.',
      },
      {
        type: 'text',
        text: 'Mỗi lần lưu cần có đủ hoa hồng phòng và hoa hồng món.',
        muted: true,
      },
      {
        type: 'actions',
        buttons: [
          { label: 'Lưu', goto: 'ACC-15' },
          { label: 'Huỷ', variant: 'secondary', goto: 'ACC-15' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-27',
    title: 'Phương thức đăng nhập',
    entryPoint: 'Tài khoản → Phương thức đăng nhập',
    objective:
      'Xem các cách đăng nhập của tài khoản và quản lý: mật khẩu, số điện thoại, Google, Apple.',
    visibleData: [
      'Mật khẩu: đổi mật khẩu',
      'Số điện thoại đã xác minh',
      'Google và Apple: liên kết hoặc huỷ liên kết',
      'Thu hồi các phiên đăng nhập khác',
    ],
    primaryAction: 'Đổi mật khẩu → ACC-28',
    secondaryActions: ['Quay lại → ACC-01'],
    nextScreen: 'ACC-28',
    layout: [
      { type: 'appBar', title: 'Phương thức đăng nhập', back: true },
      {
        type: 'listGroup',
        label: 'Đăng nhập',
        rows: [
          {
            icon: 'lock',
            title: 'Mật khẩu',
            description: 'Đổi lần cuối 01/10/2026',
            goto: 'ACC-28',
          },
          {
            icon: 'phone',
            title: 'Số điện thoại',
            description: '0912 ••• 678 · đã xác minh',
          },
          {
            icon: 'globe',
            title: 'Google',
            description: 'Chưa liên kết',
            badge: 'Liên kết',
            goto: 'ACC-29',
          },
          {
            icon: 'smartphone',
            title: 'Apple',
            description: 'Đã liên kết',
            badge: 'Huỷ liên kết',
            goto: 'ACC-30',
          },
        ],
      },
      {
        type: 'listGroup',
        rows: [
          {
            icon: 'log-out',
            title: 'Đăng xuất các thiết bị khác',
            tone: 'danger',
            goto: 'sign-in-sessions/SESS-07',
          },
        ],
      },
      { type: 'actions', buttons: [{ label: 'Về Tài khoản', variant: 'secondary', goto: 'ACC-01' }] },
    ],
  },
  {
    ...common,
    id: 'ACC-28',
    title: 'Đổi mật khẩu',
    entryPoint: 'ACC-27 → Mật khẩu',
    objective: 'Nhập mật khẩu hiện tại và mật khẩu mới để đổi mật khẩu.',
    visibleData: ['Mật khẩu hiện tại', 'Mật khẩu mới', 'Nhập lại mật khẩu mới'],
    userInput: ['Mật khẩu hiện tại', 'Mật khẩu mới', 'Nhập lại mật khẩu mới'],
    primaryAction: 'Lưu → ACC-27',
    secondaryActions: ['Huỷ → ACC-27'],
    nextScreen: 'ACC-27',
    errorsOrOutcomes: [
      'Sai mật khẩu hiện tại hoặc mật khẩu mới không khớp: báo tại ô nhập',
    ],
    layout: [
      { type: 'appBar', title: 'Đổi mật khẩu', back: true },
      {
        type: 'field',
        kind: 'input',
        inputType: 'password',
        label: 'Mật khẩu hiện tại',
        placeholder: '••••••••',
      },
      {
        type: 'field',
        kind: 'input',
        inputType: 'password',
        label: 'Mật khẩu mới',
        placeholder: '••••••••',
      },
      {
        type: 'field',
        kind: 'input',
        inputType: 'password',
        label: 'Nhập lại mật khẩu mới',
        placeholder: '••••••••',
        error: 'Mật khẩu nhập lại chưa khớp.',
      },
      {
        type: 'actions',
        buttons: [
          { label: 'Lưu', goto: 'ACC-27', requiresFilled: ['Mật khẩu hiện tại', 'Mật khẩu mới', 'Nhập lại mật khẩu mới'] },
          { label: 'Huỷ', variant: 'secondary', goto: 'ACC-27' },
        ],
      },
    ],
  },
  {
    ...common,
    id: 'ACC-29',
    title: 'Liên kết Google',
    entryPoint: 'Phương thức đăng nhập → Google',
    objective: 'Cho biết bước tiếp theo trước khi chuyển sang xác thực Google.',
    visibleData: ['Google chưa liên kết', 'Cách quay lại phương thức đăng nhập'],
    primaryAction: 'Trở về → ACC-27',
    nextScreen: 'ACC-27',
    layout: [
      { type: 'appBar', title: 'Liên kết Google', back: true },
      { type: 'text', text: 'Tiếp tục xác thực với Google để liên kết với tài khoản Blink.' },
      { type: 'actions', buttons: [
        { label: 'Mô phỏng xác thực Google thành công', goto: 'ACC-31' },
        { label: 'Trở về', variant: 'secondary', goto: 'ACC-27' },
      ] },
    ],
  },
  {
    ...common,
    id: 'ACC-30',
    title: 'Huỷ liên kết Apple',
    entryPoint: 'Phương thức đăng nhập → Apple',
    objective: 'Xác nhận trước khi bỏ Apple khỏi các phương thức đăng nhập.',
    visibleData: ['Apple đã liên kết', 'Apple không còn dùng để đăng nhập sau khi huỷ liên kết'],
    primaryAction: 'Huỷ liên kết → ACC-32',
    nextScreen: 'ACC-32',
    layout: [
      { type: 'appBar', title: 'Huỷ liên kết Apple', back: true },
      {
        type: 'modal',
        title: 'Huỷ liên kết Apple?',
        blocks: [{ type: 'text', text: 'Bạn sẽ không thể đăng nhập bằng Apple sau khi huỷ liên kết.' }],
        buttons: [
          { label: 'Huỷ liên kết', variant: 'danger', goto: 'ACC-32' },
          { label: 'Giữ liên kết', variant: 'secondary', goto: 'ACC-27' },
        ],
      },
    ],
  },
  ...([
    ['ACC-31', 'Đã liên kết Google', 'Xác thực Google thành công'],
    ['ACC-32', 'Đã huỷ liên kết Apple', 'Xác nhận huỷ liên kết Apple'],
  ] as const).map(([id, title, entryPoint]): Screen => ({
    ...common,
    id,
    title,
    entryPoint,
    objective: 'Hiển thị kết quả thay đổi phương thức đăng nhập.',
    visibleData: [title],
    primaryAction: 'Về phương thức đăng nhập → ACC-27',
    nextScreen: 'ACC-27',
    layout: [
      { type: 'appBar', title: 'Phương thức đăng nhập', back: true },
      { type: 'alert', variant: 'success', title },
      { type: 'actions', buttons: [{ label: 'Về phương thức đăng nhập', goto: 'ACC-27' }] },
    ],
  })),
];

export const accountHome: Flow = {
  id: 'account-home',
  title: 'Tài khoản chủ cơ sở',
  role: 'karaoke-owner',
  section: 'account',
  summary:
    'Màn hình Tài khoản của Owner: thông tin cơ sở và chi nhánh đang chọn, các nhóm chức năng vận hành, kinh doanh, cài đặt, tài khoản, và các màn hình mà từng nút mở ra ở cấp một.',
  actors: ['Owner Karaoke'],
  environments: ['FLUTTER_APP'],
  screens,
  source: 'docs/wireframes/blink/identity-and-work-profiles/owner/account-home.md',
};
