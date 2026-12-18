import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { buildFallbackApp, clampDnaIndex } from './src/lib/hyperforgeCore.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function localEvolveApiPlugin(): Plugin {
  return {
    name: 'local-evolve-api',
    configureServer(server) {
      server.middlewares.use('/api/evolve', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', async () => {
          const startedAt = Date.now();
          try {
            const parsed = JSON.parse(body || '{}') as Record<string, unknown>;
            const prompt = typeof parsed.prompt === 'string' ? parsed.prompt.trim() : '';
            if (!prompt) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'A non-empty prompt is required.' }));
              return;
            }
            const dnaIndex = clampDnaIndex(parsed.dnaIndex ?? 0);
            const generation = Math.max(1, Number(parsed.generation ?? 1) || 1);
            const mutation = typeof parsed.mutation === 'string' ? parsed.mutation.trim() : '';
            const html = buildFallbackApp(prompt, dnaIndex, generation, mutation);

            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache, no-transform');
            res.setHeader('Connection', 'keep-alive');

            const ttftMs = Math.max(12, Date.now() - startedAt);
            res.write(`data: ${JSON.stringify({ type: 'meta', ttftMs, engine: 'edge-fallback' })}\n\n`);

            const chunkSize = 180;
            for (let i = 0; i < html.length; i += chunkSize) {
              const delta = html.slice(i, i + chunkSize);
              res.write(`data: ${JSON.stringify({ type: 'chunk', delta })}\n\n`);
              await new Promise((r) => setTimeout(r, 15));
            }
            const tokens = Math.max(64, Math.round(html.length / 3.8));
            const elapsedMs = Math.max(40, Date.now() - startedAt);
            const tps = Number(((tokens / elapsedMs) * 1000).toFixed(1));
            res.write(
              `data: ${JSON.stringify({ type: 'done', tokens, elapsedMs, tps, engine: 'edge-fallback' })}\n\n`
            );
            res.end();
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Invalid JSON request body.' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localEvolveApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
