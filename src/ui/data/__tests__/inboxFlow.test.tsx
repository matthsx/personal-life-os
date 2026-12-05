import { describe, expect, it, jest } from '@jest/globals';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { createTestDataLayer } from '../../../data/testing/testDatabase';
import CaptureScreen from '../../../../app/capture';
import { DataProvider } from '../DataProvider';

jest.setTimeout(30000);

const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, push: jest.fn() }),
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

async function renderCapture() {
  const { data } = await createTestDataLayer();
  const openDataLayer = () => Promise.resolve(data);
  let tree: ReactTestRenderer | undefined;
  await act(async () => {
    tree = create(
      <DataProvider openDataLayer={openDataLayer}>
        <CaptureScreen />
      </DataProvider>,
    );
  });
  if (!tree) throw new Error('render failed');
  return { tree, data };
}

function pressable(root: ReactTestInstance, label: string): ReactTestInstance {
  return root.find((node) => node.props.accessibilityLabel === label && !!node.props.onPress);
}

describe('capture screen', () => {
  it('saves text to the inbox and closes (C1, C3)', async () => {
    mockBack.mockClear();
    const { tree, data } = await renderCapture();
    const input = tree.root.find((node) => node.props.accessibilityLabel === 'Texto da captura');
    await act(async () => input.props.onChangeText('Comprar pilhas'));
    await act(async () => pressable(tree.root, 'Guardar').props.onPress());
    const items = await data.inbox.list();
    expect(items.map((item) => item.text)).toEqual(['Comprar pilhas']);
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it('does not save empty text and shows a calm message (C2)', async () => {
    mockBack.mockClear();
    const { tree, data } = await renderCapture();
    await act(async () => pressable(tree.root, 'Guardar').props.onPress());
    expect(await data.inbox.list()).toEqual([]);
    expect(mockBack).not.toHaveBeenCalled();
    const texts = tree.root.findAll((node) => typeof node.props.children === 'string');
    expect(texts.some((node) => String(node.props.children).includes('não pode ficar vazio'))).toBe(
      true,
    );
  });

  it('converts an inbox item into a task (T3)', async () => {
    const { tree, data } = await renderCapture();
    const item = await data.inbox.create('Agendar dentista');
    await act(async () => {
      await data.inbox.create('Outro item');
    });
    // The list loads on mount; trigger a refresh through a save to pick up both items.
    await act(async () =>
      tree.root
        .find((node) => node.props.accessibilityLabel === 'Texto da captura')
        .props.onChangeText('Terceiro'),
    );
    await act(async () => pressable(tree.root, 'Guardar').props.onPress());
    await act(async () => pressable(tree.root, 'Virar tarefa: Agendar dentista').props.onPress());
    const tasks = await data.tasks.list();
    expect(tasks.map((task) => task.title)).toContain('Agendar dentista');
    expect((await data.inbox.list()).map((i) => i.id)).not.toContain(item.id);
  });
});
