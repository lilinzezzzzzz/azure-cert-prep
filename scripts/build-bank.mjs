import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileBank } from './bank-source.mjs';
import { renderAnswers, renderQuestions } from './render-bank.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));

export async function loadSourceBank(directory = root) {
  const path = resolve(directory, 'content/az-104/bank.json');
  const text = await readFile(path, 'utf8');
  try { return JSON.parse(text); }
  catch (error) { throw new Error(`bank.json 不是有效 JSON：${error.message}`, { cause: error }); }
}

async function readIfPresent(path) {
  try { return await readFile(path, 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

async function writeGenerated(path, content) {
  if (await readIfPresent(path) === content) return;
  await mkdir(dirname(path), { recursive: true });
  const pending = resolve(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
  try {
    await writeFile(pending, content, { encoding: 'utf8', flag: 'wx' });
    await rename(pending, path);
  } finally { await rm(pending, { force: true }); }
}

export async function buildBank({ directory = root, check = false } = {}) {
  const source = await loadSourceBank(directory);
  const bank = compileBank(source);
  const documents = [
    ['content/az-104/questions.md', renderQuestions(source, bank)],
    ['content/az-104/answers.md', renderAnswers(source, bank)],
  ];
  if (check) {
    for (const [relative, content] of documents) {
      if (await readIfPresent(resolve(directory, relative)) !== content) {
        throw new Error(`生成文档已过期或被手工修改：${relative}。请编辑 bank.json 后执行 pnpm build。`);
      }
    }
  } else {
    for (const [relative, content] of documents) await writeGenerated(resolve(directory, relative), content);
  }
  await writeGenerated(resolve(directory, 'web/data/az-104.json'), `${JSON.stringify(bank, null, 2)}\n`);
  return bank;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 1 || args[0] !== '--check')) throw new Error('用法：node scripts/build-bank.mjs [--check]');
  const bank = await buildBank({ check: args[0] === '--check' });
  console.log(`题库已${args[0] === '--check' ? '校验' : '生成'}：${bank.questions.length} 题，${bank.cases.length} 组案例，版本 ${bank.version}`);
}
