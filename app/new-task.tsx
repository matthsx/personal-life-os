import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FormScreen, ChipRow, SectionLabel, TextField } from '../src/ui/components';

const DUE_OPTIONS = [
  { value: 'today', label: 'Hoje' },
  { value: 'tomorrow', label: 'Amanhã' },
  { value: 'custom', label: 'Escolher…' },
] as const;

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Baixa' },
  { value: 'medium', label: 'Média' },
  { value: 'high', label: 'Alta' },
] as const;

export default function NewTaskScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [due, setDue] = useState<(typeof DUE_OPTIONS)[number]['value']>('today');
  const [priority, setPriority] = useState<(typeof PRIORITY_OPTIONS)[number]['value']>('medium');

  return (
    <FormScreen
      title="Nova tarefa"
      saveLabel="Salvar tarefa"
      onClose={() => router.back()}
      onSave={() => title.trim().length > 0 && router.back()}
    >
      <TextField
        value={title}
        onChangeText={setTitle}
        placeholder="O que precisa ser feito?"
        accessibilityLabel="Título da tarefa"
      />
      <SectionLabel>Prazo (opcional)</SectionLabel>
      <ChipRow options={DUE_OPTIONS} selected={due} onSelect={setDue} />
      <SectionLabel>Prioridade</SectionLabel>
      <ChipRow options={PRIORITY_OPTIONS} selected={priority} onSelect={setPriority} />
    </FormScreen>
  );
}
