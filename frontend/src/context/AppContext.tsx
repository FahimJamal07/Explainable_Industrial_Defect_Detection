// ============================================================
// Global Application Context & State Management
// Preserves user selections across navigation & viva demonstration
// ============================================================

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type { Category, ModelId, CaseType, ViewMode } from '../types';
import { DEFECTS_BY_CATEGORY } from '../types';
import { datasetSamples, thresholdResults } from '../data';

export type MetricType = 'imageAuroc' | 'precision' | 'recall' | 'f1';

interface AppContextValue {
  // Category & Defect state
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  selectedDefect: string;
  setSelectedDefect: (defect: string) => void;
  availableDefects: string[];

  // Model selection state
  selectedModel: ModelId;
  setSelectedModel: (model: ModelId) => void;

  // Threshold state (Autoencoder & ResNet)
  aeThreshold: number;
  setAeThreshold: (threshold: number) => void;
  selectedPercentile: number;
  setSelectedPercentile: (percentile: number) => void;
  resnetThreshold: number;
  setResnetThreshold: (threshold: number) => void;

  // Explainability & Case Type state
  selectedCaseType: CaseType | 'all';
  setSelectedCaseType: (caseType: CaseType | 'all') => void;
  selectedExampleId: string | null;
  setSelectedExampleId: (id: string | null) => void;

  // Dataset Explorer state
  selectedDatasetSampleId: string | null;
  setSelectedDatasetSampleId: (id: string | null) => void;
  datasetSplitFilter: 'all' | 'train' | 'test';
  setDatasetSplitFilter: (split: 'all' | 'train' | 'test') => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Comparison & Chart Metric state
  selectedMetric: MetricType;
  setSelectedMetric: (metric: MetricType) => void;

  // Reset to calibrated defaults
  resetSelections: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // 1. Category state (defaults to 'bottle' for peak AUROC demo)
  const [selectedCategory, setSelectedCategoryState] = useState<Category>('bottle');

  // 2. Defect state (defaults to 'broken_large')
  const [selectedDefect, setSelectedDefectState] = useState<string>('broken_large');

  // 3. Model selection (defaults to best model 'resnet18_mahalanobis')
  const [selectedModel, setSelectedModel] = useState<ModelId>('resnet18_mahalanobis');

  // 4. Threshold states
  const [aeThreshold, setAeThreshold] = useState<number>(0.55);
  const [selectedPercentile, setSelectedPercentileState] = useState<number>(97.5);
  const [resnetThreshold, setResnetThreshold] = useState<number>(0.421);

  // 5. Case study selection for XAI
  const [selectedCaseType, setSelectedCaseType] = useState<CaseType | 'all'>('all');
  const [selectedExampleId, setSelectedExampleId] = useState<string | null>(
    'tp_resnet_bottle_broken_large_1'
  );

  // 6. Dataset Explorer state
  const [selectedDatasetSampleId, setSelectedDatasetSampleId] = useState<string | null>(
    'bottle_test_broken_large_3'
  );
  const [datasetSplitFilter, setDatasetSplitFilter] = useState<'all' | 'train' | 'test'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('original');

  // 7. Metric selection for comparison
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('imageAuroc');

  // Available defects for current category
  const availableDefects = useMemo(() => {
    return DEFECTS_BY_CATEGORY[selectedCategory] || [];
  }, [selectedCategory]);

  // Coordinated category update (Requirement 1: Changing category updates defect & sample)
  const setSelectedCategory = useCallback((category: Category) => {
    setSelectedCategoryState(category);

    const newDefects = DEFECTS_BY_CATEGORY[category] || [];
    // Pick the first anomalous defect or 'good'
    const defaultDefect = newDefects.find(d => d !== 'good') || newDefects[0] || 'good';
    setSelectedDefectState(defaultDefect);

    // Pick first matching sample from dataset
    const matchingSample = datasetSamples.find(
      s => s.category === category && s.defectType === defaultDefect
    ) || datasetSamples.find(s => s.category === category);

    if (matchingSample) {
      setSelectedDatasetSampleId(matchingSample.id);
    }
  }, []);

  // Coordinated defect update (Requirement 2: Changing defect updates dataset image)
  const setSelectedDefect = useCallback((defect: string) => {
    setSelectedDefectState(defect);

    // Find first sample for category and defect
    const matching = datasetSamples.find(
      s => s.category === selectedCategory && (defect === 'all' || s.defectType === defect)
    );
    if (matching) {
      setSelectedDatasetSampleId(matching.id);
    }
  }, [selectedCategory]);

  // Coordinated percentile threshold update
  const setSelectedPercentile = useCallback((percentile: number) => {
    setSelectedPercentileState(percentile);
    const matched = thresholdResults.find(t => t.percentile === percentile);
    if (matched) {
      setResnetThreshold(matched.threshold);
    }
  }, []);

  // Reset helper
  const resetSelections = useCallback(() => {
    setSelectedCategoryState('bottle');
    setSelectedDefectState('broken_large');
    setSelectedModel('resnet18_mahalanobis');
    setAeThreshold(0.55);
    setSelectedPercentileState(97.5);
    setResnetThreshold(0.421);
    setSelectedCaseType('all');
    setSelectedExampleId('tp_resnet_bottle_broken_large_1');
    setSelectedDatasetSampleId('bottle_test_broken_large_3');
    setDatasetSplitFilter('all');
    setViewMode('original');
    setSelectedMetric('imageAuroc');
  }, []);

  const value = useMemo(
    () => ({
      selectedCategory,
      setSelectedCategory,
      selectedDefect,
      setSelectedDefect,
      availableDefects,
      selectedModel,
      setSelectedModel,
      aeThreshold,
      setAeThreshold,
      selectedPercentile,
      setSelectedPercentile,
      resnetThreshold,
      setResnetThreshold,
      selectedCaseType,
      setSelectedCaseType,
      selectedExampleId,
      setSelectedExampleId,
      selectedDatasetSampleId,
      setSelectedDatasetSampleId,
      datasetSplitFilter,
      setDatasetSplitFilter,
      viewMode,
      setViewMode,
      selectedMetric,
      setSelectedMetric,
      resetSelections,
    }),
    [
      selectedCategory,
      setSelectedCategory,
      selectedDefect,
      setSelectedDefect,
      availableDefects,
      selectedModel,
      aeThreshold,
      selectedPercentile,
      setSelectedPercentile,
      resnetThreshold,
      selectedCaseType,
      selectedExampleId,
      selectedDatasetSampleId,
      datasetSplitFilter,
      viewMode,
      selectedMetric,
      resetSelections,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
