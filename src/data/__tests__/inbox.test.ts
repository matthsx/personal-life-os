import { describe, expect, it } from '@jest/globals';
import { createTestDataLayer } from '../testing/testDatabase';

describe('caixa de entrada', () => {
  it('salva o texto só com data/hora de criação (C2, C3)', async () => {
    const { data } = await createTestDataLayer();

    const item = await data.inbox.create('  comprar pão  ');

    expect(item).toMatchObject({
      text: 'comprar pão',
      createdAt: '2026-12-05T12:00:00.000Z',
      convertedTaskId: null,
    });
    expect(await data.inbox.list()).toEqual([item]);
  });

  it('não salva item vazio ou só com espaços (C2)', async () => {
    const { data } = await createTestDataLayer();

    await expect(data.inbox.create('')).rejects.toThrow('não pode ficar vazio');
    await expect(data.inbox.create('   \n ')).rejects.toThrow('não pode ficar vazio');
    expect(await data.inbox.list()).toEqual([]);
  });

  it('lista os mais recentes primeiro', async () => {
    const { data, clock } = await createTestDataLayer();
    await data.inbox.create('primeiro');
    clock.now = '2026-12-05T13:00:00.000Z';
    await data.inbox.create('segundo');

    expect((await data.inbox.list()).map((item) => item.text)).toEqual(['segundo', 'primeiro']);
  });

  it('exclui um item', async () => {
    const { data } = await createTestDataLayer();
    const item = await data.inbox.create('apagar');

    await data.inbox.delete(item.id);

    expect(await data.inbox.list()).toEqual([]);
  });

  it('converte item em tarefa: tarefa nasce com o texto e o item sai da caixa (T3)', async () => {
    const { data } = await createTestDataLayer();
    const item = await data.inbox.create('ligar para o dentista');

    const task = await data.convertInboxItemToTask(item.id);

    expect(task).toMatchObject({
      title: 'ligar para o dentista',
      priority: 'medium',
      dueDate: null,
    });
    expect(await data.tasks.getById(task.id)).toEqual(task);
    expect(await data.inbox.list()).toEqual([]);
    const [converted] = await data.inbox.list({ includeConverted: true });
    expect(converted?.convertedTaskId).toBe(task.id);
  });

  it('não converte o mesmo item duas vezes nem item inexistente', async () => {
    const { data } = await createTestDataLayer();
    const item = await data.inbox.create('uma vez só');
    await data.convertInboxItemToTask(item.id);

    await expect(data.convertInboxItemToTask(item.id)).rejects.toThrow('já foi convertido');
    await expect(data.convertInboxItemToTask('nao-existe')).rejects.toThrow('não encontrado');
    expect(await data.tasks.list()).toHaveLength(1);
  });

  it('excluir a tarefa mantém o item da caixa de entrada', async () => {
    const { data } = await createTestDataLayer();
    const item = await data.inbox.create('sobrevive');
    const task = await data.convertInboxItemToTask(item.id);

    await data.tasks.delete(task.id);

    const [kept] = await data.inbox.list({ includeConverted: true });
    expect(kept).toMatchObject({ id: item.id, convertedTaskId: null });
  });
});
