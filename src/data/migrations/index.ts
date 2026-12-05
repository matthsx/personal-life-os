import type { Migration } from '../migrations';
import { initialMigration } from './001_initial';

export const allMigrations: readonly Migration[] = [initialMigration];
