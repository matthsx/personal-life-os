import { describe, expect, it, jest } from '@jest/globals';
import { useEffect, type ReactNode } from 'react';
import { Text } from 'react-native';
import { act, create } from 'react-test-renderer';
import type { Reminder } from '../../../domain/reminder';
import type { NotificationReconciler } from '../../../platform/notificationScheduler';
import { createTestDataLayer } from '../../../data/testing/testDatabase';
import {
  NotificationsProvider,
  type NotificationPermissions,
} from '../../notifications/NotificationsProvider';
import { DataProvider } from '../DataProvider';
import { useReminders, useTasks } from '../hooks';

jest.setTimeout(30000);

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

type Apis = { reminders?: ReturnType<typeof useReminders>; tasks?: ReturnType<typeof useTasks> };
const holder: Apis = {};

function Probe() {
  const reminders = useReminders();
  const tasks = useTasks();
  useEffect(() => {
    holder.reminders = reminders;
    holder.tasks = tasks;
  });
  return <Text>probe</Text>;
}

const granted: NotificationPermissions = {
  getStatus: () => Promise.resolve('granted'),
  request: () => Promise.resolve('granted'),
};

async function setup(reconcile: NotificationReconciler['reconcile']) {
  const { data } = await createTestDataLayer();
  const reconciler: NotificationReconciler = { reconcile };
  const tree = (children: ReactNode) => (
    <DataProvider openDataLayer={() => Promise.resolve(data)}>
      <NotificationsProvider reconciler={reconciler} permissions={granted}>
        {children}
      </NotificationsProvider>
    </DataProvider>
  );
  await act(async () => {
    create(tree(<Probe />));
  });
  return data;
}

describe('notification reconciliation', () => {
  it('reconciles on open and after creating, snoozing, completing and dismissing (L3, L5)', async () => {
    const reconcile = jest.fn<NotificationReconciler['reconcile']>(() => Promise.resolve([]));
    await setup(reconcile);
    expect(reconcile).toHaveBeenCalledTimes(1);

    const remindAt = '2030-01-01T10:00:00.000Z';
    await act(async () => {
      await holder.reminders?.create({ title: 'Ligar para a clínica', remindAt });
    });
    expect(reconcile).toHaveBeenCalledTimes(2);
    const reminders = reconcile.mock.calls[1]?.[0] as readonly Reminder[];
    expect(reminders.map((r) => r.title)).toEqual(['Ligar para a clínica']);

    const id = holder.reminders?.reminders?.[0]?.id ?? '';
    await act(async () => {
      await holder.reminders?.snooze(id, '2030-01-01T00:00:00.000Z');
    });
    expect(reconcile).toHaveBeenCalledTimes(3);
    await act(async () => {
      await holder.reminders?.complete(id);
    });
    expect(reconcile).toHaveBeenCalledTimes(4);

    await act(async () => {
      await holder.reminders?.create({ title: 'Alongar', remindAt });
    });
    const otherId = holder.reminders?.reminders?.[0]?.id ?? '';
    await act(async () => {
      await holder.reminders?.dismiss(otherId);
    });
    expect(reconcile).toHaveBeenCalledTimes(6);
  });

  it('keeps the reminder saved and shows a calm note when scheduling fails', async () => {
    const reconcile = jest
      .fn<NotificationReconciler['reconcile']>()
      .mockResolvedValueOnce([])
      .mockRejectedValue(new Error('scheduler down'));
    const data = await setup(reconcile);
    const remindAt = '2030-01-01T10:00:00.000Z';
    await act(async () => {
      await holder.reminders?.create({ title: 'Alongar', remindAt });
    });
    expect((await data.reminders.list()).map((r) => r.title)).toEqual(['Alongar']);
    expect(holder.reminders?.message).toContain('Salvei');
  });
});

describe('task edit, delete and restore (T1)', () => {
  it('edits, deletes and restores a task', async () => {
    const data = await setup(() => Promise.resolve([]));
    await act(async () => {
      await holder.tasks?.create({ title: 'Pagar conta', priority: 'high' });
    });
    const task = holder.tasks?.tasks?.[0];
    if (!task) throw new Error('task missing');
    await act(async () => {
      await holder.tasks?.update(task.id, { title: 'Pagar conta de luz' });
    });
    expect((await data.tasks.list())[0]?.title).toBe('Pagar conta de luz');

    const edited = (await data.tasks.list())[0];
    if (!edited) throw new Error('task missing');
    await act(async () => {
      await holder.tasks?.remove(edited.id);
    });
    expect(await data.tasks.list()).toEqual([]);
    await act(async () => {
      await holder.tasks?.restore(edited);
    });
    const restored = await data.tasks.list();
    expect(restored.map((t) => [t.title, t.priority])).toEqual([['Pagar conta de luz', 'high']]);
  });
});
