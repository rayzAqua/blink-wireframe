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

import { collaboratorGroupManagement } from './collaborator-groups.ts';
import { accountDeletion, ageRegistration, ageReverification } from './missing-account-flows.ts';

export const accountCollaboratorFlows = [
  phoneEntry,
  ageRegistration,
  ageReverification,
  passwordRecovery,
  authPolicyReconsent,
  accountProfile,
  accountDeletion,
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
  collaboratorGroupManagement,
];
