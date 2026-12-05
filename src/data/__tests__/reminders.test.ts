import { describe, expect, it } from '@jest/globals';
import type { Weekday } from '../../domain/validation';
import { createTestDataLayer } from '../testing/testDatabase';

const TOMORROW_9H = '2026-12-06T09:00:00.000Z';

describe('lembretes', () => {
  it('cria uma vez com horário (L1)', async () => {
    const { data } = await createTestDataLayer();

    const reminder = await data.reminders.create({
      title: 'Remédio da tarde',
      remindAt: TOMORROW_9H,
    });

    expect(reminder).toMatchObject({
      recurrence: { kind: 'once' },
      status: 'active',
      remindAt: TOMORROW_9H,
    });
    expect(await data.reminders.getById(reminder.id)).toEqual(reminder);
  });

  it('guarda recorrência diária e por dias da semana (normalizados) (L1)', async () => {
    const { data } = await createTestDataLayer();

    const daily = await data.reminders.create({
      title: 'Beber água',
      remindAt: TOMORROW_9H,
      recurrence: { kind: 'daily' },
    });
    const weekly = await data.reminders.create({
      title: 'Academia',
      remindAt: TOMORROW_9H,
      recurrence: { kind: 'weekdays', weekdays: [5, 1, 3, 1] },
    });

    expect((await data.reminders.getById(daily.id))?.recurrence).toEqual({ kind: 'daily' });
    expect((await data.reminders.getById(weekly.id))?.recurrence).toEqual({
      kind: 'weekdays',
      weekdays: [1, 3, 5],
    });
  });

  it('rejeita título vazio, horário inválido e recorrência sem dias', async () => {
    const { data } = await createTestDataLayer();

    await expect(data.reminders.create({ title: '', remindAt: TOMORROW_9H })).rejects.toThrow(
      'não pode ficar vazio',
    );
    await expect(data.reminders.create({ title: 'x', remindAt: 'amanhã' })).rejects.toThrow(
      'horário válido',
    );
    await expect(
      data.reminders.create({
        title: 'x',
        remindAt: TOMORROW_9H,
        recurrence: { kind: 'weekdays', weekdays: [] },
      }),
    ).rejects.toThrow('ao menos um dia');
    await expect(
      data.reminders.create({
        title: 'x',
        remindAt: TOMORROW_9H,
        recurrence: { kind: 'weekdays', weekdays: [7 as number as Weekday] },
      }),
    ).rejects.toThrow('ao menos um dia');
    expect(await data.reminders.list()).toEqual([]);
  });

  it('adia: status adiado com novo horário no futuro (L3)', async () => {
    const { data } = await createTestDataLayer();
    const reminder = await data.reminders.create({ title: 'Ligar', remindAt: TOMORROW_9H });

    const snoozed = await data.reminders.snooze(reminder.id, '2026-12-05T12:10:00.000Z');

    expect(snoozed).toMatchObject({
      status: 'snoozed',
      snoozedUntil: '2026-12-05T12:10:00.000Z',
      remindAt: TOMORROW_9H,
    });
  });

  it('não adia para o passado', async () => {
    const { data } = await createTestDataLayer();
    const reminder = await data.reminders.create({ title: 'Ligar', remindAt: TOMORROW_9H });

    await expect(data.reminders.snooze(reminder.id, '2026-12-05T11:00:00.000Z')).rejects.toThrow(
      'no futuro',
    );
    expect((await data.reminders.getById(reminder.id))?.status).toBe('active');
  });

  it('conclui e dispensa, limpando o adiamento (L3)', async () => {
    const { data, clock } = await createTestDataLayer();
    const first = await data.reminders.create({ title: 'A', remindAt: TOMORROW_9H });
    const second = await data.reminders.create({ title: 'B', remindAt: TOMORROW_9H });
    await data.reminders.snooze(first.id, '2026-12-05T12:10:00.000Z');
    clock.now = '2026-12-05T12:15:00.000Z';

    const completed = await data.reminders.complete(first.id);
    const dismissed = await data.reminders.dismiss(second.id);

    expect(completed).toMatchObject({
      status: 'completed',
      snoozedUntil: null,
      resolvedAt: '2026-12-05T12:15:00.000Z',
    });
    expect(dismissed).toMatchObject({
      status: 'dismissed',
      resolvedAt: '2026-12-05T12:15:00.000Z',
    });
    expect(await data.reminders.list({ statuses: ['active', 'snoozed'] })).toEqual([]);
  });

  it('editar horário reativa o lembrete', async () => {
    const { data } = await createTestDataLayer();
    const reminder = await data.reminders.create({ title: 'Reunião', remindAt: TOMORROW_9H });
    await data.reminders.dismiss(reminder.id);

    const edited = await data.reminders.update(reminder.id, {
      remindAt: '2026-12-07T10:00:00.000Z',
      recurrence: { kind: 'daily' },
    });

    expect(edited).toMatchObject({
      status: 'active',
      resolvedAt: null,
      remindAt: '2026-12-07T10:00:00.000Z',
      recurrence: { kind: 'daily' },
    });
  });

  it('lista por horário efetivo e filtra por status', async () => {
    const { data } = await createTestDataLayer();
    const late = await data.reminders.create({
      title: 'tarde',
      remindAt: '2026-12-08T09:00:00.000Z',
    });
    const early = await data.reminders.create({
      title: 'cedo',
      remindAt: '2026-12-06T09:00:00.000Z',
    });
    await data.reminders.snooze(early.id, '2026-12-09T09:00:00.000Z');

    expect((await data.reminders.list()).map((r) => r.title)).toEqual(['tarde', 'cedo']);
    expect(await data.reminders.list({ statuses: ['snoozed'] })).toHaveLength(1);
    expect((await data.reminders.list({ statuses: ['active'] }))[0]?.id).toBe(late.id);
  });

  it('exclui', async () => {
    const { data } = await createTestDataLayer();
    const reminder = await data.reminders.create({ title: 'x', remindAt: TOMORROW_9H });

    await data.reminders.delete(reminder.id);

    expect(await data.reminders.getById(reminder.id)).toBeUndefined();
  });
});
