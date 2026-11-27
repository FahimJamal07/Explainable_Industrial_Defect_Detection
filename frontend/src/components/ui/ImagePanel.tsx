import { useState } from 'react';
import { Grid3X3, ZoomIn, ZoomOut, ImageOff } from 'lucide-react';
import { resolveArtifactPath } from '../../data/artifactRegistry';

export interface ImagePanelProps {
  src?: string;
  alt: string;
  label?: string;
  provenance?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  showControls?: boolean;
  anomalyScore?: number;
  threshold?: number;
  decision?: 'ANOMALY DETECTED' | 'NORMAL';
}

export default function ImagePanel({
  src,
  alt,
  label,
  provenance,
  width = '100%',
  height = '100%',
  className = '',
  showControls = true,
  anomalyScore,
  threshold: _threshold,
  decision,
}: ImagePanelProps) {
  const [zoom, setZoom] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const resolvedSrc = src ? resolveArtifactPath(src) : '';

  return (
    <div className={`group relative flex flex-col ${className}`}>
      {label && (
        <div className="mb-1.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold tracking-wide text-[#202522]">
              {label}
            </span>
            {provenance && (
              <span className="text-[10px] font-mono text-[#929893]">
                · {provenance}
              </span>
            )}
          </div>
          {showControls && (
            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={() => setZoom(!zoom)}
                className="rounded p-1 text-[#68706C] hover:bg-[#ECEFEA] hover:text-[#202522]"
                title={zoom ? 'Reset Zoom' : 'Magnify (1.25x)'}
              >
                {zoom ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setShowGrid(!showGrid)}
                className={`rounded p-1 transition-colors ${
                  showGrid ? 'bg-[#F0F5F5] text-[#287C82]' : 'text-[#68706C] hover:bg-[#ECEFEA]'
                }`}
                title="Toggle Optical Pitch Grid (32px)"
              >
                <Grid3X3 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      <div
        className={`relative overflow-hidden rounded border border-[#E1E4E0] bg-[#F8F9F7] transition-all duration-150 ${
          zoom ? 'scale-105 shadow-md z-20' : ''
        }`}
        style={{ width, height }}
      >
        {resolvedSrc && !hasError ? (
          <>
            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#F8F9F7]">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#929893]">
                  Loading...
                </span>
              </div>
            )}
            <img
              src={resolvedSrc}
              alt={alt}
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className={`h-full w-full object-contain transition-opacity duration-200 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="flex h-full w-full min-h-[180px] flex-col items-center justify-center gap-2 p-4 text-center text-[#929893]">
            <ImageOff className="h-6 w-6 text-[#A8ADA6]" />
            <span className="font-mono text-[11px] text-[#68706C]">
              {hasError ? 'Artifact image unavailable' : 'No artifact image specified'}
            </span>
            <span className="text-[10px] text-[#929893]">
              Precomputed MVTec AD research artifact
            </span>
          </div>
        )}

        {/* Optical 32px Inspection Pitch Grid */}
        {showGrid && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(40, 124, 130, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(40, 124, 130, 0.15) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          >
            <div className="absolute bottom-1.5 right-1.5 rounded border border-[#E1E4E0] bg-white/95 px-1.5 py-0.5 font-mono text-[8px] text-[#287C82]">
              32px PITCH
            </div>
          </div>
        )}

        {/* Telemetry Badge (Score / Threshold / Decision) */}
        {anomalyScore !== undefined && (
          <div className="absolute top-2 right-2 rounded border border-[#E1E4E0] bg-white/95 px-2 py-0.5 font-mono text-[10px] shadow-xs backdrop-blur-xs flex items-center gap-1.5">
            <span className="text-[#68706C]">Score:</span>
            <span className="font-semibold text-[#202522]">
              {Math.round(anomalyScore).toLocaleString()}
            </span>
            {decision && (
              <span
                className={`font-semibold ${
                  decision === 'ANOMALY DETECTED' ? 'text-[#C9544D]' : 'text-[#3F8F63]'
                }`}
              >
                · {decision === 'ANOMALY DETECTED' ? 'DEFECT' : 'PASS'}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
