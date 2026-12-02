import type { Role } from '../domain/types.ts';

export const ROLES: Role[] = [
  { id: 'karaoke-owner', label: 'Chủ cơ sở và quản lý' },
  { id: 'blink-staff', label: 'Nhân sự cơ sở' },
  { id: 'collaborator', label: 'Cộng tác viên' },
  { id: 'blink-common', label: 'Tài khoản và tiện ích' },
  { id: 'cashier', label: 'Thu ngân' },
  { id: 'blink-admin', label: 'Blink Admin' },
];
