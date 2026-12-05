import {
  completeTask,
  createTask,
  reopenTask,
  updateTask,
  type NewTaskInput,
  type Task,
  type TaskPatch,
  type TaskPriority,
} from '../domain/task';
import type { LocalDate } from '../domain/validation';
import type { RepositoryDependencies } from './repositoryDependencies';
import type { SqlDatabase } from './sqlDatabase';

interface TaskRow {
  id: string;
  title: string;
  due_date: string | null;
  priority: TaskPriority;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

function toTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    dueDate: row.due_date,
    priority: row.priority,
    completedAt: row.completed_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface TaskListFilter {
  isCompleted?: boolean;
  /** Tarefas com prazo até esta data (inclusive); tarefas sem prazo ficam de fora. */
  dueOnOrBefore?: LocalDate;
}

export interface TaskRepository {
  create(input: NewTaskInput): Promise<Task>;
  getById(id: string): Promise<Task | undefined>;
  /** Ordem: prazo mais próximo (sem prazo por último), prioridade mais alta, mais antiga. */
  list(filter?: TaskListFilter): Promise<Task[]>;
  update(id: string, patch: TaskPatch): Promise<Task>;
  complete(id: string): Promise<Task>;
  reopen(id: string): Promise<Task>;
  delete(id: string): Promise<void>;
}

const INSERT_TASK_SQL = `INSERT INTO tasks
  (id, title, due_date, priority, completed_at, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?)`;

export async function insertTask(db: SqlDatabase, task: Task): Promise<void> {
  await db.run(INSERT_TASK_SQL, [
    task.id,
    task.title,
    task.dueDate,
    task.priority,
    task.completedAt,
    task.createdAt,
    task.updatedAt,
  ]);
}

export function createTaskRepository(
  db: SqlDatabase,
  deps: RepositoryDependencies,
): TaskRepository {
  async function getRequired(id: string): Promise<Task> {
    const task = await repository.getById(id);
    if (!task) throw new Error(`Tarefa não encontrada: ${id}`);
    return task;
  }

  async function save(task: Task): Promise<Task> {
    await db.run(
      'UPDATE tasks SET title = ?, due_date = ?, priority = ?, completed_at = ?, updated_at = ? WHERE id = ?',
      [task.title, task.dueDate, task.priority, task.completedAt, task.updatedAt, task.id],
    );
    return task;
  }

  const repository: TaskRepository = {
    async create(input) {
      const task = createTask(input, deps.generateId(), deps.now());
      await insertTask(db, task);
      return task;
    },

    async getById(id) {
      const row = await db.get<TaskRow>('SELECT * FROM tasks WHERE id = ?', [id]);
      return row ? toTask(row) : undefined;
    },

    async list(filter = {}) {
      const conditions: string[] = [];
      const params: (string | number)[] = [];
      if (filter.isCompleted !== undefined) {
        conditions.push(filter.isCompleted ? 'completed_at IS NOT NULL' : 'completed_at IS NULL');
      }
      if (filter.dueOnOrBefore !== undefined) {
        conditions.push('due_date IS NOT NULL AND due_date <= ?');
        params.push(filter.dueOnOrBefore);
      }
      const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const rows = await db.all<TaskRow>(
        `SELECT * FROM tasks ${where}
         ORDER BY due_date IS NULL, due_date,
           CASE priority WHEN 'high' THEN 0 WHEN 'medium' THEN 1 ELSE 2 END,
           created_at, id`,
        params,
      );
      return rows.map(toTask);
    },

    async update(id, patch) {
      return save(updateTask(await getRequired(id), patch, deps.now()));
    },

    async complete(id) {
      return save(completeTask(await getRequired(id), deps.now()));
    },

    async reopen(id) {
      return save(reopenTask(await getRequired(id), deps.now()));
    },

    async delete(id) {
      await db.run('DELETE FROM tasks WHERE id = ?', [id]);
    },
  };
  return repository;
}
