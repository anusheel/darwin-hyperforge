import { ArrowUpRight, Dna, Maximize2 } from 'lucide-react';
import type { AppSlot, DnaProfile } from '@/lib/types';

interface MultiverseTileProps {
  slot: AppSlot;
  dna: DnaProfile;
  nextGeneration: number;
  isParentWinner: boolean;
  disabled: boolean;
  onEvolve: (dnaIndex: number) => void;
  onFullscreen: (dnaIndex: number) => void;
}

export function MultiverseTile({
  slot,
  dna,
  nextGeneration,
  isParentWinner,
  disabled,
  onEvolve,
  onFullscreen,
}: MultiverseTileProps) {
  const isStreaming = slot.status === 'streaming';
  const codeTail = slot.rawCode.slice(-460);

  return (
    <article
      data-testid={`multiverse-tile-${dna.index}`}
      data-slot-status={slot.status}
      data-slot-engine={slot.engine}
      className={`group flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-200 ${
        isStreaming
          ? 'border-emerald-400/80 shadow-sm ring-1 ring-emerald-500/20'
          : isParentWinner
          ? 'border-emerald-500 shadow-sm ring-1 ring-emerald-500/20'
          : 'border-zinc-200/90 hover:border-zinc-300 hover:shadow-md'
      }`}
    >
      {/* Tile Header */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/70 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/10"
            style={{ backgroundColor: dna.accent }}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold text-zinc-400">
            {dna.code}
          </span>
          <span className="truncate text-xs font-semibold text-zinc-900">
            {dna.name}
          </span>
        </div>

        <div className="shrink-0 font-mono text-[10px] font-medium">
          {isStreaming ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {slot.tps > 0 ? `${Math.round(slot.tps)} tok/s` : 'STREAMING'}
            </span>
          ) : slot.status === 'done' ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  slot.engine === 'live-llm' ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              LIVE · {(slot.elapsedMs / 1000).toFixed(2)}s
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-500">
              PREVIEW
            </span>
          )}
        </div>
      </div>

      {/* Live Sandboxed Viewport or Streaming Waterfall */}
      <div className="relative h-[205px] w-full overflow-hidden bg-zinc-950">
        {isStreaming ? (
          <div className="flex h-full w-full flex-col justify-between bg-[#09090b] p-3 font-mono text-[10px] leading-relaxed text-emerald-300/90">
            <div className="flex items-center justify-between text-[10px] text-zinc-400">
              <span>SSE STREAM · {dna.id}</span>
              <span className="text-emerald-400">
                {slot.tokens} tok{slot.ttftMs ? ` · ${slot.ttftMs}ms` : ''}
              </span>
            </div>
            <pre className="mt-1.5 flex-1 overflow-hidden whitespace-pre-wrap break-all text-[10px] leading-snug text-emerald-200/85">
              {codeTail || '<!DOCTYPE html>\n<html lang="en">\n  <!-- awaiting first token... -->'}
              <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-emerald-400 align-middle" />
            </pre>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-100"
                style={{ width: `${Math.min(96, Math.max(8, (slot.tokens / 480) * 100))}%` }}
              />
            </div>
          </div>
        ) : (
          <iframe
            key={`${slot.generation}-${dna.index}-${slot.engine}-${slot.tokens}`}
            title={`${dna.code} ${dna.name} (Gen ${slot.generation})`}
            sandbox="allow-scripts"
            srcDoc={slot.html}
            className="animate-tile-pop h-full w-full border-0 bg-white"
          />
        )}
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-zinc-100 bg-white px-2.5 py-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onEvolve(dna.index)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-2.5 py-1.5 text-[11px] font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Dna className="h-3.5 w-3.5" />
          <span>Evolve → Gen {nextGeneration}</span>
        </button>

        <button
          type="button"
          disabled={isStreaming}
          onClick={() => onFullscreen(dna.index)}
          title="Play fullscreen, download HTML, or type a custom mutation"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Maximize2 className="h-3 w-3" />
          <span>Play</span>
          <ArrowUpRight className="h-3 w-3 text-zinc-400" />
        </button>
      </div>
    </article>
  );
}
