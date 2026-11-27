import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from 'recharts';
import { ArrowRight, Info } from 'lucide-react';

import { ToggleGroup, Select } from '../components/ui/Controls';
import { useAppContext } from '../context/AppContext';
import {
  imageArtifacts,
  thresholdResultsArtifacts,
  defectResultsArtifacts,
  type ImageArtifact,
} from '../data/artifactRegistry';
import { rocCurveData, prCurveData, scoreDistributions } from '../data/thresholds';
import {
  buildCategoryOptions,
  buildDefectOptions,
  formatCategoryLabel,
  formatDefectLabel as formatDefectName,
} from '../utils/artifactFilters';

export default function ResNetLabPage() {
  const navigate = useNavigate();
  const { selectedPercentile, setSelectedPercentile } = useAppContext();

  // Category & defect filters derived dynamically from artifact metadata
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [defectFilter, setDefectFilter] = useState<string>('all');
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    imageArtifacts[0]?.id || ''
  );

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

  const activeSample: ImageArtifact | undefined = useMemo(() => {
    return (
      filteredSamples.find((s) => s.id === selectedSampleId) ||
      filteredSamples[0]
    );
  }, [selectedSampleId, filteredSamples]);

  const filteredSampleOptions = useMemo(() => {
    return filteredSamples.map((s) => ({
      value: s.id,
      label: `${formatCategoryLabel(s.category)} · ${formatDefectName(s.defect)} (${s.id})`,
    }));
  }, [filteredSamples]);

  // Operating threshold analysis from metrics/threshold_results.json
  const currentThreshold = useMemo(() => {
    return (
      thresholdResultsArtifacts.find((t) => t.thresholdName.includes(String(selectedPercentile))) ||
      thresholdResultsArtifacts[1] // Val 97.5% default
    );
  }, [selectedPercentile]);

  const activeThresholdValue = currentThreshold.thresholdValue; // e.g. 9410.48
  const activeScore = activeSample?.score ?? 0;
  const isAnomalous = activeScore >= activeThresholdValue;
  const decisionText = isAnomalous ? 'ANOMALOUS' : 'NORMAL';

  // Defect-level AUROC breakdown
  const defectChartData = useMemo(() => {
    return defectResultsArtifacts
      .map((d) => ({
        defectName: `${d.category}: ${formatDefectName(d.defect)}`,
        auroc: d.auroc,
        category: d.category,
      }))
      .sort((a, b) => b.auroc - a.auroc);
  }, []);

  return (
    <div className="space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Deep Feature-Space Density Modeling
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
          ResNet-18 Feature Lab
        </h1>
        <p className="mt-2 text-sm text-[#68706C]">
          Unsupervised anomaly detection in ℝ⁵¹² using ImageNet-pretrained representations and multivariate Mahalanobis distance.
        </p>

        {/* Feature Extraction Pipeline Flow (Requirement 16) */}
        <div className="mt-6 pt-5 border-t border-[#E1E4E0]">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-[#929893] font-mono mb-3">
            Inference Architecture
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="border border-[#E1E4E0] bg-white px-3 py-1.5 rounded text-[#202522]">
              Real MVTec Image (256×256)
            </span>
            <span className="text-[#929893]">→</span>
            <span className="border border-[#E1E4E0] bg-white px-3 py-1.5 rounded text-[#202522]">
              ResNet-18 (Layer 4 Bottleneck)
            </span>
            <span className="text-[#929893]">→</span>
            <span className="border border-[#D0E2E4] bg-[#F0F5F5] px-3 py-1.5 rounded text-[#287C82] font-semibold">
              512-D Feature Representation (z ∈ ℝ⁵¹²)
            </span>
            <span className="text-[#929893]">→</span>
            <span className="border border-[#E1E4E0] bg-white px-3 py-1.5 rounded text-[#202522]">
              Mahalanobis Distance D_M = √[(z−μ)ᵀ Σ⁻¹ (z−μ)]
            </span>
            <span className="text-[#929893]">→</span>
            <span className="border border-[#D0E2D6] bg-[#F0F6F2] px-3 py-1.5 rounded text-[#3F8F63] font-semibold">
              Threshold Decision
            </span>
          </div>
        </div>

        {/* Operating Point Selector */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E1E4E0]">
          <ToggleGroup
            label="Operating Point (Threshold τ)"
            value={String(selectedPercentile)}
            onChange={(val) => setSelectedPercentile(parseFloat(val))}
            options={[
              { value: '95', label: 'Val 95.0% (τ = 8,410.84)' },
              { value: '97.5', label: 'Val 97.5% Calibrated (τ = 9,410.48)' },
              { value: '99', label: 'Val 99.0% (τ = 12,216.37)' },
            ]}
          />

          <div className="text-xs font-mono text-[#68706C]">
            Image AUROC: <strong className="text-[#287C82]">0.8352</strong> · Bottle AUROC:{' '}
            <strong className="text-[#202522]">0.9960</strong>
          </div>
        </div>
      </header>

      {/* ─── Interactive Feature-Space Specimen Inspection ───── */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
              Specimen Feature Evaluation
            </h2>
            <p className="text-xs text-[#68706C] mt-0.5">
              Select a real MVTec AD specimen to observe feature representation, Mahalanobis distance, and calibrated decision.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ToggleGroup
              label="Category"
              value={categoryFilter}
              onChange={(val) => {
                setCategoryFilter(val);
                setDefectFilter('all');
                const first = imageArtifacts.find(
                  (s) => val === 'all' || s.category === val
                );
                setSelectedSampleId(first?.id || '');
              }}
              options={categoryOptions}
            />
            <ToggleGroup
              label="Defect"
              value={defectFilter}
              onChange={(val) => {
                setDefectFilter(val);
                const first = imageArtifacts.find(
                  (s) =>
                    (categoryFilter === 'all' || s.category === categoryFilter) &&
                    (val === 'all' || s.defect === val)
                );
                setSelectedSampleId(first?.id || '');
              }}
              options={defectOptions}
            />
            <Select
              label="Specimen"
              value={activeSample?.id || ''}
              onChange={setSelectedSampleId}
              options={filteredSampleOptions}
              className="min-w-[260px]"
            />
          </div>
        </div>

        {/* Requirement 16 Layout: Real MVTec input + Feature space telemetry (NO RECONSTRUCTION) */}
        {!activeSample ? (
          <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-8 text-center text-sm text-[#68706C]">
            No artifact available for this category.
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded border border-[#E1E4E0] bg-white p-6">
          {/* Left: Real MVTec Image (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#202522]">
                Original MVTec AD Input
              </span>
              <span className="font-mono text-[10px] text-[#929893]">
                {activeSample.category} · {activeSample.defect}
              </span>
            </div>
            <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-[#F8F9F7] overflow-hidden p-3 flex items-center justify-center">
              <img
                src={activeSample.originalUrl}
                alt={activeSample.id}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="font-mono text-[11px] text-[#929893] truncate">
              {activeSample.original}
            </div>
          </div>

          {/* Right: Feature Telemetry & Decision (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-[#E1E4E0] pb-4">
              <span className="font-mono text-[10px] uppercase text-[#287C82] tracking-wider font-semibold">
                Feature Space Representation
              </span>
              <h3 className="text-lg font-semibold text-[#202522] mt-0.5">
                512-Dimensional Penultimate Layer 4 Embedding
              </h3>
              <p className="text-xs text-[#68706C] mt-1 leading-relaxed">
                ResNet-18 does not reconstruct pixels. Anomaly scoring measures how far the sample vector <strong>z ∈ ℝ⁵¹²</strong> deviates from the empirical Gaussian distribution of nominal samples <strong>𝒩(μ, Σ)</strong>.
              </p>
            </div>

            {/* Score vs Threshold vs Decision Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded space-y-1">
                <span className="font-mono text-[10px] uppercase text-[#929893]">Feature Dimension</span>
                <div className="font-mono text-2xl font-semibold text-[#202522]">512-D</div>
                <span className="text-[10px] text-[#68706C]">GAP Pooling Output</span>
              </div>

              <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded space-y-1">
                <span className="font-mono text-[10px] uppercase text-[#929893]">Mahalanobis Score</span>
                <div className="font-mono text-2xl font-semibold text-[#202522] font-tabular">
                  {Math.round(activeScore).toLocaleString()}
                </div>
                <span className="text-[10px] text-[#68706C]">Statistical Distance D_M</span>
              </div>

              <div className="border border-[#E1E4E0] bg-[#F8F9F7] p-3 rounded space-y-1">
                <span className="font-mono text-[10px] uppercase text-[#929893]">Threshold (τ)</span>
                <div className="font-mono text-2xl font-semibold text-[#287C82] font-tabular">
                  {Math.round(activeThresholdValue).toLocaleString()}
                </div>
                <span className="text-[10px] text-[#68706C]">{currentThreshold.thresholdName}</span>
              </div>
            </div>

            {/* Decision Banner */}
            <div
              className={`rounded border p-4 flex items-center justify-between ${
                isAnomalous
                  ? 'border-[#C9544D]/30 bg-[#FDF3F2] text-[#C9544D]'
                  : 'border-[#3F8F63]/30 bg-[#F0F6F2] text-[#3F8F63]'
              }`}
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider block font-semibold">
                  Model Decision Disposition
                </span>
                <span className="text-xl font-bold font-mono tracking-tight">
                  {decisionText}
                </span>
              </div>
              <div className="text-right font-mono text-xs">
                <div>Score &gt; τ: <strong>{isAnomalous ? 'True' : 'False'}</strong></div>
                <div className="text-[11px] opacity-80">
                  Margin: {activeScore > activeThresholdValue ? '+' : ''}
                  {Math.round(activeScore - activeThresholdValue).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="rounded border border-[#E1E4E0] bg-[#F8F9F7] p-3 text-xs text-[#68706C] leading-relaxed flex items-start gap-2">
              <Info className="h-4 w-4 text-[#287C82] shrink-0 mt-0.5" />
              <span>
                <strong>Zero Reconstruction Guarantee: </strong>
                Because ResNet-18 computes statistical Mahalanobis distance strictly in 512-D latent feature space, no synthetic or blurred reconstruction is ever generated.
              </span>
            </div>
          </div>
        </div>
        )}
      </section>

      {/* ─── Mahalanobis Score Distribution Chart ────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Mahalanobis Distance Distribution (Normal vs. Defect)
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Empirical score density across normal specimens (gray) and defect populations (teal) relative to calibrated cutoff τ.
          </p>
        </div>

        <div className="h-64 max-w-3xl">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scoreDistributions} margin={{ top: 12, right: 20, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#E1E4E0" />
              <XAxis dataKey="bin" tick={{ fill: '#68706C', fontSize: 11 }} axisLine={{ stroke: '#E1E4E0' }} tickLine={false} />
              <YAxis tick={{ fill: '#68706C', fontSize: 11 }} axisLine={{ stroke: '#E1E4E0' }} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
              <ReferenceLine
                x={activeThresholdValue}
                stroke="#C98A2E"
                strokeWidth={1.5}
                strokeDasharray="3 3"
                label={{
                  value: `τ = ${Math.round(activeThresholdValue).toLocaleString()}`,
                  position: 'top',
                  fill: '#C98A2E',
                  fontSize: 10,
                  fontFamily: 'monospace',
                }}
              />
              <Bar dataKey="normalCount" name="Nominal Population" fill="#929893" />
              <Bar dataKey="anomalyCount" name="Anomalous Population" fill="#287C82" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ─── High-Resolution ROC & PR Curves ─────────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Discrimination Curves (AUROC = 0.8352 · PR-AUC = 0.9540)
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Receiver Operating Characteristic (ROC) and Precision-Recall (PR) curves exported from the test evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {/* ROC Curve */}
          <div className="border border-[#E1E4E0] bg-white p-4 rounded space-y-2">
            <span className="font-mono text-xs font-semibold text-[#202522]">
              ROC Curve (AUROC: 0.8352)
            </span>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rocCurveData} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#E1E4E0" />
                  <XAxis dataKey="fpr" tick={{ fontSize: 10, fill: '#68706C' }} domain={[0, 1]} />
                  <YAxis dataKey="tpr" tick={{ fontSize: 10, fill: '#68706C' }} domain={[0, 1]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="tpr" stroke="#287C82" strokeWidth={2} dot={false} name="TPR" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] text-[#929893] font-mono text-center">False Positive Rate (FPR)</div>
          </div>

          {/* PR Curve */}
          <div className="border border-[#E1E4E0] bg-white p-4 rounded space-y-2">
            <span className="font-mono text-xs font-semibold text-[#202522]">
              Precision-Recall Curve (AP: 0.9540)
            </span>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={prCurveData} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#E1E4E0" />
                  <XAxis dataKey="recall" tick={{ fontSize: 10, fill: '#68706C' }} domain={[0, 1]} />
                  <YAxis dataKey="precision" tick={{ fontSize: 10, fill: '#68706C' }} domain={[0, 1]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="precision" stroke="#287C82" strokeWidth={2} dot={false} name="Precision" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] text-[#929893] font-mono text-center">Recall</div>
          </div>
        </div>
      </section>

      {/* ─── Granular Defect AUROC Breakdown Chart ────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Defect-Level Discrimination AUROC (ResNet-18)
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Near-perfect discrimination on structural fractures (Bottle Broken Large: 1.000, Nut Flip: 1.000, Capsule Squeeze: 0.9804).
          </p>
        </div>

        <div className="h-72 max-w-4xl">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={defectChartData}
              layout="vertical"
              margin={{ top: 4, right: 20, left: 140, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="2 2" horizontal={false} stroke="#E1E4E0" />
              <XAxis type="number" domain={[0.7, 1.0]} tick={{ fill: '#68706C', fontSize: 10 }} />
              <YAxis
                type="category"
                dataKey="defectName"
                tick={{ fill: '#202522', fontSize: 11 }}
                width={135}
              />
              <Tooltip />
              <Bar dataKey="auroc" name="AUROC" fill="#287C82" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ─── Bottom Navigation Link ──────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Examine case-grounded diagnostic evidence and failure modes
        </span>
        <button
          type="button"
          onClick={() => navigate('/explainability')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Explainability &amp; Evidence</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
