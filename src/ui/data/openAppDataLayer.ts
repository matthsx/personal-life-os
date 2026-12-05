import { createDataLayer, type DataLayer } from '../../data';
import { openEncryptedDatabase } from '../../platform/expoSqliteDatabase';
import { createSecureStoreKeyProvider } from '../../platform/secureStoreKeyProvider';

const DATABASE_NAME = 'life-os.db';

export async function openAppDataLayer(): Promise<DataLayer> {
  const db = await openEncryptedDatabase(DATABASE_NAME, createSecureStoreKeyProvider());
  return createDataLayer(db);
}
