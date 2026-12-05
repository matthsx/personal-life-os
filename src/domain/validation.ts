import { DomainValidationError } from './errors';

/** Instante em UTC, formato ISO 8601 (ex.: 2026-12-05T14:30:00.000Z). */
export type IsoDateTime = string;
/** Data de calendário local, sem fuso (ex.: 2026-12-05). */
export type LocalDate = string;
/** Dia da semana, 0 = domingo ... 6 = sábado. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const LOCAL_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function requireText(value: string, label: string): string {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new DomainValidationError(`${label} não pode ficar vazio.`);
  }
  return trimmed;
}

export function requireLocalDate(value: string, label: string): LocalDate {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (!LOCAL_DATE_PATTERN.test(value) || Number.isNaN(parsed.getTime())) {
    throw new DomainValidationError(`${label} não é uma data válida.`);
  }
  if (parsed.toISOString().slice(0, 10) !== value) {
    throw new DomainValidationError(`${label} não é uma data válida.`);
  }
  return value;
}

export function requireIsoDateTime(value: string, label: string): IsoDateTime {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString() !== value) {
    throw new DomainValidationError(`${label} não é um horário válido.`);
  }
  return value;
}

export function requireWeekdays(values: readonly number[], label: string): Weekday[] {
  const unique = [...new Set(values)].sort((a, b) => a - b);
  if (unique.length === 0 || unique.some((day) => !Number.isInteger(day) || day < 0 || day > 6)) {
    throw new DomainValidationError(`${label}: escolha ao menos um dia da semana.`);
  }
  return unique as Weekday[];
}
