import { useState, useMemo } from 'react';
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
import { ArrowRight, ArrowUpDown, Info } from 'lucide-react';

import { ToggleGroup } from '../components/ui/Controls';
import {
  modelResultsArtifacts,
  categoryResultsArtifacts,
  defectResultsArtifacts,
  thresholdResultsArtifacts,
} from '../data/artifactRegistry';
import { CATEGORY_NAMES, type Category } from '../types';

function formatDefectName(raw: string): string {
  return raw
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export default function ModelComparisonPage() {
  const navigate = useNavigate();
  const [defectCategoryFilter, setDefectCategoryFilter] = useState<string>('all');
  const [sortAscending, setSortAscending] = useState<boolean>(false);

  // Category Bar Chart Data from category_results.json
  const categoryBarData = useMemo(() => {
    const categories: Category[] = ['bottle', 'capsule', 'metal_nut'];
    return categories.map((cat) => {
      const resnetCat = categoryResultsArtifacts.find((c) => c.category === cat);
      return {
        name: CATEGORY_NAMES[cat],
        resnet: resnetCat ? resnetCat.auroc : 0,
        standardAe: cat === 'bottle' ? 0.5284 : cat === 'capsule' ? 0.5085 : 0.5121,
        denoisingAe: cat === 'bottle' ? 0.5262 : cat === 'capsule' ? 0.5074 : 0.5114,
      };
    });
  }, []);

  // Defect Table Data from defect_results.json
  const defectRows = useMemo(() => {
    let list = [...defectResultsArtifacts];
    if (defectCategoryFilter !== 'all') {
      list = list.filter((r) => r.category === defectCategoryFilter);
    }
    list.sort((a, b) => (sortAscending ? a.auroc - b.auroc : b.auroc - a.auroc));
    return list;
  }, [defectCategoryFilter, sortAscending]);

  return (
    <div className="space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Comparative Evaluation Matrix
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
          Model Performance Benchmarks
        </h1>
        <p className="mt-2 text-sm text-[#68706C]">
          Unsupervised defect discrimination metrics across the MVTec AD benchmark.
        </p>
      </header>

      {/* ─── Main Model Evaluation Table (Requirement 18) ───── */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
          Authoritative Evaluation Matrix
        </h2>
        <div className="overflow-x-auto rounded border border-[#E1E4E0] bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E1E4E0] bg-[#F8F9F7] text-[11px] font-mono uppercase tracking-wider text-[#68706C]">
                <th className="py-3 px-4">Model Architecture</th>
                <th className="py-3 px-4 text-right">Image AUROC</th>
                <th className="py-3 px-4 text-right">Precision</th>
                <th className="py-3 px-4 text-right">Recall</th>
                <th className="py-3 px-4 text-right">F1 Score</th>
                <th className="py-3 px-4 text-right">Pixel AUROC</th>
                <th className="py-3 px-4 text-right">Pixel IoU</th>
                <th className="py-3 px-4 text-right">Pixel Dice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E4E0] font-mono text-xs">
              {modelResultsArtifacts.map((model) => {
                const isResNet = model.model.includes('ResNet');
                return (
                  <tr
                    key={model.model}
                    className={`transition-colors ${
                      isResNet ? 'bg-[#F0F5F5] font-semibold text-[#202522]' : 'text-[#68706C] hover:bg-[#F8F9F7]'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-sans">
                      <span className={isResNet ? 'text-[#287C82] font-bold' : 'text-[#202522]'}>
                        {model.model}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#202522]">
                      {model.imageAuroc.toFixed(4)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#202522]">
                      {model.precision.toFixed(4)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#202522]">
                      {model.recall.toFixed(4)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#202522]">
                      {model.f1.toFixed(4)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#68706C]">
                      {model.pixelAuroc !== null ? model.pixelAuroc.toFixed(4) : 'N/A'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#68706C]">
                      {model.pixelIou !== null ? model.pixelIou.toFixed(4) : 'N/A'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-tabular text-[#68706C]">
                      {model.pixelDice !== null ? model.pixelDice.toFixed(4) : 'N/A'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-start gap-2 text-[11px] text-[#929893] italic pt-1">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#287C82]" />
          <span>
            ResNet-18 operates in 512-dimensional feature space via Layer 4 Global Average Pooling (GAP).
            Pixel-level localization metrics (Pixel AUROC, IoU, Dice) are therefore marked strictly as <strong>N/A</strong>.
          </span>
        </div>
      </section>

      {/* ─── Category Benchmark Comparison Chart ────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Category-Level AUROC Comparison
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Breakdown across Bottle, Capsule, and Metal Nut physical topologies.
          </p>
        </div>

        <div className="h-64 max-w-3xl">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryBarData} margin={{ top: 12, right: 20, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#E1E4E0" />
              <XAxis dataKey="name" tick={{ fill: '#68706C', fontSize: 11 }} axisLine={{ stroke: '#E1E4E0' }} tickLine={false} />
              <YAxis domain={[0, 1.0]} tick={{ fill: '#68706C', fontSize: 11 }} axisLine={{ stroke: '#E1E4E0' }} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Bar dataKey="standardAe" name="Standard AE" fill="#929893" />
              <Bar dataKey="denoisingAe" name="Denoising AE" fill="#68706C" />
              <Bar dataKey="resnet" name="ResNet-18 + Mahalanobis" fill="#287C82" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ─── Granular Defect Breakdown Table ─────────────────── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
              Granular Defect-Level Breakdown (12 Subtypes)
            </h2>
            <p className="text-xs text-[#68706C] mt-0.5">
              Individual discrimination scores and population counts from <code>metrics/defect_results.json</code>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ToggleGroup
              label="Filter Category"
              value={defectCategoryFilter}
              onChange={setDefectCategoryFilter}
              options={[
                { value: 'all', label: 'All (12)' },
                { value: 'bottle', label: 'Bottle (3)' },
                { value: 'capsule', label: 'Capsule (5)' },
                { value: 'metal_nut', label: 'Metal Nut (4)' },
              ]}
            />
            <button
              type="button"
              onClick={() => setSortAscending(!sortAscending)}
              className="inline-flex items-center gap-1.5 rounded border border-[#E1E4E0] bg-white px-2.5 py-1 text-xs text-[#68706C] hover:text-[#202522]"
            >
              <ArrowUpDown className="h-3 w-3" />
              <span>{sortAscending ? 'Ascending' : 'Descending'}</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded border border-[#E1E4E0] bg-white">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E1E4E0] bg-[#F8F9F7] text-[10px] font-mono uppercase tracking-wider text-[#68706C]">
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Defect Subtype</th>
                <th className="py-2.5 px-4 text-right">Defect N</th>
                <th className="py-2.5 px-4 text-right">Nominal N</th>
                <th className="py-2.5 px-4 text-right">Image AUROC</th>
                <th className="py-2.5 px-4 text-right">Mean Defect Score</th>
                <th className="py-2.5 px-4 text-right">Mean Good Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E4E0] font-mono">
              {defectRows.map((d) => (
                <tr key={`${d.category}-${d.defect}`} className="hover:bg-[#F8F9F7]">
                  <td className="py-2.5 px-4 capitalize font-sans font-medium text-[#202522]">
                    {d.category}
                  </td>
                  <td className="py-2.5 px-4 text-[#202522]">
                    {formatDefectName(d.defect)}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#68706C]">{d.nDefect}</td>
                  <td className="py-2.5 px-4 text-right text-[#68706C]">{d.nGood}</td>
                  <td className="py-2.5 px-4 text-right font-bold text-[#287C82]">
                    {d.auroc.toFixed(4)}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#202522]">
                    {Math.round(d.meanDefectScore).toLocaleString()}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#68706C]">
                    {Math.round(d.meanGoodScore).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─── Calibrated Threshold Transparency (Requirement 31) ── */}
      <section className="border-t border-[#E1E4E0] pt-8 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#202522]">
            Validation Threshold Calibration Matrix
          </h2>
          <p className="text-xs text-[#68706C] mt-0.5">
            Calibrated cutoff thresholds on the validation partition and resulting test set confusion parameters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {thresholdResultsArtifacts.map((t) => (
            <div
              key={t.thresholdName}
              className={`border p-4 rounded space-y-2 ${
                t.thresholdName.includes('97.5')
                  ? 'border-[#287C82] bg-[#F0F5F5]/40'
                  : 'border-[#E1E4E0] bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs text-[#202522]">{t.thresholdName}</span>
                {t.thresholdName.includes('97.5') && (
                  <span className="text-[9px] font-mono uppercase bg-[#287C82] text-white px-1.5 py-0.2 rounded">
                    Operating
                  </span>
                )}
              </div>
              <div className="font-mono text-xl font-bold text-[#202522]">
                τ = {Math.round(t.thresholdValue).toLocaleString()}
              </div>
              <div className="font-mono text-xs text-[#68706C] space-y-0.5 border-t border-[#E1E4E0] pt-2">
                <div>Precision: {t.precision.toFixed(4)}</div>
                <div>Recall: {t.recall.toFixed(4)}</div>
                <div>F1 Score: {t.f1.toFixed(4)}</div>
                <div className="text-[10px] text-[#929893]">
                  TP: {t.tp} · FP: {t.fp} · TN: {t.tn} · FN: {t.fn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Bottom Navigation Link ──────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Proceed to interactive industrial inspection workstation
        </span>
        <button
          type="button"
          onClick={() => navigate('/inspection')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Live Inspection</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
