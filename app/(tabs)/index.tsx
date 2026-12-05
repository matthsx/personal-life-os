import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Card,
  Chip,
  EmptyState,
  GradientView,
  PillButton,
  Screen,
  ScreenHeader,
  SectionLabel,
  TaskRow,
} from '../../src/ui/components';
import { sampleHabits, sampleNextThing, sampleTasks } from '../../src/ui/sampleData';
import { colors, radii, shadows, spacing, typography } from '../../src/ui/theme';

function greetingFor(hour: number): string {
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function TodayScreen() {
  const now = new Date();
  const [doneIds, setDoneIds] = useState<string[]>(
    sampleTasks.filter((task) => task.isDone).map((task) => task.id),
  );
  const [isNextHandled, setIsNextHandled] = useState(false);
  const [loggedHabitIds, setLoggedHabitIds] = useState<string[]>([sampleHabits[0]?.id ?? '']);

  const isEmpty = sampleTasks.length === 0 && sampleHabits.length === 0;
  const eyebrow = format(now, "EEEE, d 'de' MMMM", { locale: ptBR });

  function toggleTask(id: string) {
    setDoneIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function toggleHabit(id: string) {
    setLoggedHabitIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <Screen hasTabBar>
      <ScreenHeader eyebrow={eyebrow} title={greetingFor(now.getHours())} />
      {isEmpty ? (
        <EmptyState
          icon="✨"
          title="Dia livre por aqui"
          message="Nada marcado para hoje. Quando algo vier à cabeça, guarde no botão verde."
        />
      ) : (
        <>
          <GradientView from={colors.primary} to={colors.gradientEnd} style={styles.hero}>
            {isNextHandled ? (
              <Text style={styles.heroTitle}>Tudo certo por agora.</Text>
            ) : (
              <>
                <Text style={styles.heroLabel}>Próxima coisa</Text>
                <Text style={styles.heroTitle}>{sampleNextThing.title}</Text>
                <Text style={styles.heroDetail}>{sampleNextThing.detail}</Text>
                <View style={styles.heroActions}>
                  <PillButton label="Concluir" onPress={() => setIsNextHandled(true)} />
                  <PillButton
                    label="Adiar"
                    variant="secondary"
                    onPress={() => setIsNextHandled(true)}
                  />
                </View>
              </>
            )}
          </GradientView>

          <SectionLabel>{`Tarefas de hoje · ${doneIds.length} de ${sampleTasks.length}`}</SectionLabel>
          <Card>
            {sampleTasks.map((task) => (
              <TaskRow
                key={task.id}
                title={task.title}
                isDone={doneIds.includes(task.id)}
                onToggle={() => toggleTask(task.id)}
              />
            ))}
          </Card>

          <SectionLabel>Hábitos do dia</SectionLabel>
          <Card>
            <View style={styles.habitRow}>
              {sampleHabits.map((habit) => (
                <Chip
                  key={habit.id}
                  label={`${habit.icon} ${habit.name}`}
                  accessibilityLabel={`Registrar hábito ${habit.name}`}
                  isActive={loggedHabitIds.includes(habit.id)}
                  onPress={() => toggleHabit(habit.id)}
                />
              ))}
            </View>
          </Card>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: spacing.lg,
    borderRadius: radii.cardLarge,
    padding: spacing.xl,
    ...shadows.soft,
  },
  heroLabel: { ...typography.label, fontSize: 11, color: colors.white, opacity: 0.8 },
  heroTitle: { ...typography.cardTitle, color: colors.white, marginTop: spacing.xs },
  heroDetail: {
    ...typography.caption,
    fontSize: 15,
    color: colors.white,
    opacity: 0.85,
    marginTop: spacing.xs,
  },
  heroActions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg },
  habitRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
