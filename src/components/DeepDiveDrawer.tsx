import { useEffect, useState } from 'react';
import {
  Activity,
  ChevronDown,
  ChevronRight,
  Cpu,
  GitBranch,
  Play,
  RotateCcw,
} from 'lucide-react';
import { DNA_PROFILES } from '@/lib/hyperforgeCore.mjs';
import { uiSdk, type UISDKInvocationLog } from '@/lib/ui-sdk';
import type { AggregateTelemetry, AppSlot, LineageGeneration } from '@/lib/types';

interface DeepDiveDrawerProps {
  history: LineageGeneration[];
  activeGenerationId: string | null;
  slots: AppSlot[];
  telemetry: AggregateTelemetry;
  onRestoreGeneration: (generationId: string) => void;
}

type DrawerTab = 'lineage' | 'telemetry' | 'uisdk';

export function DeepDiveDrawer({
  history,
  activeGenerationId,
  slots,
  telemetry,
  onRestoreGeneration,
}: DeepDiveDrawerProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<DrawerTab>('lineage');
  const [tools, setTools] = useState(() => uiSdk.listTools());
  const [logs, setLogs] = useState<UISDKInvocationLog[]>(() => uiSdk.getLogs());

  useEffect(() => {
    return uiSdk.subscribe(() => {
      setTools(uiSdk.listTools());
      setLogs(uiSdk.getLogs());
    });
  }, []);

  return (
    <section className="rounded-2xl border border-zinc-200/90 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-testid="deep-dive-toggle"
        className="flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-zinc-50/70 sm:px-5"
      >
        <div className="flex items-center gap-2.5">
          {open ? (
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-500" />
          )}
          <span className="text-sm font-medium text-zinc-900">
            Dig deeper: Evolutionary Lineage Tree, Per-Stream Telemetry &amp; @uisdk
          </span>
        </div>

        <div className="hidden items-center gap-2 font-mono text-[11px] text-zinc-500 sm:flex">
          <span>{history.length} gen{history.length === 1 ? '' : 's'}</span>
          <span>·</span>
          <span>12 streams</span>
          <span>·</span>
          <span>{tools.length} @uisdk tools</span>
        </div>
      </button>

      {open && (
        <div className="border-t border-zinc-200/80 px-4 pb-5 pt-3 sm:px-5">
          {/* Sub-navigation tabs */}
          <div className="mb-4 flex flex-wrap gap-1.5 border-b border-zinc-100 pb-3">
            <button
              type="button"
              onClick={() => setTab('lineage')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'lineage'
                  ? 'bg-zinc-950 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>Lineage Tree ({history.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setTab('telemetry')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'telemetry'
                  ? 'bg-zinc-950 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              <span>12-Stream Telemetry</span>
            </button>

            <button
              type="button"
              onClick={() => setTab('uisdk')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'uisdk'
                  ? 'bg-zinc-950 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>@uisdk Inspector ({tools.length})</span>
            </button>
          </div>

          {/* Tab 1: Visual Evolutionary Lineage Tree */}
          {tab === 'lineage' && (
            <div className="space-y-3">
              {history.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/70 p-6 text-center text-xs text-zinc-500">
                  Spawn your first live 12-app generation above to begin recording the evolutionary
                  lineage tree.
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {history.map((node, idx) => {
                    const isActive = node.id === activeGenerationId;
                    return (
                      <div
                        key={node.id}
                        className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 transition sm:flex-row sm:items-center ${
                          isActive
                            ? 'border-emerald-400 bg-emerald-50/40'
                            : 'border-zinc-200 bg-zinc-50/40 hover:border-zinc-300'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                              Gen {node.generation}
                            </span>
                            {node.parentDnaName && (
                              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-800">
                                bred from {node.parentDnaName}
                              </span>
                            )}
                            {node.mutation && (
                              <span className="truncate rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] text-zinc-700">
                                mutation: “{node.mutation}”
                              </span>
                            )}
                            {idx > 0 && !node.parentDnaName && (
                              <span className="text-[11px] text-zinc-400">fresh seed</span>
                            )}
                          </div>
                          <p className="truncate text-xs text-zinc-600">{node.prompt}</p>
                          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-zinc-500">
                            <span className="font-semibold text-emerald-700">
                              {node.telemetry.aggregateTps.toLocaleString()} tok/s
                            </span>
                            <span>{node.telemetry.avgTtftMs}ms avg TTFT</span>
                            <span>{node.telemetry.wallTimeSec.toFixed(2)}s wall</span>
                            <span>{node.telemetry.totalTokens.toLocaleString()} tokens</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRestoreGeneration(node.id)}
                          disabled={isActive}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                            isActive
                              ? 'border border-emerald-300 bg-white text-emerald-700'
                              : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100'
                          }`}
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>{isActive ? 'Active View' : 'Restore Gen'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: 12-Stream Telemetry Table */}
          {tab === 'telemetry' && (
            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full border-collapse text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-[11px] text-zinc-500">
                    <th className="px-3 py-2 font-medium">Slot</th>
                    <th className="px-3 py-2 font-medium">Design DNA</th>
                    <th className="px-3 py-2 text-right font-medium">TTFT</th>
                    <th className="px-3 py-2 text-right font-medium">Tokens</th>
                    <th className="px-3 py-2 text-right font-medium">Duration</th>
                    <th className="px-3 py-2 text-right font-medium">Speed</th>
                    <th className="px-3 py-2 text-right font-medium">Engine</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {slots.map((slot) => {
                    const dna = DNA_PROFILES[slot.dnaIndex];
                    return (
                      <tr key={slot.dnaIndex} className="hover:bg-zinc-50/70">
                        <td className="px-3 py-2 text-zinc-500">{dna.code}</td>
                        <td className="px-3 py-2 font-sans font-medium text-zinc-900">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: dna.accent }}
                            />
                            {dna.name}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right text-zinc-700">
                          {slot.ttftMs ? `${slot.ttftMs}ms` : '—'}
                        </td>
                        <td className="px-3 py-2 text-right text-zinc-700">
                          {slot.tokens > 0 ? slot.tokens : '—'}
                        </td>
                        <td className="px-3 py-2 text-right text-zinc-700">
                          {slot.elapsedMs > 0 ? `${(slot.elapsedMs / 1000).toFixed(2)}s` : '—'}
                        </td>
                        <td className="px-3 py-2 text-right font-semibold text-emerald-700">
                          {slot.tps > 0 ? `${Math.round(slot.tps)} tok/s` : '—'}
                        </td>
                        <td className="px-3 py-2 text-right">
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] ${
                              slot.engine === 'live-llm'
                                ? 'bg-emerald-50 text-emerald-700'
                                : slot.engine === 'edge-fallback'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-zinc-100 text-zinc-500'
                            }`}
                          >
                            {slot.engine}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t border-zinc-200 bg-zinc-50 font-semibold text-zinc-900">
                    <td colSpan={2} className="px-3 py-2">
                      12-Stream Aggregate
                    </td>
                    <td className="px-3 py-2 text-right">
                      {telemetry.avgTtftMs > 0 ? `${telemetry.avgTtftMs}ms` : '—'}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {telemetry.totalTokens > 0 ? telemetry.totalTokens.toLocaleString() : '—'}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {telemetry.wallTimeSec > 0 ? `${telemetry.wallTimeSec.toFixed(2)}s` : '—'}
                    </td>
                    <td className="px-3 py-2 text-right text-emerald-700">
                      {telemetry.aggregateTps > 0
                        ? `${telemetry.aggregateTps.toLocaleString()} tok/s`
                        : '—'}
                    </td>
                    <td className="px-3 py-2 text-right text-zinc-500">
                      {telemetry.liveLlmCount}/12 live
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}

          {/* Tab 3: @uisdk Inspector */}
          {tab === 'uisdk' && (
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Registered navigator.modelContext Tools
                  </h3>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                    {uiSdk.isNativeModelContextAvailable()
                      ? 'native modelContext'
                      : 'window.__UI_SDK__ bridge'}
                  </span>
                </div>

                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-semibold text-zinc-900">{tool.name}</code>
                      <button
                        type="button"
                        onClick={() => {
                          if (tool.name === 'open_fullscreen_app') {
                            void uiSdk.invokeTool(tool.name, { dnaIndex: 0 });
                          } else if (tool.name === 'export_app_html') {
                            void uiSdk.invokeTool(tool.name, { dnaIndex: 0 });
                          } else if (tool.name === 'evolve_winner') {
                            void uiSdk.invokeTool(tool.name, {
                              dnaIndex: 2,
                              mutation: 'add turbo overdrive mode',
                            });
                          } else {
                            void uiSdk.invokeTool(tool.name, {});
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-100"
                      >
                        <Play className="h-3 w-3" />
                        <span>Invoke</span>
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-zinc-600">{tool.description}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Live Tool Invocation Log
                </h3>
                {logs.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-zinc-200 p-5 text-center text-xs text-zinc-500">
                    No @uisdk tool calls recorded yet. Invoke any tool on the left or interact with
                    the multiverse.
                  </div>
                ) : (
                  <div className="max-h-64 space-y-1.5 overflow-auto">
                    {logs.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-[11px]"
                      >
                        <div className="flex items-center justify-between text-zinc-500">
                          <span className="font-semibold text-zinc-900">{entry.toolName}</span>
                          <span>{entry.timestamp}</span>
                        </div>
                        <div className="mt-0.5 truncate text-zinc-600">{entry.summary}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
