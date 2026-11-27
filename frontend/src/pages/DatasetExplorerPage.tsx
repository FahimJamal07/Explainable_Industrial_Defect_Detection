import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Layers, Network } from 'lucide-react';

import ImagePanel from '../components/ui/ImagePanel';
import { ToggleGroup } from '../components/ui/Controls';
import { imageArtifacts, type ImageArtifact } from '../data/artifactRegistry';
import { useAppContext } from '../context/AppContext';

function formatDefectName(name: string): string {
  if (name === 'good' || name === 'nominal') return 'Nominal';
  return name
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function DatasetExplorerPage() {
  const navigate = useNavigate();
  const { setSelectedCategory, setSelectedDefect } = useAppContext();

  const [selectedCategory, setLocalCategory] = useState<string>('all');
  const [defectFilter, setDefectFilter] = useState<string>('all');
  const [activeSample, setActiveSample] = useState<ImageArtifact | null>(null);

  // Available defect options derived directly from the real artifacts
  const defectOptions = useMemo(() => {
    const defects = Array.from(new Set(imageArtifacts.map((s) => s.defect)));
    return [
      { value: 'all', label: 'All Defects' },
      ...defects.map((d) => ({ value: d, label: formatDefectName(d) })),
    ];
  }, []);

  const filteredSamples = useMemo(() => {
    return imageArtifacts.filter((sample) => {
      if (selectedCategory !== 'all' && sample.category !== selectedCategory) return false;
      if (defectFilter !== 'all' && sample.defect !== defectFilter) return false;
      return true;
    });
  }, [selectedCategory, defectFilter]);

  const handleOpenAutoencoder = (sample: ImageArtifact) => {
    setSelectedCategory(sample.category as any);
    setSelectedDefect(sample.defect);
    navigate('/autoencoder');
  };

  const handleOpenResNet = (sample: ImageArtifact) => {
    setSelectedCategory(sample.category as any);
    navigate('/resnet');
  };

  return (
    <div className="space-y-10">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-6">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Dataset Explorer
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#202522]">
          MVTec Anomaly Detection Specimens
        </h1>
        <p className="mt-2 text-sm text-[#68706C]">
          Authoritative project artifacts resolved through{' '}
          <code className="text-[#202522] bg-[#F0F2EE] px-1.5 py-0.5 rounded font-mono text-xs">
            /assets/web_artifacts/originals/
          </code>
        </p>

        {/* Top Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-6 pt-4 border-t border-[#E1E4E0]">
          <ToggleGroup
            label="Category"
            value={selectedCategory}
            onChange={(val) => {
              setLocalCategory(val);
              setDefectFilter('all');
            }}
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'capsule', label: 'Capsule (60 items)' },
            ]}
          />

          <ToggleGroup
            label="Defect Filter"
            value={defectFilter}
            onChange={setDefectFilter}
            options={defectOptions}
          />

          <div className="text-xs font-mono text-[#68706C] sm:ml-auto self-end pb-1.5">
            Showing <strong className="text-[#202522]">{filteredSamples.length}</strong> real specimens
          </div>
        </div>
      </header>

      {/* ─── Specimen Grid (image + category · defect · ID) ─── */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredSamples.map((sample) => (
            <div
              key={sample.id}
              onClick={() => setActiveSample(sample)}
              className="group cursor-pointer space-y-2"
            >
              <div className="aspect-square w-full rounded border border-[#E1E4E0] bg-white overflow-hidden transition-all group-hover:border-[#287C82] group-hover:shadow-xs">
                <ImagePanel
                  src={sample.originalUrl}
                  alt={sample.id}
                  width="100%"
                  height="100%"
                  showControls={false}
                />
              </div>
              <div>
                <div className="text-xs font-medium text-[#202522] truncate capitalize">
                  {sample.category} · {formatDefectName(sample.defect)}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#929893]">
                  <span className="truncate">{sample.id}</span>
                  <span className="text-[#287C82]">test</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Specimen Lightbox Modal ────────────────────────── */}
      {activeSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setActiveSample(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded border border-[#E1E4E0] p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#E1E4E0] pb-3">
              <div>
                <span className="text-[10px] uppercase font-mono text-[#929893]">
                  MVTec AD Specimen Record
                </span>
                <h3 className="text-base font-semibold text-[#202522] capitalize">
                  {activeSample.category} — {formatDefectName(activeSample.defect)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSample(null)}
                className="p-1 rounded text-[#68706C] hover:bg-[#F0F2EE] hover:text-[#202522]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Preview */}
            <div className="aspect-square w-full max-h-[340px] rounded border border-[#E1E4E0] bg-[#F8F9F7] overflow-hidden flex items-center justify-center">
              <img
                src={activeSample.originalUrl}
                alt={activeSample.id}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Metadata Telemetry */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono border-t border-[#E1E4E0] pt-3">
              <div>
                <span className="text-[#929893]">Sample ID: </span>
                <span className="text-[#202522] font-semibold">{activeSample.id}</span>
              </div>
              <div>
                <span className="text-[#929893]">Partition: </span>
                <span className="text-[#202522]">Test Set (Defect)</span>
              </div>
              <div>
                <span className="text-[#929893]">Mahalanobis Score: </span>
                <span className="text-[#202522] font-semibold">
                  {Math.round(activeSample.score).toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-[#929893]">Operating τ: </span>
                <span className="text-[#287C82] font-semibold">
                  {Math.round(activeSample.threshold).toLocaleString()}
                </span>
              </div>
              <div className="col-span-2 truncate">
                <span className="text-[#929893]">Browser Path: </span>
                <span className="text-[#202522] text-[11px]">{activeSample.originalUrl}</span>
              </div>
            </div>

            {/* Quick Actions to Lab Pages */}
            <div className="border-t border-[#E1E4E0] pt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleOpenAutoencoder(activeSample)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-[#E1E4E0] bg-[#F8F9F7] text-xs font-medium text-[#202522] hover:border-[#287C82] transition-colors"
              >
                <Layers className="h-3.5 w-3.5 text-[#287C82]" />
                <span>Test in Autoencoder Lab</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenResNet(activeSample)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-[#287C82] bg-[#F0F5F5] text-xs font-semibold text-[#287C82] hover:bg-[#E2EFEF] transition-colors"
              >
                <Network className="h-3.5 w-3.5 text-[#287C82]" />
                <span>Test in ResNet Feature Lab</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
