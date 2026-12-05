import { DomainValidationError } from './errors';
import {
  requireIsoDateTime,
  requireText,
  requireWeekdays,
  type IsoDateTime,
  type Weekday,
} from './validation';

export type Recurrence =
  { kind: 'once' } | { kind: 'daily' } | { kind: 'weekdays'; weekdays: Weekday[] };

export const REMINDER_STATUSES = ['active', 'snoozed', 'completed', 'dismissed'] as const;
export type ReminderStatus = (typeof REMINDER_STATUSES)[number];

export interface Reminder {
  id: string;
  title: string;
  remindAt: IsoDateTime;
  recurrence: Recurrence;
  status: ReminderStatus;
  /** Só preenchido enquanto o status é "snoozed". */
  snoozedUntil: IsoDateTime | null;
  /** Quando foi concluído ou dispensado pela última vez. */
  resolvedAt: IsoDateTime | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface NewReminderInput {
  title: string;
  remindAt: IsoDateTime;
  recurrence?: Recurrence;
}

export type ReminderPatch = Partial<NewReminderInput>;

export function normalizeRecurrence(recurrence: Recurrence): Recurrence {
  if (recurrence.kind === 'weekdays') {
    return { kind: 'weekdays', weekdays: requireWeekdays(recurrence.weekdays, 'A recorrência') };
  }
  return { kind: recurrence.kind };
}

export function createReminder(input: NewReminderInput, id: string, now: IsoDateTime): Reminder {
  return {
    id,
    title: requireText(input.title, 'O título'),
    remindAt: requireIsoDateTime(input.remindAt, 'O horário'),
    recurrence: normalizeRecurrence(input.recurrence ?? { kind: 'once' }),
    status: 'active',
    snoozedUntil: null,
    resolvedAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

/** Editar horário ou recorrência reativa o lembrete. */
export function updateReminder(
  reminder: Reminder,
  patch: ReminderPatch,
  now: IsoDateTime,
): Reminder {
  const isReschedule = patch.remindAt !== undefined || patch.recurrence !== undefined;
  return {
    ...reminder,
    title: patch.title === undefined ? reminder.title : requireText(patch.title, 'O título'),
    remindAt:
      patch.remindAt === undefined
        ? reminder.remindAt
        : requireIsoDateTime(patch.remindAt, 'O horário'),
    recurrence:
      patch.recurrence === undefined ? reminder.recurrence : normalizeRecurrence(patch.recurrence),
    ...(isReschedule ? { status: 'active', snoozedUntil: null, resolvedAt: null } : {}),
    updatedAt: now,
  };
}

export function snoozeReminder(reminder: Reminder, until: IsoDateTime, now: IsoDateTime): Reminder {
  const snoozedUntil = requireIsoDateTime(until, 'O novo horário');
  if (snoozedUntil <= now) {
    throw new DomainValidationError('Escolha um horário no futuro para adiar.');
  }
  return { ...reminder, status: 'snoozed', snoozedUntil, updatedAt: now };
}

export function completeReminder(reminder: Reminder, now: IsoDateTime): Reminder {
  return { ...reminder, status: 'completed', snoozedUntil: null, resolvedAt: now, updatedAt: now };
}

export function dismissReminder(reminder: Reminder, now: IsoDateTime): Reminder {
  return { ...reminder, status: 'dismissed', snoozedUntil: null, resolvedAt: now, updatedAt: now };
}
