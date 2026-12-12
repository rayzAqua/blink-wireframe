import { ownerBackendFlows } from './karaoke-owner/backend-owner-flows.ts';
import { businessGroupPartnership } from './account-collaborator/collaborator-groups.ts';
import { accountCollaboratorFlows } from './account-collaborator/index.ts';
import { operationFlows } from './operations/index.ts';
import { adminFlows } from './blink-admin/index.ts';
import type { Flow } from '../domain/types.ts';
import { subscriptionsOwnerManagement } from './karaoke-owner/subscriptions-owner-management.ts';
import { karaokeOperationsReporting } from './karaoke-owner/karaoke-operations-reporting.ts';
import { bookingTagging } from './karaoke-owner/booking-tagging.ts';
import { karaokeRoomAvailability } from './karaoke-owner/karaoke-room-availability.ts';
import { accountHome } from './karaoke-owner/account-home.ts';
import { karaokePartnerRegistration } from './karaoke-owner/karaoke-partner-registration.ts';
import { karaokeBranchCreation } from './karaoke-owner/karaoke-branch-creation.ts';
import { karaokeFloors } from './karaoke-owner/karaoke-floors.ts';
import { karaokeRoomManagement } from './karaoke-owner/karaoke-room-management.ts';
import { karaokeManagerAppointments } from './karaoke-owner/karaoke-manager-appointments.ts';
import { karaokeStaffOnboarding } from './karaoke-owner/karaoke-staff-onboarding.ts';
import { karaokeStaffManagement } from './karaoke-owner/karaoke-staff-management.ts';
import { karaokeRolePermissions } from './karaoke-owner/karaoke-role-permissions.ts';
import { karaokeStaffPermissions } from './karaoke-owner/karaoke-staff-permissions.ts';
import { cashierTerminalAuthentication } from './karaoke-owner/cashier-terminal-authentication.ts';

/** All flows in sidebar order. */
export const CATALOG: Flow[] = [
  karaokePartnerRegistration,
  ...ownerBackendFlows.filter(flow => flow.section === 'start'),
  accountHome,
  ...ownerBackendFlows.filter(flow => flow.section === 'account'),
  karaokeRoomManagement,
  karaokeFloors,
  karaokeRoomAvailability,
  bookingTagging,
  ...ownerBackendFlows.filter(flow => flow.section === 'setup'),
  karaokeStaffOnboarding,
  karaokeStaffManagement,
  karaokeRolePermissions,
  karaokeStaffPermissions,
  karaokeManagerAppointments,
  ...ownerBackendFlows.filter(flow => flow.section === 'staff'),
  businessGroupPartnership,
  karaokeBranchCreation,
  subscriptionsOwnerManagement,
  cashierTerminalAuthentication,
  ...operationFlows.filter(flow => flow.role === 'karaoke-owner'),
  karaokeOperationsReporting,
  ...ownerBackendFlows.filter(flow => flow.section === 'report'),
  ...operationFlows.filter(flow => flow.role !== 'karaoke-owner'),
  ...accountCollaboratorFlows,
  ...adminFlows,
];
