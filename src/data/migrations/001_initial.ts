import type { Migration } from '../migrations';

export const initialMigration: Migration = {
  version: 1,
  name: 'initial',
  statements: [
    `CREATE TABLE tasks (
       id TEXT PRIMARY KEY NOT NULL,
       title TEXT NOT NULL CHECK (length(trim(title)) > 0),
       due_date TEXT,
       priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
       completed_at TEXT,
       created_at TEXT NOT NULL,
       updated_at TEXT NOT NULL
     )`,
    'CREATE INDEX idx_tasks_due_date ON tasks (due_date)',
    'CREATE INDEX idx_tasks_completed_at ON tasks (completed_at)',
    `CREATE TABLE inbox_items (
       id TEXT PRIMARY KEY NOT NULL,
       text TEXT NOT NULL CHECK (length(trim(text)) > 0),
       created_at TEXT NOT NULL,
       converted_task_id TEXT REFERENCES tasks (id) ON DELETE SET NULL
     )`,
    'CREATE INDEX idx_inbox_items_created_at ON inbox_items (created_at)',
    `CREATE TABLE reminders (
       id TEXT PRIMARY KEY NOT NULL,
       title TEXT NOT NULL CHECK (length(trim(title)) > 0),
       remind_at TEXT NOT NULL,
       recurrence_kind TEXT NOT NULL CHECK (recurrence_kind IN ('once', 'daily', 'weekdays')),
       recurrence_weekdays TEXT,
       status TEXT NOT NULL CHECK (status IN ('active', 'snoozed', 'completed', 'dismissed')),
       snoozed_until TEXT,
       resolved_at TEXT,
       created_at TEXT NOT NULL,
       updated_at TEXT NOT NULL
     )`,
    'CREATE INDEX idx_reminders_status_remind_at ON reminders (status, remind_at)',
    `CREATE TABLE habits (
       id TEXT PRIMARY KEY NOT NULL,
       title TEXT NOT NULL CHECK (length(trim(title)) > 0),
       frequency_kind TEXT NOT NULL CHECK (frequency_kind IN ('daily', 'weekdays', 'timesPerWeek')),
       frequency_weekdays TEXT,
       frequency_times INTEGER,
       created_at TEXT NOT NULL,
       updated_at TEXT NOT NULL
     )`,
    `CREATE TABLE habit_logs (
       id TEXT PRIMARY KEY NOT NULL,
       habit_id TEXT NOT NULL REFERENCES habits (id) ON DELETE CASCADE,
       date TEXT NOT NULL,
       created_at TEXT NOT NULL,
       UNIQUE (habit_id, date)
     )`,
    'CREATE INDEX idx_habit_logs_date ON habit_logs (date)',
  ],
};
