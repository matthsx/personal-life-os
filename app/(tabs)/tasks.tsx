import { addDays } from 'date-fns';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  ChipRow,
  EmptyState,
  InlineMessage,
  PillButton,
  Screen,
  ScreenHeader,
  TaskRow,
} from '../../src/ui/components';
import { useTasks } from '../../src/ui/data';
import { taskDetail, toLocalDate } from '../../src/ui/data/dates';
import { groupTasks } from '../../src/ui/data/selectors';
import { colors, minTouchTarget, spacing, typography } from '../../src/ui/theme';

type TaskFilter = 'today' | 'soon' | 'done';

const FILTERS = [
  { value: 'today', label: 'Hoje' },
  { value: 'soon', label: 'Em breve' },
  { value: 'done', label: 'Concluídas' },
] as const;

export default function TasksScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<TaskFilter>('today');
  const { tasks, message, toggle } = useTasks();
  const now = new Date();
  const today = toLocalDate(now);
  const tomorrow = toLocalDate(addDays(now, 1));
  const visibleTasks = tasks ? groupTasks(tasks, today)[filter] : [];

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
      <InlineMessage message={message} />
      {tasks?.length === 0 ? (
        <EmptyState
          icon="📋"
          title="Nenhuma tarefa ainda"
          message="Comece pequeno: uma tarefa já é um bom começo."
        />
      ) : null}
      {tasks && tasks.length > 0 ? (
        <>
          <View style={styles.filters}>
            <ChipRow options={FILTERS} selected={filter} onSelect={setFilter} />
          </View>
          {visibleTasks.length === 0 ? (
            <Text style={styles.hint}>Nada por aqui por enquanto.</Text>
          ) : (
            visibleTasks.map((task) => (
              <Card key={task.id} tone={task.completedAt ? 'muted' : 'default'} style={styles.card}>
                <View style={styles.cardRow}>
                  <View style={styles.rowMain}>
                    <TaskRow
                      title={task.title}
                      detail={taskDetail(task, today, tomorrow)}
                      isDone={task.completedAt !== null}
                      onToggle={() => toggle(task)}
                    />
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Editar tarefa: ${task.title}`}
                    onPress={() => router.push({ pathname: '/edit-task', params: { id: task.id } })}
                    style={styles.edit}
                  >
                    <Text style={styles.editLabel}>Editar</Text>
                  </Pressable>
                </View>
              </Card>
            ))
          )}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { marginTop: spacing.lg, marginBottom: spacing.sm },
  card: { marginTop: spacing.md, paddingVertical: spacing.lg },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rowMain: { flex: 1 },
  edit: { minHeight: minTouchTarget, justifyContent: 'center' },
  editLabel: { ...typography.bodyStrong, fontSize: 14, color: colors.primary },
  hint: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xl },
});
