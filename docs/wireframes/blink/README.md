# Wireframe Blink

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 10/12/2026
> - **Trạng thái BE:** Mục lục tra cứu. Trạng thái theo từng tài liệu được
>   dẫn.

[← Mục lục wireframe](../README.md)

Ứng dụng Blink Web và Flutter cho Owner, quản lý, nhân sự và CTV.
Gồm cả trang công khai khách mở trong luồng đặt phòng. Quyền của từng
vai trò được mô tả trong tài liệu của màn hình.

## Tài khoản và hồ sơ

- [Hồ sơ và email tài khoản][account-profile]
- [Tài khoản ngân hàng cá nhân][personal-bank-accounts]

## Đăng nhập và xác thực

- [Xác nhận 18+ và hồ sơ danh tính (C6)](blink-age-eligibility/README.md)
- [Xóa tài khoản (C6)](authentication/common/account-deletion.md)
- [Nhóm CTV (C3)](collaborator-groups/README.md)
- [BBN-101 — Wireframe global consent gate][auth-policy-reconsent]
- [Khôi phục và đổi mật khẩu][password-recovery]
- [Đăng nhập và đăng ký bằng số điện thoại][phone-entry]
- [Thiết bị đăng nhập][sign-in-sessions]

## Tạo đơn và xác nhận

- [BBN-069 — Bàn giao trải nghiệm gắn nhãn đơn][booking-tagging]
- [Bản mô tả wireframe đặt phòng và vận hành phòng cơ sở][booking]

## Vận hành phòng

- [Luồng xem lịch sử chơi theo phòng][booking-room-usage]
- [Bảng phòng có nhiều đơn nối tiếp][room-upcoming-bookings]

## Quản lý chi nhánh

- [bổ nhiệm quản lý chi nhánh][business-manager-appointments]

## Cơ sở và chi nhánh

- [tạo chi nhánh][business-branch-creation]
- [Hồ sơ và giờ hoạt động của cơ sở][business-settings]
- [Kết nối Max360 tại cơ sở][owner-max360-connection]
- [Màn hình quản lý gói của cơ sở][subscriptions-owner-management]

## CTV đặt phòng

- [Luồng màn hình đặt phòng cho CTV — BBN-085][collaborator-booking]

## Danh bạ CTV

- [Luồng màn hình danh bạ khách hàng CTV — BBN-090][collaborator-customer-contacts]

## Hiển thị phòng cho CTV

- [Phòng CTV có thể đặt][collaborator-collaborator-room-display]

## Quản lý và đăng ký CTV

- [Luồng đăng ký CTV — bàn giao nghiệp vụ][collaborator-registration]
- [Quán nguồn của CTV — BBN-122][collaborator-source-business]
- [Chỉnh sửa hồ sơ công việc CTV][collaborator-work-profile]
- [Quản lý CTV nguồn và chặn tại quán — BBN-122][business-collaborator-blocking]
- [Mời CTV bằng link một lần][single-use-invitation]

## Hoa hồng

- [Số dư và lịch sử hoa hồng][commission-history]
- [Cấu hình và đối soát hoa hồng cơ sở][commission-management]

## Trang chủ, lịch sử và báo cáo

- [BBN-077 — Luồng màn hình thống kê vận hành cơ sở][business-operations-reporting]
- [Home cơ sở — thông tin tổng hợp BBN-118][home-api-summary]
- [Báo cáo doanh thu theo kỳ][revenue-report]
- [Màn hình đơn theo vai trò][booking-order-visibility]
- [Màn hình bảng xếp hạng Booking][booking-ranking]

## Quan hệ làm việc

- [quản trị nhân sự cơ sở][business-staff-management]
- [Rà soát hồ sơ công việc nhân sự][staff-profile-moderation]
- [BBN-074 — Luồng màn hình hồ sơ công việc và nghỉ việc][business-staff-self-service]

## Danh tính và hồ sơ công việc

- [Màn hình hồ sơ danh tính — BBN-100][identity-profile-verification]
- [Bàn giao trải nghiệm — Màn hình Tài khoản của Owner][account-home]

## Thực đơn và đơn món

- [Màn hình quản lý món ăn][restaurant-dishes]
- [Luồng màn hình gọi món và xem đơn món của cơ sở][restaurant-orders]

## Thông báo

- [Hộp thông báo][notification-inbox]
- [Hành vi màn hình khi dữ liệu thay đổi][realtime-coverage-expansion]

## Đăng ký đối tác

- [đăng ký đối tác cơ sở][business-partner-registration]
- [Đăng ký cơ sở và tạo chi nhánh với thông tin tối thiểu][business-progressive-registration]

