import type { ReactElement } from 'react';
import { describe, expect, it, jest } from '@jest/globals';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { Chip } from './Chip';
import { FloatingTabBar } from './FloatingTabBar';
import { PillButton } from './PillButton';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

async function render(element: ReactElement): Promise<ReactTestRenderer> {
  let tree: ReactTestRenderer | undefined;
  await act(async () => {
    tree = create(element);
  });
  if (!tree) throw new Error('render failed');
  return tree;
}

function findByLabel(root: ReactTestInstance, label: string): ReactTestInstance {
  return root.find((node) => node.props.accessibilityLabel === label && !!node.props.onPress);
}

describe('PillButton', () => {
  it('calls onPress and exposes its label for accessibility', async () => {
    const onPress = jest.fn();
    const tree = await render(<PillButton label="Guardar" onPress={onPress} />);
    await act(async () => findByLabel(tree.root, 'Guardar').props.onPress());
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('Chip', () => {
  it('reports its selected state', async () => {
    const tree = await render(<Chip label="Hoje" isActive onPress={jest.fn()} />);
    expect(findByLabel(tree.root, 'Hoje').props.accessibilityState).toEqual({ selected: true });
  });
});

describe('FloatingTabBar', () => {
  it('opens capture from the central button and navigates from tabs', async () => {
    const onCapturePress = jest.fn();
    const onTasks = jest.fn();
    const items = [
      { key: 'a', label: 'Hoje', isActive: true, onPress: jest.fn() },
      { key: 'b', label: 'Tarefas', isActive: false, onPress: onTasks },
      { key: 'c', label: 'Lembretes', isActive: false, onPress: jest.fn() },
      { key: 'd', label: 'Hábitos', isActive: false, onPress: jest.fn() },
    ];
    const tree = await render(<FloatingTabBar items={items} onCapturePress={onCapturePress} />);
    await act(async () => findByLabel(tree.root, 'Captura rápida').props.onPress());
    await act(async () => findByLabel(tree.root, 'Tarefas').props.onPress());
    expect(onCapturePress).toHaveBeenCalledTimes(1);
    expect(onTasks).toHaveBeenCalledTimes(1);
  });
});
