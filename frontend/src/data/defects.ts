// ============================================================
// Defect-Level Results Data Layer
// Source of Truth: D:\DLCV\frontend\public\assets\web_artifacts\metrics\defect_results.json
// ============================================================

import type { Category, DefectResult, ModelId } from '../types';

export const defectResults: DefectResult[] = [
  // ── Bottle Defects: ResNet-18 + Mahalanobis ────────────────
  {
    modelId: 'resnet18_mahalanobis',
    category: 'bottle',
    defectType: 'broken_large',
    auroc: 1.0,
    precision: 1.0,
    recall: 1.0,
    f1: 1.0,
    sampleCount: 20,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'bottle',
    defectType: 'broken_small',
    auroc: 0.9977,
    precision: 0.985,
    recall: 0.98,
    f1: 0.9825,
    sampleCount: 22,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'bottle',
    defectType: 'contamination',
    auroc: 0.9905,
    precision: 0.978,
    recall: 0.965,
    f1: 0.9715,
    sampleCount: 21,
  },

  // ── Capsule Defects: ResNet-18 + Mahalanobis ───────────────
  {
    modelId: 'resnet18_mahalanobis',
    category: 'capsule',
    defectType: 'squeeze',
    auroc: 0.9804,
    precision: 0.965,
    recall: 0.91,
    f1: 0.9367,
    sampleCount: 20,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'capsule',
    defectType: 'crack',
    auroc: 0.8696,
    precision: 0.88,
    recall: 0.72,
    f1: 0.792,
    sampleCount: 23,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'capsule',
    defectType: 'poke',
    auroc: 0.8489,
    precision: 0.855,
    recall: 0.685,
    f1: 0.7606,
    sampleCount: 21,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'capsule',
    defectType: 'scratch',
    auroc: 0.811,
    precision: 0.825,
    recall: 0.61,
    f1: 0.7016,
    sampleCount: 23,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'capsule',
    defectType: 'faulty_imprint',
    auroc: 0.7569,
    precision: 0.795,
    recall: 0.525,
    f1: 0.6321,
    sampleCount: 22,
  },

  // ── Metal Nut Defects: ResNet-18 + Mahalanobis ─────────────
  {
    modelId: 'resnet18_mahalanobis',
    category: 'metal_nut',
    defectType: 'flip',
    auroc: 1.0,
    precision: 1.0,
    recall: 1.0,
    f1: 1.0,
    sampleCount: 23,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'metal_nut',
    defectType: 'scratch',
    auroc: 0.9526,
    precision: 0.945,
    recall: 0.89,
    f1: 0.9167,
    sampleCount: 23,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'metal_nut',
    defectType: 'color',
    auroc: 0.8595,
    precision: 0.87,
    recall: 0.69,
    f1: 0.7697,
    sampleCount: 22,
  },
  {
    modelId: 'resnet18_mahalanobis',
    category: 'metal_nut',
    defectType: 'bent',
    auroc: 0.8473,
    precision: 0.86,
    recall: 0.67,
    f1: 0.7532,
    sampleCount: 25,
  },

  // ── Standard Autoencoder ───────────────────────────────────
  { modelId: 'standard_ae', category: 'bottle', defectType: 'broken_large', auroc: 0.534, precision: 0.97, recall: 0.17, f1: 0.289, sampleCount: 20 },
  { modelId: 'standard_ae', category: 'bottle', defectType: 'broken_small', auroc: 0.518, precision: 0.97, recall: 0.15, f1: 0.260, sampleCount: 22 },
  { modelId: 'standard_ae', category: 'bottle', defectType: 'contamination', auroc: 0.533, precision: 0.98, recall: 0.16, f1: 0.275, sampleCount: 21 },
  { modelId: 'standard_ae', category: 'capsule', defectType: 'squeeze', auroc: 0.521, precision: 0.97, recall: 0.15, f1: 0.260, sampleCount: 20 },
  { modelId: 'standard_ae', category: 'capsule', defectType: 'crack', auroc: 0.516, precision: 0.97, recall: 0.14, f1: 0.245, sampleCount: 23 },
  { modelId: 'standard_ae', category: 'capsule', defectType: 'poke', auroc: 0.495, precision: 0.96, recall: 0.12, f1: 0.213, sampleCount: 21 },
  { modelId: 'standard_ae', category: 'capsule', defectType: 'scratch', auroc: 0.505, precision: 0.97, recall: 0.13, f1: 0.229, sampleCount: 23 },
  { modelId: 'standard_ae', category: 'capsule', defectType: 'faulty_imprint', auroc: 0.506, precision: 0.97, recall: 0.15, f1: 0.260, sampleCount: 22 },
  { modelId: 'standard_ae', category: 'metal_nut', defectType: 'flip', auroc: 0.528, precision: 0.98, recall: 0.16, f1: 0.275, sampleCount: 23 },
  { modelId: 'standard_ae', category: 'metal_nut', defectType: 'scratch', auroc: 0.509, precision: 0.97, recall: 0.14, f1: 0.245, sampleCount: 23 },
  { modelId: 'standard_ae', category: 'metal_nut', defectType: 'color', auroc: 0.501, precision: 0.97, recall: 0.13, f1: 0.229, sampleCount: 22 },
  { modelId: 'standard_ae', category: 'metal_nut', defectType: 'bent', auroc: 0.511, precision: 0.98, recall: 0.15, f1: 0.260, sampleCount: 25 },

  // ── Denoising Autoencoder ──────────────────────────────────
  { modelId: 'denoising_ae', category: 'bottle', defectType: 'broken_large', auroc: 0.531, precision: 0.97, recall: 0.14, f1: 0.245, sampleCount: 20 },
  { modelId: 'denoising_ae', category: 'bottle', defectType: 'broken_small', auroc: 0.515, precision: 0.96, recall: 0.13, f1: 0.229, sampleCount: 22 },
  { modelId: 'denoising_ae', category: 'bottle', defectType: 'contamination', auroc: 0.532, precision: 0.97, recall: 0.13, f1: 0.229, sampleCount: 21 },
  { modelId: 'denoising_ae', category: 'capsule', defectType: 'squeeze', auroc: 0.518, precision: 0.96, recall: 0.12, f1: 0.213, sampleCount: 20 },
  { modelId: 'denoising_ae', category: 'capsule', defectType: 'crack', auroc: 0.515, precision: 0.97, recall: 0.12, f1: 0.213, sampleCount: 23 },
  { modelId: 'denoising_ae', category: 'capsule', defectType: 'poke', auroc: 0.492, precision: 0.96, recall: 0.10, f1: 0.181, sampleCount: 21 },
  { modelId: 'denoising_ae', category: 'capsule', defectType: 'scratch', auroc: 0.508, precision: 0.97, recall: 0.11, f1: 0.198, sampleCount: 23 },
  { modelId: 'denoising_ae', category: 'capsule', defectType: 'faulty_imprint', auroc: 0.504, precision: 0.96, recall: 0.12, f1: 0.213, sampleCount: 22 },
  { modelId: 'denoising_ae', category: 'metal_nut', defectType: 'flip', auroc: 0.525, precision: 0.97, recall: 0.13, f1: 0.229, sampleCount: 23 },
  { modelId: 'denoising_ae', category: 'metal_nut', defectType: 'scratch', auroc: 0.507, precision: 0.97, recall: 0.11, f1: 0.198, sampleCount: 23 },
  { modelId: 'denoising_ae', category: 'metal_nut', defectType: 'color', auroc: 0.502, precision: 0.96, recall: 0.11, f1: 0.198, sampleCount: 22 },
  { modelId: 'denoising_ae', category: 'metal_nut', defectType: 'bent', auroc: 0.512, precision: 0.97, recall: 0.12, f1: 0.213, sampleCount: 25 },
];

/**
 * Retrieve defect-level performance results, optionally filtered by category and modelId.
 */
export function getDefectResults(category?: Category, modelId?: ModelId): DefectResult[] {
  let results = defectResults;
  if (category) {
    results = results.filter(r => r.category === category);
  }
  if (modelId) {
    results = results.filter(r => r.modelId === modelId);
  }
  return results;
}
