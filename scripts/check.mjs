import { readdir, readFile, access } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { build } from 'vite';
import { buildBanks, root } from './build-bank.mjs';

if (Number(process.versions.node.split('.')[0]) !== 24) throw new Error('请先 nvm use，使用 .nvmrc 指定的 Node 24');

async function filesIn(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['.git', '.pnpm-store', '.runtime', 'node_modules', 'dist'].includes(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await filesIn(path));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

const banks = await buildBanks({ check: true });
for (const bank of banks) console.log(`${bank.id} 题库校验通过：${bank.questions.length} 题、五组案例、两套 50 题卷`);
const files = await filesIn(root);
let links = 0;
for (const path of files.filter((file) => extname(file) === '.md')) {
  const text = await readFile(path, 'utf8');
  for (const match of text.matchAll(/\]\((<[^>]+>|[^)]+)\)/g)) {
    const href = match[1].replace(/^<|>$/g, '');
    if (/^(https?:|\/|#)/.test(href)) continue;
    const [target] = href.split('#');
    try { await access(resolve(dirname(path), target)); }
    catch { throw new Error(`文档链接不存在：${path} → ${href}`); }
    links++;
  }
}
console.log(`本地文档链接通过：${links} 项`);
for (const path of files.filter((file) => ['.js', '.mjs'].includes(extname(file)))) {
  const result = spawnSync(process.execPath, ['--check', path], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log('JavaScript 语法检查通过');
const shell = spawnSync('bash', ['-n', resolve(root, 'frontend.sh')], { stdio: 'inherit' });
if (shell.status !== 0) process.exit(shell.status ?? 1);
console.log('服务脚本 Bash 语法检查通过');
await build({ configFile: resolve(root, 'frontend/vite.config.ts') });
const tests = spawnSync(process.execPath, ['--test'], { cwd: root, stdio: 'inherit' });
process.exitCode = tests.status ?? 1;
