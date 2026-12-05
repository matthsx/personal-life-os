import {
  createHabit,
  createHabitLog,
  updateHabit,
  type Habit,
  type HabitFrequency,
  type HabitLog,
  type HabitPatch,
  type NewHabitInput,
} from '../domain/habit';
import type { LocalDate } from '../domain/validation';
import type { RepositoryDependencies } from './repositoryDependencies';
import type { SqlDatabase, SqlValue } from './sqlDatabase';
import { decodeWeekdays, encodeWeekdays } from './weekdaysColumn';

interface HabitRow {
  id: string;
  title: string;
  frequency_kind: HabitFrequency['kind'];
  frequency_weekdays: string | null;
  frequency_times: number | null;
  created_at: string;
  updated_at: string;
}

interface HabitLogRow {
  id: string;
  habit_id: string;
  date: string;
  created_at: string;
}

function toFrequency(row: HabitRow): HabitFrequency {
  switch (row.frequency_kind) {
    case 'daily':
      return { kind: 'daily' };
    case 'weekdays':
      return { kind: 'weekdays', weekdays: decodeWeekdays(row.frequency_weekdays) };
    case 'timesPerWeek':
      if (row.frequency_times === null) throw new Error('Frequência semanal sem quantidade.');
      return { kind: 'timesPerWeek', times: row.frequency_times };
  }
}

function toHabit(row: HabitRow): Habit {
  return {
    id: row.id,
    title: row.title,
    frequency: toFrequency(row),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toHabitLog(row: HabitLogRow): HabitLog {
  return { id: row.id, habitId: row.habit_id, date: row.date, createdAt: row.created_at };
}

function frequencyColumns(frequency: HabitFrequency): [string, string | null, number | null] {
  switch (frequency.kind) {
    case 'daily':
      return ['daily', null, null];
    case 'weekdays':
      return ['weekdays', encodeWeekdays(frequency.weekdays), null];
    case 'timesPerWeek':
      return ['timesPerWeek', null, frequency.times];
  }
}

export interface HabitLogRange {
  from?: LocalDate;
  to?: LocalDate;
}

export interface HabitRepository {
  create(input: NewHabitInput): Promise<Habit>;
  getById(id: string): Promise<Habit | undefined>;
  list(): Promise<Habit[]>;
  update(id: string, patch: HabitPatch): Promise<Habit>;
  /** Exclui o hábito e todo o seu histórico. */
  delete(id: string): Promise<void>;
  /** Registro explícito de que foi feito no dia. Idempotente: repetir devolve o registro existente. */
  logCompletion(habitId: string, date: LocalDate): Promise<HabitLog>;
  /** Desfaz um registro feito por engano. */
  removeLog(habitId: string, date: LocalDate): Promise<void>;
  /** Só dias com registro; mais recentes primeiro. */
  listLogs(habitId: string, range?: HabitLogRange): Promise<HabitLog[]>;
  /** Registros de todos os hábitos num intervalo (para a tela Hoje). */
  listAllLogs(range: HabitLogRange): Promise<HabitLog[]>;
}

function rangeConditions(range: HabitLogRange): { conditions: string[]; params: SqlValue[] } {
  const conditions: string[] = [];
  const params: SqlValue[] = [];
  if (range.from !== undefined) {
    conditions.push('date >= ?');
    params.push(range.from);
  }
  if (range.to !== undefined) {
    conditions.push('date <= ?');
    params.push(range.to);
  }
  return { conditions, params };
}

export function createHabitRepository(
  db: SqlDatabase,
  deps: RepositoryDependencies,
): HabitRepository {
  async function getRequired(id: string): Promise<Habit> {
    const habit = await repository.getById(id);
    if (!habit) throw new Error(`Hábito não encontrado: ${id}`);
    return habit;
  }

  const repository: HabitRepository = {
    async create(input) {
      const habit = createHabit(input, deps.generateId(), deps.now());
      const [kind, weekdays, times] = frequencyColumns(habit.frequency);
      await db.run(
        `INSERT INTO habits (id, title, frequency_kind, frequency_weekdays, frequency_times,
           created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [habit.id, habit.title, kind, weekdays, times, habit.createdAt, habit.updatedAt],
      );
      return habit;
    },

    async getById(id) {
      const row = await db.get<HabitRow>('SELECT * FROM habits WHERE id = ?', [id]);
      return row ? toHabit(row) : undefined;
    },

    async list() {
      const rows = await db.all<HabitRow>('SELECT * FROM habits ORDER BY created_at, id');
      return rows.map(toHabit);
    },

    async update(id, patch) {
      const habit = updateHabit(await getRequired(id), patch, deps.now());
      const [kind, weekdays, times] = frequencyColumns(habit.frequency);
      await db.run(
        `UPDATE habits SET title = ?, frequency_kind = ?, frequency_weekdays = ?,
           frequency_times = ?, updated_at = ? WHERE id = ?`,
        [habit.title, kind, weekdays, times, habit.updatedAt, habit.id],
      );
      return habit;
    },

    async delete(id) {
      await db.run('DELETE FROM habits WHERE id = ?', [id]);
    },

    async logCompletion(habitId, date) {
      const log = createHabitLog(habitId, date, deps.generateId(), deps.now());
      await db.run(
        'INSERT OR IGNORE INTO habit_logs (id, habit_id, date, created_at) VALUES (?, ?, ?, ?)',
        [log.id, log.habitId, log.date, log.createdAt],
      );
      const stored = await db.get<HabitLogRow>(
        'SELECT * FROM habit_logs WHERE habit_id = ? AND date = ?',
        [habitId, log.date],
      );
      if (!stored) throw new Error('Não foi possível registrar o hábito.');
      return toHabitLog(stored);
    },

    async removeLog(habitId, date) {
      await db.run('DELETE FROM habit_logs WHERE habit_id = ? AND date = ?', [habitId, date]);
    },

    async listLogs(habitId, range = {}) {
      const { conditions, params } = rangeConditions(range);
      const rows = await db.all<HabitLogRow>(
        `SELECT * FROM habit_logs WHERE ${['habit_id = ?', ...conditions].join(' AND ')}
         ORDER BY date DESC`,
        [habitId, ...params],
      );
      return rows.map(toHabitLog);
    },

    async listAllLogs(range) {
      const { conditions, params } = rangeConditions(range);
      const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const rows = await db.all<HabitLogRow>(
        `SELECT * FROM habit_logs ${where} ORDER BY date DESC, habit_id`,
        params,
      );
      return rows.map(toHabitLog);
    },
  };
  return repository;
}
