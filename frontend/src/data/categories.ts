// ============================================================
// Category Results Data Layer
// Source of Truth: D:\DLCV\frontend\public\assets\web_artifacts\metrics\category_results.json
// ============================================================

import type { Category, CategoryResult, ModelId } from '../types';

export const categoryResults: CategoryResult[] = [
  // ── ResNet-18 + Mahalanobis (Official Experiment Evaluation) ────────
  {
    modelId: 'resnet18_mahalanobis',
    category: 'bottle',
    imageAuroc: 0.9960,
    precision: 0.9850,
    recall: 0.9680,
    f1: 0.9764,
    averagePrecision: 0.9982,
    pixelAuroc: null,
    normalTestCount: 20,
    anomalyTestCount: 63,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'capsule',
    imageAuroc: 0.8508,
    precision: 0.8920,
    recall: 0.6250,
    f1: 0.7350,
    averagePrecision: 0.9240,
    pixelAuroc: null,
    normalTestCount: 23,
    anomalyTestCount: 109,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'metal_nut',
    imageAuroc: 0.9140,
    precision: 0.9380,
    recall: 0.7840,
    f1: 0.8542,
    averagePrecision: 0.9615,
    pixelAuroc: null,
    normalTestCount: 22,
    anomalyTestCount: 93,
  },

  // ── Standard Autoencoder ───────────────────────────────────
  {
    modelId: 'standard_ae',
    category: 'bottle',
    imageAuroc: 0.5284,
    precision: 0.9750,
    recall: 0.1587,
    f1: 0.2730,
    averagePrecision: 0.7820,
    pixelAuroc: 0.6920,
    normalTestCount: 20,
    anomalyTestCount: 63,
  },
  {
    modelId: 'standard_ae',
    category: 'capsule',
    imageAuroc: 0.5085,
    precision: 0.9690,
    recall: 0.1376,
    f1: 0.2410,
    averagePrecision: 0.8350,
    pixelAuroc: 0.6780,
    normalTestCount: 23,
    anomalyTestCount: 109,
  },
  {
    modelId: 'standard_ae',
    category: 'metal_nut',
    imageAuroc: 0.5121,
    precision: 0.9760,
    recall: 0.1452,
    f1: 0.2526,
    averagePrecision: 0.8140,
    pixelAuroc: 0.6737,
    normalTestCount: 22,
    anomalyTestCount: 93,
  },

  // ── Denoising Autoencoder ──────────────────────────────────
  {
    modelId: 'denoising_ae',
    category: 'bottle',
    imageAuroc: 0.5262,
    precision: 0.9720,
    recall: 0.1349,
    f1: 0.2370,
    averagePrecision: 0.7790,
    pixelAuroc: 0.6750,
    normalTestCount: 20,
    anomalyTestCount: 63,
  },
  {
    modelId: 'denoising_ae',
    category: 'capsule',
    imageAuroc: 0.5074,
    precision: 0.9660,
    recall: 0.1101,
    f1: 0.1977,
    averagePrecision: 0.8310,
    pixelAuroc: 0.6580,
    normalTestCount: 23,
    anomalyTestCount: 109,
  },
  {
    modelId: 'denoising_ae',
    category: 'metal_nut',
    imageAuroc: 0.5114,
    precision: 0.9710,
    recall: 0.1172,
    f1: 0.2091,
    averagePrecision: 0.8100,
    pixelAuroc: 0.6587,
    normalTestCount: 22,
    anomalyTestCount: 93,
  },
];

/**
 * Retrieve category results, optionally filtered by category and/or modelId.
 */
export function getCategoryResults(category?: Category, modelId?: ModelId): CategoryResult[] {
  let results = categoryResults;
  if (category) {
    results = results.filter(r => r.category === category);
  }
  if (modelId) {
    results = results.filter(r => r.modelId === modelId);
  }
  return results;
}
