import { describe, expect, it } from '@jest/globals';
import {
  IOS_PENDING_NOTIFICATION_LIMIT,
  MAX_SCHEDULED_NOTIFICATIONS,
  planNotifications,
} from '../notificationPlan';
import { createReminder, snoozeReminder, type NewReminderInput } from '../reminder';

const NOW = '2026-12-05T12:00:00.000Z';

function reminder(id: string, input: Partial<NewReminderInput> & { remindAt: string }) {
  return createReminder({ title: `Lembrete ${id}`, ...input }, id, '2026-12-01T00:00:00.000Z');
}

describe('planNotifications', () => {
  it('a janela deixa folga de 4 abaixo do limite do iOS', () => {
    expect(IOS_PENDING_NOTIFICATION_LIMIT - MAX_SCHEDULED_NOTIFICATIONS).toBe(4);
  });

  it('mais de 64 lembretes recorrentes nunca passam do limite (L4)', () => {
    const reminders = Array.from({ length: 100 }, (_, index) =>
      reminder(`r${index}`, {
        remindAt: `2026-12-01T${String(index % 24).padStart(2, '0')}:${index % 2 === 0 ? '00' : '30'}:00.000Z`,
        recurrence: index % 3 === 0 ? { kind: 'weekdays', weekdays: [1, 3, 5] } : { kind: 'daily' },
      }),
    );

    const plan = planNotifications(reminders, NOW, 'UTC');

    expect(plan.length).toBeLessThanOrEqual(MAX_SCHEDULED_NOTIFICATIONS);
    expect(plan).toHaveLength(MAX_SCHEDULED_NOTIFICATIONS);
    expect(new Set(plan.map((item) => item.id)).size).toBe(plan.length);
  });

  it('fica com as ocorrências mais próximas, em ordem crescente', () => {
    const reminders = Array.from({ length: 80 }, (_, index) =>
      reminder(`r${index}`, { remindAt: `2026-12-0${6 + (index % 3)}T10:00:00.000Z` }),
    );

    const plan = planNotifications(reminders, NOW, 'UTC');
    const times = plan.map((item) => item.fireAt);

    expect(times).toEqual([...times].sort());
    const discarded = planNotifications(reminders, NOW, 'UTC', 200).slice(plan.length);
    expect(discarded.every((item) => item.fireAt >= (times.at(-1) ?? ''))).toBe(true);
  });

  it('desempata por id e é determinístico', () => {
    const reminders = [
      reminder('b', { remindAt: '2026-12-06T10:00:00.000Z' }),
      reminder('a', { remindAt: '2026-12-06T10:00:00.000Z' }),
    ];

    const first = planNotifications(reminders, NOW, 'UTC');

    expect(first.map((item) => item.reminderId)).toEqual(['a', 'b']);
    expect(planNotifications([...reminders].reverse(), NOW, 'UTC')).toEqual(first);
  });

  it('um lembrete diário gera ocorrências em dias consecutivos', () => {
    const plan = planNotifications(
      [reminder('d', { remindAt: '2026-12-01T09:00:00.000Z', recurrence: { kind: 'daily' } })],
      NOW,
      'UTC',
      3,
    );

    expect(plan.map((item) => item.fireAt)).toEqual([
      '2026-12-06T09:00:00.000Z',
      '2026-12-07T09:00:00.000Z',
      '2026-12-08T09:00:00.000Z',
    ]);
  });

  it('ignora lembretes concluídos, dispensados e de uma vez já passados', () => {
    const past = reminder('past', { remindAt: '2026-12-04T09:00:00.000Z' });
    const completed = {
      ...reminder('c', { remindAt: '2026-12-06T09:00:00.000Z' }),
      status: 'completed' as const,
    };
    const dismissed = {
      ...reminder('x', { remindAt: '2026-12-06T09:00:00.000Z' }),
      status: 'dismissed' as const,
    };

    expect(planNotifications([past, completed, dismissed], NOW, 'UTC')).toEqual([]);
  });

  it('adiar (uma vez): agenda só o novo horário', () => {
    const snoozed = snoozeReminder(
      reminder('s', { remindAt: '2026-12-05T11:50:00.000Z' }),
      '2026-12-05T12:10:00.000Z',
      NOW,
    );

    const plan = planNotifications([snoozed], NOW, 'UTC');

    expect(plan.map((item) => item.fireAt)).toEqual(['2026-12-05T12:10:00.000Z']);
  });

  it('adiar (série): novo horário agora e a série segue no próximo dia', () => {
    const daily = reminder('s', {
      remindAt: '2026-12-05T11:50:00.000Z',
      recurrence: { kind: 'daily' },
    });
    const snoozed = snoozeReminder(daily, '2026-12-05T12:10:00.000Z', NOW);

    const plan = planNotifications([snoozed], NOW, 'UTC', 3);

    expect(plan.map((item) => item.fireAt)).toEqual([
      '2026-12-05T12:10:00.000Z',
      '2026-12-06T11:50:00.000Z',
      '2026-12-07T11:50:00.000Z',
    ]);
  });

  it('horário de verão: série diária 09:00 em Nova York cruza a mudança mantendo o horário local', () => {
    const daily = reminder('ny', {
      remindAt: '2026-03-06T14:00:00.000Z',
      recurrence: { kind: 'daily' },
    });

    const plan = planNotifications([daily], '2026-03-07T00:00:00.000Z', 'America/New_York', 3);

    expect(plan.map((item) => item.fireAt)).toEqual([
      '2026-03-07T14:00:00.000Z',
      '2026-03-08T13:00:00.000Z',
      '2026-03-09T13:00:00.000Z',
    ]);
  });

  it('texto sem culpa: título do lembrete e corpo neutro, sem cobrança', () => {
    const [item] = planNotifications(
      [reminder('t', { title: 'Tomar remédio', remindAt: '2026-12-06T09:00:00.000Z' })],
      NOW,
      'UTC',
    );

    expect(item).toMatchObject({
      title: 'Tomar remédio',
      body: 'É a hora do seu lembrete. Faça quando puder.',
    });
    expect(item?.body).not.toMatch(/atrasad|esquec|falh|perdeu|ainda não/i);
  });
});
