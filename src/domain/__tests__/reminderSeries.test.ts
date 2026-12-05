import { describe, expect, it } from '@jest/globals';
import {
  completeReminder,
  createReminder,
  dismissReminder,
  snoozeReminder,
  type Recurrence,
} from '../reminder';

const NOW = '2026-12-05T09:30:00.000Z';

function reminderWith(recurrence: Recurrence, remindAt = '2026-12-05T09:00:00.000Z') {
  return createReminder(
    { title: 'Beber água', remindAt, recurrence },
    'id-1',
    '2026-12-01T00:00:00.000Z',
  );
}

describe('concluir/dispensar lembrete recorrente', () => {
  it('diário: concluir avança para a próxima ocorrência e a série continua ativa', () => {
    const done = completeReminder(reminderWith({ kind: 'daily' }), NOW, 'UTC');

    expect(done).toMatchObject({
      status: 'active',
      remindAt: '2026-12-06T09:00:00.000Z',
      resolvedAt: NOW,
      snoozedUntil: null,
    });
  });

  it('dispensar avança do mesmo jeito', () => {
    const dismissed = dismissReminder(reminderWith({ kind: 'daily' }), NOW, 'UTC');

    expect(dismissed).toMatchObject({ status: 'active', remindAt: '2026-12-06T09:00:00.000Z' });
  });

  it('dias da semana: avança para o próximo dia escolhido', () => {
    // sábado 05/12; série seg e qua
    const done = completeReminder(reminderWith({ kind: 'weekdays', weekdays: [1, 3] }), NOW, 'UTC');

    expect(done.remindAt).toBe('2026-12-07T09:00:00.000Z');
  });

  it('concluir antes da hora pula aquela ocorrência (não dispara de novo hoje)', () => {
    const early = reminderWith({ kind: 'daily' }, '2026-12-05T18:00:00.000Z');

    const done = completeReminder(early, NOW, 'UTC');

    expect(done.remindAt).toBe('2026-12-06T18:00:00.000Z');
  });

  it('concluir um adiado limpa o adiamento e avança a série', () => {
    const snoozed = snoozeReminder(
      reminderWith({ kind: 'daily' }),
      '2026-12-05T10:00:00.000Z',
      NOW,
    );

    const done = completeReminder(snoozed, '2026-12-05T10:05:00.000Z', 'UTC');

    expect(done).toMatchObject({
      status: 'active',
      snoozedUntil: null,
      remindAt: '2026-12-06T09:00:00.000Z',
    });
  });

  it('uma vez: concluir e dispensar encerram o lembrete', () => {
    expect(completeReminder(reminderWith({ kind: 'once' }), NOW, 'UTC').status).toBe('completed');
    expect(dismissReminder(reminderWith({ kind: 'once' }), NOW, 'UTC').status).toBe('dismissed');
  });
});
