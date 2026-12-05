import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  Chip,
  ChipRow,
  FormScreen,
  InlineMessage,
  SectionLabel,
  TextField,
  TimeStepper,
  WeekdayPicker,
} from '../src/ui/components';
import { nextOccurrenceIso } from '../src/ui/data/dates';
import { useReminders } from '../src/ui/data/hooks';
import { useNotifications } from '../src/ui/notifications';
import { colors, spacing, typography } from '../src/ui/theme';
import type { Recurrence } from '../src/domain/reminder';
import type { Weekday } from '../src/domain/validation';

type RepeatOption = Recurrence['kind'];
/** form → (first reminder only) explain why we ask → notice when alerts are off. */
type Phase = 'form' | 'explain' | 'alertsOff';

const REPEAT_OPTIONS = [
  { value: 'once', label: 'Uma vez' },
  { value: 'daily', label: 'Todo dia' },
  { value: 'weekdays', label: 'Dias da semana' },
] as const;

export default function NewReminderScreen() {
  const router = useRouter();
  const { create, message } = useReminders();
  const { permissions } = useNotifications();
  const [title, setTitle] = useState('');
  const [time, setTime] = useState({ hour: 10, minute: 30 });
  const [repeat, setRepeat] = useState<RepeatOption>('once');
  const [weekdays, setWeekdays] = useState<Weekday[]>([]);
  const [phase, setPhase] = useState<Phase>('form');

  async function saveReminder(): Promise<boolean> {
    const recurrence: Recurrence =
      repeat === 'weekdays' ? { kind: 'weekdays', weekdays } : { kind: repeat };
    const remindAt = nextOccurrenceIso(time.hour, time.minute, new Date());
    return create({ title, remindAt, recurrence });
  }

  async function finish(areAlertsOn: boolean) {
    if (!(await saveReminder())) {
      setPhase('form');
      return;
    }
    if (areAlertsOn) router.back();
    else setPhase('alertsOff');
  }

  async function handleSave() {
    const status = await permissions.getStatus();
    if (status === 'undetermined' && phase === 'form') {
      // Only explain once the form is valid enough to be worth asking about.
      if (title.trim().length === 0) {
        await saveReminder();
        return;
      }
      setPhase('explain');
      return;
    }
    await finish(status === 'granted');
  }

  async function handleAllow() {
    await finish((await permissions.request()) === 'granted');
  }

  if (phase === 'alertsOff') {
    return (
      <FormScreen
        title="Lembrete salvo"
        saveLabel="Entendi"
        onClose={() => router.back()}
        onSave={() => router.back()}
      >
        <Card>
          <Text style={styles.noticeTitle}>Os avisos estão desligados</Text>
          <Text style={styles.noticeText}>
            Seu lembrete está guardado, mas o iPhone não vai avisar na hora. Para ativar, abra
            Ajustes › Notificações › Life OS e permita os avisos.
          </Text>
          <View style={styles.row}>
            <Chip
              label="Abrir Ajustes"
              isActive={false}
              onPress={() => {
                void Linking.openSettings();
              }}
            />
          </View>
        </Card>
      </FormScreen>
    );
  }

  if (phase === 'explain') {
    return (
      <FormScreen
        title="Posso avisar na hora?"
        saveLabel="Permitir avisos"
        onClose={() => setPhase('form')}
        onSave={handleAllow}
      >
        <Card>
          <Text style={styles.noticeText}>
            Para tocar seu lembrete no horário certo, o app precisa da sua permissão para enviar
            notificações. Elas ficam só no seu iPhone e você pode mudar isso quando quiser nos
            Ajustes.
          </Text>
          <View style={styles.row}>
            <Chip label="Agora não" isActive={false} onPress={() => finish(false)} />
          </View>
        </Card>
        <InlineMessage message={message} />
      </FormScreen>
    );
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

const styles = StyleSheet.create({
  noticeTitle: { ...typography.heading, color: colors.navy },
  noticeText: { ...typography.body, color: colors.textSecondary, marginTop: spacing.sm },
  row: { flexDirection: 'row', marginTop: spacing.lg },
});
