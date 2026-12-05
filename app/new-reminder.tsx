import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ChipRow,
  FormScreen,
  InlineMessage,
  SectionLabel,
  TextField,
  TimeStepper,
  WeekdayPicker,
} from '../src/ui/components';
import { useReminders } from '../src/ui/data/hooks';
import { nextOccurrenceIso } from '../src/ui/data/dates';
import type { Recurrence } from '../src/domain/reminder';
import type { Weekday } from '../src/domain/validation';

type RepeatOption = Recurrence['kind'];

const REPEAT_OPTIONS = [
  { value: 'once', label: 'Uma vez' },
  { value: 'daily', label: 'Todo dia' },
  { value: 'weekdays', label: 'Dias da semana' },
] as const;

export default function NewReminderScreen() {
  const router = useRouter();
  const { create, message } = useReminders();
  const [title, setTitle] = useState('');
  const [time, setTime] = useState({ hour: 10, minute: 30 });
  const [repeat, setRepeat] = useState<RepeatOption>('once');
  const [weekdays, setWeekdays] = useState<Weekday[]>([]);

  async function handleSave() {
    const recurrence: Recurrence =
      repeat === 'weekdays' ? { kind: 'weekdays', weekdays } : { kind: repeat };
    const remindAt = nextOccurrenceIso(time.hour, time.minute, new Date());
    if (await create({ title, remindAt, recurrence })) router.back();
  }

  return (
    <FormScreen
      title="Novo lembrete"
      saveLabel="Salvar lembrete"
      onClose={() => router.back()}
      onSave={handleSave}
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
      {repeat === 'weekdays' ? <WeekdayPicker selected={weekdays} onChange={setWeekdays} /> : null}
      <InlineMessage message={message} />
    </FormScreen>
  );
}
