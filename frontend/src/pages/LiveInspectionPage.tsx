import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

import ImagePanel from '../components/ui/ImagePanel';
import { ToggleGroup, Select } from '../components/ui/Controls';
import { useAppContext } from '../context/AppContext';
import {
  imageArtifacts,
  type ImageArtifact,
} from '../data/artifactRegistry';
import {
  inspectImage,
  checkBackendHealth,
  type LiveInspectionResult,
} from '../api/inspectionApi';
import type { ModelId } from '../types';
import {
  buildCategoryOptions,
  buildDefectOptions,
  formatCategoryLabel,
  formatDefectLabel as formatDefectName,
} from '../utils/artifactFilters';

export default function LiveInspectionPage() {
  const navigate = useNavigate();
  const { selectedModel, setSelectedModel } = useAppContext();

  // Mode: 'demo' (real precomputed artifacts) vs 'upload' (user uploaded image)
  const [inspectionMode, setInspectionMode] = useState<'demo' | 'upload'>('demo');

  // Backend connection status
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);

  useEffect(() => {
    checkBackendHealth().then((res) => setBackendOnline(res.isOnline));
  }, []);

  // ── DEMO MODE STATE ─────────────────────────────────────────
  const [demoCategoryFilter, setDemoCategoryFilter] = useState<string>('all');
  const [demoDefectFilter, setDemoDefectFilter] = useState<string>('all');
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    imageArtifacts[0]?.id || ''
  );

  const demoCategoryOptions = useMemo(
    () => buildCategoryOptions(imageArtifacts, { allLabel: 'All', includeCounts: true }),
    []
  );

  const demoDefectOptions = useMemo(
    () => buildDefectOptions(imageArtifacts, demoCategoryFilter, 'All'),
    [demoCategoryFilter]
  );

  const demoFilteredSamples = useMemo(() => {
    return imageArtifacts.filter((s) => {
      if (demoCategoryFilter !== 'all' && s.category !== demoCategoryFilter) return false;
      if (demoDefectFilter !== 'all' && s.defect !== demoDefectFilter) return false;
      return true;
    });
  }, [demoCategoryFilter, demoDefectFilter]);

  const activeDemoSample: ImageArtifact | undefined = useMemo(() => {
    return (
      demoFilteredSamples.find((s) => s.id === selectedSampleId) ||
      demoFilteredSamples[0]
    );
  }, [selectedSampleId, demoFilteredSamples]);

  const demoSampleOptions = useMemo(() => {
    return demoFilteredSamples.map((s) => ({
      value: s.id,
      label: `${formatCategoryLabel(s.category)} · ${formatDefectName(s.defect)} (${s.id})`,
    }));
  }, [demoFilteredSamples]);

  // ── UPLOAD MODE STATE ───────────────────────────────────────
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [liveResult, setLiveResult] = useState<LiveInspectionResult | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
      setUploadedFile(file);
      setUploadedImageUrl(URL.createObjectURL(file));
      setLiveResult(null);
    }
  };

  const handleRunLiveInspection = useCallback(async () => {
    if (!uploadedFile) return;
    setIsAnalyzing(true);
    try {
      const targetModel =
        selectedModel === 'resnet18_mahalanobis'
          ? 'resnet18'
          : (selectedModel as 'standard_ae' | 'denoising_ae');
      const res = await inspectImage(uploadedFile, targetModel);
      setLiveResult(res);
    } finally {
      setIsAnalyzing(false);
    }
  }, [uploadedFile, selectedModel]);

  // Model ID normalization
  const isResNet = selectedModel === 'resnet18_mahalanobis';
  const isDenoising = selectedModel === 'denoising_ae';

  return (
    <div className="space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
              Industrial Vision Workstation
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
              Live Quality Control Inspection
            </h1>
            <p className="mt-2 text-sm text-[#68706C]">
              Automated surface defect screening comparing spatial reconstruction residuals with feature-space Mahalanobis distance.
            </p>
          </div>

          {/* Backend Status Pill */}
          <div className="border border-[#E1E4E0] bg-white px-3 py-1.5 rounded text-xs font-mono flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                backendOnline ? 'bg-[#3F8F63]' : 'bg-[#C98A2E]'
              }`}
            />
            <span className="text-[#68706C]">
              {backendOnline ? 'FastAPI Backend Online' : 'FastAPI Backend Offline'}
            </span>
          </div>
        </div>

        {/* Workstation Mode Controls (Demo Mode vs User Upload) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-[#E1E4E0]">
          <div className="flex flex-wrap items-center gap-6">
            <ToggleGroup
              label="Workstation Mode"
              value={inspectionMode}
              onChange={(m) => setInspectionMode(m as 'demo' | 'upload')}
              options={[
                { value: 'demo', label: 'Demo Mode (Precomputed Artifacts)' },
                { value: 'upload', label: 'Upload Inspection Image' },
              ]}
            />

            <ToggleGroup
              label="Active Model"
              value={selectedModel}
              onChange={(m) => setSelectedModel(m as ModelId)}
              options={[
                { value: 'resnet18_mahalanobis', label: 'ResNet-18 + Mahalanobis' },
                { value: 'standard_ae', label: 'Standard Autoencoder' },
                { value: 'denoising_ae', label: 'Denoising Autoencoder' },
              ]}
            />
          </div>

          <div className="text-xs font-mono text-[#68706C] self-end pb-1.5">
            {inspectionMode === 'demo' ? (
              <span className="bg-[#F0F5F5] text-[#287C82] px-2 py-1 rounded font-medium">
                Demo Mode · Precomputed experiment artifact
              </span>
            ) : (
              <span className="bg-[#F0F2EE] text-[#202522] px-2 py-1 rounded font-medium">
                User uploaded image mode
              </span>
            )}
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════
          MODE 1: DEMO MODE (Real Precomputed Artifacts)
          ═══════════════════════════════════════════════════════ */}
      {inspectionMode === 'demo' && (
        <section className="space-y-6">
          {/* Specimen Picker Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#E1E4E0] bg-[#F8F9F7] p-4">
            <div className="flex flex-wrap items-center gap-4">
              <ToggleGroup
                label="Category"
                value={demoCategoryFilter}
                onChange={(val) => {
                  setDemoCategoryFilter(val);
                  setDemoDefectFilter('all');
                  const first = imageArtifacts.find(
                    (s) => val === 'all' || s.category === val
                  );
                  setSelectedSampleId(first?.id || '');
                }}
                options={demoCategoryOptions}
              />

              <ToggleGroup
                label="Filter Defect"
                value={demoDefectFilter}
                onChange={(val) => {
                  setDemoDefectFilter(val);
                  const first = imageArtifacts.find(
                    (s) =>
                      (demoCategoryFilter === 'all' || s.category === demoCategoryFilter) &&
                      (val === 'all' || s.defect === val)
                  );
                  setSelectedSampleId(first?.id || '');
                }}
                options={demoDefectOptions}
              />

              <Select
                label="Select MVTec Sample"
                value={activeDemoSample?.id || ''}
                onChange={setSelectedSampleId}
                options={demoSampleOptions}
                className="min-w-[260px]"
              />
            </div>

            <div className="font-mono text-xs text-[#68706C]">
              Artifact ID: <strong className="text-[#202522]">{activeDemoSample?.id || 'None'}</strong>
            </div>
          </div>

          {!activeDemoSample ? (
            <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-8 text-center text-sm text-[#68706C]">
              No artifact available for this category.
            </div>
          ) : (
          <>
          {/* AUTOENCODER DEMO DISPLAY (Requirement 22: Input, Recon, Error Map, Score, Threshold, Decision) */}
          {!isResNet && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#202522]">Input Specimen</span>
                    <span className="font-mono text-[10px] text-[#929893]">256 × 256 RGB</span>
                  </div>
                  <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white p-2">
                    <ImagePanel
                      src={activeDemoSample.originalUrl}
                      alt="Actual MVTec Specimen"
                      provenance="MVTec AD Ground Truth"
                      width="100%"
                      height="100%"
                      showControls={true}
                    />
                  </div>
                </div>

                {/* Reconstruction */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#202522]">
                      {isDenoising ? 'Denoising AE Reconstruction' : 'Standard AE Reconstruction'}
                    </span>
                    <span className="font-mono text-[10px] text-[#929893]">x̂</span>
                  </div>
                  <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white p-2">
                    <ImagePanel
                      src={
                        isDenoising
                          ? activeDemoSample.denoisingAeReconstructionUrl
                          : activeDemoSample.standardAeReconstructionUrl
                      }
                      alt="Actual Model Reconstruction"
                      provenance={isDenoising ? 'Denoising AE Decoder' : 'Standard AE Decoder'}
                      width="100%"
                      height="100%"
                      showControls={true}
                    />
                  </div>
                </div>

                {/* Error Map */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#202522]">Reconstruction Error</span>
                    <span className="font-mono text-[10px] text-[#C9544D] font-semibold">|x − x̂|</span>
                  </div>
                  <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white p-2">
                    <ImagePanel
                      src={
                        isDenoising
                          ? activeDemoSample.denoisingAeErrorMapUrl
                          : activeDemoSample.standardAeErrorMapUrl
                      }
                      alt="Actual Reconstruction Error Map"
                      provenance="Absolute Difference Map"
                      width="100%"
                      height="100%"
                      showControls={true}
                    />
                  </div>
                </div>
              </div>

              {/* Autoencoder Disposition Card */}
              <div className="rounded border border-[#E1E4E0] bg-white p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#929893]">Reconstruction Error</span>
                  <div className="font-mono text-2xl font-bold text-[#202522]">
                    {Math.round(activeDemoSample.score).toLocaleString()}
                  </div>
                  <span className="text-[10px] text-[#68706C]">Peak pixel residual</span>
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#929893]">Calibrated Cutoff (τ)</span>
                  <div className="font-mono text-2xl font-bold text-[#287C82]">
                    {Math.round(activeDemoSample.threshold).toLocaleString()}
                  </div>
                  <span className="text-[10px] text-[#68706C]">97.5th Percentile Baseline</span>
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#929893]">Defect Subtype</span>
                  <div className="font-semibold text-base text-[#202522] capitalize">
                    {activeDemoSample.defect.replace(/_/g, ' ')}
                  </div>
                  <span className="text-[10px] text-[#68706C]">
                    MVTec AD {formatCategoryLabel(activeDemoSample.category)}
                  </span>
                </div>

                <div
                  className={`rounded border p-4 text-center ${
                    activeDemoSample.decision === 'ANOMALY DETECTED'
                      ? 'border-[#C9544D]/30 bg-[#FDF3F2] text-[#C9544D]'
                      : 'border-[#3F8F63]/30 bg-[#F0F6F2] text-[#3F8F63]'
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase block font-semibold">
                    Decision
                  </span>
                  <span className="font-mono text-lg font-bold">
                    {activeDemoSample.decision}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* RESNET-18 DEMO DISPLAY (Requirement 22: Input, 512-D, Mahalanobis Score, Threshold, Decision - NO RECON) */}
          {isResNet && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded border border-[#E1E4E0] bg-white p-6">
              {/* Input Image (5 cols) */}
              <div className="lg:col-span-5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#202522]">Input Specimen</span>
                  <span className="font-mono text-[10px] text-[#929893]">MVTec AD Ground Truth</span>
                </div>
                <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-[#F8F9F7] p-3 flex items-center justify-center">
                  <img
                    src={activeDemoSample.originalUrl}
                    alt={activeDemoSample.id}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="font-mono text-[11px] text-[#929893] truncate">
                  {activeDemoSample.original}
                </div>
              </div>

              {/* ResNet Telemetry (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#287C82] font-semibold tracking-wider">
                    Feature-Space Anomaly Detection
                  </span>
                  <h3 className="text-xl font-semibold text-[#202522] mt-0.5">
                    ResNet-18 ImageNet Bottleneck + Mahalanobis Distance
                  </h3>
                  <p className="text-xs text-[#68706C] mt-1 leading-relaxed">
                    ResNet-18 computes statistical Mahalanobis distance D_M on the 512-dimensional bottleneck representation. No spatial reconstruction image is created or required.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3.5 rounded space-y-1">
                    <span className="font-mono text-[10px] uppercase text-[#929893]">Feature Dimension</span>
                    <div className="font-mono text-2xl font-bold text-[#202522]">512-D</div>
                    <span className="text-[10px] text-[#68706C]">Global Average Pooling</span>
                  </div>

                  <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3.5 rounded space-y-1">
                    <span className="font-mono text-[10px] uppercase text-[#929893]">Mahalanobis Distance</span>
                    <div className="font-mono text-2xl font-bold text-[#202522] font-tabular">
                      {Math.round(activeDemoSample.score).toLocaleString()}
                    </div>
                    <span className="text-[10px] text-[#68706C]">Statistical Outlier Metric</span>
                  </div>

                  <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3.5 rounded space-y-1">
                    <span className="font-mono text-[10px] uppercase text-[#929893]">Calibrated Threshold</span>
                    <div className="font-mono text-2xl font-bold text-[#287C82] font-tabular">
                      {Math.round(activeDemoSample.threshold).toLocaleString()}
                    </div>
                    <span className="text-[10px] text-[#68706C]">97.5% Operating Point</span>
                  </div>
                </div>

                <div
                  className={`rounded border p-4 flex items-center justify-between ${
                    activeDemoSample.decision === 'ANOMALY DETECTED'
                      ? 'border-[#C9544D]/30 bg-[#FDF3F2] text-[#C9544D]'
                      : 'border-[#3F8F63]/30 bg-[#F0F6F2] text-[#3F8F63]'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase font-semibold">
                      Automated Disposition
                    </span>
                    <span className="text-xl font-bold font-mono block">
                      {activeDemoSample.decision}
                    </span>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <div>Defect: <strong>{formatDefectName(activeDemoSample.defect)}</strong></div>
                    <div className="text-[10px] opacity-80">Precomputed Research Artifact</div>
                  </div>
                </div>
              </div>
            </div>
          )}
          </>
          )}
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          MODE 2: USER UPLOAD MODE (Requirement 22 & 23)
          ═══════════════════════════════════════════════════════ */}
      {inspectionMode === 'upload' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: File Upload Dropzone & Display (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded border-2 border-dashed border-[#E1E4E0] bg-[#F8F9F7] p-6 text-center hover:border-[#287C82] transition-colors relative cursor-pointer">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex flex-col items-center justify-center gap-2">
                  <Upload className="h-8 w-8 text-[#287C82]" />
                  <span className="text-sm font-semibold text-[#202522]">
                    Click to browse or drop an inspection frame
                  </span>
                  <span className="text-xs text-[#68706C]">
                    Supports PNG, JPEG, or WEBP (Standard industrial inspection resolution)
                  </span>
                </div>
              </div>

              {/* Requirement 23: Display the EXACT uploaded image */}
              {uploadedImageUrl ? (
                <div className="space-y-2 rounded border border-[#E1E4E0] bg-white p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#202522]">Uploaded Specimen Frame</span>
                    <span className="font-mono text-[10px] bg-[#F0F5F5] text-[#287C82] px-2 py-0.5 rounded font-semibold">
                      User uploaded image
                    </span>
                  </div>
                  <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-[#F8F9F7] overflow-hidden flex items-center justify-center p-2 max-h-[380px]">
                    <img
                      src={uploadedImageUrl}
                      alt="User Uploaded Specimen"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#929893]">
                    <span className="truncate">{uploadedFile?.name}</span>
                    <span>{uploadedFile ? `${Math.round(uploadedFile.size / 1024)} KB` : ''}</span>
                  </div>
                </div>
              ) : (
                <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-8 text-center text-[#929893] text-xs">
                  No image currently loaded. Upload an image above to begin live inspection.
                </div>
              )}
            </div>

            {/* Right: Inspection Controls & Live Disposition (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded border border-[#E1E4E0] bg-white p-6 space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-[#202522]">
                    Inference Configuration
                  </h3>
                  <p className="text-xs text-[#68706C] mt-0.5">
                    Target model: <strong>{selectedModel}</strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRunLiveInspection}
                  disabled={!uploadedFile || isAnalyzing}
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-[#287C82] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#20666B] disabled:opacity-40 transition-colors"
                >
                  {isAnalyzing ? (
                    <span>Executing Model Inference...</span>
                  ) : (
                    <>
                      <span>Run Live Defect Screening</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Requirement 23: Offline state handling without fabricating live scores */}
              {liveResult && !liveResult.isLive && (
                <div className="rounded border border-[#C98A2E]/40 bg-[#FCF8F2] p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-[#C98A2E] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-[#202522]">
                        Live Inference Backend Not Connected
                      </h4>
                      <p className="text-xs text-[#68706C] leading-relaxed">
                        {liveResult.message}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#C98A2E]/20 pt-3 flex items-center justify-between">
                    <span className="text-[11px] text-[#68706C] font-mono">
                      FastAPI server: http://localhost:8000
                    </span>
                    <button
                      type="button"
                      onClick={() => setInspectionMode('demo')}
                      className="text-xs font-semibold text-[#287C82] hover:underline"
                    >
                      Switch to Demo Mode →
                    </button>
                  </div>
                </div>
              )}

              {/* Live Inference Success Output */}
              {liveResult && liveResult.isLive && (
                <div className="space-y-6">
                  {/* Telemetry Card */}
                  <div className="rounded border border-[#E1E4E0] bg-white p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E1E4E0] pb-3">
                      <span className="font-mono text-xs uppercase text-[#287C82] font-semibold">
                        Live Inference Telemetry · {liveResult.modelName}
                      </span>
                      <span className="text-[10px] font-mono text-[#929893]">
                        {liveResult.processingTimeMs} ms · {liveResult.device || 'CPU'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
                      <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded">
                        <span className="text-[#929893] block text-[10px] uppercase">Anomaly Metric</span>
                        <div className="text-xl font-bold text-[#202522]">
                          {typeof liveResult.score === 'number'
                            ? liveResult.score < 1
                              ? liveResult.score.toFixed(4)
                              : Math.round(liveResult.score).toLocaleString()
                            : liveResult.score}
                        </div>
                        <span className="text-[9px] text-[#68706C]">
                          {isResNet ? 'Mahalanobis D_M' : 'L1 Mean Residual'}
                        </span>
                      </div>

                      <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded">
                        <span className="text-[#929893] block text-[10px] uppercase">Threshold (τ)</span>
                        <div className="text-xl font-bold text-[#287C82]">
                          {typeof liveResult.threshold === 'number'
                            ? liveResult.threshold < 1
                              ? liveResult.threshold.toFixed(4)
                              : Math.round(liveResult.threshold).toLocaleString()
                            : liveResult.threshold}
                        </div>
                        <span className="text-[9px] text-[#68706C]">Calibrated Operating Point</span>
                      </div>

                      <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded col-span-2 sm:col-span-1">
                        <span className="text-[#929893] block text-[10px] uppercase">Confidence</span>
                        <div className="text-xl font-bold text-[#202522]">
                          {liveResult.confidence}%
                        </div>
                        <span className="text-[9px] text-[#68706C]">Decision Margin</span>
                      </div>
                    </div>

                    <div
                      className={`rounded border p-4 text-center ${
                        liveResult.decision === 'ANOMALY DETECTED'
                          ? 'border-[#C9544D]/30 bg-[#FDF3F2] text-[#C9544D]'
                          : 'border-[#3F8F63]/30 bg-[#F0F6F2] text-[#3F8F63]'
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase block font-semibold">
                        Automated Live Inspection Disposition
                      </span>
                      <span className="font-mono text-xl font-bold">
                        {liveResult.decision}
                      </span>
                    </div>
                  </div>

                  {/* Generated Visual Artifacts for Autoencoder Models */}
                  {!isResNet && liveResult.reconstructionUrl && liveResult.errorMapUrl && (
                    <div className="rounded border border-[#E1E4E0] bg-white p-6 space-y-4">
                      <div className="flex items-center justify-between border-b border-[#E1E4E0] pb-2">
                        <h4 className="text-sm font-semibold text-[#202522]">
                          Generated Model Reconstruction & Anomaly Heatmap
                        </h4>
                        <span className="font-mono text-[10px] text-[#287C82] bg-[#F0F5F5] px-2 py-0.5 rounded">
                          Live FastApi Output
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Reconstruction */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#202522]">
                              {isDenoising ? 'DAE Reconstruction' : 'Standard AE Reconstruction'}
                            </span>
                            <span className="font-mono text-[10px] text-[#929893]">x̂</span>
                          </div>
                          <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-[#F8F9F7] p-2 flex items-center justify-center">
                            <img
                              src={liveResult.reconstructionUrl}
                              alt="Live Autoencoder Reconstruction"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        </div>

                        {/* Error Map */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#202522]">Residual Error Heatmap</span>
                            <span className="font-mono text-[10px] text-[#C9544D] font-semibold">|x − x̂|</span>
                          </div>
                          <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-[#F8F9F7] p-2 flex items-center justify-center">
                            <img
                              src={liveResult.errorMapUrl}
                              alt="Live Reconstruction Error Map"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ResNet-18 Feature-Space Telemetry Note */}
                  {isResNet && (
                    <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-4 text-xs text-[#68706C] space-y-1">
                      <div className="font-semibold text-[#202522]">
                        Feature-Space Telemetry (Layer 4 Bottleneck)
                      </div>
                      <p>
                        ResNet-18 evaluates anomaly distance directly in the 512-dimensional penultimate activation space against normal training multivariate Gaussian statistics. No spatial reconstruction image is generated.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ─── Bottom Navigation Link ──────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Review formal mathematical formulation and loss specifications
        </span>
        <button
          type="button"
          onClick={() => navigate('/methodology')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Methodology</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
