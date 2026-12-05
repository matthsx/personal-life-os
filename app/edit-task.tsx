import { addDays } from 'date-fns';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Card,
  Chip,
  FormScreen,
  TaskFormFields,
  type DueOption,
  type TaskFormValues,
} from '../src/ui/components';
import { dueDateFor, toLocalDate } from '../src/ui/data/dates';
import { useTask, useTasks } from '../src/ui/data/hooks';
import type { Task } from '../src/domain/task';
import { useUndo } from '../src/ui/undo/UndoProvider';
import { colors, spacing, typography } from '../src/ui/theme';

function initialValues(task: Task, now: Date): TaskFormValues {
  const today = toLocalDate(now);
  const tomorrow = toLocalDate(addDays(now, 1));
  let due: DueOption = 'keep';
  if (task.dueDate === null) due = 'none';
  else if (task.dueDate === today) due = 'today';
  else if (task.dueDate === tomorrow) due = 'tomorrow';
  return { title: task.title, due, priority: task.priority };
}

function EditTaskForm({ task }: { task: Task }) {
  const router = useRouter();
  const { update, remove, restore, message } = useTasks();
  const { offerUndo } = useUndo();
  const [values, setValues] = useState(() => initialValues(task, new Date()));
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const isKeepOnlyDate = values.due === 'keep' || initialValues(task, new Date()).due === 'keep';

  async function handleSave() {
    const dueDate = dueDateFor(values.due, task.dueDate, new Date());
    if (await update(task.id, { title: values.title, dueDate, priority: values.priority })) {
      router.back();
    }
  }

  async function handleDelete() {
    if (!(await remove(task.id))) return;
    offerUndo('Tarefa excluída', () => restore(task));
    router.back();
  }

  return (
    <FormScreen
      title="Editar tarefa"
      saveLabel="Salvar alterações"
      onClose={() => router.back()}
      onSave={handleSave}
    >
      <TaskFormFields
        values={values}
        onChange={setValues}
        message={message}
        keptDueDate={isKeepOnlyDate && task.dueDate ? task.dueDate : undefined}
      />
      {isConfirmingDelete ? (
        <Card style={styles.confirm}>
          <Text style={styles.confirmTitle}>Excluir esta tarefa?</Text>
          <Text style={styles.confirmText}>
            Tudo bem mudar de ideia. Logo depois você poderá desfazer.
          </Text>
          <View style={styles.confirmActions}>
            <Chip label="Excluir" isActive onPress={handleDelete} />
            <Chip label="Manter" isActive={false} onPress={() => setIsConfirmingDelete(false)} />
          </View>
        </Card>
      ) : (
        <View style={styles.deleteRow}>
          <Chip
            label="Excluir tarefa"
            accessibilityLabel="Excluir tarefa"
            isActive={false}
            onPress={() => setIsConfirmingDelete(true)}
          />
        </View>
      )}
    </FormScreen>
  );
}

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const task = useTask(id);
  if (!task) {
    return (
      <FormScreen
        title="Editar tarefa"
        saveLabel="Voltar"
        onClose={() => router.back()}
        onSave={() => router.back()}
      >
        <Text style={styles.confirmText}>
          Não encontrei esta tarefa. Ela pode já ter sido removida.
        </Text>
      </FormScreen>
    );
  }
  return <EditTaskForm task={task} />;
}

const styles = StyleSheet.create({
  deleteRow: { flexDirection: 'row', marginTop: spacing.xxl },
  confirm: { marginTop: spacing.xxl },
  confirmTitle: { ...typography.heading, color: colors.navy },
  confirmText: { ...typography.body, color: colors.textSecondary, marginTop: spacing.sm },
  confirmActions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
});
