import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Dna, Sparkles, Square, Zap } from 'lucide-react';
import {
  DNA_PROFILES,
  PRESETS,
  buildFallbackApp,
  clampDnaIndex,
  computeAggregateTelemetry,
  createLineageGeneration,
} from '@/lib/hyperforgeCore.mjs';
import { streamEvolveSlot } from '@/lib/streamClient';
import { uiSdk } from '@/lib/ui-sdk';
import type {
  AggregateTelemetry,
  AppSlot,
  DnaProfile,
  LineageGeneration,
  PresetSpec,
} from '@/lib/types';
import { TopBar } from '@/components/TopBar';
import { TelemetryRibbon } from '@/components/TelemetryRibbon';
import { MultiverseTile } from '@/components/MultiverseTile';
import { FullscreenModal } from '@/components/FullscreenModal';
import { DeepDiveDrawer } from '@/components/DeepDiveDrawer';

const TYPED_DNA_PROFILES = DNA_PROFILES as DnaProfile[];
const TYPED_PRESETS = PRESETS as PresetSpec[];

function createShowcaseSlots(prompt: string): AppSlot[] {
  return TYPED_DNA_PROFILES.map((dna) => {
    const html = buildFallbackApp(prompt, dna.index, 0, '');
    return {
      dnaIndex: dna.index,
      status: 'ready',
      rawCode: html,
      html,
      tokens: 0,
      ttftMs: null,
      elapsedMs: 0,
      tps: 0,
      engine: 'showcase',
      generation: 0,
    };
  });
}

const EMPTY_TELEMETRY: AggregateTelemetry = {
  totalTokens: 0,
  completedCount: 0,
  streamingCount: 0,
  liveLlmCount: 0,
  fallbackCount: 0,
  aggregateTps: 0,
  avgTtftMs: 0,
  wallTimeSec: 0,
  cloudWallTimeSec: 0,
  speedupMultiplier: 0,
};

