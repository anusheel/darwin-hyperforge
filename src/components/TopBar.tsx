import { Dna, Zap } from 'lucide-react';
import type { AggregateTelemetry } from '@/lib/types';

interface TopBarProps {
  isStreaming: boolean;
  hasLiveRun: boolean;
  generation: number;
  telemetry: AggregateTelemetry;
}

export function TopBar({ isStreaming, hasLiveRun, generation, telemetry }: TopBarProps) {
  const showBurst = isStreaming || (hasLiveRun && telemetry.aggregateTps > 0);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-[#fafafa]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-xs">
            <div className="relative flex items-center justify-center">
              <Dna className="h-4 w-4 text-zinc-900" />
              <Zap className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 fill-emerald-500 text-emerald-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold tracking-tight text-zinc-950">
              Darwin HyperForge
            </span>
            <span className="hidden rounded-full border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-500 sm:inline-block">
              Gen {generation}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {showBurst ? (
            <div
              data-testid="header-speed-pill"
              className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-all ${
                isStreaming
                  ? 'animate-emerald-ring border-emerald-500/50 bg-emerald-500 text-white shadow-sm'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-900'
              }`}
            >
              <Zap
                className={`h-3.5 w-3.5 ${
                  isStreaming ? 'fill-white text-white' : 'fill-emerald-500 text-emerald-600'
                }`}
              />
              <span>
                {telemetry.aggregateTps.toLocaleString()} tok/s
              </span>
              {telemetry.avgTtftMs > 0 && (
                <>
                  <span className={isStreaming ? 'text-emerald-100' : 'text-emerald-400'}>·</span>
                  <span>{telemetry.avgTtftMs}ms TTFT</span>
                </>
              )}
              {isStreaming && (
                <>
                  <span className="text-emerald-100">·</span>
                  <span>{telemetry.completedCount}/12</span>
                </>
              )}
            </div>
          ) : (
            <div
              data-testid="header-speed-pill"
              className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs font-medium text-zinc-600"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Ready · 12-Way Parallel</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
