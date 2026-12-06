import type { Bank, Progress } from './types';

export const STORAGE_KEY: string;
export function emptyProgress(bank: Bank): Progress;
export function validateProgress(value: unknown, bank: Bank): value is Progress;

export interface ProgressStore {
  initial: Progress;
  notice: string;
  key: string;
  readonly resetRequired: boolean;
  save(next: Progress): { ok: boolean; message: string };
  changedExternally(raw: string | null): boolean;
  reset(): { ok: true; state: Progress } | { ok: false; message: string };
}

export function openProgressStore(storage: Storage | null, bank: Bank): ProgressStore;
