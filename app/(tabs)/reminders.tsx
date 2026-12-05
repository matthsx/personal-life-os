import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { Card, PillButton, Screen, ScreenHeader, SectionLabel } from '../../src/ui/components';
import { sampleReminders } from '../../src/ui/sampleData';
import { colors, spacing, typography } from '../../src/ui/theme';

export default function RemindersScreen() {
  const router = useRouter();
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
      <SectionLabel>Próximos</SectionLabel>
      {sampleReminders.map((reminder) => (
        <Card key={reminder.id} style={styles.card}>
          <Text style={styles.time}>{reminder.time}</Text>
          <Text style={styles.title}>{reminder.title}</Text>
          <Text style={styles.detail}>{reminder.detail}</Text>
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
});
