// ============================================================
// Project Overview & Final Evaluation Metadata
// Source of Truth: D:\DLCV\frontend\public\assets\web_artifacts\metrics\
// ============================================================

import type { ProjectSummary } from '../types';

export const projectSummary: ProjectSummary = {
  title: 'Explainable Industrial Defect Detection',
  subtitle: 'Deep Learning-Based Anomaly Detection on MVTec AD',
  course: 'Deep Learning and Computer Vision',
  dataset: 'MVTec AD (Anomaly Detection Dataset)',
  categories: ['bottle', 'capsule', 'metal_nut'],
  models: ['standard_ae', 'denoising_ae', 'resnet18_mahalanobis'],
  keyFinding:
    'Pretrained feature representations substantially outperform reconstruction-based anomaly scoring for image-level defect discrimination in the evaluated MVTec AD categories.',
  bestModelId: 'resnet18_mahalanobis',
  bestImageAuroc: 0.8352,
  totalSamples: 1047,
  metricsOverview: {
    standardAeAuroc: 0.5163,
    standardAeF1: 0.2557,
    denoisingAeAuroc: 0.5150,
    denoisingAeF1: 0.2148,
    resnetAuroc: 0.8352,
    resnetAveragePrecision: 0.9540,
    resnetPrecision: 0.9563,
    resnetRecall: 0.5774,
    resnetF1: 0.7200,
    resnetSpecificity: 0.8923,
  },
  categoryAuroc: {
    bottle: 0.9960,
    capsule: 0.8508,
    metal_nut: 0.9140,
  },
  defectAurocHighlights: [
    { category: 'bottle', defectType: 'broken_large', auroc: 1.0 },
    { category: 'bottle', defectType: 'broken_small', auroc: 0.9977 },
    { category: 'bottle', defectType: 'contamination', auroc: 0.9905 },
    { category: 'capsule', defectType: 'squeeze', auroc: 0.9804 },
    { category: 'capsule', defectType: 'crack', auroc: 0.8696 },
    { category: 'capsule', defectType: 'poke', auroc: 0.8489 },
    { category: 'capsule', defectType: 'scratch', auroc: 0.8110 },
    { category: 'capsule', defectType: 'faulty_imprint', auroc: 0.7569 },
    { category: 'metal_nut', defectType: 'flip', auroc: 1.0 },
    { category: 'metal_nut', defectType: 'scratch', auroc: 0.9526 },
    { category: 'metal_nut', defectType: 'color', auroc: 0.8595 },
    { category: 'metal_nut', defectType: 'bent', auroc: 0.8473 },
  ],
};

/**
 * Retrieve high-level project summary and verified experimental findings.
 */
export function getProjectSummary(): ProjectSummary {
  return projectSummary;
}
