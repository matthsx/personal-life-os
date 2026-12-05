import * as SQLite from 'expo-sqlite';
import { createSqlDatabase, type SqlDatabase } from '../data/sqlDatabase';
import { isValidDatabaseKey, type KeyProvider } from './keyProvider';

/**
 * Abre o banco criptografado com SQLCipher. Exige o plugin do expo-sqlite com
 * `useSQLCipher` ativo no app.json; sem ele o PRAGMA key é ignorado e o banco ficaria em claro.
 */
export async function openEncryptedDatabase(
  databaseName: string,
  keyProvider: KeyProvider,
): Promise<SqlDatabase> {
  const key = await keyProvider.getKey();
  if (!isValidDatabaseKey(key)) {
    throw new Error('Chave do banco inválida.');
  }
  const connection = await SQLite.openDatabaseAsync(databaseName);
  try {
    // A chave é validada como hexadecimal acima, então a interpolação é segura.
    await connection.execAsync(`PRAGMA key = "x'${key}'"`);
    await connection.execAsync('PRAGMA foreign_keys = ON');
    // Com chave errada o SQLCipher só falha na primeira leitura.
    await connection.getFirstAsync('SELECT count(*) FROM sqlite_master');
  } catch {
    await connection.closeAsync();
    throw new Error('Não foi possível abrir o banco de dados protegido.');
  }

  return createSqlDatabase({
    async run(sql, params) {
      const result = await connection.runAsync(sql, [...params]);
      return { changes: result.changes };
    },
    async all<Row>(sql: string, params: readonly (string | number | null)[]) {
      return connection.getAllAsync<Row>(sql, [...params]);
    },
    async get<Row>(sql: string, params: readonly (string | number | null)[]) {
      return (await connection.getFirstAsync<Row>(sql, [...params])) ?? undefined;
    },
  });
}
