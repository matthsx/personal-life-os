import { describe, expect, it, jest } from '@jest/globals';
import { createExpoNotificationScheduler } from '../expoNotificationScheduler';

const mockSchedule = jest.fn(async (request: unknown) => String(request));
const mockCancelAll = jest.fn(async () => undefined);

jest.mock('expo-notifications', () => ({
  SchedulableTriggerInputTypes: { DATE: 'date' },
  scheduleNotificationAsync: (request: unknown) => mockSchedule(request),
  cancelAllScheduledNotificationsAsync: () => mockCancelAll(),
}));

describe('createExpoNotificationScheduler', () => {
  it('agenda cada notificação como local, por data, com o id estável', async () => {
    const scheduler = createExpoNotificationScheduler();

    await scheduler.schedule([
      {
        id: 'r1@2026-12-06T09:00:00.000Z',
        reminderId: 'r1',
        fireAt: '2026-12-06T09:00:00.000Z',
        title: 'Beber água',
        body: 'Corpo',
      },
    ]);

    expect(mockSchedule).toHaveBeenCalledTimes(1);
    expect(mockSchedule).toHaveBeenCalledWith({
      identifier: 'r1@2026-12-06T09:00:00.000Z',
      content: { title: 'Beber água', body: 'Corpo' },
      trigger: { type: 'date', date: new Date('2026-12-06T09:00:00.000Z') },
    });
  });

  it('cancelAll cancela as notificações agendadas', async () => {
    await createExpoNotificationScheduler().cancelAll();

    expect(mockCancelAll).toHaveBeenCalledTimes(1);
  });
});
