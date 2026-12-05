import { addDays, addMinutes, format, parseISO, startOfWeek } from 'date-fns';
import type { Recurrence } from '../../domain/reminder';
import type { Task } from '../../domain/task';
import type { LocalDate, Weekday } from '../../domain/validation';

export const WEEKDAY_SHORT_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] as const;

export function toLocalDate(date: Date): LocalDate {
  return format(date, 'yyyy-MM-dd');
}

/** The seven local dates of the current week, Monday first. */
export function currentWeekDates(now: Date): LocalDate[] {
  const monday = startOfWeek(now, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, index) => toLocalDate(addDays(monday, index)));
}

/** Next occurrence of a wall-clock time: today if still ahead, otherwise tomorrow. */
export function nextOccurrenceIso(hour: number, minute: number, now: Date): string {
  const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute);
  return (candidate.getTime() > now.getTime() ? candidate : addDays(candidate, 1)).toISOString();
}

export function snoozeUntilIso(now: Date, minutes = 10): string {
  return addMinutes(now, minutes).toISOString();
}

export function timeLabel(isoDateTime: string): string {
  return format(parseISO(isoDateTime), 'HH:mm');
}

export function recurrenceLabel(recurrence: Recurrence): string {
  switch (recurrence.kind) {
    case 'once':
      return 'Uma vez';
    case 'daily':
      return 'Todos os dias';
    case 'weekdays':
      return recurrence.weekdays.map((day: Weekday) => WEEKDAY_SHORT_LABELS[day]).join(' · ');
  }
}

const PRIORITY_LABELS = { low: 'baixa', medium: 'média', high: 'alta' } as const;

export function taskDetail(task: Task, today: LocalDate, tomorrow: LocalDate): string {
  if (task.completedAt) return `Concluída às ${timeLabel(task.completedAt)}`;
  const parts = [`Prioridade ${PRIORITY_LABELS[task.priority]}`];
  if (task.dueDate === today) parts.push('até hoje');
  else if (task.dueDate === tomorrow) parts.push('até amanhã');
  else if (task.dueDate) parts.push(`até ${format(parseISO(task.dueDate), 'dd/MM')}`);
  return parts.join(' · ');
}

/** Maps the due chip to a stored date; "keep" returns the date the task already had. */
export function dueDateFor(
  option: 'today' | 'tomorrow' | 'none' | 'keep',
  currentDueDate: LocalDate | null,
  now: Date,
): LocalDate | null {
  if (option === 'today') return toLocalDate(now);
  if (option === 'tomorrow') return toLocalDate(addDays(now, 1));
  return option === 'keep' ? currentDueDate : null;
}
