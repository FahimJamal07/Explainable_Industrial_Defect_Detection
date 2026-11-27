import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

import { modelResults, categoryResults } from '../data/experimentalData';
import { imageArtifacts, resolveArtifactPath } from '../data/artifactRegistry';
import { CATEGORY_NAMES, type ModelId, type Category } from '../types';

const CATEGORIES: Category[] = ['bottle', 'capsule', 'metal_nut'];

const CHART_COLORS: Record<ModelId, string> = {
  standard_ae: '#929893',
  denoising_ae: '#68706C',
  resnet18_mahalanobis: '#287C82',
};

export default function OverviewPage() {
  const navigate = useNavigate();

  // Representative real MVTec AD samples from the authoritative artifact registry
  const representativeSamples = useMemo(() => {
    const crackSample = imageArtifacts.find((s) => s.defect === 'crack') || imageArtifacts[0];
    const scratchSample = imageArtifacts.find((s) => s.defect === 'scratch') || imageArtifacts[1];
    const pokeSample = imageArtifacts.find((s) => s.defect === 'poke') || imageArtifacts[2];
    return [crackSample, scratchSample, pokeSample].filter(Boolean);
  }, []);

  const comparisonData = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const entry: Record<string, string | number> = {
        category: CATEGORY_NAMES[cat],
      };
      for (const model of modelResults) {
        const cr = categoryResults.find(
          (r) => r.modelId === model.modelId && r.category === cat
        );
        entry[model.modelId] = cr?.imageAuroc ?? 0;
      }
      return entry;
    });
  }, []);

  const resnetResult = modelResults.find((m) => m.modelId === 'resnet18_mahalanobis');
  const standardResult = modelResults.find((m) => m.modelId === 'standard_ae');
  const denoisingResult = modelResults.find((m) => m.modelId === 'denoising_ae');

  return (
    <div className="space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Final-Year Engineering Project
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
          Explainable Industrial Defect Detection
        </h1>
        <p className="mt-2 text-sm text-[#68706C] max-w-3xl leading-relaxed">
          Rigorous empirical evaluation comparing spatial convolutional autoencoders with deep feature-space
          Mahalanobis distance density modeling across the MVTec Anomaly Detection benchmark.
        </p>
      </header>

      {/* ─── Real MVTec AD Examples Gallery (Requirement 12) ─── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
              Real MVTec AD Benchmark Specimens
            </h2>
            <p className="text-xs text-[#68706C] mt-0.5">
              Physical specimen frames extracted directly from the authoritative project artifact registry.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dataset')}
            className="text-xs font-semibold text-[#287C82] hover:underline inline-flex items-center gap-1"
          >
            <span>View All Specimens</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {representativeSamples.map((sample) => (
            <div
              key={sample.id}
              onClick={() => navigate('/dataset')}
              className="group cursor-pointer rounded border border-[#E1E4E0] bg-white p-3 space-y-3 transition-colors hover:border-[#287C82]"
            >
              <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-[#F8F9F7] overflow-hidden flex items-center justify-center">
                <img
                  src={resolveArtifactPath(sample.original)}
                  alt={sample.id}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-102"
                />
              </div>
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#202522] capitalize">
                    {sample.category} · {sample.defect.replace(/_/g, ' ')}
                  </span>
                  <div className="font-mono text-[10px] text-[#929893]">{sample.id}</div>
                </div>
                <span className="font-mono text-[10px] bg-[#F0F5F5] text-[#287C82] px-2 py-0.5 rounded font-semibold">
                  MVTec AD
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Core Experimental Results (Real exported metrics) ─ */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Evaluated Models &amp; Experimental Metrics
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Image-level anomaly discrimination metrics across the entire test partition.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
          {/* ResNet-18 */}
          <div className="border-t-2 border-[#287C82] pt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#287C82]">
                ResNet-18 + Mahalanobis
              </span>
              <span className="font-mono text-[10px] text-[#287C82] bg-[#F0F5F5] px-1.5 py-0.2 rounded font-semibold">
                Feature-Space
              </span>
            </div>
            <div className="font-mono text-3xl font-semibold text-[#202522] font-tabular">
              {resnetResult?.imageAuroc.toFixed(4) ?? '0.8352'}
            </div>
            <div className="text-xs text-[#68706C] font-mono space-y-0.5">
              <div>Precision: {resnetResult?.precision.toFixed(4) ?? '0.9563'}</div>
              <div>Recall: {resnetResult?.recall.toFixed(4) ?? '0.5774'}</div>
              <div>F1 Score: {resnetResult?.f1.toFixed(4) ?? '0.7200'}</div>
              <div>Pixel Localization: N/A (Global 512-D)</div>
            </div>
          </div>

          {/* Denoising AE */}
          <div className="border-t-2 border-[#68706C] pt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#68706C]">
                Denoising Autoencoder
              </span>
              <span className="font-mono text-[10px] text-[#68706C] bg-[#F0F2EE] px-1.5 py-0.2 rounded font-semibold">
                Reconstruction
              </span>
            </div>
            <div className="font-mono text-3xl font-semibold text-[#202522] font-tabular">
              {denoisingResult?.imageAuroc.toFixed(4) ?? '0.5150'}
            </div>
            <div className="text-xs text-[#68706C] font-mono space-y-0.5">
              <div>Precision: {denoisingResult?.precision.toFixed(4) ?? '0.9697'}</div>
              <div>Recall: {denoisingResult?.recall.toFixed(4) ?? '0.1208'}</div>
              <div>F1 Score: {denoisingResult?.f1.toFixed(4) ?? '0.2148'}</div>
              <div>Pixel AUROC: {denoisingResult?.pixelAuroc?.toFixed(4) ?? '0.6639'}</div>
            </div>
          </div>

          {/* Standard AE */}
          <div className="border-t-2 border-[#929893] pt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#929893]">
                Standard Autoencoder
              </span>
              <span className="font-mono text-[10px] text-[#929893] bg-[#F0F2EE] px-1.5 py-0.2 rounded font-semibold">
                Reconstruction
              </span>
            </div>
            <div className="font-mono text-3xl font-semibold text-[#202522] font-tabular">
              {standardResult?.imageAuroc.toFixed(4) ?? '0.5163'}
            </div>
            <div className="text-xs text-[#68706C] font-mono space-y-0.5">
              <div>Precision: {standardResult?.precision.toFixed(4) ?? '0.9750'}</div>
              <div>Recall: {standardResult?.recall.toFixed(4) ?? '0.1472'}</div>
              <div>F1 Score: {standardResult?.f1.toFixed(4) ?? '0.2557'}</div>
              <div>Pixel AUROC: {standardResult?.pixelAuroc?.toFixed(4) ?? '0.6812'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Category Benchmark Comparison Chart ────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Category-Level AUROC Comparison
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Bottle (0.9960) achieves near-perfect discrimination; Capsule (0.8508) and Metal Nut (0.9140) demonstrate consistent feature-space separation.
          </p>
        </div>

        <div className="h-64 max-w-3xl">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 12, right: 20, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#E1E4E0" />
              <XAxis dataKey="category" tick={{ fill: '#68706C', fontSize: 11 }} axisLine={{ stroke: '#E1E4E0' }} tickLine={false} />
              <YAxis domain={[0, 1.0]} tick={{ fill: '#68706C', fontSize: 11 }} axisLine={{ stroke: '#E1E4E0' }} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Bar dataKey="standard_ae" name="Standard AE" fill={CHART_COLORS.standard_ae} />
              <Bar dataKey="denoising_ae" name="Denoising AE" fill={CHART_COLORS.denoising_ae} />
              <Bar dataKey="resnet18_mahalanobis" name="ResNet-18 + Mahalanobis" fill={CHART_COLORS.resnet18_mahalanobis} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ─── Contrasting Methodological Paradigms ───────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
          Contrasting Paradigms
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2 rounded border border-[#E1E4E0] bg-white p-5">
            <h3 className="text-xs font-semibold uppercase text-[#68706C] font-mono flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-[#68706C]" />
              Spatial Pixel Reconstruction (Autoencoders)
            </h3>
            <p className="text-xs leading-relaxed text-[#202522]">
              Trained from scratch on normal specimens to reconstruct images through transposed convolutions.
              Anomaly scoring uses pixel-wise absolute difference <strong>|x − x̂|</strong>.
              While providing explicit visual error maps, pixel-level MSE causes high nominal edge residuals, limiting image AUROC to ~0.516.
            </p>
          </div>

          <div className="space-y-2 rounded border border-[#287C82]/30 bg-[#F0F5F5]/40 p-5">
            <h3 className="text-xs font-semibold uppercase text-[#287C82] font-mono flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#287C82]" />
              Deep Feature-Space Modeling (ResNet-18 + Mahalanobis)
            </h3>
            <p className="text-xs leading-relaxed text-[#202522]">
              Leverages pretrained semantic features from ImageNet-trained ResNet-18.
              Fits a multivariate Gaussian distribution <strong>𝒩(μ, Σ)</strong> on nominal Layer 4 embeddings in ℝ⁵¹².
              Statistical Mahalanobis distance penalizes out-of-distribution vectors, achieving <strong>0.8352</strong> Image AUROC without pixel reconstruction.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Bottom Navigation Link ──────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Examine real MVTec AD specimen records and artifact files
        </span>
        <button
          type="button"
          onClick={() => navigate('/dataset')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Dataset Explorer</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
