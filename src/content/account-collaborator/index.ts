import {
  authPolicyReconsent,
  passwordRecovery,
  phoneEntry,
  signInSessions,
} from './authentication.ts';
import { collaboratorBooking, collaboratorRoomDisplay } from './collaborator-booking.ts';
import { collaboratorContacts } from './collaborator-contacts.ts';
import {
  collaboratorRegistration,
  collaboratorSourceBusiness,
  collaboratorWorkProfile,
} from './collaborator-profile.ts';
import { commissionHistory, notificationInbox, realtimeCoverage } from './notifications.ts';
import { accountProfile, identityProfile, personalBankAccounts } from './profile.ts';

export const accountCollaboratorFlows = [
  phoneEntry,
  passwordRecovery,
  authPolicyReconsent,
  accountProfile,
  identityProfile,
  personalBankAccounts,
  signInSessions,
  notificationInbox,
  realtimeCoverage,
  commissionHistory,
  collaboratorRegistration,
  collaboratorWorkProfile,
  collaboratorSourceBusiness,
  collaboratorContacts,
  collaboratorBooking,
  collaboratorRoomDisplay,
];
