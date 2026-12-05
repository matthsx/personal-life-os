import { DomainValidationError } from './errors';
import { nextOccurrenceAfter } from './recurrence';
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

/**
 * Concluir ou dispensar resolve a ocorrência atual. Lembrete de uma vez termina;
 * numa série, o lembrete segue ativo e avança para a próxima ocorrência.
 */
function resolveReminder(
  reminder: Reminder,
  endedStatus: 'completed' | 'dismissed',
  now: IsoDateTime,
  timeZone: string,
): Reminder {
  const resolved = { ...reminder, snoozedUntil: null, resolvedAt: now, updatedAt: now };
  const afterCurrent = reminder.remindAt > now ? reminder.remindAt : now;
  const next = nextOccurrenceAfter(reminder.recurrence, reminder.remindAt, afterCurrent, timeZone);
  if (next === null) return { ...resolved, status: endedStatus };
  return { ...resolved, status: 'active', remindAt: next };
}

export function completeReminder(reminder: Reminder, now: IsoDateTime, timeZone: string): Reminder {
  return resolveReminder(reminder, 'completed', now, timeZone);
}

export function dismissReminder(reminder: Reminder, now: IsoDateTime, timeZone: string): Reminder {
  return resolveReminder(reminder, 'dismissed', now, timeZone);
}
