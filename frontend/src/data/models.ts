// ============================================================
// Model Results Data Layer
// Source of Truth: D:\DLCV\frontend\public\assets\web_artifacts\metrics\model_results.json
// ============================================================

import type { ModelId, ModelResult } from '../types';

export const modelResults: ModelResult[] = [
  {
    modelId: 'standard_ae',
    imageAuroc: 0.5163,
    precision: 0.9750,
    recall: 0.1472,
    f1: 0.2557,
    pixelAuroc: 0.6812,
    pixelIou: 0.0175,
    pixelDice: 0.0309,
  },
  {
    modelId: 'denoising_ae',
    imageAuroc: 0.5150,
    precision: 0.9697,
    recall: 0.1208,
    f1: 0.2148,
    pixelAuroc: 0.6639,
    pixelIou: 0.0184,
    pixelDice: 0.0328,
  },
  {
    modelId: 'resnet18_mahalanobis',
    imageAuroc: 0.8352,
    averagePrecision: 0.9540,
    precision: 0.9563,
    recall: 0.5774,
    f1: 0.7200,
    specificity: 0.8923,
    pixelAuroc: null,
    pixelIou: null,
    pixelDice: null,
  },
];

/**
 * Retrieve a specific model result by ID, or all model results if no ID is specified.
 */
export function getModelResult(modelId?: ModelId): ModelResult | undefined {
  if (!modelId) return modelResults[0];
  return modelResults.find(r => r.modelId === modelId);
}

/**
 * Retrieve all model performance results.
 */
export function getModelResults(): ModelResult[] {
  return modelResults;
}
