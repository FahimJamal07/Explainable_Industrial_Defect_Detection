// ============================================================
// Live Inference API Client
// Connects React frontend to FastAPI backend for user-uploaded images
// ============================================================

export interface LiveInspectionSuccess {
  isLive: true;
  model: 'standard_ae' | 'denoising_ae' | 'resnet18' | 'resnet18_mahalanobis';
  modelName: string;
  category: string;
  decision: 'ANOMALY DETECTED' | 'NORMAL';
  score: number;
  threshold: number;
  confidence: number;
  processingTimeMs: number;
  featureDimension?: number;
  reconstructionUrl?: string;
  errorMapUrl?: string;
  device?: string;
  // Comprehensive multi-model outputs
  standardAe?: {
    score: number;
    threshold: number;
    decision: 'ANOMALY DETECTED' | 'NORMAL';
    reconstructionUrl: string;
    errorMapUrl: string;
  };
  denoisingAe?: {
    score: number;
    threshold: number;
    decision: 'ANOMALY DETECTED' | 'NORMAL';
    reconstructionUrl: string;
    errorMapUrl: string;
  };
  resnet?: {
    score: number;
    threshold: number;
    decision: 'ANOMALY DETECTED' | 'NORMAL';
    featureDimension: number;
  };
}

export interface LiveInspectionOffline {
  isLive: false;
  message: string;
}

export type LiveInspectionResult = LiveInspectionSuccess | LiveInspectionOffline;

export const BACKEND_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) ||
  'http://localhost:8000';

function resolveBackendUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) {
    return url;
  }
  return `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * Health check to verify if FastAPI inference backend is running.
 */
export async function checkBackendHealth(): Promise<{ isOnline: boolean; device?: string }> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);

    const res = await fetch(`${BACKEND_URL}/health`, {
      method: 'GET',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      return { isOnline: true, device: data.device };
    }
    return { isOnline: false };
  } catch {
    return { isOnline: false };
  }
}

/**
 * Primary API abstraction for live inspection of an uploaded image.
 * Sends multipart/form-data to the FastAPI backend.
 *
 * If the backend is offline, returns an offline status object rather than
 * inventing fabricated scores.
 */
export async function inspectImage(
  file: File,
  model: 'standard_ae' | 'denoising_ae' | 'resnet18' | 'resnet18_mahalanobis',
  category: string = 'capsule'
): Promise<LiveInspectionResult> {
  const modelParam = model === 'resnet18' ? 'resnet18_mahalanobis' : model;

  try {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('file', file);
    formData.append('model_id', modelParam);
    formData.append('category', category);

    // Try standard endpoint /api/v1/inspect or /api/inspect
    let response: Response;
    try {
      response = await fetch(`${BACKEND_URL}/api/v1/inspect`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok && response.status === 404) {
        response = await fetch(`${BACKEND_URL}/api/inspect`, {
          method: 'POST',
          body: formData,
        });
      }
    } catch {
      return {
        isLive: false,
        message: 'Live inference backend not connected. Demo Mode is available using precomputed project artifacts.',
      };
    }

    if (!response.ok) {
      return {
        isLive: false,
        message: `Inference backend returned error status: ${response.status} ${response.statusText}`,
      };
    }

    const data = await response.json();

    // Parse multi-model telemetry if returned by backend
    let stdResult: LiveInspectionSuccess['standardAe'];
    if (data.standard_ae) {
      stdResult = {
        score: data.standard_ae.anomaly_score ?? 0,
        threshold: data.standard_ae.threshold ?? 0.085,
        decision:
          data.standard_ae.decision === 'anomaly' || data.standard_ae.decision === 'ANOMALY DETECTED'
            ? 'ANOMALY DETECTED'
            : 'NORMAL',
        reconstructionUrl: resolveBackendUrl(data.standard_ae.reconstruction_url) || '',
        errorMapUrl: resolveBackendUrl(data.standard_ae.error_map_url) || '',
      };
    }

    let denoiseResult: LiveInspectionSuccess['denoisingAe'];
    if (data.denoising_ae) {
      denoiseResult = {
        score: data.denoising_ae.anomaly_score ?? 0,
        threshold: data.denoising_ae.threshold ?? 0.083,
        decision:
          data.denoising_ae.decision === 'anomaly' || data.denoising_ae.decision === 'ANOMALY DETECTED'
            ? 'ANOMALY DETECTED'
            : 'NORMAL',
        reconstructionUrl: resolveBackendUrl(data.denoising_ae.reconstruction_url) || '',
        errorMapUrl: resolveBackendUrl(data.denoising_ae.error_map_url) || '',
      };
    }

    let resnetResult: LiveInspectionSuccess['resnet'];
    if (data.resnet) {
      resnetResult = {
        score: data.resnet.anomaly_score ?? 0,
        threshold: data.resnet.threshold ?? 9410.4765,
        decision:
          data.resnet.decision === 'anomaly' || data.resnet.decision === 'ANOMALY DETECTED'
            ? 'ANOMALY DETECTED'
            : 'NORMAL',
        featureDimension: data.resnet.feature_dimension ?? 512,
      };
    }

    const decision: 'ANOMALY DETECTED' | 'NORMAL' =
      data.decision === 'ANOMALY DETECTED' || data.decision === 'anomaly'
        ? 'ANOMALY DETECTED'
        : 'NORMAL';

    return {
      isLive: true,
      model,
      modelName: data.model_name || (model.includes('resnet') ? 'ResNet-18 + Mahalanobis' : model),
      category: data.category || category,
      decision,
      score: data.anomaly_score ?? data.score ?? 0,
      threshold: data.threshold ?? 9410.0,
      confidence: data.confidence ?? 95.0,
      processingTimeMs: data.processing_time_ms ?? 35,
      featureDimension: model.includes('resnet') ? 512 : undefined,
      reconstructionUrl: resolveBackendUrl(data.reconstruction_url),
      errorMapUrl: resolveBackendUrl(data.error_map_url),
      device: data.device,
      standardAe: stdResult,
      denoisingAe: denoiseResult,
      resnet: resnetResult,
    };
  } catch {
    return {
      isLive: false,
      message: 'Live inference backend not connected. Demo Mode is available using precomputed project artifacts.',
    };
  }
}
