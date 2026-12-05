import { describe, expect, it } from '@jest/globals';
import type { PlannedNotification } from '../../domain/notificationPlan';
import { createReminder, type Reminder } from '../../domain/reminder';
import { createNotificationReconciler, type NotificationScheduler } from '../notificationScheduler';

const NOW = '2026-12-05T12:00:00.000Z';

/** Imita o iOS: identificador repetido substitui; passar de 64 pendentes descarta as novas. */
function createFakeSystem() {
  const pending = new Map<string, PlannedNotification>();
  let cancelCalls = 0;
  const scheduler: NotificationScheduler = {
    async cancelAll() {
      cancelCalls += 1;
      await Promise.resolve();
      pending.clear();
    },
    async schedule(notifications) {
      for (const notification of notifications) {
        await Promise.resolve();
        pending.set(notification.id, notification);
      }
    },
  };
  return { scheduler, pending, cancelCalls: () => cancelCalls };
}

function manyDailyReminders(count: number): Reminder[] {
  return Array.from({ length: count }, (_, index) =>
    createReminder(
      {
        title: `Lembrete ${index}`,
        remindAt: `2026-12-01T${String(index % 24).padStart(2, '0')}:00:00.000Z`,
        recurrence: { kind: 'daily' },
      },
      `r${index}`,
      '2026-12-01T00:00:00.000Z',
    ),
  );
}

describe('reconciler de notificações', () => {
  it('com mais de 64 lembretes recorrentes o sistema nunca passa de 60 pendentes (L4)', async () => {
    const system = createFakeSystem();
    const reconciler = createNotificationReconciler(system.scheduler, () => 'UTC');

    await reconciler.reconcile(manyDailyReminders(100), NOW);

    expect(system.pending.size).toBe(60);
  });

  it('é idempotente: reabrir o app reagenda sem duplicar (L5)', async () => {
    const system = createFakeSystem();
    const reconciler = createNotificationReconciler(system.scheduler, () => 'UTC');
    const reminders = manyDailyReminders(10);

    await reconciler.reconcile(reminders, NOW);
    const afterFirst = [...system.pending.keys()].sort();
    await reconciler.reconcile(reminders, NOW);
    await reconciler.reconcile(reminders, NOW);

    expect([...system.pending.keys()].sort()).toEqual(afterFirst);
  });

  it('chamadas simultâneas não duplicam nem se misturam', async () => {
    const system = createFakeSystem();
    const reconciler = createNotificationReconciler(system.scheduler, () => 'UTC');
    const reminders = manyDailyReminders(10);

    await Promise.all([
      reconciler.reconcile(reminders, NOW),
      reconciler.reconcile(reminders, NOW),
      reconciler.reconcile(reminders, NOW),
    ]);

    expect(system.pending.size).toBe(60);
    expect(system.cancelCalls()).toBe(3);
  });

  it('remove do sistema o que deixou de existir (lembrete concluído/excluído)', async () => {
    const system = createFakeSystem();
    const reconciler = createNotificationReconciler(system.scheduler, () => 'UTC');
    const reminders = manyDailyReminders(3);
    await reconciler.reconcile(reminders, NOW);

    await reconciler.reconcile(reminders.slice(0, 1), NOW);

    expect(new Set([...system.pending.values()].map((item) => item.reminderId))).toEqual(
      new Set(['r0']),
    );
  });

  it('uma falha não trava as próximas reconciliações', async () => {
    let shouldFail = true;
    const system = createFakeSystem();
    const flaky: NotificationScheduler = {
      cancelAll: async () => {
        if (shouldFail) throw new Error('falha do sistema');
        await system.scheduler.cancelAll();
      },
      schedule: (notifications) => system.scheduler.schedule(notifications),
    };
    const reconciler = createNotificationReconciler(flaky, () => 'UTC');

    await expect(reconciler.reconcile(manyDailyReminders(2), NOW)).rejects.toThrow(
      'falha do sistema',
    );
    shouldFail = false;
    await reconciler.reconcile(manyDailyReminders(2), NOW);

    expect(system.pending.size).toBe(60);
  });
});
