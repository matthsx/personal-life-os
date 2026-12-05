import { describe, expect, it, jest } from '@jest/globals';
import { expoRandomSource } from '../expoRandomSource';

const mockRandomUuid = jest.fn(() => 'uuid-do-sistema');
const mockGetRandomBytes = jest.fn((count: number) => new Uint8Array(count).fill(7));

jest.mock('expo-crypto', () => ({
  randomUUID: () => mockRandomUuid(),
  getRandomBytes: (count: number) => mockGetRandomBytes(count),
}));

describe('expoRandomSource', () => {
  it('delega UUID e bytes ao expo-crypto', () => {
    expect(expoRandomSource.randomUUID()).toBe('uuid-do-sistema');
    expect(expoRandomSource.randomBytes(3)).toEqual(new Uint8Array([7, 7, 7]));
    expect(mockGetRandomBytes).toHaveBeenCalledWith(3);
  });

  it('não esconde falha do sistema com valor fraco', () => {
    mockGetRandomBytes.mockImplementationOnce(() => {
      throw new Error('sem gerador nativo');
    });

    expect(() => expoRandomSource.randomBytes(32)).toThrow('sem gerador nativo');
  });
});
