import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [
    react(),
    {
      name: 'project-licenses',
      apply: 'build',
      async generateBundle() {
        const licenses = [
          { fileName: 'LICENSE-MIT.txt', source: new URL('../LICENSE', import.meta.url) },
          { fileName: 'LICENSE-CC-BY-4.0.txt', source: new URL('../content/LICENSE', import.meta.url) },
        ];

        for (const { fileName, source } of licenses) {
          this.emitFile({ type: 'asset', fileName, source: await readFile(source) });
        }
      },
    },
  ],
  build: {
    license: { fileName: 'THIRD_PARTY_NOTICES.txt' },
  },
  server: {
    host: '127.0.0.1',
    port: Number(process.env.QUIZ_PORT ?? 4173),
    strictPort: true,
  },
});
