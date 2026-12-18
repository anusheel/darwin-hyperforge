import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DNA_PROFILES,
  PRESETS,
  buildFallbackApp,
  completeHtmlDocument,
  computeAggregateTelemetry,
  createLineageGeneration,
  getLineagePath,
} from '../src/lib/hyperforgeCore.mjs';
import evolveHandler, { isAllowedOrigin, resetRateLimiterForTests } from '../api/evolve.ts';

test('12 Design DNA profiles are unique, indexed 0..11, and well-formed', () => {
  assert.equal(DNA_PROFILES.length, 12);
  const ids = new Set(DNA_PROFILES.map((d) => d.id));
  const names = new Set(DNA_PROFILES.map((d) => d.name));
  const codes = new Set(DNA_PROFILES.map((d) => d.code));
  assert.equal(ids.size, 12);
  assert.equal(names.size, 12);
  assert.equal(codes.size, 12);
  DNA_PROFILES.forEach((dna, idx) => {
    assert.equal(dna.index, idx);
    assert.ok(dna.bg && dna.accent && dna.styleCue.length > 20);
  });
  assert.equal(PRESETS.length, 4);
});

test('completeHtmlDocument cleans markdown fences, strips external CDNs, and closes truncated tags', () => {
  const truncated = [
    '```html',
    '<!DOCTYPE html><html><head><script src="https://cdn.example.com/lib.js"></script>',
    '<link rel="stylesheet" href="https://fonts.example.com/font.css">',
    '<style>body{background:#000;color:#fff}</style></head><body><canvas id="c"></canvas>',
    '<script>function run(){ const x = 1; if (x > 0) { console.log(x);',
  ].join('\n');

  const repaired = completeHtmlDocument(truncated, 2);
  assert.ok(repaired.startsWith('<!DOCTYPE html>'));
  assert.ok(!repaired.includes('```'));
  assert.ok(!repaired.includes('cdn.example.com'));
  assert.ok(!repaired.includes('fonts.example.com'));
  assert.ok(repaired.includes('</script>'));
  assert.ok(repaired.includes('</body>'));
  assert.ok(repaired.trim().endsWith('</html>'));
});

test('computeAggregateTelemetry calculates aggregate tok/s, avg TTFT, and vs. 50 tok/s cloud speedup', () => {
  const slots = Array.from({ length: 12 }, (_, i) => ({
    dnaIndex: i,
    status: 'done',
    tokens: 500,
    ttftMs: 80 + (i % 4) * 10, // avg = 95ms
    tps: 200,
    engine: 'live-llm',
  }));

  // 6,000 tokens in 2,400ms => 2,500 tok/s => 50x faster than 50 tok/s cloud (120s -> 2.4s)
  const metrics = computeAggregateTelemetry(slots, 2400, 50);
  assert.equal(metrics.totalTokens, 6000);
  assert.equal(metrics.completedCount, 12);
  assert.equal(metrics.liveLlmCount, 12);
  assert.equal(metrics.aggregateTps, 2500);
  assert.equal(metrics.avgTtftMs, 95);
  assert.equal(metrics.wallTimeSec, 2.4);
  assert.equal(metrics.cloudWallTimeSec, 120);
  assert.equal(metrics.speedupMultiplier, 50);
});

test('evolutionary lineage helpers track Gen 1 -> Gen 2 -> Gen 3 ancestry cleanly', () => {
  const dummyTelemetry = computeAggregateTelemetry([], 1000);
  const g1 = createLineageGeneration({
    id: 'g1',
    generation: 1,
    prompt: 'Playable Neon Space Shooter',
    slots: [],
    telemetry: dummyTelemetry,
  });
  const g2 = createLineageGeneration({
    id: 'g2',
    generation: 2,
    prompt: 'Playable Neon Space Shooter',
    mutation: 'add boss wave + laser powerups',
    parentGenerationId: 'g1',
    parentDnaIndex: 2,
    slots: [],
    telemetry: dummyTelemetry,
  });
  const g3 = createLineageGeneration({
    id: 'g3',
    generation: 3,
    prompt: 'Playable Neon Space Shooter',
    mutation: 'add shield recharge orb',
    parentGenerationId: 'g2',
    parentDnaIndex: 5,
    slots: [],
    telemetry: dummyTelemetry,
  });

  const path = getLineagePath([g1, g2, g3], 'g3');
  assert.deepEqual(
    path.map((n) => n.id),
    ['g1', 'g2', 'g3']
  );
  assert.equal(g2.parentDnaName, '#03 CRT Arcade');
  assert.equal(g3.parentDnaName, '#06 Blueprint CAD');
});

