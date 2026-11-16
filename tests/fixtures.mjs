import { loadSourceBank } from '../scripts/build-bank.mjs';
import { compileBank } from '../scripts/bank-source.mjs';

export async function sourceBank() { return loadSourceBank(); }

export async function loadBank() { return compileBank(await sourceBank()); }

export class MemoryStorage {
  values = new Map();
  failWrite = false;
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { if (this.failWrite) throw new Error('QuotaExceededError'); this.values.set(key, value); }
}
