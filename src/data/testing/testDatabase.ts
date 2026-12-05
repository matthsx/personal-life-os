/// <reference types="node" />
import { randomBytes, randomUUID } from 'node:crypto';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { createDataLayer, type DataLayer } from '../index';
import type { RandomSource } from '../../domain/random';
import type { RepositoryDependencies } from '../repositoryDependencies';
import { createSqlDatabase, type SqlDatabase } from '../sqlDatabase';

export function createTestSqlDatabase(): SqlDatabase {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON');
  const toInput = (params: readonly (string | number | null)[]): SQLInputValue[] => [...params];
  return createSqlDatabase({
    async run(sql, params) {
      const result = sqlite.prepare(sql).run(...toInput(params));
      return { changes: Number(result.changes) };
    },
    async all<Row>(sql: string, params: readonly (string | number | null)[]) {
      return sqlite.prepare(sql).all(...toInput(params)) as Row[];
    },
    async get<Row>(sql: string, params: readonly (string | number | null)[]) {
      return sqlite.prepare(sql).get(...toInput(params)) as Row | undefined;
    },
  });
}

/** Relógio controlável: cada teste decide o "agora". */
export function createTestDependencies(initialNow = '2026-12-05T12:00:00.000Z') {
  const clock = { now: initialNow, timeZone: 'UTC' };
  const deps: RepositoryDependencies = {
    generateId: randomUUID,
    now: () => clock.now,
    timeZone: () => clock.timeZone,
  };
  return { deps, clock };
}

export async function createTestDataLayer(): Promise<{
  db: SqlDatabase;
  data: DataLayer;
  clock: { now: string; timeZone: string };
}> {
  const db = createTestSqlDatabase();
  const { deps, clock } = createTestDependencies();
  const data = await createDataLayer(db, deps);
  return { db, data, clock };
}

export const nodeRandomSource: RandomSource = {
  randomUUID: () => randomUUID(),
  randomBytes: (byteCount) => new Uint8Array(randomBytes(byteCount)),
};
