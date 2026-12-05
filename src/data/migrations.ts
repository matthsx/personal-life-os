import type { SqlDatabase } from './sqlDatabase';

export interface Migration {
  version: number;
  name: string;
  statements: readonly string[];
}

interface AppliedMigrationRow {
  version: number;
}

export async function runMigrations(
  db: SqlDatabase,
  migrations: readonly Migration[],
  now: () => string = () => new Date().toISOString(),
): Promise<void> {
  assertSequentialVersions(migrations);
  await db.run(
    `CREATE TABLE IF NOT EXISTS schema_migrations (
       version INTEGER PRIMARY KEY,
       name TEXT NOT NULL,
       applied_at TEXT NOT NULL
     )`,
  );
  const applied = await db.all<AppliedMigrationRow>('SELECT version FROM schema_migrations');
  const appliedVersions = new Set(applied.map((row) => row.version));

  for (const migration of migrations) {
    if (appliedVersions.has(migration.version)) continue;
    await db.transaction(async (tx) => {
      for (const statement of migration.statements) {
        await tx.run(statement);
      }
      await tx.run('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)', [
        migration.version,
        migration.name,
        now(),
      ]);
    });
  }
}

function assertSequentialVersions(migrations: readonly Migration[]): void {
  migrations.forEach((migration, index) => {
    if (migration.version !== index + 1) {
      throw new Error(`Migração "${migration.name}" deveria ter a versão ${index + 1}.`);
    }
  });
}
