import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { root } from '../scripts/build-bank.mjs';

const execute = promisify(execFile);
const script = resolve(root, 'frontend.sh');

async function environment(context) {
  const directory = await mkdtemp(join(tmpdir(), 'agent-task.'));
  const runtime = join(directory, 'runtime');
  await mkdir(runtime);
  const env = { ...process.env, FRONTEND_RUNTIME_DIR: runtime };
  delete env.QUIZ_PORT;
  const run = async (action, overrides = {}) => {
    try {
      const output = await execute('/bin/bash', [script, action], { cwd: directory, env: { ...env, ...overrides }, timeout: 30_000 });
      return { code: 0, ...output };
    } catch (error) {
      if (error.killed) throw error;
      return { code: error.code, stdout: error.stdout, stderr: error.stderr };
    }
  };
  context.after(async () => {
    const stopped = await run('stop');
    assert.equal(stopped.code, 0, stopped.stderr);
    await rm(directory, { recursive: true });
  });
  return { directory, runtime, run };
}

async function temporaryServer(context) {
  const server = createServer((request, response) => response.end('unrelated listener'));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((done) => server.close(done)));
  return server;
}

async function availablePort() {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const port = server.address().port;
  await new Promise((done) => server.close(done));
  return String(port);
}

test('服务脚本可从其他目录启动、查询、重复启动、沿用端口重启与停止', { timeout: 30_000 }, async (context) => {
  const { runtime, run } = await environment(context);
  const port = await availablePort();
  assert.equal((await run('status')).code, 3);
  const started = await run('start', { QUIZ_PORT: port });
  assert.equal(started.code, 0, started.stderr);
  const statePath = join(runtime, 'frontend.pid');
  const firstPid = (await readFile(statePath, 'utf8')).split('\n')[0];
  const processGroups = (await execute('ps', ['-p', firstPid, '-o', 'pid=', '-o', 'pgid='])).stdout.trim().split(/\s+/);
  assert.equal(processGroups[0], firstPid);
  assert.equal(processGroups[1], firstPid, '服务应拥有独立进程组，避免启动会话退出时被连带终止');
  assert.match((await run('status')).stdout, new RegExp(`127.0.0.1:${port}`));
  assert.equal((await (await fetch(`http://127.0.0.1:${port}/data/az-104.json`)).json()).questions.length, 100);
  const notices = new Map([
    ['LICENSE-MIT.txt', /MIT License/],
    ['LICENSE-CC-BY-4.0.txt', /Attribution 4\.0 International/],
    ['THIRD_PARTY_NOTICES.txt', /@douyinfe\/semi-ui/],
  ]);
  for (const [file, expected] of notices) {
    const response = await fetch(`http://127.0.0.1:${port}/${file}`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain/);
    assert.match(await response.text(), expected);
  }
  assert.equal((await run('start', { QUIZ_PORT: port })).code, 0);
  assert.equal((await readFile(statePath, 'utf8')).split('\n')[0], firstPid);
  const restarted = await run('restart');
  assert.equal(restarted.code, 0, restarted.stderr);
  const lines = (await readFile(statePath, 'utf8')).trim().split('\n');
  assert.notEqual(lines[0], firstPid);
  assert.equal(lines[2], port);
  assert.equal((await run('status')).code, 0);
  assert.match(await readFile(join(runtime, 'frontend.log'), 'utf8'), /Local: http/);
  assert.equal((await run('stop')).code, 0);
  assert.equal((await run('stop')).code, 0);
  assert.equal((await run('status')).code, 3);
});

test('端口冲突和无效重启配置不会结束占用者或当前服务', { timeout: 30_000 }, async (context) => {
  const { runtime, run } = await environment(context);
  const unrelated = await temporaryServer(context);
  const occupied = String(unrelated.address().port);
  const failed = await run('start', { QUIZ_PORT: occupied });
  assert.equal(failed.code, 1);
  assert.match(failed.stderr, /端口.*占用/);
  assert.equal(await (await fetch(`http://127.0.0.1:${occupied}`)).text(), 'unrelated listener');
  const port = await availablePort();
  assert.equal((await run('start', { QUIZ_PORT: port })).code, 0);
  const before = await readFile(join(runtime, 'frontend.pid'), 'utf8');
  assert.equal((await run('restart', { QUIZ_PORT: occupied })).code, 1);
  assert.equal((await run('restart', { QUIZ_PORT: '0' })).code, 2);
  assert.equal(await readFile(join(runtime, 'frontend.pid'), 'utf8'), before);
  assert.equal((await run('status')).code, 0);
});

test('PID 被复用或命令路径不符时不会误停其他进程', { timeout: 30_000 }, async (context) => {
  const { runtime, run } = await environment(context);
  const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
  await once(child, 'spawn');
  context.after(async () => {
    if (child.exitCode === null && child.signalCode === null) { child.kill('SIGTERM'); await once(child, 'exit'); }
  });
  const birth = (await execute('ps', ['-p', String(child.pid), '-o', 'lstart='], { env: { ...process.env, TZ: 'UTC', LC_ALL: 'C' } })).stdout.trim();
  await writeFile(join(runtime, 'frontend.pid'), `${child.pid}\nMon Jan 1 00:00:00 2001\n4173\n${process.execPath}\n`);
  assert.equal((await run('stop')).code, 0);
  assert.doesNotThrow(() => process.kill(child.pid, 0));
  await writeFile(join(runtime, 'frontend.pid'), `${child.pid}\n${birth}\n4173\n${process.execPath}\n`);
  assert.equal((await run('status')).code, 3);
  assert.equal((await run('stop')).code, 0);
  assert.equal(child.exitCode, null);
  assert.doesNotThrow(() => process.kill(child.pid, 0));
});
