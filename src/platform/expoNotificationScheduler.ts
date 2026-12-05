import * as Notifications from 'expo-notifications';
import type { NotificationScheduler } from './notificationScheduler';

/** Só notificações locais: sem token de push e sem permissões especiais. */
export function createExpoNotificationScheduler(): NotificationScheduler {
  return {
    cancelAll: () => Notifications.cancelAllScheduledNotificationsAsync(),
    async schedule(notifications) {
      for (const notification of notifications) {
        await Notifications.scheduleNotificationAsync({
          identifier: notification.id,
          content: { title: notification.title, body: notification.body },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: new Date(notification.fireAt),
          },
        });
      }
    },
  };
}
