import { describe, expect, it } from '@jest/globals';
import { runMigrations, type Migration } from '../migrations';
import { allMigrations } from '../migrations/index';
import { createTestSqlDatabase } from '../testing/testDatabase';

describe('migrações', () => {
  it('aplica a migração 1 e cria todas as tabelas', async () => {
    const db = createTestSqlDatabase();
    await runMigrations(db, allMigrations);

    const tables = await db.all<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name",
    );
    expect(tables.map((table) => table.name)).toEqual(
      expect.arrayContaining([
        'habit_logs',
        'habits',
        'inbox_items',
        'reminders',
        'schema_migrations',
        'tasks',
      ]),
    );
    const applied = await db.all<{ version: number; name: string }>(
      'SELECT version, name FROM schema_migrations',
    );
    expect(applied).toEqual([{ version: 1, name: 'initial' }]);
  });

  it('é idempotente: rodar de novo não reaplica nem falha', async () => {
    const db = createTestSqlDatabase();
    await runMigrations(db, allMigrations);
    await runMigrations(db, allMigrations);

    const applied = await db.all('SELECT version FROM schema_migrations');
    expect(applied).toHaveLength(1);
  });

  it('aplica só as migrações novas sobre um banco existente', async () => {
    const db = createTestSqlDatabase();
    await runMigrations(db, allMigrations);
    const second: Migration = {
      version: 2,
      name: 'add_probe',
      statements: ['CREATE TABLE probe (id TEXT PRIMARY KEY)'],
    };

    await runMigrations(db, [...allMigrations, second]);

    const versions = await db.all<{ version: number }>(
      'SELECT version FROM schema_migrations ORDER BY version',
    );
    expect(versions.map((row) => row.version)).toEqual([1, 2]);
  });

  it('migração que falha desfaz tudo o que ela fez e não é registrada', async () => {
    const db = createTestSqlDatabase();
    const broken: Migration = {
      version: 1,
      name: 'broken',
      statements: ['CREATE TABLE half_done (id TEXT)', 'THIS IS NOT SQL'],
    };

    await expect(runMigrations(db, [broken])).rejects.toThrow();

    expect(await db.all("SELECT name FROM sqlite_master WHERE name = 'half_done'")).toEqual([]);
    expect(await db.all('SELECT version FROM schema_migrations')).toEqual([]);
  });

  it('rejeita versões fora de sequência', async () => {
    const db = createTestSqlDatabase();
    const skipped: Migration = { version: 2, name: 'skipped', statements: [] };

    await expect(runMigrations(db, [skipped])).rejects.toThrow('versão 1');
  });
});
