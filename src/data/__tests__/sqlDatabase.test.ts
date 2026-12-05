import { describe, expect, it } from '@jest/globals';
import { createTestSqlDatabase } from '../testing/testDatabase';

async function createDb() {
  const db = createTestSqlDatabase();
  await db.run('CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT NOT NULL)');
  return db;
}

describe('transaction', () => {
  it('confirma as escritas quando o trabalho termina bem', async () => {
    const db = await createDb();

    await db.transaction(async (tx) => {
      await tx.run('INSERT INTO notes (body) VALUES (?)', ['a']);
      await tx.run('INSERT INTO notes (body) VALUES (?)', ['b']);
    });

    expect(await db.all('SELECT * FROM notes')).toHaveLength(2);
  });

  it('faz rollback de tudo quando há erro e repassa o erro', async () => {
    const db = await createDb();

    await expect(
      db.transaction(async (tx) => {
        await tx.run('INSERT INTO notes (body) VALUES (?)', ['a']);
        await tx.run('INSERT INTO notes (body) VALUES (?)', [null]);
      }),
    ).rejects.toThrow();

    expect(await db.all('SELECT * FROM notes')).toEqual([]);
  });

  it('continua utilizável depois de um rollback', async () => {
    const db = await createDb();
    await expect(
      db.transaction(async () => {
        throw new Error('falha');
      }),
    ).rejects.toThrow('falha');

    await db.run('INSERT INTO notes (body) VALUES (?)', ['ok']);

    expect(await db.all('SELECT * FROM notes')).toHaveLength(1);
  });

  it('chamadas de fora esperam a transação em curso terminar', async () => {
    const db = await createDb();

    const slowTransaction = db.transaction(async (tx) => {
      await tx.run('INSERT INTO notes (body) VALUES (?)', ['dentro']);
      await new Promise((resolve) => setTimeout(resolve, 20));
      throw new Error('desfaz');
    });
    const outsideRead = db.all('SELECT * FROM notes');

    await expect(slowTransaction).rejects.toThrow('desfaz');
    expect(await outsideRead).toEqual([]);
  });

  it('não permite transação aninhada', async () => {
    const db = await createDb();

    await expect(db.transaction((tx) => tx.transaction(async () => undefined))).rejects.toThrow(
      'aninhadas',
    );
  });
});
