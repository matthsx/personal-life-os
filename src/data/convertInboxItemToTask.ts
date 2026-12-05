import { createTask, type Task } from '../domain/task';
import { toInboxItem } from './inboxRepository';
import type { RepositoryDependencies } from './repositoryDependencies';
import type { SqlDatabase } from './sqlDatabase';
import { insertTask } from './taskRepository';

/** Cria a tarefa com o texto do item e marca o item como convertido, numa única transação. */
export async function convertInboxItemToTask(
  db: SqlDatabase,
  deps: RepositoryDependencies,
  inboxItemId: string,
): Promise<Task> {
  return db.transaction(async (tx) => {
    const row = await tx.get<Parameters<typeof toInboxItem>[0]>(
      'SELECT * FROM inbox_items WHERE id = ?',
      [inboxItemId],
    );
    if (!row) throw new Error(`Item da caixa de entrada não encontrado: ${inboxItemId}`);
    const item = toInboxItem(row);
    if (item.convertedTaskId !== null) {
      throw new Error('Este item já foi convertido em tarefa.');
    }
    const task = createTask({ title: item.text }, deps.generateId(), deps.now());
    await insertTask(tx, task);
    await tx.run('UPDATE inbox_items SET converted_task_id = ? WHERE id = ?', [task.id, item.id]);
    return task;
  });
}
