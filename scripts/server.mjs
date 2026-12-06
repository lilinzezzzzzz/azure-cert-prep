import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './build-bank.mjs';

const mimeTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8' };

const outputDirectory = resolve(root, 'frontend/dist');

export function createStaticServer(directory = outputDirectory) {
  return createServer(async (request, response) => {
    const headers = {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
    };
    const sendError = (status, text) => { response.writeHead(status, { ...headers, 'Content-Type': 'text/plain; charset=utf-8' }); response.end(text); };
    if (!['GET', 'HEAD'].includes(request.method)) { response.setHeader('Allow', 'GET, HEAD'); sendError(405, '只支持读取页面'); return; }
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname); }
    catch { sendError(400, '请求地址格式不正确'); return; }
    if (pathname === '/') pathname = '/index.html';
    if (pathname.includes('\0') || pathname.includes('\\') || pathname.split('/').includes('..')) { sendError(403, '不可访问此路径'); return; }
    const target = resolve(directory, `.${pathname}`);
    if (!target.startsWith(`${directory}${sep}`) || !mimeTypes[extname(target)]) { sendError(404, '页面不存在'); return; }
    try {
      const actualRoot = await realpath(directory);
      const actual = await realpath(target);
      if (!actual.startsWith(`${actualRoot}${sep}`) || !(await stat(actual)).isFile()) { sendError(404, '页面不存在'); return; }
      const data = await readFile(actual);
      response.writeHead(200, { ...headers, 'Content-Type': mimeTypes[extname(actual)] });
      response.end(request.method === 'HEAD' ? undefined : data);
    } catch (error) {
      sendError(['ENOENT', 'ENOTDIR'].includes(error.code) ? 404 : 500, '无法读取页面');
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.QUIZ_PORT ?? 4173);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('QUIZ_PORT 必须为 1–65535 的整数');
  for (const file of ['index.html', 'data/az-104.json', 'data/dp-300.json']) {
    const asset = await stat(resolve(outputDirectory, file)).catch((error) => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (!asset?.isFile()) throw new Error('前端构建产物不完整，请先运行 pnpm build');
  }
  const server = createStaticServer();
  server.on('error', (error) => { console.error(`本机服务启动失败：${error.message}`); process.exitCode = 1; });
  server.listen(port, '127.0.0.1', () => console.log(`认证练习台\nLocal: http://127.0.0.1:${port}`));
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close());
}
