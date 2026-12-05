import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ChipRow, FormScreen, SectionLabel, TextField, TimeStepper } from '../src/ui/components';

const REPEAT_OPTIONS = [
  { value: 'once', label: 'Uma vez' },
  { value: 'daily', label: 'Todo dia' },
  { value: 'weekdays', label: 'Dias da semana' },
] as const;

export default function NewReminderScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [time, setTime] = useState({ hour: 10, minute: 30 });
  const [repeat, setRepeat] = useState<(typeof REPEAT_OPTIONS)[number]['value']>('once');

  return (
    <FormScreen
      title="Novo lembrete"
      saveLabel="Salvar lembrete"
      onClose={() => router.back()}
      onSave={() => title.trim().length > 0 && router.back()}
    >
      <TextField
        value={title}
        onChangeText={setTitle}
        placeholder="Lembrar de..."
        accessibilityLabel="Texto do lembrete"
      />
      <SectionLabel>Horário</SectionLabel>
      <TimeStepper hour={time.hour} minute={time.minute} onChange={setTime} />
      <SectionLabel>Repetir</SectionLabel>
      <ChipRow options={REPEAT_OPTIONS} selected={repeat} onSelect={setRepeat} />
    </FormScreen>
  );
}
