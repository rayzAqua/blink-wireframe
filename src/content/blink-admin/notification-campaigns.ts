import { action, adminFlow, adminScreen, details, field, note, select, table } from './helpers.ts';

const title = "Giờ hỗ trợ tháng 12";
const content = "Blink cập nhật giờ hỗ trợ từ ngày 05/12.";
const messageFields = ["Loại thông báo", "Mức độ", "Tiêu đề", "Nội dung"];
const campaignDetails = { type: "keyValue" as const, rows: [
  { label: "Tiêu đề", value: title, fromField: "Tiêu đề" },
  { label: "Nội dung", value: content, fromField: "Nội dung" },
] };
const targets = [
  { id: "01", mode: "Cơ sở được chọn", fields: [field("Cơ sở", "Karaoke Ánh Dương"), field("Giới hạn vai trò", "Owner", "Có thể bỏ trống.")], required: ["Cơ sở"] },
  { id: "02", mode: "Mọi người dùng", fields: [], required: [] },
  { id: "03", mode: "Theo vai trò", fields: [field("Vai trò", "Owner")], required: ["Vai trò"] },
  { id: "04", mode: "Theo loại cơ sở", fields: [field("Loại cơ sở", "Karaoke")], required: ["Loại cơ sở"] },
  { id: "05", mode: "Người dùng cụ thể", fields: [field("Mã người dùng", "BL-1024, BL-8240")], required: ["Mã người dùng"] },
];

type Audience = typeof targets[number];

const draftId = (target: Audience) => target.id === "01" ? "CAMP-02" : `CAMP-DRAFT-${target.id}`;
const deleteId = (target: Audience) => target.id === "01" ? "CAMP-06" : `CAMP-DELETE-${target.id}`;
const publishedId = (target: Audience) => target.id === "01" ? "CAMP-05" : `CAMP-PUBLISHED-${target.id}`;
const revokeId = (target: Audience, state: "processing" | "waiting" | "published") =>
  target.id === "01" && state === "published" ? "CAMP-07" : `CAMP-REVOKE-${state.toUpperCase()}-${target.id}`;
const revokedId = (target: Audience) => target.id === "01" ? "CAMP-08" : `CAMP-REVOKED-${target.id}`;

function audienceLink(target: typeof targets[number]) {
  return { ...action("Chọn đối tượng", target.id === "01" ? "CAMP-02" : `CAMP-DRAFT-${target.id}`, "secondary"),
    requiresSelection: { field: "Đổi cách chọn đối tượng", value: target.mode }, carryFields: messageFields };
}

function campaignFields(target: typeof targets[number]) {
  return [...messageFields, ...target.fields.map((input) => input.type === "field" ? input.label : "")];
}

function targetDetails(target: typeof targets[number]) {
  return { type: "keyValue" as const, rows: target.fields.flatMap((input) => input.type === "field" ?
    [{ label: input.label, value: input.value ?? "—", fromField: input.label }] : []) };
}

function draft(target: typeof targets[number]) {
  return adminScreen({
    id: draftId(target), title: "Bản nháp chiến dịch",
    entryPoint: "Chiến dịch thông báo → Tạo hoặc sửa bản nháp",
    objective: "Soạn nội dung theo tiêu chí người nhận hiện tại.",
    visibleData: ["Loại", "Mức độ", "Tiêu đề", "Nội dung", "Đối tượng"],
    blocks: [
      select("Loại thông báo", "Hệ thống"),
      select("Mức độ", "Thông tin", "Cảnh báo"),
      field("Tiêu đề", title),
      { type: "field", kind: "textarea", label: "Nội dung", value: content },
      details(["Đối tượng hiện tại", target.mode]),
      ...target.fields,
    ],
    actions: [
      { ...action("Xem lại để phát hành", target.id === "01" ? "CAMP-03" : `CAMP-CONFIRM-${target.id}`), requiresFilled: ["Tiêu đề", "Nội dung", ...target.required], carryFields: campaignFields(target) },
      { ...action("Lưu bản nháp", `CAMP-SAVED-${target.id}`, "secondary"), requiresFilled: ["Tiêu đề", "Nội dung", ...target.required], carryFields: campaignFields(target) },
      { ...action("Đổi cách chọn đối tượng", "CAMP-AUDIENCE", "secondary"), carryFields: messageFields },
      { ...action("Xóa bản nháp", deleteId(target), "danger"), carryFields: campaignFields(target) },
    ],
    errorsOrOutcomes: ["Thiếu hoặc sai dữ liệu: báo cạnh trường và giữ nội dung."],
  });
}

