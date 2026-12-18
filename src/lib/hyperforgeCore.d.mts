import type {
  AggregateTelemetry,
  AppSlot,
  DnaProfile,
  LineageGeneration,
  PresetSpec,
} from './types';

export declare const DNA_PROFILES: DnaProfile[];
export declare const PRESETS: PresetSpec[];

export declare function clampDnaIndex(value: unknown): number;
export declare function getDnaProfile(dnaIndex: number): DnaProfile;
export declare function completeHtmlDocument(rawHtml: string, dnaIndex?: number): string;
export declare function computeAggregateTelemetry(
  slots: AppSlot[],
  wallMs: number,
  baselineTps?: number
): AggregateTelemetry;

export declare function createLineageGeneration(params: {
  id?: string;
  generation: number;
  prompt: string;
  mutation?: string;
  parentGenerationId?: string | null;
  parentDnaIndex?: number | null;
  slots?: AppSlot[];
  telemetry: AggregateTelemetry;
  createdAt?: number;
}): LineageGeneration;

export declare function getLineagePath(
  history: LineageGeneration[],
  targetId: string
): LineageGeneration[];

export declare function detectArchetype(prompt?: string): string;
export declare function buildFallbackApp(
  prompt: string,
  dnaIndex?: number,
  generation?: number,
  mutation?: string
): string;
