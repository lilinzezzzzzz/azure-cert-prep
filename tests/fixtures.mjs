import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseBank, root } from '../scripts/build-bank.mjs';

export async function sourceMarkdown() {
  return Promise.all(['questions', 'answers'].map((name) => readFile(resolve(root, `content/az-104/${name}.md`), 'utf8')));
}

export async function loadBank() { return parseBank(...await sourceMarkdown()); }

export class MemoryStorage {
  values = new Map();
  failWrite = false;
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { if (this.failWrite) throw new Error('QuotaExceededError'); this.values.set(key, value); }
}
