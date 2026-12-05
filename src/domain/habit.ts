import { DomainValidationError } from './errors';
import {
  requireLocalDate,
  requireText,
  requireWeekdays,
  type IsoDateTime,
  type LocalDate,
  type Weekday,
} from './validation';

export type HabitFrequency =
  | { kind: 'daily' }
  | { kind: 'weekdays'; weekdays: Weekday[] }
  | { kind: 'timesPerWeek'; times: number };

export interface Habit {
  id: string;
  title: string;
  frequency: HabitFrequency;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

/**
 * Registro explícito de que o hábito foi feito num dia.
 * Não existe registro de "falha": dia sem HabitLog é apenas dia sem registro (DEC-013).
 */
export interface HabitLog {
  id: string;
  habitId: string;
  date: LocalDate;
  createdAt: IsoDateTime;
}

export interface NewHabitInput {
  title: string;
  frequency?: HabitFrequency;
}

export type HabitPatch = Partial<NewHabitInput>;

export function normalizeFrequency(frequency: HabitFrequency): HabitFrequency {
  switch (frequency.kind) {
    case 'daily':
      return { kind: 'daily' };
    case 'weekdays':
      return { kind: 'weekdays', weekdays: requireWeekdays(frequency.weekdays, 'A frequência') };
    case 'timesPerWeek':
      if (!Number.isInteger(frequency.times) || frequency.times < 1 || frequency.times > 7) {
        throw new DomainValidationError('A frequência semanal deve ficar entre 1 e 7 vezes.');
      }
      return { kind: 'timesPerWeek', times: frequency.times };
  }
}

export function createHabit(input: NewHabitInput, id: string, now: IsoDateTime): Habit {
  return {
    id,
    title: requireText(input.title, 'O nome do hábito'),
    frequency: normalizeFrequency(input.frequency ?? { kind: 'daily' }),
    createdAt: now,
    updatedAt: now,
  };
}

export function updateHabit(habit: Habit, patch: HabitPatch, now: IsoDateTime): Habit {
  return {
    ...habit,
    title: patch.title === undefined ? habit.title : requireText(patch.title, 'O nome do hábito'),
    frequency:
      patch.frequency === undefined ? habit.frequency : normalizeFrequency(patch.frequency),
    updatedAt: now,
  };
}

export function createHabitLog(
  habitId: string,
  date: LocalDate,
  id: string,
  now: IsoDateTime,
): HabitLog {
  return { id, habitId, date: requireLocalDate(date, 'A data'), createdAt: now };
}
