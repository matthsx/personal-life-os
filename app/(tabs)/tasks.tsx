import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Card,
  ChipRow,
  EmptyState,
  PillButton,
  Screen,
  ScreenHeader,
  TaskRow,
} from '../../src/ui/components';
import { sampleTasks } from '../../src/ui/sampleData';
import { colors, spacing, typography } from '../../src/ui/theme';

type TaskFilter = 'today' | 'soon' | 'done';

const FILTERS = [
  { value: 'today', label: 'Hoje' },
  { value: 'soon', label: 'Em breve' },
  { value: 'done', label: 'Concluídas' },
] as const;

export default function TasksScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<TaskFilter>('today');
  const [doneIds, setDoneIds] = useState<string[]>(
    sampleTasks.filter((task) => task.isDone).map((task) => task.id),
  );

  const visibleTasks = sampleTasks.filter((task) => {
    const isDone = doneIds.includes(task.id);
    if (filter === 'done') return isDone;
    return filter === 'today' ? !isDone : false;
  });

  function toggleTask(id: string) {
    setDoneIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <Screen hasTabBar>
      <ScreenHeader
        title="Tarefas"
        action={
          <PillButton
            label="Nova"
            accessibilityLabel="Nova tarefa"
            onPress={() => router.push('/new-task')}
          />
        }
      />
      {sampleTasks.length === 0 ? (
        <EmptyState
          icon="📋"
          title="Nenhuma tarefa ainda"
          message="Comece pequeno: uma tarefa já é um bom começo."
        />
      ) : (
        <>
          <View style={styles.filters}>
            <ChipRow options={FILTERS} selected={filter} onSelect={setFilter} />
          </View>
          {visibleTasks.length === 0 ? (
            <Text style={styles.hint}>Nada por aqui por enquanto.</Text>
          ) : (
            visibleTasks.map((task) => {
              const isDone = doneIds.includes(task.id);
              return (
                <Card key={task.id} tone={isDone ? 'muted' : 'default'} style={styles.card}>
                  <TaskRow
                    title={task.title}
                    detail={task.detail}
                    isDone={isDone}
                    onToggle={() => toggleTask(task.id)}
                  />
                </Card>
              );
            })
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { marginTop: spacing.lg, marginBottom: spacing.sm },
  card: { marginTop: spacing.md, paddingVertical: spacing.lg },
  hint: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xl },
});
