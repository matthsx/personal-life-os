import { describe, expect, it } from '@jest/globals';
import { createTestDataLayer } from '../testing/testDatabase';

describe('hábitos', () => {
  it('cria com frequência diária por padrão (H1)', async () => {
    const { data } = await createTestDataLayer();

    const habit = await data.habits.create({ title: 'Meditar' });

    expect(habit.frequency).toEqual({ kind: 'daily' });
    expect(await data.habits.list()).toEqual([habit]);
  });

  it('guarda frequências flexíveis: dias da semana e vezes por semana (H1)', async () => {
    const { data } = await createTestDataLayer();

    const weekdays = await data.habits.create({
      title: 'Caminhar',
      frequency: { kind: 'weekdays', weekdays: [6, 0] },
    });
    const times = await data.habits.create({
      title: 'Ler',
      frequency: { kind: 'timesPerWeek', times: 3 },
    });

    expect((await data.habits.getById(weekdays.id))?.frequency).toEqual({
      kind: 'weekdays',
      weekdays: [0, 6],
    });
    expect((await data.habits.getById(times.id))?.frequency).toEqual({
      kind: 'timesPerWeek',
      times: 3,
    });
  });

  it('rejeita nome vazio e vezes por semana fora de 1 a 7', async () => {
    const { data } = await createTestDataLayer();

    await expect(data.habits.create({ title: ' ' })).rejects.toThrow('não pode ficar vazio');
    await expect(
      data.habits.create({ title: 'x', frequency: { kind: 'timesPerWeek', times: 0 } }),
    ).rejects.toThrow('entre 1 e 7');
    await expect(
      data.habits.create({ title: 'x', frequency: { kind: 'timesPerWeek', times: 8 } }),
    ).rejects.toThrow('entre 1 e 7');
  });

  it('edita nome e frequência', async () => {
    const { data } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Alongar' });

    const edited = await data.habits.update(habit.id, {
      title: 'Alongar 5 min',
      frequency: { kind: 'timesPerWeek', times: 4 },
    });

    expect(await data.habits.getById(habit.id)).toEqual(edited);
    expect(edited.frequency).toEqual({ kind: 'timesPerWeek', times: 4 });
  });

  it('registra explicitamente e o histórico mostra só o que foi feito (H1, H2)', async () => {
    const { data } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Meditar' });

    await data.habits.logCompletion(habit.id, '2026-12-01');
    await data.habits.logCompletion(habit.id, '2026-12-04');

    const logs = await data.habits.listLogs(habit.id);
    expect(logs.map((log) => log.date)).toEqual(['2026-12-04', '2026-12-01']);
  });

  it('dia sem registro não gera nenhum dado de falha (H2)', async () => {
    const { data, db } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Meditar' });
    await data.habits.logCompletion(habit.id, '2026-12-01');

    expect(await data.habits.listLogs(habit.id, { from: '2026-12-02', to: '2026-12-05' })).toEqual(
      [],
    );
    const columns = await db.all<{ name: string }>('PRAGMA table_info(habit_logs)');
    expect(columns.map((column) => column.name)).toEqual(['id', 'habit_id', 'date', 'created_at']);
  });

  it('registrar o mesmo dia duas vezes devolve o registro existente', async () => {
    const { data } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Meditar' });

    const first = await data.habits.logCompletion(habit.id, '2026-12-01');
    const second = await data.habits.logCompletion(habit.id, '2026-12-01');

    expect(second).toEqual(first);
    expect(await data.habits.listLogs(habit.id)).toHaveLength(1);
  });

  it('desfaz um registro e filtra por intervalo', async () => {
    const { data } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Meditar' });
    for (const date of ['2026-12-01', '2026-12-02', '2026-12-03']) {
      await data.habits.logCompletion(habit.id, date);
    }

    await data.habits.removeLog(habit.id, '2026-12-02');

    const inRange = await data.habits.listLogs(habit.id, { from: '2026-12-02', to: '2026-12-03' });
    expect(inRange.map((log) => log.date)).toEqual(['2026-12-03']);
  });

  it('rejeita data inválida e hábito inexistente', async () => {
    const { data } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Meditar' });

    await expect(data.habits.logCompletion(habit.id, '2026-13-01')).rejects.toThrow('data válida');
    await expect(data.habits.logCompletion('nao-existe', '2026-12-01')).rejects.toThrow();
  });

  it('lista registros de todos os hábitos num intervalo', async () => {
    const { data } = await createTestDataLayer();
    const meditate = await data.habits.create({ title: 'Meditar' });
    const read = await data.habits.create({ title: 'Ler' });
    await data.habits.logCompletion(meditate.id, '2026-12-05');
    await data.habits.logCompletion(read.id, '2026-12-05');
    await data.habits.logCompletion(read.id, '2026-12-01');

    const today = await data.habits.listAllLogs({ from: '2026-12-05', to: '2026-12-05' });

    expect(today.map((log) => log.habitId).sort()).toEqual([meditate.id, read.id].sort());
  });

  it('excluir o hábito exclui o histórico', async () => {
    const { data } = await createTestDataLayer();
    const habit = await data.habits.create({ title: 'Meditar' });
    await data.habits.logCompletion(habit.id, '2026-12-01');

    await data.habits.delete(habit.id);

    expect(await data.habits.list()).toEqual([]);
    expect(await data.habits.listAllLogs({})).toEqual([]);
  });
});
