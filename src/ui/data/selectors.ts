import { addDays } from 'date-fns';
import type { Reminder } from '../../domain/reminder';
import type { Task } from '../../domain/task';
import type { LocalDate } from '../../domain/validation';
import { timeLabel, toLocalDate } from './dates';

export type TaskGroups = {
  /** Open tasks due today or without a due date. Finished tasks leave this list (T2). */
  today: Task[];
  soon: Task[];
  /** All finished tasks, shown softened under "Concluídas". */
  done: Task[];
  /** Tasks finished today, only used for the "2 de 4" progress label. */
  doneTodayCount: number;
};

export function groupTasks(tasks: readonly Task[], today: LocalDate): TaskGroups {
  const groups: TaskGroups = { today: [], soon: [], done: [], doneTodayCount: 0 };
  for (const task of tasks) {
    if (task.completedAt) {
      groups.done.push(task);
      if (toLocalDate(new Date(task.completedAt)) === today) groups.doneTodayCount += 1;
    } else if (task.dueDate !== null && task.dueDate > today) {
      groups.soon.push(task);
    } else {
      groups.today.push(task);
    }
  }
  return groups;
}

export type NextThing =
  | { kind: 'reminder'; id: string; title: string; detail: string }
  | { kind: 'task'; id: string; title: string; detail: string };

/** The reminder coming up next today, otherwise the first open task of today. */
export function pickNextThing(
  reminders: readonly Reminder[],
  openTasks: readonly Task[],
  now: Date,
): NextThing | undefined {
  const today = toLocalDate(now);
  const tomorrowStart = toLocalDate(addDays(now, 1));
  const dueToday = reminders
    .filter((reminder) => reminder.status === 'active' || reminder.status === 'snoozed')
    .filter((reminder) => {
      const date = toLocalDate(new Date(reminder.remindAt));
      return date >= today && date < tomorrowStart;
    })
    .sort((a, b) => a.remindAt.localeCompare(b.remindAt));
  const upcoming = dueToday.find((reminder) => new Date(reminder.remindAt) >= now) ?? dueToday[0];
  if (upcoming) {
    return {
      kind: 'reminder',
      id: upcoming.id,
      title: upcoming.title,
      detail: `às ${timeLabel(upcoming.remindAt)} · lembrete`,
    };
  }
  const task = openTasks[0];
  return task
    ? { kind: 'task', id: task.id, title: task.title, detail: 'tarefa de hoje' }
    : undefined;
}
