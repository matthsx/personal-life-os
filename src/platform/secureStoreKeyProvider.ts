import * as SecureStore from 'expo-secure-store';
import { isValidDatabaseKey, type KeyProvider } from './keyProvider';

const KEY_NAME = 'life-os.database-key';
const KEY_BYTES = 32;

function generateKey(): string {
  const webCrypto = globalThis.crypto;
  if (typeof webCrypto?.getRandomValues !== 'function') {
    throw new Error('Gerador aleatório seguro indisponível: não é possível criar a chave.');
  }
  const bytes = webCrypto.getRandomValues(new Uint8Array(KEY_BYTES));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Guarda a chave no Keychain do iOS; cria uma nova na primeira execução. */
export function createSecureStoreKeyProvider(): KeyProvider {
  return {
    async getKey() {
      const stored = await SecureStore.getItemAsync(KEY_NAME);
      if (stored !== null) {
        if (!isValidDatabaseKey(stored)) {
          throw new Error('A chave guardada no Keychain está corrompida.');
        }
        return stored;
      }
      const key = generateKey();
      await SecureStore.setItemAsync(KEY_NAME, key, {
        keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
      });
      return key;
    },
  };
}
