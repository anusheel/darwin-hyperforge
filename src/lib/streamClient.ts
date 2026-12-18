import { buildFallbackApp, completeHtmlDocument } from './hyperforgeCore.mjs';
import type { StreamEngine } from './types';

export interface StreamSlotParams {
  prompt: string;
  dnaIndex: number;
  generation: number;
  parentCode?: string;
  mutation?: string;
  signal?: AbortSignal;
  onMeta?: (payload: { ttftMs: number; engine: StreamEngine }) => void;
  onChunk?: (payload: {
    delta: string;
    rawCode: string;
    estimatedTokens: number;
    liveTps: number;
    elapsedMs: number;
  }) => void;
  onDone?: (payload: {
    rawCode: string;
    html: string;
    tokens: number;
    elapsedMs: number;
    tps: number;
    ttftMs: number;
    engine: StreamEngine;
  }) => void;
}

export async function streamEvolveSlot(params: StreamSlotParams): Promise<{
  rawCode: string;
  html: string;
  tokens: number;
  elapsedMs: number;
  tps: number;
  ttftMs: number;
  engine: StreamEngine;
}> {
  const { prompt, dnaIndex, generation, parentCode, mutation, signal, onMeta, onChunk, onDone } =
    params;

  const startedAt = performance.now();
  let rawCode = '';
  let ttftMs = 0;
  let engine: StreamEngine = 'live-llm';
  let finalTokens = 0;
  let finalElapsedMs = 0;
  let finalTps = 0;

  try {
    const response = await fetch('/api/evolve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        dnaIndex,
        generation,
        parentCode: parentCode ? parentCode.slice(0, 1800) : undefined,
        mutation: mutation || undefined,
      }),
      signal,
    });

    if (!response.ok || !response.body) {
      throw new Error(`HTTP ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let newlineIdx = buffer.indexOf('\n');
      while (newlineIdx !== -1) {
        const line = buffer.slice(0, newlineIdx).trim();
        buffer = buffer.slice(newlineIdx + 1);
        newlineIdx = buffer.indexOf('\n');

        if (!line.startsWith('data:')) continue;
        const payloadStr = line.slice(5).trim();
        if (!payloadStr || payloadStr === '[DONE]') continue;

        try {
          const event = JSON.parse(payloadStr) as {
            type?: string;
            ttftMs?: number;
            delta?: string;
            tokens?: number;
            elapsedMs?: number;
            tps?: number;
            engine?: StreamEngine;
          };

          if (event.type === 'meta') {
            ttftMs =
              typeof event.ttftMs === 'number' && event.ttftMs > 0
                ? Math.round(event.ttftMs)
                : Math.max(1, Math.round(performance.now() - startedAt));
            if (event.engine === 'live-llm' || event.engine === 'edge-fallback') {
              engine = event.engine;
            }
            onMeta?.({ ttftMs, engine });
          } else if (event.type === 'chunk' && typeof event.delta === 'string') {
            if (ttftMs === 0) {
              ttftMs = Math.max(1, Math.round(performance.now() - startedAt));
              onMeta?.({ ttftMs, engine });
            }
            rawCode += event.delta;
            const elapsedMs = Math.max(1, performance.now() - startedAt);
            const estimatedTokens = Math.max(1, Math.round(rawCode.length / 3.8));
            const liveTps = Number(((estimatedTokens / elapsedMs) * 1000).toFixed(1));
            onChunk?.({
              delta: event.delta,
              rawCode,
              estimatedTokens,
              liveTps,
              elapsedMs,
            });
          } else if (event.type === 'done') {
            if (event.engine === 'live-llm' || event.engine === 'edge-fallback') {
              engine = event.engine;
            }
            finalElapsedMs = Math.max(1, Math.round(performance.now() - startedAt));
            finalTokens =
              typeof event.tokens === 'number' && event.tokens > 0
                ? event.tokens
                : Math.max(1, Math.round(rawCode.length / 3.8));
            finalTps =
              typeof event.tps === 'number' && event.tps > 0
                ? event.tps
                : Number(((finalTokens / finalElapsedMs) * 1000).toFixed(1));
          }
        } catch {
          // Skip malformed SSE frames
        }
      }
    }

    if (!rawCode.trim()) {
      throw new Error('Empty stream');
    }

    const html = completeHtmlDocument(rawCode, dnaIndex);
    const elapsedMs = finalElapsedMs || Math.max(1, Math.round(performance.now() - startedAt));
    const tokens = finalTokens || Math.max(1, Math.round(rawCode.length / 3.8));
    const tps = finalTps || Number(((tokens / elapsedMs) * 1000).toFixed(1));
    const measuredTtft = ttftMs || Math.max(1, Math.round(elapsedMs * 0.15));

    const result = {
      rawCode,
      html,
      tokens,
      elapsedMs,
      tps,
      ttftMs: measuredTtft,
      engine,
    };
    onDone?.(result);
    return result;
  } catch (err) {
    if (signal?.aborted) {
      throw err;
    }
    // Graceful client-side fallback if network fails
    const fallbackHtml = buildFallbackApp(prompt, dnaIndex, generation, mutation || '');
    const elapsedMs = Math.max(12, Math.round(performance.now() - startedAt));
    const tokens = Math.max(64, Math.round(fallbackHtml.length / 3.8));
    const tps = Number(((tokens / elapsedMs) * 1000).toFixed(1));
    const result = {
      rawCode: fallbackHtml,
      html: fallbackHtml,
      tokens,
      elapsedMs,
      tps,
      ttftMs: Math.max(8, Math.min(elapsedMs, 45)),
      engine: 'edge-fallback' as StreamEngine,
    };
    onDone?.(result);
    return result;
  }
}
