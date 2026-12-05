import type { IdGenerator } from '../domain/ids';

export interface RepositoryDependencies {
  generateId: IdGenerator;
  now: () => string;
  /** Fuso IANA do aparelho; define o "horário local" das recorrências. */
  timeZone: () => string;
}
