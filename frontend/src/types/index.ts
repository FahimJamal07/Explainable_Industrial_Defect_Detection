// ============================================================
// Core Type Definitions for Explainable Industrial Defect Detection
// ============================================================

/** Supported product categories from MVTec AD */
export type Category = 'bottle' | 'capsule' | 'metal_nut';

/** Detection model identifiers */
export type ModelId = 'standard_ae' | 'denoising_ae' | 'resnet18_mahalanobis';

/** Human-readable model names */
export const MODEL_NAMES: Record<ModelId, string> = {
  standard_ae: 'Standard Autoencoder',
  denoising_ae: 'Denoising Autoencoder',
  resnet18_mahalanobis: 'ResNet-18 + Mahalanobis',
};

/** Human-readable category names */
export const CATEGORY_NAMES: Record<Category, string> = {
  bottle: 'Bottle',
  capsule: 'Capsule',
  metal_nut: 'Metal Nut',
};

/** Defect types per category */
export type BottleDefect = 'good' | 'broken_large' | 'broken_small' | 'contamination';
export type CapsuleDefect = 'good' | 'crack' | 'faulty_imprint' | 'poke' | 'scratch' | 'squeeze';
export type MetalNutDefect = 'good' | 'bent' | 'color' | 'flip' | 'scratch';

export type DefectType = BottleDefect | CapsuleDefect | MetalNutDefect;

export const DEFECTS_BY_CATEGORY: Record<Category, string[]> = {
  bottle: ['good', 'broken_large', 'broken_small', 'contamination'],
  capsule: ['good', 'crack', 'faulty_imprint', 'poke', 'scratch', 'squeeze'],
  metal_nut: ['good', 'bent', 'color', 'flip', 'scratch'],
};

/** Dataset split */
export type Split = 'train' | 'test';

/** Image view mode */
export type ViewMode = 'original' | 'ground_truth' | 'overlay';

/** Confusion matrix case type */
export type CaseType = 'true_positive' | 'false_positive' | 'false_negative' | 'true_negative';

export const CASE_TYPE_LABELS: Record<CaseType, string> = {
  true_positive: 'True Positive',
  false_positive: 'False Positive',
  false_negative: 'False Negative',
  true_negative: 'True Negative',
};

// ============================================================
// Data Interfaces
// ============================================================

/** Dataset sample metadata */
export interface DatasetSample {
  id: string;
  category: Category;
  defectType: string;
  split: Split;
  imagePath: string;
  maskPath: string | null;
  width: number;
  height: number;
  isAnomaly: boolean;
}

/** Overall model performance result */
export interface ModelResult {
  modelId: ModelId;
  imageAuroc: number;
  precision: number;
  recall: number;
  f1: number;
  averagePrecision?: number;
  specificity?: number;
  pixelAuroc: number | null;
  pixelIou: number | null;
  pixelDice: number | null;
}

/** Per-category result for a model */
export interface CategoryResult {
  modelId: ModelId;
  category: Category;
  imageAuroc: number;
  precision: number;
  recall: number;
  f1: number;
  averagePrecision?: number;
  pixelAuroc: number | null;
  normalTestCount?: number;
  anomalyTestCount?: number;
}

/** Per-defect result */
export interface DefectResult {
  modelId: ModelId;
  category: Category;
  defectType: string;
  auroc: number;
  precision: number;
  recall: number;
  f1: number;
  sampleCount: number;
}

/** Threshold analysis result */
export interface ThresholdResult {
  threshold: number;
  percentile: number;
  precision: number;
  recall: number;
  f1: number;
  specificity: number;
  tp: number;
  fp: number;
  tn: number;
  fn: number;
}

/** Image registry item mapping */
export interface ImageRegistryEntry {
  id: string;
  category: Category;
  defect: string;
  split: Split;
  isAnomaly: boolean;
  filepath: string;
  originalUrl: string;
  reconstructionUrl: string;
  heatmapUrl: string;
  maskUrl: string | null;
  anomalyScore?: number;
  threshold?: number;
  prediction?: 'normal' | 'anomaly';
  groundTruth?: 'normal' | 'anomaly';
  errorType?: string;
  description?: string;
}

