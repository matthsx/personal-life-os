import {
  completeReminder,
  createReminder,
  dismissReminder,
  snoozeReminder,
  updateReminder,
  type NewReminderInput,
  type Recurrence,
  type Reminder,
  type ReminderPatch,
  type ReminderStatus,
} from '../domain/reminder';
import type { RepositoryDependencies } from './repositoryDependencies';
import type { SqlDatabase, SqlValue } from './sqlDatabase';
import { decodeWeekdays, encodeWeekdays } from './weekdaysColumn';

interface ReminderRow {
  id: string;
  title: string;
  remind_at: string;
  recurrence_kind: Recurrence['kind'];
  recurrence_weekdays: string | null;
  status: ReminderStatus;
  snoozed_until: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
}

function toRecurrence(row: ReminderRow): Recurrence {
  return row.recurrence_kind === 'weekdays'
    ? { kind: 'weekdays', weekdays: decodeWeekdays(row.recurrence_weekdays) }
    : { kind: row.recurrence_kind };
}

function toReminder(row: ReminderRow): Reminder {
  return {
    id: row.id,
    title: row.title,
    remindAt: row.remind_at,
    recurrence: toRecurrence(row),
    status: row.status,
    snoozedUntil: row.snoozed_until,
    resolvedAt: row.resolved_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function recurrenceColumns(recurrence: Recurrence): [string, string | null] {
  return [
    recurrence.kind,
    recurrence.kind === 'weekdays' ? encodeWeekdays(recurrence.weekdays) : null,
  ];
}

export interface ReminderRepository {
  create(input: NewReminderInput): Promise<Reminder>;
  getById(id: string): Promise<Reminder | undefined>;
  /** Ordem: horário efetivo (adiado ou original) crescente. */
  list(filter?: { statuses?: readonly ReminderStatus[] }): Promise<Reminder[]>;
  update(id: string, patch: ReminderPatch): Promise<Reminder>;
  snooze(id: string, until: string): Promise<Reminder>;
  complete(id: string): Promise<Reminder>;
  dismiss(id: string): Promise<Reminder>;
  delete(id: string): Promise<void>;
}

export function createReminderRepository(
  db: SqlDatabase,
  deps: RepositoryDependencies,
): ReminderRepository {
  async function getRequired(id: string): Promise<Reminder> {
    const reminder = await repository.getById(id);
    if (!reminder) throw new Error(`Lembrete não encontrado: ${id}`);
    return reminder;
  }

  async function save(reminder: Reminder): Promise<Reminder> {
    const [kind, weekdays] = recurrenceColumns(reminder.recurrence);
    await db.run(
      `UPDATE reminders SET title = ?, remind_at = ?, recurrence_kind = ?, recurrence_weekdays = ?,
         status = ?, snoozed_until = ?, resolved_at = ?, updated_at = ? WHERE id = ?`,
      [
        reminder.title,
        reminder.remindAt,
        kind,
        weekdays,
        reminder.status,
        reminder.snoozedUntil,
        reminder.resolvedAt,
        reminder.updatedAt,
        reminder.id,
      ],
    );
    return reminder;
  }

  const repository: ReminderRepository = {
    async create(input) {
      const reminder = createReminder(input, deps.generateId(), deps.now());
      const [kind, weekdays] = recurrenceColumns(reminder.recurrence);
      await db.run(
        `INSERT INTO reminders (id, title, remind_at, recurrence_kind, recurrence_weekdays, status,
           snoozed_until, resolved_at, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          reminder.id,
          reminder.title,
          reminder.remindAt,
          kind,
          weekdays,
          reminder.status,
          reminder.snoozedUntil,
          reminder.resolvedAt,
          reminder.createdAt,
          reminder.updatedAt,
        ],
      );
      return reminder;
    },

    async getById(id) {
      const row = await db.get<ReminderRow>('SELECT * FROM reminders WHERE id = ?', [id]);
      return row ? toReminder(row) : undefined;
    },

    async list(filter = {}) {
      const statuses = filter.statuses ?? [];
      const params: SqlValue[] = [...statuses];
      const where =
        statuses.length > 0 ? `WHERE status IN (${statuses.map(() => '?').join(', ')})` : '';
      const rows = await db.all<ReminderRow>(
        `SELECT * FROM reminders ${where} ORDER BY COALESCE(snoozed_until, remind_at), id`,
        params,
      );
      return rows.map(toReminder);
    },

    async update(id, patch) {
      return save(updateReminder(await getRequired(id), patch, deps.now()));
    },

    async snooze(id, until) {
      return save(snoozeReminder(await getRequired(id), until, deps.now()));
    },

    async complete(id) {
      return save(completeReminder(await getRequired(id), deps.now(), deps.timeZone()));
    },

    async dismiss(id) {
      return save(dismissReminder(await getRequired(id), deps.now(), deps.timeZone()));
    },

    async delete(id) {
      await db.run('DELETE FROM reminders WHERE id = ?', [id]);
    },
  };
  return repository;
}
