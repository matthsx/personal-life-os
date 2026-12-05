import { createInboxItem, type InboxItem } from '../domain/inbox';
import type { RepositoryDependencies } from './repositoryDependencies';
import type { SqlDatabase } from './sqlDatabase';

interface InboxRow {
  id: string;
  text: string;
  created_at: string;
  converted_task_id: string | null;
}

export function toInboxItem(row: InboxRow): InboxItem {
  return {
    id: row.id,
    text: row.text,
    createdAt: row.created_at,
    convertedTaskId: row.converted_task_id,
  };
}

export interface InboxRepository {
  create(text: string): Promise<InboxItem>;
  /** Mais recentes primeiro. Por padrão só itens ainda não convertidos em tarefa. */
  list(options?: { includeConverted?: boolean }): Promise<InboxItem[]>;
  delete(id: string): Promise<void>;
}

export function createInboxRepository(
  db: SqlDatabase,
  deps: RepositoryDependencies,
): InboxRepository {
  return {
    async create(text) {
      const item = createInboxItem(text, deps.generateId(), deps.now());
      await db.run('INSERT INTO inbox_items (id, text, created_at) VALUES (?, ?, ?)', [
        item.id,
        item.text,
        item.createdAt,
      ]);
      return item;
    },

    async list(options = {}) {
      const where = options.includeConverted ? '' : 'WHERE converted_task_id IS NULL';
      const rows = await db.all<InboxRow>(
        `SELECT * FROM inbox_items ${where} ORDER BY created_at DESC, id`,
      );
      return rows.map(toInboxItem);
    },

    async delete(id) {
      await db.run('DELETE FROM inbox_items WHERE id = ?', [id]);
    },
  };
}
