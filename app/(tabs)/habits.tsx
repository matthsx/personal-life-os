import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, PillButton, Screen, ScreenHeader } from '../../src/ui/components';
import { sampleHabits } from '../../src/ui/sampleData';
import { colors, radii, spacing, typography } from '../../src/ui/theme';

const WEEKDAYS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];

export default function HabitsScreen() {
  const router = useRouter();
  const [loggedTodayIds, setLoggedTodayIds] = useState<string[]>([]);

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
      <View style={styles.list}>
        {sampleHabits.map((habit) => {
          const isLoggedToday = loggedTodayIds.includes(habit.id);
          return (
            <Card key={habit.id} style={styles.card}>
              <Text style={styles.name}>
                {habit.icon} {habit.name}
              </Text>
              <View style={styles.weekRow}>
                <Text style={styles.weekLabel}>Esta semana:</Text>
                {habit.weekRecords.map((isRecorded, index) => (
                  <View
                    key={WEEKDAYS[index]}
                    accessibilityLabel={`${WEEKDAYS[index]}: ${isRecorded ? 'registrado' : 'sem registro'}`}
                    style={[styles.dot, isRecorded && styles.dotFilled]}
                  />
                ))}
              </View>
              <View style={styles.action}>
                <PillButton
                  label={isLoggedToday ? 'Registrado hoje' : 'Registrar hoje'}
                  onPress={() =>
                    setLoggedTodayIds((current) =>
                      current.includes(habit.id)
                        ? current.filter((id) => id !== habit.id)
                        : [...current, habit.id],
                    )
                  }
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
