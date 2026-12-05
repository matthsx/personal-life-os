import { addDays } from 'date-fns';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ChipRow, FormScreen, InlineMessage, SectionLabel, TextField } from '../src/ui/components';
import { useTasks } from '../src/ui/data/hooks';
import { toLocalDate } from '../src/ui/data/dates';
import type { TaskPriority } from '../src/domain/task';

type DueOption = 'today' | 'tomorrow' | 'none';

const DUE_OPTIONS = [
  { value: 'today', label: 'Hoje' },
  { value: 'tomorrow', label: 'Amanhã' },
  { value: 'none', label: 'Sem prazo' },
] as const;

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Baixa' },
  { value: 'medium', label: 'Média' },
  { value: 'high', label: 'Alta' },
] as const;

function dueDateFor(option: DueOption): string | null {
  const now = new Date();
  if (option === 'today') return toLocalDate(now);
  return option === 'tomorrow' ? toLocalDate(addDays(now, 1)) : null;
}

export default function NewTaskScreen() {
  const router = useRouter();
  const { create, message } = useTasks();
  const [title, setTitle] = useState('');
  const [due, setDue] = useState<DueOption>('today');
  const [priority, setPriority] = useState<TaskPriority>('medium');

  async function handleSave() {
    if (await create({ title, dueDate: dueDateFor(due), priority })) router.back();
  }

  return (
    <FormScreen
      title="Nova tarefa"
      saveLabel="Salvar tarefa"
      onClose={() => router.back()}
      onSave={handleSave}
    >
      <TextField
        value={title}
        onChangeText={setTitle}
        placeholder="O que precisa ser feito?"
        accessibilityLabel="Título da tarefa"
      />
      <InlineMessage message={message} />
      <SectionLabel>Prazo (opcional)</SectionLabel>
      <ChipRow options={DUE_OPTIONS} selected={due} onSelect={setDue} />
      <SectionLabel>Prioridade</SectionLabel>
      <ChipRow options={PRIORITY_OPTIONS} selected={priority} onSelect={setPriority} />
    </FormScreen>
  );
}
