// ============================================================
// Centralized Experimental Data Aggregator & Facade
// Re-exports modular data files with verified Colab evaluation results
// ============================================================

import type { Category, ModelId } from '../types';
import { categoryResults, getCategoryResults } from './categories';
import { defectResults, getDefectResults } from './defects';
import { getModelResult, getModelResults, modelResults } from './models';
import { getProjectSummary, projectSummary } from './project';
import {
  datasetSamples,
  featureScores,
  getFeatureScores,
  getQualitativeExamples,
  getSamples,
  qualitativeExamples,
  reconstructionResults,
} from './qualitative';
import {
  getThresholdByPercentile,
  getThresholdResults,
  prCurveData,
  rocCurveData,
  scoreDistributions,
  thresholdResults,
} from './thresholds';

// Export all raw datasets
export {
  categoryResults,
  datasetSamples,
  defectResults,
  featureScores,
  modelResults,
  prCurveData,
  projectSummary,
  qualitativeExamples,
  reconstructionResults,
  rocCurveData,
  scoreDistributions,
  thresholdResults,
};

// Export all data access helper functions
export {
  getCategoryResults,
  getDefectResults,
  getFeatureScores,
  getModelResult,
  getModelResults,
  getProjectSummary,
  getQualitativeExamples,
  getSamples,
  getThresholdByPercentile,
  getThresholdResults,
};

/**
 * Retrieve a specific model-category combination result.
 */
export function getModelCategoryResult(modelId: ModelId, category: Category) {
  return categoryResults.find(r => r.modelId === modelId && r.category === category);
}
