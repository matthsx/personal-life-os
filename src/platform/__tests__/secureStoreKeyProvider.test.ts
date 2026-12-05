import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { RandomSource } from '../../domain/random';
import { createSecureStoreKeyProvider } from '../secureStoreKeyProvider';

const mockStore = new Map<string, string>();

jest.mock('expo-secure-store', () => ({
  AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY: 'after-first-unlock-this-device-only',
  getItemAsync: async (name: string) => mockStore.get(name) ?? null,
  setItemAsync: async (name: string, value: string) => {
    mockStore.set(name, value);
  },
}));
jest.mock('expo-crypto', () => ({
  randomUUID: () => {
    throw new Error('não deve ser usado: o teste injeta a fonte');
  },
  getRandomBytes: () => {
    throw new Error('não deve ser usado: o teste injeta a fonte');
  },
}));

function fixedRandom(byte: number): RandomSource {
  return {
    randomUUID: () => '00000000-0000-4000-8000-000000000000',
    randomBytes: (count) => new Uint8Array(count).fill(byte),
  };
}

describe('createSecureStoreKeyProvider', () => {
  beforeEach(() => mockStore.clear());

  it('cria uma chave de 64 caracteres hex na primeira vez e guarda no Keychain', async () => {
    const key = await createSecureStoreKeyProvider(fixedRandom(0xab)).getKey();

    expect(key).toBe('ab'.repeat(32));
    expect([...mockStore.values()]).toEqual([key]);
  });

  it('reutiliza a chave guardada, sem pedir aleatoriedade de novo', async () => {
    const first = await createSecureStoreKeyProvider(fixedRandom(0x01)).getKey();

    const second = await createSecureStoreKeyProvider(fixedRandom(0x02)).getKey();

    expect(second).toBe(first);
  });

  it('falha alto se a fonte aleatória falhar e não guarda nada', async () => {
    const broken: RandomSource = {
      randomUUID: () => '',
      randomBytes: () => {
        throw new Error('sem fonte segura');
      },
    };

    await expect(createSecureStoreKeyProvider(broken).getKey()).rejects.toThrow('sem fonte segura');
    expect(mockStore.size).toBe(0);
  });

  it('rejeita fonte que devolve bytes de tamanho errado', async () => {
    const short: RandomSource = { randomUUID: () => '', randomBytes: () => new Uint8Array(4) };

    await expect(createSecureStoreKeyProvider(short).getKey()).rejects.toThrow('inválida');
    expect(mockStore.size).toBe(0);
  });

  it('rejeita chave corrompida no Keychain', async () => {
    mockStore.set('life-os.database-key', 'nao-e-hex');

    await expect(createSecureStoreKeyProvider(fixedRandom(1)).getKey()).rejects.toThrow(
      'corrompida',
    );
  });
});
