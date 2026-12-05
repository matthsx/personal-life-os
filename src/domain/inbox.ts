import { requireText, type IsoDateTime } from './validation';

export interface InboxItem {
  id: string;
  text: string;
  createdAt: IsoDateTime;
  /** Preenchido quando o item foi convertido em tarefa; o item continua guardado. */
  convertedTaskId: string | null;
}

export function createInboxItem(text: string, id: string, now: IsoDateTime): InboxItem {
  return { id, text: requireText(text, 'O item'), createdAt: now, convertedTaskId: null };
}
