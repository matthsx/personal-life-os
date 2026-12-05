export type SqlValue = string | number | null;

export interface SqlRunResult {
  changes: number;
}

export interface SqlDatabase {
  run(sql: string, params?: readonly SqlValue[]): Promise<SqlRunResult>;
  all<Row>(sql: string, params?: readonly SqlValue[]): Promise<Row[]>;
  get<Row>(sql: string, params?: readonly SqlValue[]): Promise<Row | undefined>;
  /** Commit se `work` resolver; rollback se rejeitar. Transações não aninham. */
  transaction<Result>(work: (tx: SqlDatabase) => Promise<Result>): Promise<Result>;
}

/** Conexão única e crua, implementada por cada driver (expo-sqlite, node:sqlite nos testes). */
export interface SqlConnection {
  run(sql: string, params: readonly SqlValue[]): Promise<SqlRunResult>;
  all<Row>(sql: string, params: readonly SqlValue[]): Promise<Row[]>;
  get<Row>(sql: string, params: readonly SqlValue[]): Promise<Row | undefined>;
}

/**
 * Cria um SqlDatabase sobre uma conexão única. Como a conexão é compartilhada,
 * chamadas de fora esperam a transação em curso terminar; só o `tx` entregue
 * ao callback executa dentro dela.
 */
export function createSqlDatabase(connection: SqlConnection): SqlDatabase {
  let queue: Promise<unknown> = Promise.resolve();

  function enqueue<Result>(task: () => Promise<Result>): Promise<Result> {
    const result = queue.then(task, task);
    queue = result.catch(() => undefined);
    return result;
  }

  const direct: SqlDatabase = {
    run: (sql, params = []) => connection.run(sql, params),
    all: (sql, params = []) => connection.all(sql, params),
    get: (sql, params = []) => connection.get(sql, params),
    transaction: () => Promise.reject(new Error('Transações não podem ser aninhadas.')),
  };

  return {
    run: (sql, params) => enqueue(() => direct.run(sql, params)),
    all: <Row>(sql: string, params?: readonly SqlValue[]) =>
      enqueue(() => direct.all<Row>(sql, params)),
    get: <Row>(sql: string, params?: readonly SqlValue[]) =>
      enqueue(() => direct.get<Row>(sql, params)),
    transaction: <Result>(work: (tx: SqlDatabase) => Promise<Result>) =>
      enqueue(async () => {
        await direct.run('BEGIN');
        try {
          const result = await work(direct);
          await direct.run('COMMIT');
          return result;
        } catch (error) {
          await direct.run('ROLLBACK');
          throw error;
        }
      }),
  };
}