function confirmation(target: typeof targets[number]) {
  return adminScreen({
    id: target.id === "01" ? "CAMP-03" : `CAMP-CONFIRM-${target.id}`, title: "Xác nhận phát hành",
    entryPoint: "Bản nháp chiến dịch → Xem lại",
    objective: "Kiểm tra nội dung, tiêu chí và phiên bản trước khi gửi.",
    visibleData: ["Tiêu đề", "Nội dung", "Phiên bản", "Đối tượng"],
    blocks: [
      campaignDetails, details(["Phiên bản", "2"], ["Cách chọn đối tượng", target.mode]),
      targetDetails(target),
      note("Hệ thống xác định người nhận khi xử lý. Số người nhận xuất hiện sau khi thông báo được ghi."),
    ],
    actions: [
      { ...action("Xác nhận phát hành", target.id === "01" ? "CAMP-04" : `CAMP-PROCESSING-${target.id}`), carryFields: campaignFields(target) },
      { ...action("Về bản nháp", target.id === "01" ? "CAMP-02" : `CAMP-DRAFT-${target.id}`, "secondary"), carryFields: campaignFields(target) },
    ],
    errorsOrOutcomes: ["Đối tượng rỗng hoặc phiên bản đã đổi: báo lỗi, tải lại và cho chỉnh bản nháp khi còn được phép."],
  });
}

