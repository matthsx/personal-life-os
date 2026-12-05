import * as Notifications from 'expo-notifications';
import { createExpoNotificationScheduler } from '../../platform/expoNotificationScheduler';
import { createNotificationReconciler } from '../../platform/notificationScheduler';
import type { NotificationPermissions, PermissionStatus } from './NotificationsProvider';

function toStatus(response: Notifications.NotificationPermissionsStatus): PermissionStatus {
  if (response.granted) return 'granted';
  return String(response.status) === 'undetermined' ? 'undetermined' : 'denied';
}

/** Local notifications only: asks for alert and sound, never for push registration. */
export const appNotificationPermissions: NotificationPermissions = {
  async getStatus() {
    return toStatus(await Notifications.getPermissionsAsync());
  },
  async request() {
    return toStatus(
      await Notifications.requestPermissionsAsync({
        ios: { allowAlert: true, allowSound: true, allowBadge: false },
      }),
    );
  },
};

export const appNotificationReconciler = createNotificationReconciler(
  createExpoNotificationScheduler(),
  () => Intl.DateTimeFormat().resolvedOptions().timeZone,
);
