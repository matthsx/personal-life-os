import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import {
  Card,
  EmptyState,
  InlineMessage,
  PillButton,
  Screen,
  ScreenHeader,
} from '../../src/ui/components';
import { useHabits } from '../../src/ui/data';
import { currentWeekDates, toLocalDate, WEEKDAY_SHORT_LABELS } from '../../src/ui/data/dates';
import { colors, radii, spacing, typography } from '../../src/ui/theme';

const MONDAY_FIRST_LABELS = [1, 2, 3, 4, 5, 6, 0].map((day) => WEEKDAY_SHORT_LABELS[day]);

export default function HabitsScreen() {
  const router = useRouter();
  const { overview, message, toggleToday } = useHabits();
  const now = new Date();
  const today = toLocalDate(now);
  const week = currentWeekDates(now);

  return (
    <Screen hasTabBar>
      <ScreenHeader
        title="Hábitos"
        subtitle="Cada dia conta. Dia em branco não é falha."
        action={
          <PillButton
            label="Novo"
            accessibilityLabel="Novo hábito"
            onPress={() => router.push('/new-habit')}
          />
        }
      />
      <InlineMessage message={message} />
      {overview?.habits.length === 0 ? (
        <EmptyState
          icon="🌱"
          title="Nenhum hábito ainda"
          message="Escolha um hábito pequeno para cultivar, no seu ritmo."
        />
      ) : null}
      <View style={styles.list}>
        {overview?.habits.map((habit) => {
          const recorded = new Set(
            overview.logs.filter((log) => log.habitId === habit.id).map((log) => log.date),
          );
          const isLoggedToday = recorded.has(today);
          return (
            <Card key={habit.id} style={styles.card}>
              <Text style={styles.name}>{habit.title}</Text>
              <View style={styles.weekRow}>
                <Text style={styles.weekLabel}>Esta semana:</Text>
                {week.map((date, index) => (
                  <View
                    key={date}
                    accessibilityLabel={`${MONDAY_FIRST_LABELS[index]}: ${recorded.has(date) ? 'registrado' : 'sem registro'}`}
                    style={[styles.dot, recorded.has(date) && styles.dotFilled]}
                  />
                ))}
              </View>
              <View style={styles.action}>
                <PillButton
                  label={isLoggedToday ? 'Registrado hoje' : 'Registrar hoje'}
                  accessibilityLabel={`${isLoggedToday ? 'Desfazer registro de hoje' : 'Registrar hoje'}: ${habit.title}`}
                  onPress={() => toggleToday(habit.id, isLoggedToday)}
                />
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: spacing.lg },
  card: { marginBottom: spacing.md },
  name: { ...typography.heading, color: colors.navy },
  weekRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: spacing.sm },
  weekLabel: { ...typography.caption, fontSize: 15, color: colors.primary, marginRight: 2 },
  dot: {
    width: 12,
    height: 12,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  dotFilled: { backgroundColor: colors.primary },
  action: { flexDirection: 'row', marginTop: spacing.md },
});
