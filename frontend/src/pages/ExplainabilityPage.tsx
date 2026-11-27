import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import ImagePanel from '../components/ui/ImagePanel';
import { ToggleGroup } from '../components/ui/Controls';
import {
  qualitativeExamples,
  type QualitativeExample,
} from '../data/artifactRegistry';
import {
  buildCategoryOptions,
  buildDefectOptions,
} from '../utils/artifactFilters';

export default function ExplainabilityPage() {
  const navigate = useNavigate();

  const [activeModel, setActiveModel] = useState<'autoencoder' | 'resnet'>('autoencoder');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [caseFilter, setCaseFilter] = useState<string>('all');
  const [defectFilter, setDefectFilter] = useState<string>('all');
  const [activeView, setActiveView] = useState<'original' | 'reconstruction' | 'error'>('original');

  const categoryOptions = useMemo(
    () => buildCategoryOptions(qualitativeExamples, { allLabel: 'All', includeCounts: true }),
    []
  );

  const defectOptions = useMemo(
    () => buildDefectOptions(qualitativeExamples, categoryFilter, 'All'),
    [categoryFilter]
  );

  const filtered = useMemo(() => {
    return qualitativeExamples.filter((e) => {
      if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
      if (caseFilter !== 'all' && e.caseType !== caseFilter) return false;
      if (defectFilter !== 'all' && e.defect !== defectFilter) return false;
      return true;
    });
  }, [categoryFilter, caseFilter, defectFilter]);

  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    qualitativeExamples[0]?.id || ''
  );

  const selectedExample: QualitativeExample | undefined = useMemo(() => {
    return (
      filtered.find((e) => e.id === selectedExampleId) ||
      filtered[0]
    );
  }, [selectedExampleId, filtered]);

  const selectedIndex = useMemo(
    () => (selectedExample ? filtered.findIndex((e) => e.id === selectedExample.id) : -1),
    [selectedExample, filtered]
  );

  const handlePrev = () => {
    if (selectedIndex > 0) setSelectedExampleId(filtered[selectedIndex - 1].id);
  };

  const handleNext = () => {
    if (selectedIndex < filtered.length - 1) setSelectedExampleId(filtered[selectedIndex + 1].id);
  };

  const isAnomalous = selectedExample ? selectedExample.score >= selectedExample.threshold : false;

  return (
    <div className="space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Diagnostic Evidence &amp; Model Rationale
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
          Explainability &amp; Case Diagnosis
        </h1>
        <p className="mt-2 text-sm text-[#68706C]">
          Answers <em>"Why did the model consider this sample anomalous?"</em> through verified qualitative artifacts and feature distances.
        </p>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-6 pt-4 border-t border-[#E1E4E0]">
          <ToggleGroup
            label="Diagnostic Perspective"
            value={activeModel}
            onChange={(m) => setActiveModel(m as 'autoencoder' | 'resnet')}
            options={[
              { value: 'autoencoder', label: 'Autoencoder (Spatial Error Map)' },
              { value: 'resnet', label: 'ResNet-18 (512-D Feature Space)' },
            ]}
          />

          <ToggleGroup
            label="Category"
            value={categoryFilter}
            onChange={(val) => {
              setCategoryFilter(val);
              setDefectFilter('all');
            }}
            options={categoryOptions}
          />

          <ToggleGroup
            label="Case Disposition"
            value={caseFilter}
            onChange={setCaseFilter}
            options={[
              { value: 'all', label: 'All Cases' },
              { value: 'true_positive', label: 'True Positive (Detected)' },
              { value: 'false_negative', label: 'False Negative (Subtle Flaws)' },
            ]}
          />

          <ToggleGroup
            label="Defect Subtype"
            value={defectFilter}
            onChange={setDefectFilter}
            options={defectOptions}
          />

          <div className="text-xs font-mono text-[#68706C] sm:ml-auto self-end pb-1.5">
            {filtered.length > 0 ? `Case ${selectedIndex + 1} of ${filtered.length}` : '0 cases'}
          </div>
        </div>
      </header>

      {/* ─── Main Explainability Layout (Requirement 17) ────── */}
      {!selectedExample ? (
        <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-8 text-center text-sm text-[#68706C]">
          No artifact available for this category and filter combination.
        </div>
      ) : (
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Image Inspection Channel (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-[#202522] capitalize">
                Specimen: {selectedExample.id} ({selectedExample.defect.replace(/_/g, ' ')})
              </span>
              <div className="font-mono text-[10px] text-[#929893]">
                Actual MVTec AD research artifact
              </div>
            </div>

            {/* View switcher for Autoencoder */}
            {activeModel === 'autoencoder' ? (
              <div className="inline-flex rounded border border-[#E1E4E0] bg-[#F8F9F7] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveView('original')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    activeView === 'original'
                      ? 'bg-white font-semibold text-[#202522] shadow-xs'
                      : 'text-[#68706C]'
                  }`}
                >
                  Original Input
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('reconstruction')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    activeView === 'reconstruction'
                      ? 'bg-white font-semibold text-[#202522] shadow-xs'
                      : 'text-[#68706C]'
                  }`}
                >
                  Reconstruction (x̂)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('error')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    activeView === 'error'
                      ? 'bg-white font-semibold text-[#202522] shadow-xs'
                      : 'text-[#68706C]'
                  }`}
                >
                  Error Map (|x − x̂|)
                </button>
              </div>
            ) : (
              <span className="font-mono text-[10px] bg-[#F0F5F5] text-[#287C82] px-2 py-0.5 rounded font-semibold">
                Feature Space (No Reconstruction)
              </span>
            )}
          </div>

          {/* Active Image Panel */}
          <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white overflow-hidden max-h-[460px] p-2 flex items-center justify-center">
            {activeModel === 'autoencoder' ? (
              <ImagePanel
                src={
                  activeView === 'original'
                    ? selectedExample.originalUrl
                    : activeView === 'reconstruction'
                    ? selectedExample.standardAutoencoder.reconstructionUrl
                    : selectedExample.standardAutoencoder.errorMapUrl
                }
                alt={selectedExample.id}
                provenance={
                  activeView === 'original'
                    ? 'MVTec AD Original'
                    : activeView === 'reconstruction'
                    ? 'Standard AE Decoder'
                    : 'Pixel Difference |x − x̂|'
                }
                width="100%"
                height="100%"
                showControls={true}
              />
            ) : (
              <ImagePanel
                src={selectedExample.originalUrl}
                alt={selectedExample.id}
                provenance="MVTec AD Ground Truth"
                width="100%"
                height="100%"
                showControls={true}
              />
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-[#929893] font-mono">
            <span>Browser Path: {selectedExample.originalUrl}</span>
            <span>256 × 256 RGB</span>
          </div>
        </div>

        {/* Right: Diagnosis & Telemetry (5 cols) */}
        <div className="lg:col-span-5 border-l border-[#E1E4E0] lg:pl-8 space-y-6">
          {/* Navigation Controls */}
          <div className="flex items-center justify-between pb-3 border-b border-[#E1E4E0]">
            <span className="text-[11px] font-mono text-[#929893] uppercase">
              Inspection Diagnosis
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                disabled={selectedIndex <= 0}
                className="p-1 rounded text-[#68706C] hover:text-[#202522] disabled:opacity-30"
                title="Previous Case"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={selectedIndex >= filtered.length - 1}
                className="p-1 rounded text-[#68706C] hover:text-[#202522] disabled:opacity-30"
                title="Next Case"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Model Rationale / Why did model flag this? */}
          <div className="space-y-3">
            <span className="font-mono text-[10px] uppercase text-[#287C82] tracking-wider font-semibold">
              Diagnostic Explanation
            </span>
            <h3 className="text-base font-semibold text-[#202522]">
              {selectedExample.label}
            </h3>
            <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-4 text-xs text-[#202522] leading-relaxed">
              {selectedExample.explanation}
            </div>
          </div>

          {/* Telemetry Display */}
          <div className="space-y-4 border-t border-[#E1E4E0] pt-4 font-mono text-xs">
            {activeModel === 'resnet' && (
              <div className="flex items-center justify-between">
                <span className="text-[#68706C]">Feature Dimension:</span>
                <span className="font-semibold text-[#202522]">512-D Embedding</span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-[#68706C]">
                {activeModel === 'resnet' ? 'Mahalanobis Score (D_M):' : 'Reconstruction Residual:'}
              </span>
              <span className="font-semibold text-[#202522] text-sm">
                {Math.round(selectedExample.score).toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#68706C]">Operating Threshold (τ):</span>
              <span className="font-semibold text-[#287C82]">
                {Math.round(selectedExample.threshold).toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-[#E1E4E0] pt-3">
              <span className="text-[#68706C]">Decision:</span>
              <span
                className={`font-semibold text-sm ${
                  isAnomalous ? 'text-[#C9544D]' : 'text-[#3F8F63]'
                }`}
              >
                {selectedExample.decision}
              </span>
            </div>
          </div>

          {/* Key Insight Callout */}
          <div className="rounded border border-[#287C82]/20 bg-[#F0F5F5]/40 p-4 text-xs text-[#68706C] leading-relaxed flex items-start gap-2.5">
            <Info className="h-4 w-4 text-[#287C82] shrink-0 mt-0.5" />
            <span>
              <strong>Engineering Takeaway: </strong>
              {selectedExample.caseType === 'true_positive'
                ? 'High localized structural or geometric discontinuity creates strong Layer 4 feature drift above the calibrated 97.5% threshold.'
                : 'Low-contrast or subtle surface flaws demonstrate the known limitation of global feature pooling (Layer 4 GAP) and pixel MSE.'}
            </span>
          </div>
        </div>
      </section>
      )}

      {/* ─── Bottom Navigation Link ──────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Examine comparative benchmarks across models and categories
        </span>
        <button
          type="button"
          onClick={() => navigate('/comparison')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Model Comparison</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
