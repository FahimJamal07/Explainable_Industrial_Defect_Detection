import { ShieldCheck, AlertTriangle, Gauge } from 'lucide-react';
import type { IndustrialInspectionResult } from '../../services/inferenceService';

const formatNumber = (num: number): string =>
  new Intl.NumberFormat('en-US').format(Math.round(num));

interface AnomalyScoreGaugeProps {
  result: IndustrialInspectionResult;
  className?: string;
}

export default function AnomalyScoreGauge({ result, className = '' }: AnomalyScoreGaugeProps) {
  const isAnomaly = result.decision === 'ANOMALY DETECTED';

  // Compute visualization scale
  const maxScale = Math.max(result.calibratedThreshold * 2.2, result.anomalyScore * 1.2, 100);
  const thresholdPercent = Math.min(95, Math.max(5, (result.calibratedThreshold / maxScale) * 100));
  const scorePercent = Math.min(100, Math.max(2, (result.anomalyScore / maxScale) * 100));

  return (
    <div className={`workstation-panel p-5 space-y-5 ${className}`}>
      {/* Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9DDD8] pb-3">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-[#247C83]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#202522]">
            Calibration & Anomaly Confidence Gauge
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded border border-[#D9DDD8] bg-[#F8F9F7] px-2 py-0.5 text-[11px] font-mono text-[#69716C]">
            Ratio: <strong className="text-[#202522]">{result.scoreRatio}×</strong> Threshold
          </span>
          <span className="rounded border border-[#D9DDD8] bg-[#F8F9F7] px-2 py-0.5 text-[11px] font-mono text-[#69716C]">
            Confidence: <strong className="text-[#202522]">{result.confidencePercentage}%</strong>
          </span>
        </div>
      </div>

      {/* 3 Core Metric Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Metric 1: Anomaly Score */}
        <div className="rounded border border-[#D9DDD8] bg-[#F8F9F7] p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#69716C]">
            ANOMALY SCORE
          </p>
          <p
            className={`mt-1 font-mono text-2xl font-bold tracking-tight font-tabular ${
              isAnomaly ? 'text-[#C9544D]' : 'text-[#3F8F63]'
            }`}
          >
            {result.anomalyScoreFormatted}
          </p>
          <p className="mt-1 text-[11px] text-[#929994] font-mono">
            {result.modelId === 'resnet18_mahalanobis'
              ? 'Mahalanobis distance D_M'
              : 'Max pixel residual L2'}
          </p>
        </div>

        {/* Metric 2: Calibrated Threshold */}
        <div className="rounded border border-[#D9DDD8] bg-[#F8F9F7] p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#69716C]">
            CALIBRATED THRESHOLD
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-[#C98A2E] font-tabular">
            {result.calibratedThresholdFormatted}
          </p>
          <p className="mt-1 text-[11px] text-[#929994] font-mono">
            97.5th percentile boundary
          </p>
        </div>

        {/* Metric 3: Decision */}
        <div
          className={`rounded border p-3.5 flex flex-col justify-between ${
            isAnomaly
              ? 'border-[#F2C7C4] bg-[#FDF3F2]'
              : 'border-[#BCDBC9] bg-[#F2F8F4]'
          }`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#69716C]">
            DECISION
          </p>
          <div className="flex items-center gap-2 mt-1">
            {isAnomaly ? (
              <AlertTriangle className="h-5 w-5 text-[#C9544D] shrink-0" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-[#3F8F63] shrink-0" />
            )}
            <span
              className={`font-mono text-lg font-bold tracking-tight ${
                isAnomaly ? 'text-[#C9544D]' : 'text-[#3F8F63]'
              }`}
            >
              {result.decision}
            </span>
          </div>
          <p
            className={`mt-1 text-[11px] font-mono ${
              isAnomaly ? 'text-[#A83C36]' : 'text-[#2F724E]'
            }`}
          >
            Margin: {result.operatingMarginFormatted} pts
          </p>
        </div>
      </div>

      {/* Visual Calibration Gauge Bar */}
      <div className="space-y-2 rounded border border-[#D9DDD8] bg-[#F8F9F7] p-4">
        <div className="flex justify-between items-center text-xs">
          <span className="text-[#69716C] font-medium">Relative Distance to Calibration Threshold</span>
          <span className="font-mono text-xs font-semibold">
            {isAnomaly ? (
              <span className="text-[#C9544D]">• Defect Region (+Margin)</span>
            ) : (
              <span className="text-[#3F8F63]">• Nominal Region (Safe)</span>
            )}
          </span>
        </div>

        {/* Gauge Track */}
        <div className="relative h-7 w-full rounded border border-[#D9DDD8] bg-white overflow-hidden">
          {/* Nominal Zone (0 to threshold) */}
          <div
            className="absolute top-0 bottom-0 left-0 bg-[#EAF4EE] border-r border-[#C98A2E]"
            style={{ width: `${thresholdPercent}%` }}
          >
            <span className="absolute left-2 top-1 text-[9px] font-mono font-semibold uppercase tracking-wider text-[#2F724E]">
              Nominal Zone
            </span>
          </div>

          {/* Anomaly Zone (threshold to max) */}
          <div
            className="absolute top-0 bottom-0 right-0 bg-[#FCEEEC]"
            style={{ left: `${thresholdPercent}%` }}
          >
            <span className="absolute right-2 top-1 text-[9px] font-mono font-semibold uppercase tracking-wider text-[#B83E38]">
              Defect Zone
            </span>
          </div>

          {/* Threshold Boundary Marker */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#C98A2E] z-20"
            style={{ left: `${thresholdPercent}%` }}
          />

          {/* Score needle / cursor */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-[#202522] z-30 shadow-xs"
            style={{ left: `${scorePercent}%` }}
          >
            <div
              className={`absolute -bottom-5 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.2 text-[9px] font-mono font-bold border ${
                isAnomaly
                  ? 'bg-[#C9544D] text-white border-[#A83C36]'
                  : 'bg-[#3F8F63] text-white border-[#2F724E]'
              }`}
            >
              Score: {result.anomalyScoreFormatted}
            </div>
          </div>
        </div>

        {/* Lower Gauge Legend */}
        <div className="flex justify-between items-center text-[10px] font-mono text-[#69716C] pt-3">
          <span>0 (Baseline)</span>
          <span className="text-[#C98A2E] font-semibold">
            τ = {result.calibratedThresholdFormatted}
          </span>
          <span>Scale Max: {formatNumber(maxScale)}</span>
        </div>
      </div>

      {/* Technical Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="rounded border border-[#D9DDD8] bg-white p-2.5">
          <span className="text-[10px] text-[#929994] uppercase font-bold block">BACKBONE MODEL</span>
          <span className="font-mono text-[#247C83] font-semibold truncate block mt-0.5">
            {result.modelName}
          </span>
        </div>

        <div className="rounded border border-[#D9DDD8] bg-white p-2.5">
          <span className="text-[10px] text-[#929994] uppercase font-bold block">FEATURE SPACE</span>
          <span className="font-mono text-[#202522] block mt-0.5">
            {result.technicalDetails.featureDimension}D Embedding
          </span>
        </div>

        <div className="rounded border border-[#D9DDD8] bg-white p-2.5">
          <span className="text-[10px] text-[#929994] uppercase font-bold block">EXECUTION LATENCY</span>
          <span className="font-mono text-[#202522] block mt-0.5">
            {result.processingTimeMs} ms ({result.mode === 'backend' ? 'FastAPI' : 'Local Demo'})
          </span>
        </div>

        <div className="rounded border border-[#D9DDD8] bg-white p-2.5">
          <span className="text-[10px] text-[#929994] uppercase font-bold block">OPERATING POINT</span>
          <span className="font-mono text-[#202522] block mt-0.5">
            {result.technicalDetails.operatingPercentile}
          </span>
        </div>
      </div>
    </div>
  );
}
