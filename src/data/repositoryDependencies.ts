import { generateId, type IdGenerator } from '../domain/ids';

export interface RepositoryDependencies {
  generateId: IdGenerator;
  now: () => string;
  /** Fuso IANA do aparelho; define o "horário local" das recorrências. */
  timeZone: () => string;
}

export const systemDependencies: RepositoryDependencies = {
  generateId,
  now: () => new Date().toISOString(),
  timeZone: () => Intl.DateTimeFormat().resolvedOptions().timeZone,
};
