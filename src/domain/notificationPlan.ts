import { nextOccurrenceAfter } from './recurrence';
import type { Reminder } from './reminder';
import type { IsoDateTime } from './validation';

/** O iOS guarda cerca de 64 notificações locais por app (DEC-026). */
export const IOS_PENDING_NOTIFICATION_LIMIT = 64;
/** Folga de 4 para adiar e para disparos entre uma reconciliação e outra. */
export const MAX_SCHEDULED_NOTIFICATIONS = 60;

export interface PlannedNotification {
  /** Estável: o mesmo lembrete no mesmo instante sempre gera o mesmo id. */
  id: string;
  reminderId: string;
  fireAt: IsoDateTime;
  title: string;
  body: string;
}

const NOTIFICATION_BODY = 'É a hora do seu lembrete. Faça quando puder.';

function plannedNotification(reminder: Reminder, fireAt: IsoDateTime): PlannedNotification {
  return {
    id: `${reminder.id}@${fireAt}`,
    reminderId: reminder.id,
    fireAt,
    title: reminder.title,
    body: NOTIFICATION_BODY,
  };
}

function upcomingFireTimes(
  reminder: Reminder,
  now: IsoDateTime,
  timeZone: string,
  limit: number,
): IsoDateTime[] {
  if (reminder.status === 'completed' || reminder.status === 'dismissed') return [];

  const fireTimes: IsoDateTime[] = [];
  // Adiado: o disparo extra no novo horário vem antes; a série segue depois do horário original.
  let after = now;
  if (reminder.status === 'snoozed' && reminder.snoozedUntil !== null) {
    if (reminder.snoozedUntil > now) fireTimes.push(reminder.snoozedUntil);
    if (reminder.remindAt > after) after = reminder.remindAt;
  }

  while (fireTimes.length < limit) {
    const next = nextOccurrenceAfter(reminder.recurrence, reminder.remindAt, after, timeZone);
    if (next === null) break;
    fireTimes.push(next);
    after = next;
  }
  return fireTimes;
}

/**
 * Escolhe as próximas notificações a agendar: as mais próximas no tempo, no máximo `limit`.
 * Função pura: o mesmo conjunto de lembretes e o mesmo "agora" dão sempre o mesmo plano.
 */
export function planNotifications(
  reminders: readonly Reminder[],
  now: IsoDateTime,
  timeZone: string,
  limit: number = MAX_SCHEDULED_NOTIFICATIONS,
): PlannedNotification[] {
  return reminders
    .flatMap((reminder) =>
      upcomingFireTimes(reminder, now, timeZone, limit).map((fireAt) =>
        plannedNotification(reminder, fireAt),
      ),
    )
    .sort((a, b) => a.fireAt.localeCompare(b.fireAt) || a.id.localeCompare(b.id))
    .slice(0, limit);
}
