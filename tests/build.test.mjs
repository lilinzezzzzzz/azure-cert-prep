import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildBank } from '../scripts/build-bank.mjs';
import { compileBank } from '../scripts/bank-source.mjs';
import { sourceBank } from './fixtures.mjs';

const artifacts = ['content/az-104/questions.md', 'content/az-104/answers.md', 'frontend/public/data/az-104.json'];

async function project(context) {
  const directory = await mkdtemp(join(tmpdir(), 'agent-task.'));
  context.after(() => rm(directory, { recursive: true }));
  await mkdir(join(directory, 'content/az-104'), { recursive: true });
  const source = await sourceBank();
  const sourcePath = join(directory, 'content/az-104/bank.json');
  const original = `${JSON.stringify(source, null, 2)}\n`;
  await writeFile(sourcePath, original);
  const outputs = () => Promise.all(artifacts.map((path) => readFile(join(directory, path), 'utf8')));
  return { directory, source, sourcePath, original, outputs };
}

test('只有 bank.json 时也能生成全部产物，重复构建结果一致且不改源', async (context) => {
  const fixture = await project(context);
  const bank = await buildBank({ directory: fixture.directory });
  assert.deepEqual(bank, compileBank(fixture.source));
  const first = await fixture.outputs();
  assert.deepEqual(JSON.parse(first[2]), bank);
  assert.match(first[0], /### Q100/);
  assert.match(first[1], /### Q100/);
  await buildBank({ directory: fixture.directory });
  assert.deepEqual(await fixture.outputs(), first);
  assert.equal(await readFile(fixture.sourcePath, 'utf8'), fixture.original);
});

test('check 检测生成 Markdown 漂移并保留手工修改，build 从 JSON 恢复', async (context) => {
  const fixture = await project(context);
  await buildBank({ directory: fixture.directory });
  const expected = await fixture.outputs();
  const path = join(fixture.directory, artifacts[0]);
  const edited = `${expected[0]}\n手工编辑的题目\n`;
  await writeFile(path, edited);
  await assert.rejects(buildBank({ directory: fixture.directory, check: true }), /生成文档.*过期.*pnpm build/);
  assert.equal(await readFile(path, 'utf8'), edited);
  assert.equal((await fixture.outputs())[2], expected[2]);
  await buildBank({ directory: fixture.directory });
  assert.deepEqual(await fixture.outputs(), expected);
  await buildBank({ directory: fixture.directory, check: true });
});

test('无效源在写产物前失败，保留现有 Markdown 和前端数据', async (context) => {
  const fixture = await project(context);
  await buildBank({ directory: fixture.directory });
  const before = await fixture.outputs();
  fixture.source.questions[0].correct = ['Z'];
  await writeFile(fixture.sourcePath, JSON.stringify(fixture.source));
  await assert.rejects(buildBank({ directory: fixture.directory }), /正确答案/);
  assert.deepEqual(await fixture.outputs(), before);
  await writeFile(fixture.sourcePath, '{broken JSON');
  await assert.rejects(buildBank({ directory: fixture.directory }), /bank.json 不是有效 JSON/);
  assert.deepEqual(await fixture.outputs(), before);
});

test('check 不为缺失的阅读版静默补文件，并提示先构建', async (context) => {
  const fixture = await project(context);
  await assert.rejects(buildBank({ directory: fixture.directory, check: true }), /pnpm build/);
  for (const path of artifacts) await assert.rejects(access(join(fixture.directory, path)), { code: 'ENOENT' });
  assert.equal(await readFile(fixture.sourcePath, 'utf8'), fixture.original);
});
