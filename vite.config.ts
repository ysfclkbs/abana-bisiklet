import { defineConfig } from 'vite';
import { createRequire } from 'node:module';
const kaydet = createRequire(import.meta.url)('./araclar/duzen-kaydet.cjs');
export default defineConfig({
  base: './',
  build: { outDir: 'docs', chunkSizeWarningLimit: 1200, target: 'es2022' },
  server: { port: 5173, watch: { ignored: ['**/public/veri/duzen.json', '**/docs/**', '**/frames/**'] } },
  plugins: [{ name: 'duzen-kaydet', configureServer(s) { s.middlewares.use('/duzen', (q, r) => kaydet(import.meta.dirname, q, r)); } }],
});
