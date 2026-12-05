import { useCallback, useEffect, useState } from 'react';
import type { DataLayer } from '../../data';
import type { InboxItem } from '../../domain/inbox';
import type { Reminder } from '../../domain/reminder';
import type { HabitLog, Habit } from '../../domain/habit';
import type { Task } from '../../domain/task';
import { currentWeekDates, toLocalDate } from './dates';
import { useDataContext } from './DataProvider';
import { toUserMessage } from './messages';

export function useDataLayer(): DataLayer {
  return useDataContext().data;
}

/** Loads on mount and again after every write. `value` is undefined until the first load. */
function useDataQuery<T>(load: (data: DataLayer) => Promise<T>): T | undefined {
  const { data, revision } = useDataContext();
  const [value, setValue] = useState<T>();
  useEffect(() => {
    let isCancelled = false;
    load(data).then(
      (result) => {
        if (!isCancelled) setValue(result);
      },
      () => {
        if (!isCancelled) setValue(undefined);
      },
    );
    return () => {
      isCancelled = true;
    };
  }, [data, revision, load]);
  return value;
}

export type ActionRunner = {
  run: (action: () => Promise<unknown>) => Promise<boolean>;
  /** Calm message from the last failed action, or null. */
  message: string | null;
};

/** Runs a write, refreshes readers on success and turns failures into a message without blame. */
export function useActionRunner(): ActionRunner {
  const { notifyChange } = useDataContext();
  const [message, setMessage] = useState<string | null>(null);
  const run = useCallback(
    async (action: () => Promise<unknown>) => {
      try {
        await action();
        setMessage(null);
        notifyChange();
        return true;
      } catch (error) {
        setMessage(toUserMessage(error));
        return false;
      }
    },
    [notifyChange],
  );
  return { run, message };
}

const loadInbox = (data: DataLayer): Promise<InboxItem[]> => data.inbox.list();
const loadTasks = (data: DataLayer): Promise<Task[]> => data.tasks.list();
const loadReminders = (data: DataLayer): Promise<Reminder[]> =>
  data.reminders.list({ statuses: ['active', 'snoozed'] });

export function useInbox() {
  const data = useDataLayer();
  const items = useDataQuery(loadInbox);
  const { run, message } = useActionRunner();
  return {
    items,
    message,
    save: (text: string) => run(() => data.inbox.create(text)),
    convertToTask: (id: string) => run(() => data.convertInboxItemToTask(id)),
  };
}

export function useTasks() {
  const data = useDataLayer();
  const tasks = useDataQuery(loadTasks);
  const { run, message } = useActionRunner();
  return {
    tasks,
    message,
    create: (input: Parameters<DataLayer['tasks']['create']>[0]) =>
      run(() => data.tasks.create(input)),
    toggle: (task: Task) =>
      run(() => (task.completedAt ? data.tasks.reopen(task.id) : data.tasks.complete(task.id))),
  };
}

export function useReminders() {
  const data = useDataLayer();
  const reminders = useDataQuery(loadReminders);
  const { run, message } = useActionRunner();
  return {
    reminders,
    message,
    create: (input: Parameters<DataLayer['reminders']['create']>[0]) =>
      run(() => data.reminders.create(input)),
    complete: (id: string) => run(() => data.reminders.complete(id)),
    dismiss: (id: string) => run(() => data.reminders.dismiss(id)),
    snooze: (id: string, until: string) => run(() => data.reminders.snooze(id, until)),
  };
}

export type HabitsOverview = { habits: Habit[]; logs: HabitLog[] };

export function useHabits() {
  const data = useDataLayer();
  const { run, message } = useActionRunner();
  const load = useCallback(async (layer: DataLayer): Promise<HabitsOverview> => {
    const week = currentWeekDates(new Date());
    const [habits, logs] = await Promise.all([
      layer.habits.list(),
      layer.habits.listAllLogs({ from: week[0], to: week[6] }),
    ]);
    return { habits, logs };
  }, []);
  const overview = useDataQuery(load);
  return {
    overview,
    message,
    create: (input: Parameters<DataLayer['habits']['create']>[0]) =>
      run(() => data.habits.create(input)),
    /** Explicit record for today; pressing again undoes a mistaken record. */
    toggleToday: (habitId: string, isLoggedToday: boolean) => {
      const today = toLocalDate(new Date());
      return run(() =>
        isLoggedToday
          ? data.habits.removeLog(habitId, today)
          : data.habits.logCompletion(habitId, today),
      );
    },
  };
}
