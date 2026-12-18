import { Activity, Clock, Gauge, Sparkles } from 'lucide-react';
import type { AggregateTelemetry } from '@/lib/types';

interface TelemetryRibbonProps {
  isStreaming: boolean;
  hasLiveRun: boolean;
  telemetry: AggregateTelemetry;
}

export function TelemetryRibbon({ isStreaming, hasLiveRun, telemetry }: TelemetryRibbonProps) {
  const showMeasured = isStreaming || hasLiveRun;

  return (
    <section
      aria-label="Live streaming telemetry"
      data-testid="telemetry-ribbon"
      className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
    >
      <div
        className={`rounded-xl border px-4 py-3 transition-colors ${
          isStreaming
            ? 'border-emerald-300 bg-emerald-50/70'
            : 'border-zinc-200/90 bg-white'
        }`}
      >
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          <Gauge className="h-3.5 w-3.5 text-emerald-600" />
          <span>Aggregate Speed</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5 font-mono">
          <span
            data-testid="metric-aggregate-tps"
            className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl"
          >
            {showMeasured ? telemetry.aggregateTps.toLocaleString() : '—'}
          </span>
          <span className="text-xs text-zinc-500">
            {showMeasured ? 'tok/s' : '12 streams ready'}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200/90 bg-white px-4 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          <Activity className="h-3.5 w-3.5 text-zinc-500" />
          <span>Avg TTFT</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5 font-mono">
          <span
            data-testid="metric-avg-ttft"
            className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl"
          >
            {showMeasured && telemetry.avgTtftMs > 0 ? `${telemetry.avgTtftMs}` : '—'}
          </span>
          <span className="text-xs text-zinc-500">
            {showMeasured && telemetry.avgTtftMs > 0 ? 'ms' : 'first token'}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200/90 bg-white px-4 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          <Clock className="h-3.5 w-3.5 text-zinc-500" />
          <span>12-App Wall Time</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5 font-mono">
          <span
            data-testid="metric-wall-time"
            className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl"
          >
            {showMeasured ? `${telemetry.wallTimeSec.toFixed(2)}s` : '—'}
          </span>
          <span className="text-xs text-zinc-500">
            {showMeasured
              ? `${telemetry.totalTokens.toLocaleString()} tok`
              : 'parallel burst'}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200/90 bg-white px-4 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
          <span>vs. 50 tok/s Cloud</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5 font-mono">
          <span
            data-testid="metric-cloud-speedup"
            className="text-xl font-semibold tracking-tight text-emerald-600 sm:text-2xl"
          >
            {showMeasured && telemetry.speedupMultiplier > 0
              ? `${Math.max(1, Math.round(telemetry.speedupMultiplier))}x`
              : '—'}
          </span>
          <span className="truncate text-xs text-zinc-500">
            {showMeasured && telemetry.cloudWallTimeSec > 0
              ? `${telemetry.cloudWallTimeSec.toFixed(0)}s → ${telemetry.wallTimeSec.toFixed(1)}s`
              : 'sequential baseline'}
          </span>
        </div>
      </div>
    </section>
  );
}
