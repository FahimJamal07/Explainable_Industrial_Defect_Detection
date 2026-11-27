import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';

import ImagePanel from '../components/ui/ImagePanel';
import { Select, ToggleGroup } from '../components/ui/Controls';
import { useAppContext } from '../context/AppContext';
import { imageArtifacts, modelResultsArtifacts, type ImageArtifact } from '../data/artifactRegistry';
import { type ModelId } from '../types';
import {
  buildCategoryOptions,
  buildDefectOptions,
  formatCategoryLabel,
  formatDefectLabel,
} from '../utils/artifactFilters';

export default function AutoencoderLabPage() {
  const navigate = useNavigate();
  const { selectedModel, setSelectedModel } = useAppContext();

  const isDenoising = selectedModel === 'denoising_ae';

  // Category & defect filters derived dynamically from artifact metadata
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [defectFilter, setDefectFilter] = useState<string>('all');

  const categoryOptions = useMemo(
    () => buildCategoryOptions(imageArtifacts, { allLabel: 'All', includeCounts: true }),
    []
  );

  const defectOptions = useMemo(
    () => buildDefectOptions(imageArtifacts, categoryFilter, 'All'),
    [categoryFilter]
  );

  const filteredSamples = useMemo(() => {
    return imageArtifacts.filter((s) => {
      if (categoryFilter !== 'all' && s.category !== categoryFilter) return false;
      if (defectFilter !== 'all' && s.defect !== defectFilter) return false;
      return true;
    });
  }, [categoryFilter, defectFilter]);

  // State for active specimen selection
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    imageArtifacts[0]?.id || ''
  );

  const activeSample: ImageArtifact | undefined = useMemo(() => {
    return (
      filteredSamples.find((s) => s.id === selectedSampleId) ||
      filteredSamples[0]
    );
  }, [selectedSampleId, filteredSamples]);

  const filteredSampleOptions = useMemo(() => {
    return filteredSamples.map((s) => ({
      value: s.id,
      label: `${formatCategoryLabel(s.category)} · ${formatDefectLabel(s.defect)} (${s.id})`,
    }));
  }, [filteredSamples]);

  // Real model performance metrics from metrics/model_results.json
  const activeMetrics = useMemo(() => {
    const targetModelName = isDenoising ? 'Denoising AE' : 'Standard AE';
    return (
      modelResultsArtifacts.find((m) => m.model === targetModelName) || {
        model: targetModelName,
        imageAuroc: isDenoising ? 0.5150 : 0.5163,
        precision: isDenoising ? 0.9697 : 0.9750,
        recall: isDenoising ? 0.1208 : 0.1472,
        f1: isDenoising ? 0.2148 : 0.2557,
        pixelAuroc: isDenoising ? 0.6639 : 0.6812,
        pixelIou: isDenoising ? 0.0184 : 0.0175,
        pixelDice: isDenoising ? 0.0328 : 0.0309,
      }
    );
  }, [isDenoising]);

  const activeReconstructionUrl = activeSample
    ? isDenoising
      ? activeSample.denoisingAeReconstructionUrl
      : activeSample.standardAeReconstructionUrl
    : '';

  const activeErrorMapUrl = activeSample
    ? isDenoising
      ? activeSample.denoisingAeErrorMapUrl
      : activeSample.standardAeErrorMapUrl
    : '';

  return (
    <div className="space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Spatial Pixel Reconstruction Lab
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
          {isDenoising ? 'Denoising Autoencoder' : 'Standard Autoencoder'}
        </h1>
        <p className="mt-2 text-sm text-[#68706C]">
          Unsupervised reconstruction-based anomaly detection using trained convolutional encoder-decoder models.
        </p>

        {/* Quiet inline controls */}
        <div className="mt-6 flex flex-wrap items-center gap-6 pt-4 border-t border-[#E1E4E0]">
          <ToggleGroup
            label="Architecture"
            value={isDenoising ? 'denoising_ae' : 'standard_ae'}
            onChange={(val) => setSelectedModel(val as ModelId)}
            options={[
              { value: 'standard_ae', label: 'Standard Autoencoder' },
              { value: 'denoising_ae', label: 'Denoising Autoencoder (σ = 0.10)' },
            ]}
          />

          <ToggleGroup
            label="Category"
            value={categoryFilter}
            onChange={(val) => {
              setCategoryFilter(val);
              setDefectFilter('all');
              const firstMatch = imageArtifacts.find(
                (s) => val === 'all' || s.category === val
              );
              setSelectedSampleId(firstMatch?.id || '');
            }}
            options={categoryOptions}
          />

          <ToggleGroup
            label="Defect Subtype"
            value={defectFilter}
            onChange={(val) => {
              setDefectFilter(val);
              const firstMatch = imageArtifacts.find(
                (s) =>
                  (categoryFilter === 'all' || s.category === categoryFilter) &&
                  (val === 'all' || s.defect === val)
              );
              setSelectedSampleId(firstMatch?.id || '');
            }}
            options={defectOptions}
          />

          <Select
            label="Select Specimen Artifact"
            value={activeSample?.id || ''}
            onChange={setSelectedSampleId}
            options={filteredSampleOptions}
            className="min-w-[260px]"
          />

          <div className="text-xs font-mono text-[#68706C] sm:ml-auto self-end pb-1.5">
            Specimen ID: <span className="text-[#202522] font-semibold">{activeSample?.id || 'None'}</span>
          </div>
        </div>
      </header>

      {/* ─── Primary 3-Panel Inspection Workspace ────────────── */}
      {!activeSample ? (
        <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-8 text-center text-sm text-[#68706C]">
          No artifact available for this category.
        </div>
      ) : (
      <section className="space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Model Reconstruction &amp; Residual Workspace
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Visual inspection comparing actual input image, model-generated reconstruction, and calculated pixel error map.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Panel 1: Real MVTec Original */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#202522]">Real MVTec AD Input</span>
              <span className="font-mono text-[10px] text-[#929893]">256 × 256 RGB</span>
            </div>
            <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white overflow-hidden p-2">
              <ImagePanel
                src={activeSample.originalUrl}
                alt="Actual MVTec AD Original"
                provenance="MVTec AD Ground Truth"
                width="100%"
                height="100%"
                showControls={true}
              />
            </div>
            <p className="text-[11px] text-[#68706C] font-mono truncate">
              {activeSample.original}
            </p>
          </div>

          {/* Panel 2: Model Generated Reconstruction */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#202522]">
                {isDenoising ? 'Denoising AE Reconstruction' : 'Standard AE Reconstruction'}
              </span>
              <span className="font-mono text-[10px] text-[#929893]">Decoder Output (x̂)</span>
            </div>
            <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white overflow-hidden p-2">
              <ImagePanel
                src={activeReconstructionUrl}
                alt="Actual Model Reconstruction"
                provenance={isDenoising ? 'Denoising Autoencoder' : 'Standard Autoencoder'}
                width="100%"
                height="100%"
                showControls={true}
              />
            </div>
            <p className="text-[11px] text-[#68706C] font-mono truncate">
              {isDenoising ? activeSample.denoising_ae.reconstruction : activeSample.standard_ae.reconstruction}
            </p>
          </div>

          {/* Panel 3: Reconstruction Error Map */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#202522]">Reconstruction Error</span>
              <span className="font-mono text-[10px] text-[#C9544D] font-semibold">|x − x̂|</span>
            </div>
            <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white overflow-hidden p-2">
              <ImagePanel
                src={activeErrorMapUrl}
                alt="Actual Reconstruction Error Map"
                provenance="Absolute Residual Difference"
                width="100%"
                height="100%"
                showControls={true}
              />
            </div>
            <p className="text-[11px] text-[#68706C] font-mono truncate">
              {isDenoising ? activeSample.denoising_ae.error_map : activeSample.standard_ae.error_map}
            </p>
          </div>
        </div>

        {/* Requirement 15: Error Map Clarification Notice */}
        <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-4 flex items-start gap-3">
          <Info className="h-4 w-4 text-[#287C82] shrink-0 mt-0.5" />
          <div className="text-xs text-[#68706C] leading-relaxed">
            <strong className="text-[#202522]">Reconstruction Error Interpretation: </strong>
            Higher reconstruction error indicates regions where the model reconstruction differs more strongly from the input.
            This represents absolute pixel residual difference <code>|x − x̂|</code>, not ground-truth segmentation.
            High-frequency natural edges and specular reflections frequently produce high residual noise even on nominal specimens.
          </div>
        </div>
      </section>
      )}

      {/* ─── Real Exported Performance Metrics ───────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Experimental Performance Benchmark ({activeMetrics.model})
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Verified evaluation metrics exported from the final experiment runs on MVTec AD.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="border border-[#E1E4E0] bg-white p-4 rounded space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#929893]">Image AUROC</span>
            <div className="font-mono text-2xl font-semibold text-[#202522]">
              {activeMetrics.imageAuroc.toFixed(4)}
            </div>
            <span className="text-[11px] text-[#68706C]">Near random classification</span>
          </div>

          <div className="border border-[#E1E4E0] bg-white p-4 rounded space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#929893]">Precision</span>
            <div className="font-mono text-2xl font-semibold text-[#202522]">
              {activeMetrics.precision.toFixed(4)}
            </div>
            <span className="text-[11px] text-[#68706C]">High specificity on flagged cases</span>
          </div>

          <div className="border border-[#E1E4E0] bg-white p-4 rounded space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#929893]">Recall (Sensitivity)</span>
            <div className="font-mono text-2xl font-semibold text-[#202522]">
              {activeMetrics.recall.toFixed(4)}
            </div>
            <span className="text-[11px] text-[#C9544D]">High false negative rate</span>
          </div>

          <div className="border border-[#E1E4E0] bg-white p-4 rounded space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#929893]">Pixel AUROC</span>
            <div className="font-mono text-2xl font-semibold text-[#202522]">
              {activeMetrics.pixelAuroc?.toFixed(4) ?? 'N/A'}
            </div>
            <span className="text-[11px] text-[#68706C]">Pixel localization quality</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 font-mono text-xs">
          <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded flex justify-between">
            <span className="text-[#68706C]">F1 Score:</span>
            <span className="font-semibold text-[#202522]">{activeMetrics.f1.toFixed(4)}</span>
          </div>
          <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded flex justify-between">
            <span className="text-[#68706C]">Pixel IoU:</span>
            <span className="font-semibold text-[#202522]">{activeMetrics.pixelIou?.toFixed(4) ?? 'N/A'}</span>
          </div>
          <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded flex justify-between">
            <span className="text-[#68706C]">Pixel Dice:</span>
            <span className="font-semibold text-[#202522]">{activeMetrics.pixelDice?.toFixed(4) ?? 'N/A'}</span>
          </div>
        </div>
      </section>

      {/* ─── Bottom Navigation Link ──────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Compare with ResNet-18 feature-space anomaly detection
        </span>
        <button
          type="button"
          onClick={() => navigate('/resnet')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>ResNet Feature Lab</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
