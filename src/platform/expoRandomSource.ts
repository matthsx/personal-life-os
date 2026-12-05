import * as ExpoCrypto from 'expo-crypto';
import type { RandomSource } from '../domain/random';

/** Usa o gerador nativo do sistema. Se ele faltar, o expo-crypto lança erro: não há fallback fraco. */
export const expoRandomSource: RandomSource = {
  randomUUID: () => ExpoCrypto.randomUUID(),
  randomBytes: (byteCount) => ExpoCrypto.getRandomBytes(byteCount),
};
