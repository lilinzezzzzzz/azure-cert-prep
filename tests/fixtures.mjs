import { loadSourceBank } from '../scripts/build-bank.mjs';
import { compileBank } from '../scripts/bank-source.mjs';

export async function sourceBank(examId = 'az-104') { return loadSourceBank(undefined, examId); }

export async function loadBank(examId = 'az-104') { return compileBank(await sourceBank(examId)); }

export class MemoryStorage {
  values = new Map();
  failWrite = false;
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { if (this.failWrite) throw new Error('QuotaExceededError'); this.values.set(key, value); }
}
