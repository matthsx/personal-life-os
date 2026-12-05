import { generateId, type IdGenerator } from '../domain/ids';

export interface RepositoryDependencies {
  generateId: IdGenerator;
  now: () => string;
}

export const systemDependencies: RepositoryDependencies = {
  generateId,
  now: () => new Date().toISOString(),
};
