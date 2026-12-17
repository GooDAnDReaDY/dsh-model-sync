import { Context } from '@deepseek-ai/cordis';

export declare const name = '@goodandready/dsh-model-sync';
export declare const inject: readonly [
  '@deepseek-ai/dsh-client-locale',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-settings'
];

export declare function apply(ctx: Context): void;

export declare function filterModelsByCapabilities(models: Record<string, unknown>[], selected?: string[]): Record<string, unknown>[];
export declare function deriveModelTags(model: Record<string, unknown>): string[];
export declare function isCuratedModel(model: Record<string, unknown>): boolean;
export declare function generateSparkline(values: number[]): string;
export declare function classifySpeedTier(latencyMs: number, isOk?: boolean): string;
export declare function applyPresetSelection(choices: Record<string, unknown>[], presetType: string): string[];
export declare function filterSelectionByMaxPrice(choices: Record<string, unknown>[], currentSelected: string[], maxPricePerMillion: number): string[];
export declare function invertSelection(choices: Record<string, unknown>[], currentSelected: string[]): string[];
export declare const LOCALE_DICTIONARIES: Record<string, unknown>;
export declare function resolveLocaleDictionary(locale?: string): Record<string, string>;
export declare function createModelSyncApiClient(options?: Record<string, unknown>): Record<string, unknown>;
