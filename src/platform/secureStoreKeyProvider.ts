import * as SecureStore from 'expo-secure-store';
import type { RandomSource } from '../domain/random';
import { expoRandomSource } from './expoRandomSource';
import { isValidDatabaseKey, type KeyProvider } from './keyProvider';

const KEY_NAME = 'life-os.database-key';
const KEY_BYTES = 32;

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Guarda a chave no Keychain do iOS; cria uma nova na primeira execução. */
export function createSecureStoreKeyProvider(random: RandomSource = expoRandomSource): KeyProvider {
  return {
    async getKey() {
      const stored = await SecureStore.getItemAsync(KEY_NAME);
      if (stored !== null) {
        if (!isValidDatabaseKey(stored)) {
          throw new Error('A chave guardada no Keychain está corrompida.');
        }
        return stored;
      }
      const key = toHex(random.randomBytes(KEY_BYTES));
      if (!isValidDatabaseKey(key)) {
        throw new Error('A fonte aleatória devolveu uma chave inválida.');
      }
      await SecureStore.setItemAsync(KEY_NAME, key, {
        keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
      });
      return key;
    },
  };
}
