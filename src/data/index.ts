import { createHabitRepository, type HabitRepository } from './habitRepository';
import { createInboxRepository, type InboxRepository } from './inboxRepository';
import { convertInboxItemToTask } from './convertInboxItemToTask';
import { allMigrations } from './migrations/index';
import { runMigrations } from './migrations';
import { createReminderRepository, type ReminderRepository } from './reminderRepository';
import { systemDependencies, type RepositoryDependencies } from './repositoryDependencies';
import type { SqlDatabase } from './sqlDatabase';
import { createTaskRepository, type TaskRepository } from './taskRepository';
import type { Task } from '../domain/task';

export interface DataLayer {
  inbox: InboxRepository;
  tasks: TaskRepository;
  reminders: ReminderRepository;
  habits: HabitRepository;
  convertInboxItemToTask(inboxItemId: string): Promise<Task>;
}

/** Aplica as migrações pendentes e devolve os repositories. Único ponto de entrada para a UI. */
export async function createDataLayer(
  db: SqlDatabase,
  deps: RepositoryDependencies = systemDependencies,
): Promise<DataLayer> {
  await runMigrations(db, allMigrations, deps.now);
  return {
    inbox: createInboxRepository(db, deps),
    tasks: createTaskRepository(db, deps),
    reminders: createReminderRepository(db, deps),
    habits: createHabitRepository(db, deps),
    convertInboxItemToTask: (inboxItemId) => convertInboxItemToTask(db, deps, inboxItemId),
  };
}

export type { SqlDatabase } from './sqlDatabase';
