import { describe, expect, it, jest } from '@jest/globals';
import { useEffect } from 'react';
import { Text } from 'react-native';
import { act, create } from 'react-test-renderer';
import { createTestDataLayer } from '../../../data/testing/testDatabase';
import { DataProvider } from '../DataProvider';
import { useTasks } from '../hooks';

jest.setTimeout(30000);

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

type TasksApi = ReturnType<typeof useTasks>;
const holder: { latest?: TasksApi } = {};

function Probe() {
  const api = useTasks();
  useEffect(() => {
    holder.latest = api;
  });
  return <Text>{api.tasks?.length ?? 'carregando'}</Text>;
}

describe('DataProvider', () => {
  it('shows a blameless message when the database cannot be opened', async () => {
    const failing = () => Promise.reject(new Error('boom'));
    let tree = create(
      <DataProvider openDataLayer={failing}>
        <Probe />
      </DataProvider>,
    );
    await act(async () => {
      tree = create(
        <DataProvider openDataLayer={failing}>
          <Probe />
        </DataProvider>,
      );
    });
    const text = JSON.stringify(tree.toJSON());
    expect(text).toContain('Nada foi apagado');
    expect(text).toContain('Tentar de novo');
  });

  it('reloads readers after a write (D2) and reports validation without blame', async () => {
    const { data } = await createTestDataLayer();
    const open = () => Promise.resolve(data);
    await act(async () => {
      create(
        <DataProvider openDataLayer={open}>
          <Probe />
        </DataProvider>,
      );
    });
    expect(holder.latest?.tasks).toEqual([]);
    await act(async () => {
      await holder.latest?.create({ title: 'Pagar conta de luz' });
    });
    expect(holder.latest?.tasks?.map((task) => task.title)).toEqual(['Pagar conta de luz']);
    await act(async () => {
      await holder.latest?.create({ title: '   ' });
    });
    expect(holder.latest?.message).toContain('não pode ficar vazio');
    const task = holder.latest?.tasks?.[0];
    if (!task) throw new Error('task missing');
    await act(async () => {
      await holder.latest?.toggle(task);
    });
    expect(holder.latest?.tasks?.[0]?.completedAt).not.toBeNull();
  });
});
