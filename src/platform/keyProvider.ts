/** Chave de 256 bits em hexadecimal (64 caracteres), usada como chave bruta do SQLCipher. */
export interface KeyProvider {
  getKey(): Promise<string>;
}

const KEY_PATTERN = /^[0-9a-f]{64}$/;

export function isValidDatabaseKey(key: string): boolean {
  return KEY_PATTERN.test(key);
}
