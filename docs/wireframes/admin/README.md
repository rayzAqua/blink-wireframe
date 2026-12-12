# Wireframe Admin

> - **Ngày tạo tài liệu:** 02/12/2026 (tệp mới trên nhánh)
> - **Chỉnh sửa tài liệu:** 10/12/2026
> - **Trạng thái BE:** Mục lục tra cứu. Trạng thái theo từng tài liệu được
>   dẫn.

[← Mục lục wireframe](../README.md)

Cổng Blink Admin, gồm các màn tra cứu và quản trị theo quyền Admin.

## Cấu hình xác thực và chính sách

- [Xét duyệt hồ sơ danh tính](blink-age-eligibility/reviewer/identity-review.md)
- [cấu hình luồng xác thực][auth-admin-settings]
- [quản lý điều khoản và chính sách][auth-policy-rollout]
- [Kết nối Zalo để gửi mã xác thực][zalo-zns-connection]

## An toàn và nhật ký

- [Admin Audit][admin-audit]

## Quản trị cơ sở

- [Công tắc “Mở cho khách” (C1)](c1-feature-switch/README.md)

- [Điều chỉnh màn hình Admin Blink][admin-completion]

## Hậu kiểm và quyền quản trị

- [Quản lý tài khoản, vai trò và quyền hệ thống][admin-access-control]
- [Thao tác an toàn Admin — BBN-092][admin-safety]
- [BBN-079 — Luồng màn hình hậu kiểm và quản lý hoạt động cơ sở][business-post-review]

## Quản trị kết nối và danh mục gói

- [Quản trị kết nối Max360 của cơ sở][blink-admin-max360-connection]
- [Cấu hình vòng đời gói nhân sự][subscription-lifecycle-settings]
- [quản lý danh mục gói][subscriptions]

## Chính sách hiển thị phòng CTV

- [Cấu hình phòng hiển thị cho CTV][blink-admin-collaborator-room-display]

## Quản trị tư cách CTV

- [Blink Admin quản lý tư cách CTV][collaborator-status-management]

## Ảnh và tệp phương tiện

- [Cấu hình giới hạn tải ảnh][media-policies]

## Chiến dịch, gửi tin và bảo trì

- [cập nhật phiên bản và bảo trì][app-release-notifications]
- [Chiến dịch thông báo nền tảng][notification-campaigns]
- [Lịch sử gửi tin của Blink Admin][notification-history]

[auth-admin-settings]: authentication/blink-admin/auth-admin-settings.md
[auth-policy-rollout]: authentication/blink-admin/auth-policy-rollout.md
[zalo-zns-connection]: authentication/blink-admin/zalo-zns-connection.md
[admin-audit]: automation-and-data-safety/blink-admin/admin-audit.md
[admin-completion]: business-boundaries/blink-admin/admin-completion.md
[admin-access-control]: business-post-review/blink-admin/admin-access-control.md
[admin-safety]: business-post-review/blink-admin/admin-safety.md
[business-post-review]: business-post-review/blink-admin/business-post-review.md
[blink-admin-max360-connection]: businesses-and-branches/blink-admin/max360-connection.md
[subscription-lifecycle-settings]: businesses-and-branches/blink-admin/subscription-lifecycle-settings.md
[subscriptions]: businesses-and-branches/blink-admin/subscriptions.md
[blink-admin-collaborator-room-display]: collaborator-room-availability/blink-admin/collaborator-room-display.md
[collaborator-status-management]: collaborators/blink-admin/collaborator-status-management.md
[media-policies]: media/blink-admin/media-policies.md
[app-release-notifications]: notifications/blink-admin/app-release-notifications.md
[notification-campaigns]: notifications/blink-admin/notification-campaigns.md
[notification-history]: notifications/blink-admin/notification-history.md
