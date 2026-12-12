import type { Flow } from '../../domain/types.ts';
import { subscriptionRequestsAdmin } from '../karaoke-owner/subscriptions-owner-management.ts';
import { subscriptions } from './subscriptions.ts';
import { authAdminSettings } from './auth-admin-settings.ts';
import { authPolicyRollout } from './auth-policy-rollout.ts';
import { appReleaseNotifications } from './app-release-notifications.ts';
import { adminAudit } from './admin-audit.ts';
import { mediaPolicies } from './media-policies.ts';
import { notificationHistory } from './notification-history.ts';
import { notificationCampaigns } from './notification-campaigns.ts';
import { collaboratorRoomDisplay } from './collaborator-room-display.ts';
import { subscriptionLifecycleSettings } from './subscription-lifecycle-settings.ts';
import { max360Connection } from './max360-connection.ts';
import { zaloZnsConnection } from './zalo-zns-connection.ts';
import { collaboratorStatusManagement } from './collaborator-status-management.ts';
import { adminAccessControl } from './admin-access-control.ts';
import { adminSafety } from './admin-safety.ts';
import { adminCompletion } from './admin-completion.ts';
import { businessPostReview } from './business-post-review.ts';

import { c1FeatureSwitch } from './c1-feature-switch.ts';
import { identityReview } from './identity-review.ts';

export const adminFlows: Flow[] = [
  subscriptions,
  subscriptionRequestsAdmin,
  authAdminSettings,
  identityReview,
  c1FeatureSwitch,
  authPolicyRollout,
  appReleaseNotifications,
  adminAudit,
  mediaPolicies,
  notificationHistory,
  notificationCampaigns,
  collaboratorRoomDisplay,
  subscriptionLifecycleSettings,
  max360Connection,
  zaloZnsConnection,
  collaboratorStatusManagement,
  adminAccessControl,
  adminSafety,
  adminCompletion,
  businessPostReview,
];