/** Comprehensive qualitative inspection entry */
export interface QualitativeImageEntry {
  id: string;
  category: Category;
  defect: string;
  modelId: ModelId;
  caseType: CaseType;
  label: 'True Positive' | 'False Positive' | 'False Negative' | 'True Negative';
  errorType: 'Correct Detection (TP)' | 'False Alarm (FP)' | 'Missed Anomaly (FN)' | 'Correct Rejection (TN)';
  anomalyScore: number;
  threshold: number;
  prediction: 'normal' | 'anomaly';
  groundTruth: 'normal' | 'anomaly';
  originalUrl: string;
  reconstructionUrl: string;
  heatmapUrl: string;
  maskUrl: string | null;
  explanation: string;
  confidence: number;
}

/** Qualitative example for explainability */
export interface QualitativeExample {
  id: string;
  category: Category;
  defectType: string;
  modelId: ModelId;
  caseType: CaseType;
  imagePath: string;
  reconstructionPath?: string;
  heatmapPath?: string;
  groundTruthPath?: string | null;
  anomalyScore: number;
  threshold: number;
  predictedLabel: 'normal' | 'anomaly';
  actualLabel: 'normal' | 'anomaly';
  explanation: string;
}

/** Feature embedding and distance score representation */
export interface FeatureScore {
  id: string;
  category: Category;
  defectType: string;
  isAnomaly: boolean;
  embeddingDimension: number;
  mahalanobisDistance: number;
  anomalyScore: number;
  threshold: number;
  prediction: 'normal' | 'anomaly';
  percentileRank: number;
}

/** High-level project summary and experimental conclusions */
export interface ProjectSummary {
  title: string;
  subtitle: string;
  course: string;
  dataset: string;
  categories: Category[];
  models: ModelId[];
  keyFinding: string;
  bestModelId: ModelId;
  bestImageAuroc: number;
  totalSamples: number;
  metricsOverview: {
    standardAeAuroc: number;
    standardAeF1: number;
    denoisingAeAuroc: number;
    denoisingAeF1: number;
    resnetAuroc: number;
    resnetAveragePrecision: number;
    resnetPrecision: number;
    resnetRecall: number;
    resnetF1: number;
    resnetSpecificity: number;
  };
  categoryAuroc: Record<Category, number>;
  defectAurocHighlights: {
    category: Category;
    defectType: string;
    auroc: number;
  }[];
}

/** ROC curve data point */
export interface RocPoint {
  fpr: number;
  tpr: number;
  threshold: number;
}

/** Precision-Recall curve data point */
export interface PrPoint {
  recall: number;
  precision: number;
  threshold: number;
}

/** Score distribution data */
export interface ScoreDistribution {
  bin: number;
  normalCount: number;
  anomalyCount: number;
}

/** Reconstruction result for autoencoder lab */
export interface ReconstructionResult {
  sampleId: string;
  modelId: 'standard_ae' | 'denoising_ae';
  inputPath: string;
  reconstructionPath: string;
  errorMapPath: string;
  heatmapPath: string;
  groundTruthPath: string | null;
  anomalyScore: number;
  threshold: number;
  isAnomaly: boolean;
  pixelErrors: number[];
}

/** Live inspection result */
export interface InspectionResult {
  modelId: ModelId;
  prediction: 'normal' | 'anomaly';
  anomalyScore: number;
  threshold: number;
  confidence: number;
  reconstructionPath?: string;
  heatmapPath?: string;
  processingTimeMs: number;
}

/** Feature embedding point for visualization */
export interface EmbeddingPoint {
  x: number;
  y: number;
  label: 'normal' | 'anomaly';
  category: Category;
  score: number;
}

/** Methodology section */
export interface MethodologySection {
  id: string;
  title: string;
  content: string;
  equations?: string[];
  diagramType?: 'pipeline' | 'architecture' | 'formula';
}

/** Navigation item */
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}
