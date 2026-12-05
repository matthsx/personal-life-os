import {
  requireIsoDateTime,
  requireLocalDate,
  requireText,
  type IsoDateTime,
  type LocalDate,
} from './validation';

export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export interface Task {
  id: string;
  title: string;
  dueDate: LocalDate | null;
  priority: TaskPriority;
  completedAt: IsoDateTime | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface NewTaskInput {
  title: string;
  dueDate?: LocalDate | null;
  priority?: TaskPriority;
}

export type TaskPatch = Partial<NewTaskInput>;

export function createTask(input: NewTaskInput, id: string, now: IsoDateTime): Task {
  return {
    id,
    title: requireText(input.title, 'O título'),
    dueDate: input.dueDate ? requireLocalDate(input.dueDate, 'O prazo') : null,
    priority: input.priority ?? 'medium',
    completedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateTask(task: Task, patch: TaskPatch, now: IsoDateTime): Task {
  return {
    ...task,
    title: patch.title === undefined ? task.title : requireText(patch.title, 'O título'),
    dueDate:
      patch.dueDate === undefined
        ? task.dueDate
        : patch.dueDate === null
          ? null
          : requireLocalDate(patch.dueDate, 'O prazo'),
    priority: patch.priority ?? task.priority,
    updatedAt: now,
  };
}

export function completeTask(task: Task, now: IsoDateTime): Task {
  if (task.completedAt !== null) return task;
  return { ...task, completedAt: requireIsoDateTime(now, 'A conclusão'), updatedAt: now };
}

export function reopenTask(task: Task, now: IsoDateTime): Task {
  if (task.completedAt === null) return task;
  return { ...task, completedAt: null, updatedAt: now };
}
