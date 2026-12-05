import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  Chip,
  EmptyState,
  GradientView,
  InlineMessage,
  PillButton,
  Screen,
  ScreenHeader,
  SectionLabel,
  TaskRow,
} from '../../src/ui/components';
import { snoozeUntilIso, toLocalDate } from '../../src/ui/data/dates';
import { useHabits, useReminders, useTasks } from '../../src/ui/data';
import { groupTasks, pickNextThing } from '../../src/ui/data/selectors';
import { colors, radii, shadows, spacing, typography } from '../../src/ui/theme';

function greetingFor(hour: number): string {
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function TodayScreen() {
  const now = new Date();
  const today = toLocalDate(now);
  const tasksApi = useTasks();
  const remindersApi = useReminders();
  const habitsApi = useHabits();

  const groups = tasksApi.tasks ? groupTasks(tasksApi.tasks, today) : undefined;
  const openToday = groups?.today ?? [];
  const next =
    remindersApi.reminders && groups
      ? pickNextThing(remindersApi.reminders, openToday, now)
      : undefined;
  const habits = habitsApi.overview?.habits ?? [];
  const loggedTodayIds = new Set(
    habitsApi.overview?.logs.filter((log) => log.date === today).map((log) => log.habitId),
  );
  const isLoaded = groups !== undefined && habitsApi.overview !== undefined;
  const isEmpty =
    isLoaded &&
    groups.today.length === 0 &&
    groups.doneTodayCount === 0 &&
    habits.length === 0 &&
    !next;
  const doneCount = groups?.doneTodayCount ?? 0;
  const totalToday = (groups?.today.length ?? 0) + doneCount;
  const message = tasksApi.message ?? remindersApi.message ?? habitsApi.message;

  function completeNext() {
    if (!next) return;
    if (next.kind === 'reminder') remindersApi.complete(next.id);
    else {
      const task = openToday.find((item) => item.id === next.id);
      if (task) tasksApi.toggle(task);
    }
  }

  return (
    <Screen hasTabBar>
      <ScreenHeader
        eyebrow={format(now, "EEEE, d 'de' MMMM", { locale: ptBR })}
        title={greetingFor(now.getHours())}
      />
      <InlineMessage message={message} />
      {isEmpty ? (
        <EmptyState
          icon="✨"
          title="Dia livre por aqui"
          message="Nada marcado para hoje. Quando algo vier à cabeça, guarde no botão verde."
        />
      ) : null}
      {next ? (
        <GradientView from={colors.primary} to={colors.gradientEnd} style={styles.hero}>
          <Text style={styles.heroLabel}>Próxima coisa</Text>
          <Text style={styles.heroTitle}>{next.title}</Text>
          <Text style={styles.heroDetail}>{next.detail}</Text>
          <View style={styles.heroActions}>
            <PillButton label="Concluir" onPress={completeNext} />
            {next.kind === 'reminder' ? (
              <PillButton
                label="Adiar"
                variant="secondary"
                onPress={() => remindersApi.snooze(next.id, snoozeUntilIso(new Date()))}
              />
            ) : null}
          </View>
        </GradientView>
      ) : null}
      {groups && totalToday > 0 ? (
        <>
          <SectionLabel>{`Tarefas de hoje · ${doneCount} de ${totalToday}`}</SectionLabel>
          <Card>
            {groups.today.length === 0 ? (
              <Text style={styles.allDone}>Tudo feito por hoje. Bom trabalho!</Text>
            ) : (
              groups.today.map((task) => (
                <TaskRow
                  key={task.id}
                  title={task.title}
                  isDone={false}
                  onToggle={() => tasksApi.toggle(task)}
                />
              ))
            )}
          </Card>
        </>
      ) : null}
      {habits.length > 0 ? (
        <>
          <SectionLabel>Hábitos do dia</SectionLabel>
          <Card>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.habitRow}
            >
              {habits.map((habit) => (
                <Chip
                  key={habit.id}
                  label={habit.title}
                  accessibilityLabel={`Registrar hábito ${habit.title}`}
                  isActive={loggedTodayIds.has(habit.id)}
                  onPress={() => habitsApi.toggleToday(habit.id, loggedTodayIds.has(habit.id))}
                />
              ))}
            </ScrollView>
          </Card>
        </>
      ) : null}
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
  allDone: { ...typography.body, color: colors.textSecondary },
  habitRow: { flexDirection: 'row', gap: spacing.sm },
});
