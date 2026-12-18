export type StreamEngine = 'showcase' | 'live-llm' | 'edge-fallback';

export type SlotStatus = 'ready' | 'streaming' | 'done' | 'error';

export interface DnaProfile {
  index: number;
  code: string;
  id: string;
  name: string;
  tagline: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accent2: string;
  border: string;
  font: string;
  isDark: boolean;
  styleCue: string;
}

export interface PresetSpec {
  id: string;
  label: string;
  shortLabel: string;
  prompt: string;
  mutations: string[];
}

export interface AppSlot {
  dnaIndex: number;
  status: SlotStatus;
  rawCode: string;
  html: string;
  tokens: number;
  ttftMs: number | null;
  elapsedMs: number;
  tps: number;
  engine: StreamEngine;
  generation: number;
  error?: string;
}

export interface AggregateTelemetry {
  totalTokens: number;
  completedCount: number;
  streamingCount: number;
  liveLlmCount: number;
  fallbackCount: number;
  aggregateTps: number;
  avgTtftMs: number;
  wallTimeSec: number;
  cloudWallTimeSec: number;
  speedupMultiplier: number;
}

export interface LineageGeneration {
  id: string;
  generation: number;
  prompt: string;
  mutation: string;
  parentGenerationId: string | null;
  parentDnaIndex: number | null;
  parentDnaName: string | null;
  slots: AppSlot[];
  telemetry: AggregateTelemetry;
  createdAt: number;
}
