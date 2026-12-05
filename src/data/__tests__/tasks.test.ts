import { describe, expect, it } from '@jest/globals';
import { createTestDataLayer } from '../testing/testDatabase';

describe('tarefas', () => {
  it('cria só com título: sem prazo e prioridade média (T1)', async () => {
    const { data } = await createTestDataLayer();

    const task = await data.tasks.create({ title: 'Pagar conta' });

    expect(task).toMatchObject({
      title: 'Pagar conta',
      dueDate: null,
      priority: 'medium',
      completedAt: null,
    });
    expect(await data.tasks.getById(task.id)).toEqual(task);
  });

  it('cria com prazo e prioridade', async () => {
    const { data } = await createTestDataLayer();

    const task = await data.tasks.create({
      title: 'Entregar relatório',
      dueDate: '2026-12-10',
      priority: 'high',
    });

    expect(task).toMatchObject({ dueDate: '2026-12-10', priority: 'high' });
  });

  it('rejeita título vazio, prazo inválido e prioridade fora do banco', async () => {
    const { data, db } = await createTestDataLayer();

    await expect(data.tasks.create({ title: ' ' })).rejects.toThrow('não pode ficar vazio');
    await expect(data.tasks.create({ title: 'x', dueDate: '2026-02-30' })).rejects.toThrow(
      'data válida',
    );
    await expect(data.tasks.create({ title: 'x', dueDate: '10/12/2026' })).rejects.toThrow(
      'data válida',
    );
    await expect(
      db.run(
        "INSERT INTO tasks (id, title, priority, created_at, updated_at) VALUES ('1', 't', 'urgent', 'a', 'a')",
      ),
    ).rejects.toThrow();
    expect(await data.tasks.list()).toEqual([]);
  });

  it('edita título, prazo e prioridade; null remove o prazo (T1)', async () => {
    const { data, clock } = await createTestDataLayer();
    const task = await data.tasks.create({ title: 'Antes', dueDate: '2026-12-10' });
    clock.now = '2026-12-06T08:00:00.000Z';

    const edited = await data.tasks.update(task.id, { title: 'Depois', priority: 'low' });
    const withoutDue = await data.tasks.update(task.id, { dueDate: null });

    expect(edited).toMatchObject({ title: 'Depois', priority: 'low', dueDate: '2026-12-10' });
    expect(edited.updatedAt).toBe('2026-12-06T08:00:00.000Z');
    expect(withoutDue.dueDate).toBeNull();
    expect(await data.tasks.getById(task.id)).toEqual(withoutDue);
  });

  it('não edita para título vazio', async () => {
    const { data } = await createTestDataLayer();
    const task = await data.tasks.create({ title: 'Fica' });

    await expect(data.tasks.update(task.id, { title: '' })).rejects.toThrow('não pode ficar vazio');
    expect((await data.tasks.getById(task.id))?.title).toBe('Fica');
  });

  it('conclui e reabre sem apagar; concluída sai da lista de abertas (T2)', async () => {
    const { data, clock } = await createTestDataLayer();
    const task = await data.tasks.create({ title: 'Lavar louça' });
    clock.now = '2026-12-05T18:00:00.000Z';

    const done = await data.tasks.complete(task.id);

    expect(done.completedAt).toBe('2026-12-05T18:00:00.000Z');
    expect(await data.tasks.list({ isCompleted: false })).toEqual([]);
    expect(await data.tasks.list({ isCompleted: true })).toEqual([done]);
    expect(await data.tasks.list()).toHaveLength(1);

    const reopened = await data.tasks.reopen(task.id);

    expect(reopened.completedAt).toBeNull();
    expect(await data.tasks.list({ isCompleted: false })).toEqual([reopened]);
  });

  it('concluir duas vezes mantém o horário da primeira conclusão', async () => {
    const { data, clock } = await createTestDataLayer();
    const task = await data.tasks.create({ title: 'Idempotente' });
    clock.now = '2026-12-05T18:00:00.000Z';
    await data.tasks.complete(task.id);
    clock.now = '2026-12-05T19:00:00.000Z';

    const again = await data.tasks.complete(task.id);

    expect(again.completedAt).toBe('2026-12-05T18:00:00.000Z');
  });

  it('ordena por prazo (sem prazo por último), prioridade e criação', async () => {
    const { data } = await createTestDataLayer();
    await data.tasks.create({ title: 'sem prazo' });
    await data.tasks.create({ title: 'tarde baixa', dueDate: '2026-12-20', priority: 'low' });
    await data.tasks.create({ title: 'cedo média', dueDate: '2026-12-06' });
    await data.tasks.create({ title: 'cedo alta', dueDate: '2026-12-06', priority: 'high' });

    const titles = (await data.tasks.list()).map((task) => task.title);

    expect(titles).toEqual(['cedo alta', 'cedo média', 'tarde baixa', 'sem prazo']);
  });

  it('filtra por prazo até uma data, ignorando tarefas sem prazo', async () => {
    const { data } = await createTestDataLayer();
    await data.tasks.create({ title: 'sem prazo' });
    await data.tasks.create({ title: 'atrasada', dueDate: '2026-12-01' });
    await data.tasks.create({ title: 'hoje', dueDate: '2026-12-05' });
    await data.tasks.create({ title: 'depois', dueDate: '2026-12-09' });

    const titles = (await data.tasks.list({ dueOnOrBefore: '2026-12-05' })).map((t) => t.title);

    expect(titles).toEqual(['atrasada', 'hoje']);
  });

  it('exclui e falha com clareza para id inexistente', async () => {
    const { data } = await createTestDataLayer();
    const task = await data.tasks.create({ title: 'Remover' });

    await data.tasks.delete(task.id);

    expect(await data.tasks.getById(task.id)).toBeUndefined();
    await expect(data.tasks.complete(task.id)).rejects.toThrow('Tarefa não encontrada');
  });
});