test('buildFallbackApp generates valid self-contained apps across all archetypes and 12 DNAs', () => {
  const prompts = PRESETS.map((p) => p.prompt);
  prompts.forEach((prompt, idx) => {
    const html = buildFallbackApp(prompt, idx * 3, 2, 'add powerups');
    assert.ok(html.startsWith('<!DOCTYPE html>'));
    assert.ok(html.endsWith('</html>'));
    assert.ok(!/https?:\/\//i.test(html), 'Fallback apps must not reference external URLs');
  });
});

test('/api/evolve enforces 405 on GET, 403 Forbidden origin under VERCEL=1, and 400 on empty prompt', async () => {
  const prevVercel = process.env.VERCEL;
  try {
    process.env.VERCEL = '1';

    // 405 on GET
    const getRes = await evolveHandler(
      new Request('https://darwin-hyperforge.vercel.app/api/evolve', {
        method: 'GET',
        headers: { origin: 'https://darwin-hyperforge.vercel.app' },
      })
    );
    assert.equal(getRes.status, 405);

    // 403 on missing/external origin
    const noOriginReq = new Request('https://darwin-hyperforge.vercel.app/api/evolve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'Space shooter', dnaIndex: 0 }),
    });
    assert.equal(isAllowedOrigin(noOriginReq), false);
    const forbiddenRes = await evolveHandler(noOriginReq);
    assert.equal(forbiddenRes.status, 403);
    const forbiddenJson = await forbiddenRes.json();
    assert.equal(forbiddenJson.error, 'Forbidden origin.');

    const evilOriginReq = new Request('https://darwin-hyperforge.vercel.app/api/evolve', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        origin: 'https://evil.example.org',
      },
      body: JSON.stringify({ prompt: 'Space shooter', dnaIndex: 0 }),
    });
    assert.equal((await evolveHandler(evilOriginReq)).status, 403);

    // 400 on empty prompt from allowed origin
    const emptyRes = await evolveHandler(
      new Request('https://darwin-hyperforge.vercel.app/api/evolve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          origin: 'https://darwin-hyperforge.vercel.app',
        },
        body: JSON.stringify({ prompt: '   ', dnaIndex: 1 }),
      })
    );
    assert.equal(emptyRes.status, 400);
  } finally {
    if (prevVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = prevVercel;
  }
});

test('/api/evolve streams valid SSE meta/chunk/done events in edge-fallback mode when unconfigured', async () => {
  const prevVercel = process.env.VERCEL;
  const prevBase = process.env.LLM_BASE_URL;
  const prevGpuBase = process.env.GPU_LLM_BASE_URL;
  const prevModel = process.env.LLM_MODEL;
  const prevGpuModel = process.env.GPU_LLM_MODEL;
  try {
    resetRateLimiterForTests();
    process.env.VERCEL = '1';
    delete process.env.LLM_BASE_URL;
    delete process.env.GPU_LLM_BASE_URL;
    delete process.env.LLM_MODEL;
    delete process.env.GPU_LLM_MODEL;

    const res = await evolveHandler(
      new Request('https://darwin-hyperforge.vercel.app/api/evolve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          origin: 'https://darwin-hyperforge.vercel.app',
          'x-forwarded-for': '198.51.100.42',
        },
        body: JSON.stringify({
          prompt: 'CFO SaaS Runway Simulator',
          dnaIndex: 4,
          generation: 1,
        }),
      })
    );

    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /text\/event-stream/i);

    const text = await res.text();
    const events = text
      .split('\n\n')
      .map((block) => block.trim())
      .filter((block) => block.startsWith('data:'))
      .map((block) => JSON.parse(block.slice(5).trim()));

    const meta = events.find((e) => e.type === 'meta');
    const chunks = events.filter((e) => e.type === 'chunk');
    const done = events.find((e) => e.type === 'done');

    assert.ok(meta, 'Expected SSE meta event');
    assert.equal(meta.engine, 'edge-fallback');
    assert.ok(chunks.length >= 2, 'Expected multiple SSE chunk events');
    assert.ok(done, 'Expected SSE done event');
    assert.equal(done.engine, 'edge-fallback');
    assert.ok(done.tokens > 50);

    const assembledHtml = chunks.map((c) => c.delta).join('');
    assert.ok(assembledHtml.startsWith('<!DOCTYPE html>'));
    assert.ok(assembledHtml.endsWith('</html>'));
  } finally {
    if (prevVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = prevVercel;
    if (prevBase !== undefined) process.env.LLM_BASE_URL = prevBase;
    if (prevGpuBase !== undefined) process.env.GPU_LLM_BASE_URL = prevGpuBase;
    if (prevModel !== undefined) process.env.LLM_MODEL = prevModel;
    if (prevGpuModel !== undefined) process.env.GPU_LLM_MODEL = prevGpuModel;
  }
});
