import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FormScreen, TaskFormFields, type TaskFormValues } from '../src/ui/components';
import { dueDateFor } from '../src/ui/data/dates';
import { useTasks } from '../src/ui/data/hooks';

export default function NewTaskScreen() {
  const router = useRouter();
  const { create, message } = useTasks();
  const [values, setValues] = useState<TaskFormValues>({
    title: '',
    due: 'today',
    priority: 'medium',
  });

  async function handleSave() {
    const dueDate = dueDateFor(values.due, null, new Date());
    if (await create({ title: values.title, dueDate, priority: values.priority })) router.back();
  }

  return (
    <FormScreen
      title="Nova tarefa"
      saveLabel="Salvar tarefa"
      onClose={() => router.back()}
      onSave={handleSave}
    >
      <TaskFormFields values={values} onChange={setValues} message={message} />
    </FormScreen>
  );
}
