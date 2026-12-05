import type { Recurrence } from './reminder';
import { toZonedParts, zonedLocalToInstant } from './zonedTime';
import type { IsoDateTime } from './validation';

const MAX_DAYS_TO_SEARCH = 8;

/**
 * Primeira ocorrência estritamente depois de `after` (e nunca antes de `anchor`).
 * O horário do dia é o do `anchor` no fuso dado, então a série acompanha o horário de verão.
 * Devolve null para lembrete de uma vez que já passou.
 */
export function nextOccurrenceAfter(
  recurrence: Recurrence,
  anchor: IsoDateTime,
  after: IsoDateTime,
  timeZone: string,
): IsoDateTime | null {
  const anchorMs = Date.parse(anchor);
  const afterMs = Date.parse(after);
  if (recurrence.kind === 'once') {
    return anchorMs > afterMs ? anchor : null;
  }

  const { hour, minute } = toZonedParts(anchorMs, timeZone);
  const start = toZonedParts(Math.max(anchorMs, afterMs), timeZone);
  for (let offset = 0; offset < MAX_DAYS_TO_SEARCH; offset += 1) {
    const day = new Date(Date.UTC(start.year, start.month - 1, start.day + offset));
    const isAllowedDay =
      recurrence.kind === 'daily' ||
      (recurrence.weekdays as readonly number[]).includes(day.getUTCDay());
    if (!isAllowedDay) continue;
    const candidate = zonedLocalToInstant(
      { year: day.getUTCFullYear(), month: day.getUTCMonth() + 1, day: day.getUTCDate() },
      { hour, minute },
      timeZone,
    );
    if (candidate > afterMs && candidate >= anchorMs) return new Date(candidate).toISOString();
  }
  return null;
}
