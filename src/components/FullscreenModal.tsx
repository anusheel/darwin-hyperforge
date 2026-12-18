import { useState } from 'react';
import { Code2, Dna, Download, Sparkles, X } from 'lucide-react';
import type { AppSlot, DnaProfile } from '@/lib/types';

interface FullscreenModalProps {
  slot: AppSlot;
  dna: DnaProfile;
  nextGeneration: number;
  suggestedMutations: string[];
  isStreaming: boolean;
  onClose: () => void;
  onDownload: (dnaIndex: number) => void;
  onMutateAndSpawn: (dnaIndex: number, mutation: string) => void;
}

export function FullscreenModal({
  slot,
  dna,
  nextGeneration,
  suggestedMutations,
  isStreaming,
  onClose,
  onDownload,
  onMutateAndSpawn,
}: FullscreenModalProps) {
  const [mutation, setMutation] = useState('');
  const [showSource, setShowSource] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onMutateAndSpawn(dna.index, mutation.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${dna.name} Fullscreen Sandbox`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span
              className="h-3 w-3 rounded-full border border-black/15"
              style={{ backgroundColor: dna.accent }}
            />
            <span className="font-mono text-xs font-semibold text-zinc-400">{dna.code}</span>
            <h2 className="text-sm font-semibold text-zinc-950">{dna.name}</h2>
            <span className="rounded-full border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600">
              Gen {slot.generation}
            </span>
            {slot.status === 'done' && (
              <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-700 sm:inline-block">
                {slot.tokens} tok · {Math.round(slot.tps)} tok/s · {slot.ttftMs ?? 0}ms TTFT ·{' '}
                {slot.engine}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSource((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                showSource
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>{showSource ? 'Live View' : 'Source'}</span>
            </button>

            <button
              type="button"
              onClick={() => onDownload(dna.index)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .html</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive App Viewport or Source Inspector */}
        <div className="relative flex-1 overflow-hidden bg-zinc-950">
          {showSource ? (
            <pre className="h-full w-full overflow-auto bg-[#09090b] p-4 font-mono text-xs leading-relaxed text-emerald-200">
              {slot.html}
            </pre>
          ) : (
            <iframe
              title={`${dna.name} Fullscreen App`}
              sandbox="allow-scripts"
              srcDoc={slot.html}
              className="h-full w-full border-0 bg-white"
            />
          )}
        </div>

        {/* Live Mutation Dock */}
        <div className="border-t border-zinc-200 bg-zinc-50 p-3.5 sm:px-4">
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500">
              <Sparkles className="h-3 w-3 text-emerald-600" />
              Quick mutations:
            </span>
            {suggestedMutations.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setMutation(chip)}
                className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] text-zinc-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
              >
                + {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={mutation}
              onChange={(e) => setMutation(e.target.value)}
              placeholder="Optional mutation (e.g. add boss wave + laser powerups)..."
              maxLength={240}
              className="flex-1 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20"
            />
            <button
              type="submit"
              disabled={isStreaming}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-50"
            >
              <Dna className="h-4 w-4" />
              <span>Mutate &amp; Spawn 12 Gen {nextGeneration} Children →</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
