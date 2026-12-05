import type { RandomSource } from '../domain/random';
import type { RepositoryDependencies } from '../data/repositoryDependencies';

export function createSystemDependencies(random: RandomSource): RepositoryDependencies {
  return {
    generateId: () => random.randomUUID(),
    now: () => new Date().toISOString(),
    timeZone: () => Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}
