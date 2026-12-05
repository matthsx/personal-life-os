import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  EmptyState,
  InlineMessage,
  PillButton,
  Screen,
  ScreenHeader,
  SectionLabel,
} from '../../src/ui/components';
import { useReminders } from '../../src/ui/data';
import { recurrenceLabel, snoozeUntilIso, timeLabel } from '../../src/ui/data/dates';
import { colors, minTouchTarget, spacing, typography } from '../../src/ui/theme';

export default function RemindersScreen() {
  const router = useRouter();
  const { reminders, message, complete, dismiss, snooze } = useReminders();
  const sorted = [...(reminders ?? [])].sort((a, b) => a.remindAt.localeCompare(b.remindAt));

  const actions = (id: string) => [
    { label: 'Adiar', onPress: () => snooze(id, snoozeUntilIso(new Date())) },
    { label: 'Concluir', onPress: () => complete(id) },
    { label: 'Dispensar', onPress: () => dismiss(id) },
  ];

  return (
    <Screen hasTabBar>
      <ScreenHeader
        title="Lembretes"
        action={
          <PillButton
            label="Novo"
            accessibilityLabel="Novo lembrete"
            onPress={() => router.push('/new-reminder')}
          />
        }
      />
      <InlineMessage message={message} />
      {reminders?.length === 0 ? (
        <EmptyState
          icon="🔔"
          title="Nenhum lembrete ainda"
          message="Crie um lembrete e o app avisa na hora certa."
        />
      ) : null}
      {sorted.length > 0 ? <SectionLabel>Próximos</SectionLabel> : null}
      {sorted.map((reminder) => (
        <Card key={reminder.id} style={styles.card}>
          <Text style={styles.time}>{timeLabel(reminder.remindAt)}</Text>
          <Text style={styles.title}>{reminder.title}</Text>
          <Text style={styles.detail}>{recurrenceLabel(reminder.recurrence)}</Text>
          <View style={styles.actions}>
            {actions(reminder.id).map((action) => (
              <Pressable
                key={action.label}
                accessibilityRole="button"
                accessibilityLabel={`${action.label}: ${reminder.title}`}
                onPress={action.onPress}
                style={styles.action}
              >
                <Text style={styles.actionLabel}>{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md, paddingVertical: spacing.lg },
  time: { ...typography.cardTitle, color: colors.primary },
  title: { ...typography.heading, color: colors.navy, marginTop: spacing.xs },
  detail: { ...typography.caption, color: colors.textSecondary, marginTop: spacing.xs },
  actions: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.sm },
  action: { minHeight: minTouchTarget, justifyContent: 'center' },
  actionLabel: { ...typography.bodyStrong, fontSize: 14, color: colors.primary },
});