## Phân quyền tại cơ sở

- [Bản mô tả wireframe cấu hình quyền của vai trò tại cơ sở][business-role-permissions]
- [Bản mô tả wireframe phân quyền riêng cho nhân sự cơ sở][business-staff-permissions]

## Phòng, tầng, giá và danh bạ

- [quản trị tầng cơ sở][business-floors]
- [BBN-076 — Luồng màn hình đóng/mở nhận đặt phòng][business-room-availability]
- [quản trị phòng cơ sở][business-room-management]
- [Luồng màn hình danh bạ khách hàng — BBN-070][customer-contacts]

## Mời và đăng ký nhân sự

- [mời và đăng ký nhân sự cơ sở][business-staff-onboarding]

Quản lý cần cấu hình hoặc tra cứu thiết bị Thu ngân xem [Cashier](../cashier/README.md).

[account-profile]: account-profile/common/account-profile.md
[personal-bank-accounts]: account-profile/common/personal-bank-accounts.md
[auth-policy-reconsent]: authentication/common/auth-policy-reconsent.md
[password-recovery]: authentication/common/password-recovery.md
[phone-entry]: authentication/common/phone-entry.md
[sign-in-sessions]: authentication/common/sign-in-sessions.md
[booking-tagging]: booking-creation/owner/booking-tagging.md
[booking]: booking-creation/staff/booking.md
[booking-room-usage]: booking-operations/staff/booking-room-usage.md
[room-upcoming-bookings]: booking-operations/staff/room-upcoming-bookings.md
[business-manager-appointments]: branch-management/owner/business-manager-appointments.md
[business-branch-creation]: businesses-and-branches/owner/business-branch-creation.md
[business-settings]: businesses-and-branches/owner/business-settings.md
[owner-max360-connection]: businesses-and-branches/owner/max360-connection.md
[subscriptions-owner-management]: businesses-and-branches/owner/subscriptions-owner-management.md
[collaborator-booking]: collaborator-booking-capacity/collaborator/collaborator-booking.md
[collaborator-customer-contacts]: collaborator-contacts/collaborator/collaborator-customer-contacts.md
[collaborator-collaborator-room-display]: collaborator-room-availability/collaborator/collaborator-room-display.md
[collaborator-registration]: collaborators/collaborator/collaborator-registration.md
[collaborator-source-business]: collaborators/collaborator/collaborator-source-business.md
[collaborator-work-profile]: collaborators/collaborator/collaborator-work-profile.md
[business-collaborator-blocking]: collaborators/owner/business-collaborator-blocking.md
[single-use-invitation]: collaborators/owner/single-use-invitation.md
[commission-history]: commissions/common/commission-history.md
[commission-management]: commissions/owner/commission-management.md
[business-operations-reporting]: dashboard-and-activity/owner/business-operations-reporting.md
[home-api-summary]: dashboard-and-activity/owner/home-api-summary.md
[revenue-report]: dashboard-and-activity/owner/revenue-report.md
[booking-order-visibility]: dashboard-and-activity/staff/booking-order-visibility.md
[booking-ranking]: dashboard-and-activity/staff/booking-ranking.md
[business-staff-management]: employment/owner/business-staff-management.md
[staff-profile-moderation]: employment/owner/staff-profile-moderation.md
[business-staff-self-service]: employment/staff/business-staff-self-service.md
[identity-profile-verification]: identity-and-work-profiles/common/identity-profile-verification.md
[account-home]: identity-and-work-profiles/owner/account-home.md
[restaurant-dishes]: menu-and-food-orders/restaurant/restaurant-dishes.md
[restaurant-orders]: menu-and-food-orders/restaurant/restaurant-orders.md
[notification-inbox]: notifications/common/notification-inbox.md
[realtime-coverage-expansion]: notifications/common/realtime-coverage-expansion.md
[business-partner-registration]: partner-registration/owner/business-partner-registration.md
[business-progressive-registration]: partner-registration/owner/business-progressive-registration.md
[business-role-permissions]: roles/owner/business-role-permissions.md
[business-staff-permissions]: roles/owner/business-staff-permissions.md
[business-floors]: rooms-and-pricing/owner/business-floors.md
[business-room-availability]: rooms-and-pricing/owner/business-room-availability.md
[business-room-management]: rooms-and-pricing/owner/business-room-management.md
[customer-contacts]: rooms-and-pricing/staff/customer-contacts.md
[business-staff-onboarding]: staff-registration/owner/business-staff-onboarding.md
