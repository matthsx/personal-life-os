import { planNotifications, type PlannedNotification } from '../domain/notificationPlan';
import type { Reminder } from '../domain/reminder';

export interface NotificationScheduler {
  cancelAll(): Promise<void>;
  /** Agenda notificações locais, cada uma no seu `fireAt`, usando `id` como identificador. */
  schedule(notifications: readonly PlannedNotification[]): Promise<void>;
}

export interface NotificationReconciler {
  reconcile(reminders: readonly Reminder[], now: string): Promise<PlannedNotification[]>;
}

/**
 * Reconcilia o que está agendado no sistema com os lembretes: cancela tudo e reagenda a janela.
 * Idempotente: ids estáveis e substituição total impedem duplicatas ao reabrir o app (L5).
 * Chamadas simultâneas são executadas uma de cada vez.
 */
export function createNotificationReconciler(
  scheduler: NotificationScheduler,
  getTimeZone: () => string,
): NotificationReconciler {
  let queue: Promise<unknown> = Promise.resolve();

  async function run(reminders: readonly Reminder[], now: string): Promise<PlannedNotification[]> {
    const plan = planNotifications(reminders, now, getTimeZone());
    await scheduler.cancelAll();
    await scheduler.schedule(plan);
    return plan;
  }

  return {
    reconcile(reminders, now) {
      const result = queue.then(
        () => run(reminders, now),
        () => run(reminders, now),
      );
      queue = result.catch(() => undefined);
      return result;
    },
  };
}
