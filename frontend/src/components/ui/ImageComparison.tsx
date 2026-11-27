import { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  Grid2X2,
  Columns,
  Square,
  ImageOff,
} from 'lucide-react';
import { resolveArtifactPath } from '../../data/artifactRegistry';
import type { Category } from '../../types';

export interface ImageComparisonProps {
  originalUrl: string;
  reconstructionUrl?: string | null;
  heatmapUrl?: string | null;
  maskUrl?: string | null;
  category?: Category | string;
  defect?: string;
  title?: string;
  anomalyScore?: number;
  threshold?: number;
  prediction?: 'normal' | 'anomaly';
  groundTruth?: 'normal' | 'anomaly';
  errorType?: string;
  isFeatureSpace?: boolean;
  defaultLayout?: 'four-panel' | 'split-view' | 'single';
  className?: string;
}

type PanelView = 'original' | 'reconstruction' | 'heatmap' | 'mask';

export default function ImageComparison({
  originalUrl,
  reconstructionUrl,
  heatmapUrl,
  maskUrl,
  category,
  defect,
  title,
  anomalyScore,
  threshold,
  prediction,
  groundTruth: _groundTruth,
  errorType: _errorType,
  isFeatureSpace = false,
  defaultLayout = 'four-panel',
  className = '',
}: ImageComparisonProps) {
  const [layout, setLayout] = useState<'four-panel' | 'split-view' | 'single'>(defaultLayout);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [fullscreenPanel, setFullscreenPanel] = useState<PanelView | null>(null);
  const [splitLeft, setSplitLeft] = useState<PanelView>('original');
  const [splitRight, setSplitRight] = useState<PanelView>('heatmap');
  const [singleView, setSingleView] = useState<PanelView>('original');

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  const handleResetZoom = () => setZoomLevel(1);

  const channels: {
    key: PanelView;
    title: string;
    badge: string;
    url: string | null | undefined;
    isFeatureSpaceBlocked?: boolean;
    emptyText?: string;
  }[] = [
    {
      key: 'original',
      title: 'Original Input',
      badge: 'Real MVTec AD Specimen',
      url: originalUrl ? resolveArtifactPath(originalUrl) : null,
    },
    {
      key: 'reconstruction',
      title: 'Autoencoder Reconstruction',
      badge: 'Decoder Output (x̂)',
      url: !isFeatureSpace && reconstructionUrl ? resolveArtifactPath(reconstructionUrl) : null,
      isFeatureSpaceBlocked: isFeatureSpace,
      emptyText: isFeatureSpace
        ? 'ResNet-18 is a feature-space model and does not generate reconstructions.'
        : 'Reconstruction not available for this sample.',
    },
    {
      key: 'heatmap',
      title: 'Reconstruction Error Map',
      badge: '|x − x̂| Absolute Difference',
      url: !isFeatureSpace && heatmapUrl ? resolveArtifactPath(heatmapUrl) : null,
      isFeatureSpaceBlocked: isFeatureSpace,
      emptyText: isFeatureSpace
        ? 'Pixel-level error map not applicable for ResNet-18 (512-D global feature pooling).'
        : 'Error map not available for this sample.',
    },
    {
      key: 'mask',
      title: 'Ground-Truth Defect Mask',
      badge: 'MVTec AD Binary Mask',
      url: maskUrl ? resolveArtifactPath(maskUrl) : null,
      emptyText: 'Nominal specimen or defect localized via reconstruction error map.',
    },
  ];

  const renderPanel = (channelKey: PanelView, interactive = true, large = false) => {
    const ch = channels.find((c) => c.key === channelKey);
    if (!ch) return null;

    const isFullscreen = fullscreenPanel === channelKey;

    return (
      <div
        key={ch.key}
        className={`flex flex-col rounded border border-[#E1E4E0] bg-[#F8F9F7] overflow-hidden transition-all duration-150 ${
          large ? 'min-h-[380px]' : 'min-h-[240px]'
        } ${isFullscreen ? 'col-span-full row-span-full' : ''}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E1E4E0] bg-white px-3 py-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#202522]">{ch.title}</span>
            <span className="font-mono text-[10px] text-[#929893]">({ch.badge})</span>
          </div>

          {interactive && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setFullscreenPanel(isFullscreen ? null : channelKey)}
                className="rounded p-1 text-[#68706C] hover:bg-[#F0F2EE] hover:text-[#202522]"
                title={isFullscreen ? 'Restore standard view' : 'Maximize panel'}
              >
                {isFullscreen ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="relative flex flex-1 items-center justify-center p-3 overflow-hidden bg-white">
          {ch.url ? (
            <div
              className="relative flex items-center justify-center w-full h-full transition-transform duration-150"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <img
                src={ch.url}
                alt={ch.title}
                loading="lazy"
                className="max-h-[360px] w-auto max-w-full object-contain rounded border border-[#F0F2EE]"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-6 text-center text-[#929893] max-w-sm">
              <ImageOff className="h-6 w-6 text-[#A8ADA6] mb-2" />
              <p className="text-xs text-[#68706C] font-mono leading-relaxed">
                {ch.emptyText || 'No image data available'}
              </p>
              {ch.isFeatureSpaceBlocked && (
                <span className="mt-2 text-[10px] text-[#287C82] font-mono">
                  Multivariate Gaussian density modeling in ℝ⁵¹²
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Title & Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E1E4E0] pb-3">
        <div>
          {title && <h3 className="text-sm font-semibold text-[#202522]">{title}</h3>}
          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#68706C] font-mono">
            {category && <span>Category: {category}</span>}
            {defect && <span>· Defect: {defect.replace(/_/g, ' ')}</span>}
            {anomalyScore !== undefined && (
              <span>· Score: {Math.round(anomalyScore).toLocaleString()}</span>
            )}
            {threshold !== undefined && (
              <span>· τ: {Math.round(threshold).toLocaleString()}</span>
            )}
            {prediction && (
              <span
                className={`font-semibold ${
                  prediction === 'anomaly' ? 'text-[#C9544D]' : 'text-[#3F8F63]'
                }`}
              >
                · {prediction === 'anomaly' ? 'ANOMALOUS' : 'NORMAL'}
              </span>
            )}
          </div>
        </div>

        {/* Layout & Zoom Controls */}
        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="inline-flex rounded border border-[#E1E4E0] bg-white p-0.5">
            <button
              type="button"
              onClick={handleZoomIn}
              className="rounded p-1 text-[#68706C] hover:bg-[#F0F2EE] hover:text-[#202522]"
              title="Zoom In"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              className="rounded p-1 text-[#68706C] hover:bg-[#F0F2EE] hover:text-[#202522]"
              title="Zoom Out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              className="rounded p-1 text-[#68706C] hover:bg-[#F0F2EE] hover:text-[#202522]"
              title="Reset Zoom"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Layout Switcher */}
          <div className="inline-flex rounded border border-[#E1E4E0] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setLayout('four-panel')}
              className={`rounded p-1 text-xs font-medium transition-colors ${
                layout === 'four-panel'
                  ? 'bg-[#F0F5F5] text-[#287C82]'
                  : 'text-[#68706C] hover:text-[#202522]'
              }`}
              title="Multi-channel Grid"
            >
              <Grid2X2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('split-view')}
              className={`rounded p-1 text-xs font-medium transition-colors ${
                layout === 'split-view'
                  ? 'bg-[#F0F5F5] text-[#287C82]'
                  : 'text-[#68706C] hover:text-[#202522]'
              }`}
              title="Dual Split View"
            >
              <Columns className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('single')}
              className={`rounded p-1 text-xs font-medium transition-colors ${
                layout === 'single'
                  ? 'bg-[#F0F5F5] text-[#287C82]'
                  : 'text-[#68706C] hover:text-[#202522]'
              }`}
              title="Single Inspection Focus"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Four-Panel Grid Layout */}
      {layout === 'four-panel' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {renderPanel('original')}
          {!isFeatureSpace && renderPanel('reconstruction')}
          {!isFeatureSpace && renderPanel('heatmap')}
          {isFeatureSpace && (
            <div className="md:col-span-2 rounded border border-[#E1E4E0] bg-[#F8F9F7] p-6 flex flex-col justify-center">
              <span className="font-mono text-xs uppercase text-[#287C82] font-semibold mb-2">
                ResNet-18 Deep Feature Space Representation
              </span>
              <p className="text-xs text-[#202522] leading-relaxed mb-4">
                Rather than calculating pixel residuals through lossy reconstruction, ResNet-18 extracts a 512-dimensional semantic feature vector <strong>z ∈ ℝ⁵¹²</strong> using ImageNet-pretrained weights.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-[11px]">
                <div className="border border-[#E1E4E0] bg-white p-2 rounded">
                  <div className="text-[#929893]">Embedding Dim</div>
                  <div className="text-[#202522] font-semibold">512 dimensions</div>
                </div>
                <div className="border border-[#E1E4E0] bg-white p-2 rounded">
                  <div className="text-[#929893]">Metric</div>
                  <div className="text-[#202522] font-semibold">Mahalanobis (D_M)</div>
                </div>
                <div className="border border-[#E1E4E0] bg-white p-2 rounded">
                  <div className="text-[#929893]">Operating Threshold (τ)</div>
                  <div className="text-[#202522] font-semibold">9,410.48</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Split-View Layout */}
      {layout === 'split-view' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#68706C]">
            <div className="flex items-center gap-2">
              <span>Left Channel:</span>
              <select
                value={splitLeft}
                onChange={(e) => setSplitLeft(e.target.value as PanelView)}
                className="rounded border border-[#E1E4E0] bg-white px-2 py-0.5 text-xs text-[#202522]"
              >
                <option value="original">Original</option>
                {!isFeatureSpace && <option value="reconstruction">Reconstruction</option>}
                {!isFeatureSpace && <option value="heatmap">Reconstruction Error Map</option>}
                <option value="mask">Ground-Truth Mask</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span>Right Channel:</span>
              <select
                value={splitRight}
                onChange={(e) => setSplitRight(e.target.value as PanelView)}
                className="rounded border border-[#E1E4E0] bg-white px-2 py-0.5 text-xs text-[#202522]"
              >
                <option value="original">Original</option>
                {!isFeatureSpace && <option value="reconstruction">Reconstruction</option>}
                {!isFeatureSpace && <option value="heatmap">Reconstruction Error Map</option>}
                <option value="mask">Ground-Truth Mask</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderPanel(splitLeft, true, true)}
            {renderPanel(splitRight, true, true)}
          </div>
        </div>
      )}

      {/* Single Focus View */}
      {layout === 'single' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-[#68706C]">
            <span>Active Channel:</span>
            <div className="inline-flex rounded border border-[#E1E4E0] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setSingleView('original')}
                className={`px-2 py-1 rounded text-xs transition-colors ${
                  singleView === 'original' ? 'bg-[#F0F5F5] font-semibold text-[#287C82]' : 'text-[#68706C]'
                }`}
              >
                Original
              </button>
              {!isFeatureSpace && (
                <button
                  type="button"
                  onClick={() => setSingleView('reconstruction')}
                  className={`px-2 py-1 rounded text-xs transition-colors ${
                    singleView === 'reconstruction' ? 'bg-[#F0F5F5] font-semibold text-[#287C82]' : 'text-[#68706C]'
                  }`}
                >
                  Reconstruction
                </button>
              )}
              {!isFeatureSpace && (
                <button
                  type="button"
                  onClick={() => setSingleView('heatmap')}
                  className={`px-2 py-1 rounded text-xs transition-colors ${
                    singleView === 'heatmap' ? 'bg-[#F0F5F5] font-semibold text-[#287C82]' : 'text-[#68706C]'
                  }`}
                >
                  Reconstruction Error
                </button>
              )}
            </div>
          </div>
          <div>{renderPanel(singleView, true, true)}</div>
        </div>
      )}
    </div>
  );
}