export default function App() {
  const [prompt, setPrompt] = useState<string>(TYPED_PRESETS[0].prompt);
  const [activePresetId, setActivePresetId] = useState<string>(TYPED_PRESETS[0].id);
  const [generation, setGeneration] = useState<number>(0);
  const [slots, setSlots] = useState<AppSlot[]>(() => createShowcaseSlots(TYPED_PRESETS[0].prompt));
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [hasLiveRun, setHasLiveRun] = useState<boolean>(false);
  const [telemetry, setTelemetry] = useState<AggregateTelemetry>(EMPTY_TELEMETRY);
  const [history, setHistory] = useState<LineageGeneration[]>([]);
  const [activeGenerationId, setActiveGenerationId] = useState<string | null>(null);
  const [activeParentDnaIndex, setActiveParentDnaIndex] = useState<number | null>(null);
  const [activeMutationBanner, setActiveMutationBanner] = useState<string>('');
  const [fullscreenDnaIndex, setFullscreenDnaIndex] = useState<number | null>(null);

  const slotsRef = useRef<AppSlot[]>(slots);
  slotsRef.current = slots;

  const activeGenerationIdRef = useRef<string | null>(activeGenerationId);
  activeGenerationIdRef.current = activeGenerationId;

  const generationRef = useRef<number>(generation);
  generationRef.current = generation;

  const promptRef = useRef<string>(prompt);
  promptRef.current = prompt;

  const abortRef = useRef<AbortController | null>(null);
  const runStartRef = useRef<number>(0);
  const tickTimerRef = useRef<number | null>(null);

  const clearTickTimer = useCallback(() => {
    if (tickTimerRef.current !== null) {
      window.clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTickTimer();
      abortRef.current?.abort();
    };
  }, [clearTickTimer]);

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    clearTickTimer();
    setIsStreaming(false);
  }, [clearTickTimer]);

  const runParallelMultiverse = useCallback(
    async (options: {
      targetPrompt: string;
      nextGen: number;
      parentCode?: string;
      parentDnaIndex?: number | null;
      parentGenerationId?: string | null;
      mutation?: string;
    }) => {
      const cleanPrompt = options.targetPrompt.trim();
      if (!cleanPrompt) return;

      abortRef.current?.abort();
      clearTickTimer();

      const controller = new AbortController();
      abortRef.current = controller;

      const runStartedAt = performance.now();
      runStartRef.current = runStartedAt;

      const initialStreamingSlots: AppSlot[] = TYPED_DNA_PROFILES.map((dna) => ({
        dnaIndex: dna.index,
        status: 'streaming',
        rawCode: '',
        html: '',
        tokens: 0,
        ttftMs: null,
        elapsedMs: 0,
        tps: 0,
        engine: 'live-llm',
        generation: options.nextGen,
      }));

      slotsRef.current = initialStreamingSlots;
      setSlots(initialStreamingSlots);
      setGeneration(options.nextGen);
      setIsStreaming(true);
      setHasLiveRun(true);
      setActiveParentDnaIndex(
        typeof options.parentDnaIndex === 'number' ? options.parentDnaIndex : null
      );
      setActiveMutationBanner(options.mutation || '');
      setTelemetry(computeAggregateTelemetry(initialStreamingSlots, 1));

      // Real 50ms telemetry refresh computed solely from actual received stream bytes/tokens
      tickTimerRef.current = window.setInterval(() => {
        const wallMs = Math.max(1, performance.now() - runStartRef.current);
        setTelemetry(computeAggregateTelemetry(slotsRef.current, wallMs));
      }, 50);

      const updateSlot = (dnaIndex: number, patch: Partial<AppSlot>) => {
        const next = slotsRef.current.map((s) =>
          s.dnaIndex === dnaIndex ? { ...s, ...patch } : s
        );
        slotsRef.current = next;
        setSlots(next);
      };

      try {
        await Promise.all(
          TYPED_DNA_PROFILES.map((dna) =>
            streamEvolveSlot({
              prompt: cleanPrompt,
              dnaIndex: dna.index,
              generation: options.nextGen,
              parentCode: options.parentCode,
              mutation: options.mutation,
              signal: controller.signal,
              onMeta: ({ ttftMs, engine }) => {
                updateSlot(dna.index, { ttftMs, engine });
              },
              onChunk: ({ rawCode, estimatedTokens, liveTps, elapsedMs }) => {
                updateSlot(dna.index, {
                  rawCode,
                  tokens: estimatedTokens,
                  tps: liveTps,
                  elapsedMs,
                });
              },
              onDone: ({ rawCode, html, tokens, elapsedMs, tps, ttftMs, engine }) => {
                updateSlot(dna.index, {
                  status: 'done',
                  rawCode,
                  html,
                  tokens,
                  elapsedMs,
                  tps,
                  ttftMs,
                  engine,
                });
              },
            })
          )
        );

        if (controller.signal.aborted) return;

        const finalWallMs = Math.max(1, performance.now() - runStartedAt);
        const finalTelemetry = computeAggregateTelemetry(slotsRef.current, finalWallMs);
        setTelemetry(finalTelemetry);

        const lineageNode = createLineageGeneration({
          generation: options.nextGen,
          prompt: cleanPrompt,
          mutation: options.mutation || '',
          parentGenerationId: options.parentGenerationId ?? null,
          parentDnaIndex:
            typeof options.parentDnaIndex === 'number' ? options.parentDnaIndex : null,
          slots: slotsRef.current,
          telemetry: finalTelemetry,
        }) as LineageGeneration;

        setHistory((prev) => [...prev, lineageNode]);
        setActiveGenerationId(lineageNode.id);
      } catch {
        // Ignore expected aborts when superseded by a newer generation
      } finally {
        if (abortRef.current === controller) {
          clearTickTimer();
          setIsStreaming(false);
          abortRef.current = null;
        }
      }
    },
    [clearTickTimer]
  );

  const handleSpawnFresh = useCallback(
    (overridePrompt?: string) => {
      const target = (overridePrompt ?? promptRef.current).trim();
      if (!target) return;
      if (overridePrompt) setPrompt(target);
      void runParallelMultiverse({
        targetPrompt: target,
        nextGen: 1,
        parentDnaIndex: null,
        parentGenerationId: null,
        mutation: '',
      });
    },
    [runParallelMultiverse]
  );

  const handleEvolveWinner = useCallback(
    (dnaIndex: number, mutation = '') => {
      const safeIdx = clampDnaIndex(dnaIndex);
      const winner = slotsRef.current[safeIdx];
      if (!winner) return;
      setFullscreenDnaIndex(null);
      const nextGen = Math.max(2, generationRef.current + 1);
      void runParallelMultiverse({
        targetPrompt: promptRef.current,
        nextGen,
        parentCode: winner.html || winner.rawCode,
        parentDnaIndex: safeIdx,
        parentGenerationId: activeGenerationIdRef.current,
        mutation: mutation.trim(),
      });
    },
    [runParallelMultiverse]
  );

  const handleDownloadHtml = useCallback((dnaIndex: number) => {
    const safeIdx = clampDnaIndex(dnaIndex);
    const slot = slotsRef.current[safeIdx];
    const dna = TYPED_DNA_PROFILES[safeIdx];
    if (!slot || !dna) return;
    const blob = new Blob([slot.html || slot.rawCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `darwin-hyperforge-gen${slot.generation}-${dna.id}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }, []);

  const handleSelectPreset = (preset: PresetSpec) => {
    setActivePresetId(preset.id);
    setPrompt(preset.prompt);
    if (!isStreaming && !hasLiveRun) {
      const preview = createShowcaseSlots(preset.prompt);
      slotsRef.current = preview;
      setSlots(preview);
    }
  };

  const handleRestoreGeneration = useCallback(
    (generationId: string) => {
      const found = history.find((item) => item.id === generationId);
      if (!found) return;
      stopStreaming();
      slotsRef.current = found.slots;
      setSlots(found.slots);
      setGeneration(found.generation);
      setPrompt(found.prompt);
      setTelemetry(found.telemetry);
      setActiveGenerationId(found.id);
      setActiveParentDnaIndex(found.parentDnaIndex);
      setActiveMutationBanner(found.mutation);
      setHasLiveRun(true);
    },
    [history, stopStreaming]
  );

  // Register @uisdk (navigator.modelContext) tools
  useEffect(() => {
    const cleanups = [
      uiSdk.registerTool({
        name: 'spawn_multiverse',
        description:
          'Spawn 12 live interactive HTML5 web apps simultaneously across 12 distinct Design DNAs over parallel SSE streams.',
        inputSchema: {
          type: 'object',
          properties: {
            prompt: {
              type: 'string',
              description: 'Optional app prompt to spawn (defaults to current prompt input).',
            },
          },
        },
        execute: (args) => {
          const nextPrompt = typeof args.prompt === 'string' && args.prompt.trim()
            ? args.prompt.trim()
            : promptRef.current;
          handleSpawnFresh(nextPrompt);
          return { status: 'spawning', streams: 12, prompt: nextPrompt };
        },
      }),
      uiSdk.registerTool({
        name: 'evolve_winner',
        description:
          'Select a winning tile (0-11) and breed 12 evolved next-generation children with an optional mutation prompt.',
        inputSchema: {
          type: 'object',
          properties: {
            dnaIndex: {
              type: 'number',
              description: 'Index (0..11) of the winning Design DNA tile.',
            },
            mutation: {
              type: 'string',
              description: 'Optional feature or aesthetic mutation to inject.',
            },
          },
          required: ['dnaIndex'],
        },
        execute: (args) => {
          const idx = clampDnaIndex(args.dnaIndex ?? 0);
          const mutation = typeof args.mutation === 'string' ? args.mutation : '';
          handleEvolveWinner(idx, mutation);
          return {
            status: 'evolving',
            parentDna: TYPED_DNA_PROFILES[idx].name,
            mutation,
          };
        },
      }),
      uiSdk.registerTool({
        name: 'open_fullscreen_app',
        description: 'Open any of the 12 live apps (0-11) in the interactive fullscreen modal.',
        inputSchema: {
          type: 'object',
          properties: {
            dnaIndex: {
              type: 'number',
              description: 'Index (0..11) of the app tile to open.',
            },
          },
          required: ['dnaIndex'],
        },
        execute: (args) => {
          const idx = clampDnaIndex(args.dnaIndex ?? 0);
          setFullscreenDnaIndex(idx);
          return { opened: TYPED_DNA_PROFILES[idx].name, dnaIndex: idx };
        },
      }),
      uiSdk.registerTool({
        name: 'export_app_html',
        description: 'Download a standalone single-file HTML copy of any generated tile (0-11).',
        inputSchema: {
          type: 'object',
          properties: {
            dnaIndex: {
              type: 'number',
              description: 'Index (0..11) of the app tile to export.',
            },
          },
          required: ['dnaIndex'],
        },
        execute: (args) => {
          const idx = clampDnaIndex(args.dnaIndex ?? 0);
          handleDownloadHtml(idx);
          return { exported: TYPED_DNA_PROFILES[idx].name, dnaIndex: idx };
        },
      }),
    ];
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, [handleDownloadHtml, handleEvolveWinner, handleSpawnFresh]);

  const activePreset = useMemo(
    () => TYPED_PRESETS.find((p) => p.id === activePresetId) || TYPED_PRESETS[0],
    [activePresetId]
  );

  const nextGeneration = Math.max(2, generation + 1);
  const fullscreenSlot =
    fullscreenDnaIndex !== null ? slots[fullscreenDnaIndex] ?? null : null;
  const fullscreenDna =
    fullscreenDnaIndex !== null ? TYPED_DNA_PROFILES[fullscreenDnaIndex] ?? null : null;

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-950">
      <TopBar
        isStreaming={isStreaming}
        hasLiveRun={hasLiveRun}
        generation={generation}
        telemetry={telemetry}
      />

      <main className="mx-auto max-w-[1440px] space-y-5 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        {/* Layer 1: Hero Stage */}
        <section className="space-y-4">
          <div className="max-w-3xl space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Spawn 12 live apps in 2.4 seconds. Evolve the winner.
            </h1>
            <p className="text-sm text-zinc-600 sm:text-base">
              Real-time Darwinian software generation over 12 parallel live streams. Click any
              running app to play it or breed Generation {nextGeneration}.
            </p>
          </div>

          {/* Prompt Bar + Primary CTA */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSpawnFresh();
            }}
            className="flex flex-col gap-2.5 sm:flex-row"
          >
            <div className="relative flex-1">
              <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                maxLength={400}
                placeholder="Describe any interactive web app, game, or financial simulator..."
                aria-label="App prompt"
                className="w-full rounded-xl border border-zinc-200/90 bg-white py-3 pl-10 pr-4 text-sm text-zinc-950 shadow-2xs placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            {isStreaming ? (
              <button
                type="button"
                onClick={stopStreaming}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 shadow-2xs transition hover:bg-zinc-50"
              >
                <Square className="h-3.5 w-3.5 fill-zinc-900" />
                <span>Stop ({telemetry.completedCount}/12)</span>
              </button>
            ) : (
              <button
                type="submit"
                data-testid="spawn-multiverse-btn"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]"
              >
                <Zap className="h-4 w-4 fill-white" />
                <span>Spawn 12 Live Apps</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </form>

          {/* 4 Iconic 1-Click Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-zinc-500">Presets:</span>
            {TYPED_PRESETS.map((preset) => {
              const selected = preset.id === activePresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    selected
                      ? 'border-zinc-900 bg-zinc-900 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Telemetry Ribbon */}
        <TelemetryRibbon
          isStreaming={isStreaming}
          hasLiveRun={hasLiveRun}
          telemetry={telemetry}
        />

        {/* Active Lineage Context Banner (shown once Gen 2+ is bred) */}
        {generation >= 2 && activeParentDnaIndex !== null && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs text-emerald-950">
            <div className="flex flex-wrap items-center gap-2">
              <Dna className="h-4 w-4 text-emerald-600" />
              <span className="font-semibold">Generation {generation}</span>
              <span className="text-emerald-700">
                evolved from{' '}
                <strong>
                  {TYPED_DNA_PROFILES[activeParentDnaIndex].code}{' '}
                  {TYPED_DNA_PROFILES[activeParentDnaIndex].name}
                </strong>
              </span>
              {activeMutationBanner && (
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] text-emerald-800">
                  + {activeMutationBanner}
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] text-emerald-700">
              {history.length} generation{history.length === 1 ? '' : 's'} in lineage
            </span>
          </div>
        )}

        {/* 4x3 Live Multiverse Grid */}
        <section aria-label="12-app live multiverse grid">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {slots.map((slot) => {
              const dna = TYPED_DNA_PROFILES[slot.dnaIndex];
              return (
                <MultiverseTile
                  key={dna.id}
                  slot={slot}
                  dna={dna}
                  nextGeneration={nextGeneration}
                  isParentWinner={activeParentDnaIndex === dna.index}
                  disabled={isStreaming}
                  onEvolve={(idx) => handleEvolveWinner(idx)}
                  onFullscreen={(idx) => setFullscreenDnaIndex(idx)}
                />
              );
            })}
          </div>
        </section>

        {/* Layer 2: Progressive Disclosure */}
        <DeepDiveDrawer
          history={history}
          activeGenerationId={activeGenerationId}
          slots={slots}
          telemetry={telemetry}
          onRestoreGeneration={handleRestoreGeneration}
        />
      </main>

      {/* Fullscreen Play & Mutation Modal */}
      {fullscreenSlot && fullscreenDna && (
        <FullscreenModal
          slot={fullscreenSlot}
          dna={fullscreenDna}
          nextGeneration={nextGeneration}
          suggestedMutations={activePreset.mutations}
          isStreaming={isStreaming}
          onClose={() => setFullscreenDnaIndex(null)}
          onDownload={handleDownloadHtml}
          onMutateAndSpawn={(idx, mut) => handleEvolveWinner(idx, mut)}
        />
      )}
    </div>
  );
}
