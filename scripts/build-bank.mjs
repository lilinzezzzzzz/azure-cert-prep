import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { exams, examFor } from '../frontend/src/quiz/exams.js';
import { compileBank } from './bank-source.mjs';
import { renderAnswers, renderQuestions } from './render-bank.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));

export async function loadSourceBank(directory = root, examId = 'az-104') {
  examFor(examId);
  const path = resolve(directory, `content/${examId}/bank.json`);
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

export async function buildBank({ directory = root, check = false, examId = 'az-104' } = {}) {
  const source = await loadSourceBank(directory, examId);
  if (source.id !== examId) throw new Error('题库 id 与源文件目录不一致');
  const bank = compileBank(source);
  const documents = [
    [`content/${examId}/questions.md`, renderQuestions(source, bank)],
    [`content/${examId}/answers.md`, renderAnswers(source, bank)],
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
  await writeGenerated(resolve(directory, `frontend/public/data/${examId}.json`), `${JSON.stringify(bank, null, 2)}\n`);
  return bank;
}

export async function buildBanks(options = {}) {
  const banks = [];
  for (const examId of Object.keys(exams)) banks.push(await buildBank({ ...options, examId }));
  return banks;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 1 || args[0] !== '--check')) throw new Error('用法：node scripts/build-bank.mjs [--check]');
  const banks = await buildBanks({ check: args[0] === '--check' });
  for (const bank of banks) console.log(`${bank.id} 题库已${args[0] === '--check' ? '校验' : '生成'}：${bank.questions.length} 题，${bank.cases.length} 组案例，版本 ${bank.version}`);
}