export const notificationCampaigns = adminFlow(
  "notification-campaigns", "Chiến dịch thông báo", "notifications",
  "Quản lý bản nháp, phát hành và thu hồi thông báo nền tảng.", [
    adminScreen({
      id: "CAMP-01", title: "Chiến dịch thông báo",
      entryPoint: "Blink Admin → Chiến dịch thông báo",
      objective: "Lọc và tra cứu chiến dịch theo mã loại hoặc trạng thái.",
      visibleData: ["Tiêu đề", "Mã loại", "Trạng thái"],
      blocks: [
        select("Trạng thái", "Tất cả", "Bản nháp", "Đang phát hành", "Đã phát hành", "Đã thu hồi"),
        field("Mã loại"),
        table(["Tiêu đề", "Mã loại", "Trạng thái"], ["Giờ hỗ trợ tháng 12", "SYSTEM", "Bản nháp"], ["Thông báo tháng 11", "SYSTEM", "Đã phát hành"]),
      ],
      actions: [
        action("Tạo hoặc sửa bản nháp", "CAMP-02"),
        action("Xem chiến dịch đã phát hành", "CAMP-05", "secondary"),
        action("Lịch sử gửi tin", "notification-history/NHIST-01", "secondary"),
      ],
    }),
    ...targets.map(draft),
    adminScreen({
      id: "CAMP-AUDIENCE", title: "Đổi cách chọn đối tượng",
      entryPoint: "Bản nháp → Đổi cách chọn đối tượng",
      objective: "Chọn tiêu chí để hiển thị đúng trường nhập.",
      visibleData: ["Đổi cách chọn đối tượng"],
      blocks: [select("Đổi cách chọn đối tượng", ...targets.map((target) => target.mode))],
      actions: [audienceLink(targets[0]), ...targets.slice(1).map(audienceLink)],
    }),
    ...targets.map(confirmation),
    ...targets.slice(1).map((target) => adminScreen({
      id: `CAMP-PROCESSING-${target.id}`, title: "Đang phát hành",
      entryPoint: "Xác nhận phát hành → Đã nhận yêu cầu",
      objective: "Tải lại kết quả gửi của đối tượng đã chọn.",
      visibleData: ["Trạng thái", "Đối tượng"],
      blocks: [details(["Trạng thái", "Đang phát hành"], ["Cách chọn đối tượng", target.mode], ["Số người nhận", "Đang xử lý"]), targetDetails(target)],
      actions: [{ ...action("Tải lại trạng thái", `CAMP-PUBLISHED-${target.id}`), carryFields: campaignFields(target) }, { ...action("Thu hồi", revokeId(target, "processing"), "danger"), carryFields: campaignFields(target) }],
    })),
    ...targets.slice(1).map((target, index) => adminScreen({
      id: `CAMP-PUBLISHED-${target.id}`, title: "Chiến dịch đã phát hành",
      entryPoint: "Đang phát hành → Tải lại trạng thái",
      objective: "Xem tiêu chí, số người nhận và lượt đọc từ kết quả gửi.",
      visibleData: ["Đối tượng", "Số người nhận", "Đã đọc"],
      blocks: [campaignDetails, details(["Cách chọn đối tượng", target.mode], ["Trạng thái", "Đã phát hành"], ["Người nhận", ["1240", "112", "64", "2"][index]], ["Đã đọc", "0"]), targetDetails(target)],
      actions: [{ ...action("Về danh sách", `CAMP-LIST-PUBLISHED-${target.id}`), carryFields: campaignFields(target) }, { ...action("Thu hồi", revokeId(target, "published"), "danger"), carryFields: campaignFields(target) }],
    })),
    adminScreen({
      id: "CAMP-04", title: "Đang phát hành",
      entryPoint: "Xác nhận phát hành → Đã nhận yêu cầu",
      objective: "Theo dõi tiến độ xử lý trước khi hệ thống cập nhật kết quả.",
      visibleData: ["Trạng thái", "Đối tượng"],
      blocks: [
        note("Hệ thống đã nhận yêu cầu và đang xác định người nhận.", "info"),
        details(["Cách chọn đối tượng", targets[0].mode], ["Số người nhận", "Đang xử lý"]), targetDetails(targets[0]),
      ],
      actions: [
        { ...action("Tải lại trạng thái", "CAMP-WAIT"), carryFields: campaignFields(targets[0]) },
        { ...action("Thu hồi", revokeId(targets[0], "processing"), "danger"), carryFields: campaignFields(targets[0]) },
      ],
      errorsOrOutcomes: ["Đang phát hành: nội dung chỉ đọc."],
    }),
    adminScreen({
      id: "CAMP-05", title: "Chi tiết chiến dịch",
      entryPoint: "Chiến dịch → Đã phát hành",
      objective: "Xem số người nhận và đã đọc theo dữ liệu API.",
      visibleData: ["Tiêu đề", "Nội dung", "Đối tượng", "Người nhận", "Đã đọc"],
      blocks: [
        campaignDetails, details(["Cách chọn đối tượng", targets[0].mode], ["Trạng thái", "Đã phát hành"], ["Người nhận", "12"], ["Đã đọc", "8"]), targetDetails(targets[0]),
      ],
      actions: [
        { ...action("Về danh sách", "CAMP-LIST-PUBLISHED-01"), carryFields: campaignFields(targets[0]) },
        { ...action("Thu hồi", revokeId(targets[0], "published"), "danger"), carryFields: campaignFields(targets[0]) },
      ],
    }),
    ...targets.flatMap((target) => [
      ...[
        { id: `CAMP-SAVED-${target.id}`, status: "Bản nháp", reopen: draftId(target), label: "Mở bản nháp đã lưu" },
        { id: `CAMP-LIST-PUBLISHED-${target.id}`, status: "Đã phát hành", reopen: publishedId(target), label: "Mở chiến dịch đã phát hành" },
        { id: `CAMP-LIST-REVOKED-${target.id}`, status: "Đã thu hồi", reopen: revokedId(target), label: "Mở chiến dịch đã thu hồi" },
      ].map(({ id, status, reopen, label }) => adminScreen({
        id, title: "Chiến dịch thông báo", entryPoint: "Chiến dịch → Về danh sách",
        objective: "Đọc trạng thái mới nhất và mở lại đúng chiến dịch.",
        visibleData: ["Tiêu đề", "Mã loại", "Trạng thái", "Đối tượng"],
        blocks: [
          campaignDetails, details(["Mã loại", "SYSTEM"], ["Trạng thái", status], ["Cách chọn đối tượng", target.mode]),
          table(["Chiến dịch khác", "Mã loại", "Trạng thái"], ["Thông báo tháng 11", "SYSTEM", "Đã phát hành"]),
        ],
        actions: [{ ...action(label, reopen), carryFields: campaignFields(target) }],
      })),
      adminScreen({
        id: deleteId(target), title: "Xác nhận xóa bản nháp",
        entryPoint: "Bản nháp → Xóa",
        objective: "Kiểm tra bản nháp sẽ bị xóa.",
        visibleData: ["Chiến dịch", "Trạng thái"],
        blocks: [campaignDetails, details(["Trạng thái", "Bản nháp"], ["Cách chọn đối tượng", target.mode])],
        actions: [
          action("Xóa bản nháp", "CAMP-DELETED", "danger"),
          { ...action("Hủy", draftId(target), "secondary"), carryFields: campaignFields(target) },
        ],
        errorsOrOutcomes: ["Chỉ xóa được bản nháp."],
      }),
      ...(["processing", "waiting", "published"] as const).filter((state) => state !== "waiting" || target.id === "01").map((state) => {
        const original = state === "published" ? publishedId(target)
          : state === "waiting" ? "CAMP-WAIT" : target.id === "01" ? "CAMP-04" : `CAMP-PROCESSING-${target.id}`;
        return adminScreen({
          id: revokeId(target, state), title: "Xác nhận thu hồi",
          entryPoint: "Chi tiết chiến dịch → Thu hồi",
          objective: "Xác nhận đúng chiến dịch đang phát hành hoặc đã phát hành.",
          visibleData: ["Chiến dịch", "Trạng thái", "Đối tượng"],
          blocks: [campaignDetails, details(["Trạng thái", state === "published" ? "Đã phát hành" : "Đang phát hành"],
            ["Cách chọn đối tượng", target.mode]), targetDetails(target)],
          actions: [
            { ...action("Xác nhận thu hồi", revokedId(target), "danger"), carryFields: campaignFields(target) },
            { ...action("Hủy", original, "secondary"), carryFields: campaignFields(target) },
          ],
          errorsOrOutcomes: ["Có thay đổi đồng thời: tải lại trước khi tiếp tục."],
        });
      }),
      adminScreen({
        id: revokedId(target), title: "Chiến dịch đã thu hồi",
        entryPoint: "Xác nhận thu hồi → Thành công",
        objective: "Đọc lại chiến dịch và trạng thái thu hồi.",
        visibleData: ["Tiêu đề", "Trạng thái", "Đối tượng"],
        blocks: [campaignDetails, details(["Trạng thái", "Đã thu hồi"], ["Cách chọn đối tượng", target.mode]), targetDetails(target)],
        actions: [{ ...action("Về danh sách", `CAMP-LIST-REVOKED-${target.id}`), carryFields: campaignFields(target) }],
      }),
    ]),
    adminScreen({
      id: "CAMP-DELETED", title: "Chiến dịch thông báo",
      entryPoint: "Xác nhận xóa bản nháp → Thành công",
      objective: "Đọc danh sách sau khi xóa bản nháp.",
      visibleData: ["Tiêu đề", "Mã loại", "Trạng thái"],
      blocks: [note("Đã xóa bản nháp.", "success"),
        table(["Tiêu đề", "Mã loại", "Trạng thái"], ["Thông báo tháng 11", "SYSTEM", "Đã phát hành"])],
      actions: [action("Lịch sử gửi tin", "notification-history/NHIST-01")],
    }),
    adminScreen({
      id: "CAMP-WAIT", title: "Chiến dịch vẫn đang phát hành",
      entryPoint: "Đang phát hành → Tải lại khi worker còn xử lý",
      objective: "Tiếp tục xem chế độ chỉ đọc cho đến khi có số liệu.",
      visibleData: ["Trạng thái", "Đối tượng"],
      blocks: [details(["Trạng thái", "Đang phát hành"], ["Cách chọn đối tượng", targets[0].mode]), targetDetails(targets[0])],
      actions: [{ ...action("Tải lại trạng thái", "CAMP-05"), carryFields: campaignFields(targets[0]) }, { ...action("Thu hồi", revokeId(targets[0], "waiting"), "danger"), carryFields: campaignFields(targets[0]) }],
    }),
  ],
);
