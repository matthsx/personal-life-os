import { requireWeekdays, type Weekday } from '../domain/validation';

export function encodeWeekdays(weekdays: readonly Weekday[]): string {
  return weekdays.join(',');
}

export function decodeWeekdays(column: string | null): Weekday[] {
  if (column === null) throw new Error('Coluna de dias da semana vazia.');
  return requireWeekdays(column.split(',').map(Number), 'Os dias da semana');
}
