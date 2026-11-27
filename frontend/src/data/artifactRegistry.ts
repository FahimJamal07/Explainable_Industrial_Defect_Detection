// ============================================================
// Authoritative Artifact Registry & Path Resolver
// AUTO-GENERATED from D:\DLCV\frontend\public\assets\web_artifacts\
// Run: node scripts/validate_and_sync_artifacts.mjs
// Browser Asset Base: /assets/web_artifacts/
// ============================================================

export const ARTIFACT_BASE = '/assets/web_artifacts';

/**
 * Centralized Asset Resolver
 * Resolves any artifact relative path (e.g. 'originals/example.png')
 * to browser runtime URL ('/assets/web_artifacts/originals/example.png').
 * Prevents Windows filesystem paths and Colab paths from entering React runtime.
 */
export function resolveArtifactPath(path: string | null | undefined): string {
  if (!path) return '';

  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:') || path.startsWith('data:')) {
    return path;
  }

  if (path.startsWith('/assets/web_artifacts/')) {
    return path;
  }

  // Strip leading slashes and prefix with authoritative base
  return `${ARTIFACT_BASE}/${path.replace(/^\/+/, '')}`;
}

// ── Types Matching Actual Artifact JSON Schemas ─────────────

export interface ImageArtifact {
  id: string;
  category: string;
  defect: string;
  original: string; // relative path under /assets/web_artifacts/
  standard_ae: {
    reconstruction: string;
    error_map: string;
  };
  denoising_ae: {
    reconstruction: string;
    error_map: string;
  };
  source_path?: string;
  // Resolved URLs for convenient consumption
  originalUrl: string;
  standardAeReconstructionUrl: string;
  standardAeErrorMapUrl: string;
  denoisingAeReconstructionUrl: string;
  denoisingAeErrorMapUrl: string;
  // Model scores & thresholds from experiment
  score: number;
  threshold: number;
  decision: 'ANOMALY DETECTED' | 'NORMAL';
}

export interface QualitativeExample {
  id: string;
  category: string;
  defect: string;
  original: string;
  originalUrl: string;
  standardAutoencoder: {
    reconstruction: string;
    errorMap: string;
    reconstructionUrl: string;
    errorMapUrl: string;
  };
  denoisingAutoencoder: {
    reconstruction: string;
    errorMap: string;
    reconstructionUrl: string;
    errorMapUrl: string;
  };
  // Case categorization & diagnosis
  caseType: 'true_positive' | 'false_positive' | 'false_negative' | 'true_negative';
  label: string;
  explanation: string;
  score: number;
  threshold: number;
  decision: 'ANOMALY DETECTED' | 'NORMAL';
}

export interface ModelResultArtifact {
  model: string;
  imageAuroc: number;
  precision: number;
  recall: number;
  f1: number;
  pixelAuroc: number | null;
  pixelIou: number | null;
  pixelDice: number | null;
}

export interface CategoryResultArtifact {
  category: string;
  n: number;
  normal: number;
  defect: number;
  auroc: number;
  meanNormalScore: number;
  meanDefectScore: number;
}

export interface DefectResultArtifact {
  category: string;
  defect: string;
  nDefect: number;
  nGood: number;
  auroc: number;
  meanDefectScore: number;
  meanGoodScore: number;
}

export interface ThresholdResultArtifact {
  thresholdName: string;
  thresholdValue: number;
  precision: number;
  recall: number;
  f1: number;
  specificity: number;
  tp: number;
  fp: number;
  tn: number;
  fn: number;
}

// ── Raw Data from Official Experiment Artifacts ─────────────

const RAW_IMAGE_ARTIFACTS = [
  {
    "id": "bottle_broken_large_0000",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0000_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0000_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0000_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0000_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0000_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/000-94.png"
  },
  {
    "id": "bottle_broken_large_0001",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0001_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0001_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0001_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0001_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0001_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/002-94.png"
  },
  {
    "id": "bottle_broken_large_0002",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0002_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0002_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0002_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0002_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0002_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/004-94.png"
  },
  {
    "id": "bottle_broken_large_0003",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0003_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0003_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0003_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0003_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0003_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/010-83.png"
  },
  {
    "id": "bottle_broken_large_0004",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0004_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0004_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0004_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0004_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0004_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/011-81.png"
  },
  {
    "id": "bottle_broken_large_0005",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0005_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0005_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0005_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0005_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0005_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/013-77.png"
  },
  {
    "id": "bottle_broken_large_0006",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0006_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_large_0006_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_large_0006_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_large_0006_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_large_0006_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/019-47.png"
  },
  {
    "id": "bottle_broken_small_0007",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0007_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_small_0007_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_small_0007_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_small_0007_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_small_0007_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/002-93.png"
  },
  {
    "id": "bottle_broken_small_0008",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0008_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_small_0008_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_small_0008_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_small_0008_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_small_0008_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/005-93.png"
  },
  {
    "id": "bottle_broken_small_0009",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0009_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_small_0009_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_small_0009_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_small_0009_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_small_0009_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/007-93.png"
  },
  {
    "id": "bottle_broken_small_0010",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0010_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_small_0010_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_small_0010_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_small_0010_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_small_0010_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/015-74.png"
  },
  {
    "id": "bottle_broken_small_0011",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0011_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_broken_small_0011_reconstruction.png",
      "error_map": "standard_ae/bottle_broken_small_0011_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_broken_small_0011_reconstruction.png",
      "error_map": "denoising_ae/bottle_broken_small_0011_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/021-42.png"
  },
  {
    "id": "bottle_contamination_0012",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0012_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_contamination_0012_reconstruction.png",
      "error_map": "standard_ae/bottle_contamination_0012_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_contamination_0012_reconstruction.png",
      "error_map": "denoising_ae/bottle_contamination_0012_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/001-96.png"
  },
  {
    "id": "bottle_contamination_0013",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0013_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_contamination_0013_reconstruction.png",
      "error_map": "standard_ae/bottle_contamination_0013_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_contamination_0013_reconstruction.png",
      "error_map": "denoising_ae/bottle_contamination_0013_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/010-85.png"
  },
  {
    "id": "bottle_contamination_0014",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0014_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_contamination_0014_reconstruction.png",
      "error_map": "standard_ae/bottle_contamination_0014_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_contamination_0014_reconstruction.png",
      "error_map": "denoising_ae/bottle_contamination_0014_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/014-78.png"
  },
  {
    "id": "bottle_contamination_0015",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0015_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_contamination_0015_reconstruction.png",
      "error_map": "standard_ae/bottle_contamination_0015_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_contamination_0015_reconstruction.png",
      "error_map": "denoising_ae/bottle_contamination_0015_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_50/013-79.png"
  },
  {
    "id": "bottle_good_0016",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0016_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_good_0016_reconstruction.png",
      "error_map": "standard_ae/bottle_good_0016_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_good_0016_reconstruction.png",
      "error_map": "denoising_ae/bottle_good_0016_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/003-95.png"
  },
  {
    "id": "bottle_good_0017",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0017_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_good_0017_reconstruction.png",
      "error_map": "standard_ae/bottle_good_0017_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_good_0017_reconstruction.png",
      "error_map": "denoising_ae/bottle_good_0017_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/011-82.png"
  },
  {
    "id": "bottle_good_0018",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0018_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_good_0018_reconstruction.png",
      "error_map": "standard_ae/bottle_good_0018_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_good_0018_reconstruction.png",
      "error_map": "denoising_ae/bottle_good_0018_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/012-79.png"
  },
  {
    "id": "bottle_good_0019",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0019_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/bottle_good_0019_reconstruction.png",
      "error_map": "standard_ae/bottle_good_0019_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/bottle_good_0019_reconstruction.png",
      "error_map": "denoising_ae/bottle_good_0019_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_49/014-77.png"
  },
  {
    "id": "capsule_crack_0020",
    "category": "capsule",
    "defect": "crack",
    "original": "originals/capsule_crack_0020_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_crack_0020_reconstruction.png",
      "error_map": "standard_ae/capsule_crack_0020_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_crack_0020_reconstruction.png",
      "error_map": "denoising_ae/capsule_crack_0020_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/015-7.png"
  },
  {
    "id": "capsule_crack_0021",
    "category": "capsule",
    "defect": "crack",
    "original": "originals/capsule_crack_0021_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_crack_0021_reconstruction.png",
      "error_map": "standard_ae/capsule_crack_0021_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_crack_0021_reconstruction.png",
      "error_map": "denoising_ae/capsule_crack_0021_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/021-5.png"
  },
  {
    "id": "capsule_faulty_imprint_0022",
    "category": "capsule",
    "defect": "faulty_imprint",
    "original": "originals/capsule_faulty_imprint_0022_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_faulty_imprint_0022_reconstruction.png",
      "error_map": "standard_ae/capsule_faulty_imprint_0022_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_faulty_imprint_0022_reconstruction.png",
      "error_map": "denoising_ae/capsule_faulty_imprint_0022_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/010-12.png"
  },
  {
    "id": "capsule_faulty_imprint_0023",
    "category": "capsule",
    "defect": "faulty_imprint",
    "original": "originals/capsule_faulty_imprint_0023_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_faulty_imprint_0023_reconstruction.png",
      "error_map": "standard_ae/capsule_faulty_imprint_0023_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_faulty_imprint_0023_reconstruction.png",
      "error_map": "denoising_ae/capsule_faulty_imprint_0023_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/011-11.png"
  },
  {
    "id": "capsule_good_0024",
    "category": "capsule",
    "defect": "good",
    "original": "originals/capsule_good_0024_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_good_0024_reconstruction.png",
      "error_map": "standard_ae/capsule_good_0024_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_good_0024_reconstruction.png",
      "error_map": "denoising_ae/capsule_good_0024_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/004-18.png"
  },
  {
    "id": "capsule_good_0025",
    "category": "capsule",
    "defect": "good",
    "original": "originals/capsule_good_0025_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_good_0025_reconstruction.png",
      "error_map": "standard_ae/capsule_good_0025_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_good_0025_reconstruction.png",
      "error_map": "denoising_ae/capsule_good_0025_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/012-10.png"
  },
  {
    "id": "capsule_good_0026",
    "category": "capsule",
    "defect": "good",
    "original": "originals/capsule_good_0026_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_good_0026_reconstruction.png",
      "error_map": "standard_ae/capsule_good_0026_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_good_0026_reconstruction.png",
      "error_map": "denoising_ae/capsule_good_0026_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/022-7.png"
  },
  {
    "id": "capsule_poke_0027",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0027_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_poke_0027_reconstruction.png",
      "error_map": "standard_ae/capsule_poke_0027_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_poke_0027_reconstruction.png",
      "error_map": "denoising_ae/capsule_poke_0027_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/004-17.png"
  },
  {
    "id": "capsule_poke_0028",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0028_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_poke_0028_reconstruction.png",
      "error_map": "standard_ae/capsule_poke_0028_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_poke_0028_reconstruction.png",
      "error_map": "denoising_ae/capsule_poke_0028_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/005-17.png"
  },
  {
    "id": "capsule_poke_0029",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0029_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_poke_0029_reconstruction.png",
      "error_map": "standard_ae/capsule_poke_0029_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_poke_0029_reconstruction.png",
      "error_map": "denoising_ae/capsule_poke_0029_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/008-16.png"
  },
  {
    "id": "capsule_poke_0030",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0030_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_poke_0030_reconstruction.png",
      "error_map": "standard_ae/capsule_poke_0030_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_poke_0030_reconstruction.png",
      "error_map": "denoising_ae/capsule_poke_0030_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/009-16.png"
  },
  {
    "id": "capsule_poke_0031",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0031_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_poke_0031_reconstruction.png",
      "error_map": "standard_ae/capsule_poke_0031_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_poke_0031_reconstruction.png",
      "error_map": "denoising_ae/capsule_poke_0031_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/016-9.png"
  },
  {
    "id": "capsule_scratch_0032",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0032_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_scratch_0032_reconstruction.png",
      "error_map": "standard_ae/capsule_scratch_0032_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_scratch_0032_reconstruction.png",
      "error_map": "denoising_ae/capsule_scratch_0032_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/003-16.png"
  },
  {
    "id": "capsule_scratch_0033",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0033_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_scratch_0033_reconstruction.png",
      "error_map": "standard_ae/capsule_scratch_0033_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_scratch_0033_reconstruction.png",
      "error_map": "denoising_ae/capsule_scratch_0033_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/008-15.png"
  },
  {
    "id": "capsule_scratch_0034",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0034_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_scratch_0034_reconstruction.png",
      "error_map": "standard_ae/capsule_scratch_0034_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_scratch_0034_reconstruction.png",
      "error_map": "denoising_ae/capsule_scratch_0034_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/010-9.png"
  },
  {
    "id": "capsule_scratch_0035",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0035_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_scratch_0035_reconstruction.png",
      "error_map": "standard_ae/capsule_scratch_0035_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_scratch_0035_reconstruction.png",
      "error_map": "denoising_ae/capsule_scratch_0035_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/013-8.png"
  },
  {
    "id": "capsule_scratch_0036",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0036_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_scratch_0036_reconstruction.png",
      "error_map": "standard_ae/capsule_scratch_0036_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_scratch_0036_reconstruction.png",
      "error_map": "denoising_ae/capsule_scratch_0036_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_8/015-8.png"
  },
  {
    "id": "capsule_scratch_0037",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0037_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_scratch_0037_reconstruction.png",
      "error_map": "standard_ae/capsule_scratch_0037_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_scratch_0037_reconstruction.png",
      "error_map": "denoising_ae/capsule_scratch_0037_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/019-7.png"
  },
  {
    "id": "capsule_squeeze_0038",
    "category": "capsule",
    "defect": "squeeze",
    "original": "originals/capsule_squeeze_0038_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_squeeze_0038_reconstruction.png",
      "error_map": "standard_ae/capsule_squeeze_0038_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_squeeze_0038_reconstruction.png",
      "error_map": "denoising_ae/capsule_squeeze_0038_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/001-20.png"
  },
  {
    "id": "capsule_squeeze_0039",
    "category": "capsule",
    "defect": "squeeze",
    "original": "originals/capsule_squeeze_0039_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/capsule_squeeze_0039_reconstruction.png",
      "error_map": "standard_ae/capsule_squeeze_0039_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/capsule_squeeze_0039_reconstruction.png",
      "error_map": "denoising_ae/capsule_squeeze_0039_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_9/008-19.png"
  },
  {
    "id": "metal_nut_bent_0040",
    "category": "metal_nut",
    "defect": "bent",
    "original": "originals/metal_nut_bent_0040_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_bent_0040_reconstruction.png",
      "error_map": "standard_ae/metal_nut_bent_0040_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_bent_0040_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_bent_0040_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_13/005-26.png"
  },
  {
    "id": "metal_nut_bent_0041",
    "category": "metal_nut",
    "defect": "bent",
    "original": "originals/metal_nut_bent_0041_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_bent_0041_reconstruction.png",
      "error_map": "standard_ae/metal_nut_bent_0041_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_bent_0041_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_bent_0041_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_13/006-26.png"
  },
  {
    "id": "metal_nut_bent_0042",
    "category": "metal_nut",
    "defect": "bent",
    "original": "originals/metal_nut_bent_0042_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_bent_0042_reconstruction.png",
      "error_map": "standard_ae/metal_nut_bent_0042_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_bent_0042_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_bent_0042_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_13/018-18.png"
  },
  {
    "id": "metal_nut_color_0043",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0043_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_color_0043_reconstruction.png",
      "error_map": "standard_ae/metal_nut_color_0043_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_color_0043_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_color_0043_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/002-22.png"
  },
  {
    "id": "metal_nut_color_0044",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0044_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_color_0044_reconstruction.png",
      "error_map": "standard_ae/metal_nut_color_0044_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_color_0044_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_color_0044_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/005-22.png"
  },
  {
    "id": "metal_nut_color_0045",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0045_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_color_0045_reconstruction.png",
      "error_map": "standard_ae/metal_nut_color_0045_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_color_0045_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_color_0045_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/011-14.png"
  },
  {
    "id": "metal_nut_color_0046",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0046_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_color_0046_reconstruction.png",
      "error_map": "standard_ae/metal_nut_color_0046_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_color_0046_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_color_0046_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/015-14.png"
  },
  {
    "id": "metal_nut_color_0047",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0047_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_color_0047_reconstruction.png",
      "error_map": "standard_ae/metal_nut_color_0047_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_color_0047_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_color_0047_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/021-10.png"
  },
  {
    "id": "metal_nut_flip_0048",
    "category": "metal_nut",
    "defect": "flip",
    "original": "originals/metal_nut_flip_0048_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_flip_0048_reconstruction.png",
      "error_map": "standard_ae/metal_nut_flip_0048_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_flip_0048_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_flip_0048_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/012-15.png"
  },
  {
    "id": "metal_nut_flip_0049",
    "category": "metal_nut",
    "defect": "flip",
    "original": "originals/metal_nut_flip_0049_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_flip_0049_reconstruction.png",
      "error_map": "standard_ae/metal_nut_flip_0049_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_flip_0049_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_flip_0049_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/015-15.png"
  },
  {
    "id": "metal_nut_flip_0050",
    "category": "metal_nut",
    "defect": "flip",
    "original": "originals/metal_nut_flip_0050_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_flip_0050_reconstruction.png",
      "error_map": "standard_ae/metal_nut_flip_0050_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_flip_0050_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_flip_0050_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/020-13.png"
  },
  {
    "id": "metal_nut_good_0051",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0051_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_good_0051_reconstruction.png",
      "error_map": "standard_ae/metal_nut_good_0051_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_good_0051_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_good_0051_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/008-24.png"
  },
  {
    "id": "metal_nut_good_0052",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0052_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_good_0052_reconstruction.png",
      "error_map": "standard_ae/metal_nut_good_0052_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_good_0052_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_good_0052_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/013-17.png"
  },
  {
    "id": "metal_nut_good_0053",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0053_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_good_0053_reconstruction.png",
      "error_map": "standard_ae/metal_nut_good_0053_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_good_0053_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_good_0053_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/015-17.png"
  },
  {
    "id": "metal_nut_good_0054",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0054_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_good_0054_reconstruction.png",
      "error_map": "standard_ae/metal_nut_good_0054_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_good_0054_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_good_0054_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/016-17.png"
  },
  {
    "id": "metal_nut_good_0055",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0055_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_good_0055_reconstruction.png",
      "error_map": "standard_ae/metal_nut_good_0055_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_good_0055_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_good_0055_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/017-17.png"
  },
  {
    "id": "metal_nut_scratch_0056",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0056_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_scratch_0056_reconstruction.png",
      "error_map": "standard_ae/metal_nut_scratch_0056_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0056_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_scratch_0056_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/002-24.png"
  },
  {
    "id": "metal_nut_scratch_0057",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0057_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_scratch_0057_reconstruction.png",
      "error_map": "standard_ae/metal_nut_scratch_0057_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0057_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_scratch_0057_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/010-17.png"
  },
  {
    "id": "metal_nut_scratch_0058",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0058_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_scratch_0058_reconstruction.png",
      "error_map": "standard_ae/metal_nut_scratch_0058_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0058_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_scratch_0058_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/017-16.png"
  },
  {
    "id": "metal_nut_scratch_0059",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0059_original.png",
    "standard_ae": {
      "reconstruction": "standard_ae/metal_nut_scratch_0059_reconstruction.png",
      "error_map": "standard_ae/metal_nut_scratch_0059_error_map.png"
    },
    "denoising_ae": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0059_reconstruction.png",
      "error_map": "denoising_ae/metal_nut_scratch_0059_error_map.png"
    },
    "source_path": "/root/fiftyone/huggingface/hub/Voxel51/mvtec-ad/data/data_12/019-15.png"
  }
];

const RAW_QUALITATIVE_EXAMPLES = [
  {
    "id": "bottle_broken_large_0000",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0000_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0000_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0000_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0000_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0000_error_map.png"
    }
  },
  {
    "id": "bottle_broken_large_0001",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0001_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0001_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0001_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0001_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0001_error_map.png"
    }
  },
  {
    "id": "bottle_broken_large_0002",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0002_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0002_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0002_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0002_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0002_error_map.png"
    }
  },
  {
    "id": "bottle_broken_large_0003",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0003_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0003_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0003_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0003_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0003_error_map.png"
    }
  },
  {
    "id": "bottle_broken_large_0004",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0004_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0004_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0004_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0004_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0004_error_map.png"
    }
  },
  {
    "id": "bottle_broken_large_0005",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0005_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0005_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0005_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0005_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0005_error_map.png"
    }
  },
  {
    "id": "bottle_broken_large_0006",
    "category": "bottle",
    "defect": "broken_large",
    "original": "originals/bottle_broken_large_0006_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_large_0006_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_large_0006_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_large_0006_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_large_0006_error_map.png"
    }
  },
  {
    "id": "bottle_broken_small_0007",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0007_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_small_0007_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_small_0007_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_small_0007_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_small_0007_error_map.png"
    }
  },
  {
    "id": "bottle_broken_small_0008",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0008_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_small_0008_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_small_0008_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_small_0008_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_small_0008_error_map.png"
    }
  },
  {
    "id": "bottle_broken_small_0009",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0009_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_small_0009_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_small_0009_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_small_0009_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_small_0009_error_map.png"
    }
  },
  {
    "id": "bottle_broken_small_0010",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0010_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_small_0010_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_small_0010_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_small_0010_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_small_0010_error_map.png"
    }
  },
  {
    "id": "bottle_broken_small_0011",
    "category": "bottle",
    "defect": "broken_small",
    "original": "originals/bottle_broken_small_0011_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_broken_small_0011_reconstruction.png",
      "errorMap": "standard_ae/bottle_broken_small_0011_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_broken_small_0011_reconstruction.png",
      "errorMap": "denoising_ae/bottle_broken_small_0011_error_map.png"
    }
  },
  {
    "id": "bottle_contamination_0012",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0012_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_contamination_0012_reconstruction.png",
      "errorMap": "standard_ae/bottle_contamination_0012_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_contamination_0012_reconstruction.png",
      "errorMap": "denoising_ae/bottle_contamination_0012_error_map.png"
    }
  },
  {
    "id": "bottle_contamination_0013",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0013_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_contamination_0013_reconstruction.png",
      "errorMap": "standard_ae/bottle_contamination_0013_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_contamination_0013_reconstruction.png",
      "errorMap": "denoising_ae/bottle_contamination_0013_error_map.png"
    }
  },
  {
    "id": "bottle_contamination_0014",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0014_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_contamination_0014_reconstruction.png",
      "errorMap": "standard_ae/bottle_contamination_0014_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_contamination_0014_reconstruction.png",
      "errorMap": "denoising_ae/bottle_contamination_0014_error_map.png"
    }
  },
  {
    "id": "bottle_contamination_0015",
    "category": "bottle",
    "defect": "contamination",
    "original": "originals/bottle_contamination_0015_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_contamination_0015_reconstruction.png",
      "errorMap": "standard_ae/bottle_contamination_0015_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_contamination_0015_reconstruction.png",
      "errorMap": "denoising_ae/bottle_contamination_0015_error_map.png"
    }
  },
  {
    "id": "bottle_good_0016",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0016_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_good_0016_reconstruction.png",
      "errorMap": "standard_ae/bottle_good_0016_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_good_0016_reconstruction.png",
      "errorMap": "denoising_ae/bottle_good_0016_error_map.png"
    }
  },
  {
    "id": "bottle_good_0017",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0017_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_good_0017_reconstruction.png",
      "errorMap": "standard_ae/bottle_good_0017_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_good_0017_reconstruction.png",
      "errorMap": "denoising_ae/bottle_good_0017_error_map.png"
    }
  },
  {
    "id": "bottle_good_0018",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0018_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_good_0018_reconstruction.png",
      "errorMap": "standard_ae/bottle_good_0018_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_good_0018_reconstruction.png",
      "errorMap": "denoising_ae/bottle_good_0018_error_map.png"
    }
  },
  {
    "id": "bottle_good_0019",
    "category": "bottle",
    "defect": "good",
    "original": "originals/bottle_good_0019_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/bottle_good_0019_reconstruction.png",
      "errorMap": "standard_ae/bottle_good_0019_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/bottle_good_0019_reconstruction.png",
      "errorMap": "denoising_ae/bottle_good_0019_error_map.png"
    }
  },
  {
    "id": "capsule_crack_0020",
    "category": "capsule",
    "defect": "crack",
    "original": "originals/capsule_crack_0020_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_crack_0020_reconstruction.png",
      "errorMap": "standard_ae/capsule_crack_0020_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_crack_0020_reconstruction.png",
      "errorMap": "denoising_ae/capsule_crack_0020_error_map.png"
    }
  },
  {
    "id": "capsule_crack_0021",
    "category": "capsule",
    "defect": "crack",
    "original": "originals/capsule_crack_0021_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_crack_0021_reconstruction.png",
      "errorMap": "standard_ae/capsule_crack_0021_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_crack_0021_reconstruction.png",
      "errorMap": "denoising_ae/capsule_crack_0021_error_map.png"
    }
  },
  {
    "id": "capsule_faulty_imprint_0022",
    "category": "capsule",
    "defect": "faulty_imprint",
    "original": "originals/capsule_faulty_imprint_0022_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_faulty_imprint_0022_reconstruction.png",
      "errorMap": "standard_ae/capsule_faulty_imprint_0022_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_faulty_imprint_0022_reconstruction.png",
      "errorMap": "denoising_ae/capsule_faulty_imprint_0022_error_map.png"
    }
  },
  {
    "id": "capsule_faulty_imprint_0023",
    "category": "capsule",
    "defect": "faulty_imprint",
    "original": "originals/capsule_faulty_imprint_0023_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_faulty_imprint_0023_reconstruction.png",
      "errorMap": "standard_ae/capsule_faulty_imprint_0023_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_faulty_imprint_0023_reconstruction.png",
      "errorMap": "denoising_ae/capsule_faulty_imprint_0023_error_map.png"
    }
  },
  {
    "id": "capsule_good_0024",
    "category": "capsule",
    "defect": "good",
    "original": "originals/capsule_good_0024_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_good_0024_reconstruction.png",
      "errorMap": "standard_ae/capsule_good_0024_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_good_0024_reconstruction.png",
      "errorMap": "denoising_ae/capsule_good_0024_error_map.png"
    }
  },
  {
    "id": "capsule_good_0025",
    "category": "capsule",
    "defect": "good",
    "original": "originals/capsule_good_0025_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_good_0025_reconstruction.png",
      "errorMap": "standard_ae/capsule_good_0025_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_good_0025_reconstruction.png",
      "errorMap": "denoising_ae/capsule_good_0025_error_map.png"
    }
  },
  {
    "id": "capsule_good_0026",
    "category": "capsule",
    "defect": "good",
    "original": "originals/capsule_good_0026_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_good_0026_reconstruction.png",
      "errorMap": "standard_ae/capsule_good_0026_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_good_0026_reconstruction.png",
      "errorMap": "denoising_ae/capsule_good_0026_error_map.png"
    }
  },
  {
    "id": "capsule_poke_0027",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0027_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_poke_0027_reconstruction.png",
      "errorMap": "standard_ae/capsule_poke_0027_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_poke_0027_reconstruction.png",
      "errorMap": "denoising_ae/capsule_poke_0027_error_map.png"
    }
  },
  {
    "id": "capsule_poke_0028",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0028_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_poke_0028_reconstruction.png",
      "errorMap": "standard_ae/capsule_poke_0028_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_poke_0028_reconstruction.png",
      "errorMap": "denoising_ae/capsule_poke_0028_error_map.png"
    }
  },
  {
    "id": "capsule_poke_0029",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0029_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_poke_0029_reconstruction.png",
      "errorMap": "standard_ae/capsule_poke_0029_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_poke_0029_reconstruction.png",
      "errorMap": "denoising_ae/capsule_poke_0029_error_map.png"
    }
  },
  {
    "id": "capsule_poke_0030",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0030_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_poke_0030_reconstruction.png",
      "errorMap": "standard_ae/capsule_poke_0030_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_poke_0030_reconstruction.png",
      "errorMap": "denoising_ae/capsule_poke_0030_error_map.png"
    }
  },
  {
    "id": "capsule_poke_0031",
    "category": "capsule",
    "defect": "poke",
    "original": "originals/capsule_poke_0031_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_poke_0031_reconstruction.png",
      "errorMap": "standard_ae/capsule_poke_0031_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_poke_0031_reconstruction.png",
      "errorMap": "denoising_ae/capsule_poke_0031_error_map.png"
    }
  },
  {
    "id": "capsule_scratch_0032",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0032_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_scratch_0032_reconstruction.png",
      "errorMap": "standard_ae/capsule_scratch_0032_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_scratch_0032_reconstruction.png",
      "errorMap": "denoising_ae/capsule_scratch_0032_error_map.png"
    }
  },
  {
    "id": "capsule_scratch_0033",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0033_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_scratch_0033_reconstruction.png",
      "errorMap": "standard_ae/capsule_scratch_0033_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_scratch_0033_reconstruction.png",
      "errorMap": "denoising_ae/capsule_scratch_0033_error_map.png"
    }
  },
  {
    "id": "capsule_scratch_0034",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0034_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_scratch_0034_reconstruction.png",
      "errorMap": "standard_ae/capsule_scratch_0034_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_scratch_0034_reconstruction.png",
      "errorMap": "denoising_ae/capsule_scratch_0034_error_map.png"
    }
  },
  {
    "id": "capsule_scratch_0035",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0035_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_scratch_0035_reconstruction.png",
      "errorMap": "standard_ae/capsule_scratch_0035_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_scratch_0035_reconstruction.png",
      "errorMap": "denoising_ae/capsule_scratch_0035_error_map.png"
    }
  },
  {
    "id": "capsule_scratch_0036",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0036_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_scratch_0036_reconstruction.png",
      "errorMap": "standard_ae/capsule_scratch_0036_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_scratch_0036_reconstruction.png",
      "errorMap": "denoising_ae/capsule_scratch_0036_error_map.png"
    }
  },
  {
    "id": "capsule_scratch_0037",
    "category": "capsule",
    "defect": "scratch",
    "original": "originals/capsule_scratch_0037_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_scratch_0037_reconstruction.png",
      "errorMap": "standard_ae/capsule_scratch_0037_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_scratch_0037_reconstruction.png",
      "errorMap": "denoising_ae/capsule_scratch_0037_error_map.png"
    }
  },
  {
    "id": "capsule_squeeze_0038",
    "category": "capsule",
    "defect": "squeeze",
    "original": "originals/capsule_squeeze_0038_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_squeeze_0038_reconstruction.png",
      "errorMap": "standard_ae/capsule_squeeze_0038_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_squeeze_0038_reconstruction.png",
      "errorMap": "denoising_ae/capsule_squeeze_0038_error_map.png"
    }
  },
  {
    "id": "capsule_squeeze_0039",
    "category": "capsule",
    "defect": "squeeze",
    "original": "originals/capsule_squeeze_0039_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/capsule_squeeze_0039_reconstruction.png",
      "errorMap": "standard_ae/capsule_squeeze_0039_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/capsule_squeeze_0039_reconstruction.png",
      "errorMap": "denoising_ae/capsule_squeeze_0039_error_map.png"
    }
  },
  {
    "id": "metal_nut_bent_0040",
    "category": "metal_nut",
    "defect": "bent",
    "original": "originals/metal_nut_bent_0040_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_bent_0040_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_bent_0040_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_bent_0040_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_bent_0040_error_map.png"
    }
  },
  {
    "id": "metal_nut_bent_0041",
    "category": "metal_nut",
    "defect": "bent",
    "original": "originals/metal_nut_bent_0041_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_bent_0041_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_bent_0041_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_bent_0041_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_bent_0041_error_map.png"
    }
  },
  {
    "id": "metal_nut_bent_0042",
    "category": "metal_nut",
    "defect": "bent",
    "original": "originals/metal_nut_bent_0042_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_bent_0042_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_bent_0042_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_bent_0042_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_bent_0042_error_map.png"
    }
  },
  {
    "id": "metal_nut_color_0043",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0043_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_color_0043_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_color_0043_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_color_0043_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_color_0043_error_map.png"
    }
  },
  {
    "id": "metal_nut_color_0044",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0044_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_color_0044_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_color_0044_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_color_0044_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_color_0044_error_map.png"
    }
  },
  {
    "id": "metal_nut_color_0045",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0045_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_color_0045_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_color_0045_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_color_0045_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_color_0045_error_map.png"
    }
  },
  {
    "id": "metal_nut_color_0046",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0046_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_color_0046_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_color_0046_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_color_0046_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_color_0046_error_map.png"
    }
  },
  {
    "id": "metal_nut_color_0047",
    "category": "metal_nut",
    "defect": "color",
    "original": "originals/metal_nut_color_0047_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_color_0047_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_color_0047_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_color_0047_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_color_0047_error_map.png"
    }
  },
  {
    "id": "metal_nut_flip_0048",
    "category": "metal_nut",
    "defect": "flip",
    "original": "originals/metal_nut_flip_0048_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_flip_0048_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_flip_0048_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_flip_0048_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_flip_0048_error_map.png"
    }
  },
  {
    "id": "metal_nut_flip_0049",
    "category": "metal_nut",
    "defect": "flip",
    "original": "originals/metal_nut_flip_0049_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_flip_0049_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_flip_0049_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_flip_0049_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_flip_0049_error_map.png"
    }
  },
  {
    "id": "metal_nut_flip_0050",
    "category": "metal_nut",
    "defect": "flip",
    "original": "originals/metal_nut_flip_0050_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_flip_0050_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_flip_0050_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_flip_0050_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_flip_0050_error_map.png"
    }
  },
  {
    "id": "metal_nut_good_0051",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0051_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_good_0051_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_good_0051_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_good_0051_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_good_0051_error_map.png"
    }
  },
  {
    "id": "metal_nut_good_0052",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0052_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_good_0052_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_good_0052_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_good_0052_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_good_0052_error_map.png"
    }
  },
  {
    "id": "metal_nut_good_0053",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0053_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_good_0053_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_good_0053_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_good_0053_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_good_0053_error_map.png"
    }
  },
  {
    "id": "metal_nut_good_0054",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0054_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_good_0054_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_good_0054_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_good_0054_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_good_0054_error_map.png"
    }
  },
  {
    "id": "metal_nut_good_0055",
    "category": "metal_nut",
    "defect": "good",
    "original": "originals/metal_nut_good_0055_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_good_0055_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_good_0055_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_good_0055_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_good_0055_error_map.png"
    }
  },
  {
    "id": "metal_nut_scratch_0056",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0056_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_scratch_0056_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_scratch_0056_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0056_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_scratch_0056_error_map.png"
    }
  },
  {
    "id": "metal_nut_scratch_0057",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0057_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_scratch_0057_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_scratch_0057_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0057_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_scratch_0057_error_map.png"
    }
  },
  {
    "id": "metal_nut_scratch_0058",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0058_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_scratch_0058_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_scratch_0058_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0058_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_scratch_0058_error_map.png"
    }
  },
  {
    "id": "metal_nut_scratch_0059",
    "category": "metal_nut",
    "defect": "scratch",
    "original": "originals/metal_nut_scratch_0059_original.png",
    "standardAutoencoder": {
      "reconstruction": "standard_ae/metal_nut_scratch_0059_reconstruction.png",
      "errorMap": "standard_ae/metal_nut_scratch_0059_error_map.png"
    },
    "denoisingAutoencoder": {
      "reconstruction": "denoising_ae/metal_nut_scratch_0059_reconstruction.png",
      "errorMap": "denoising_ae/metal_nut_scratch_0059_error_map.png"
    }
  }
];

const RAW_MODEL_RESULTS = [
  {
    "Model": "Standard AE",
    "Image AUROC": 0.5163425254,
    "Image Precision": 0.975,
    "Image Recall": 0.1471698113,
    "Image F1": 0.2557377049,
    "Pixel AUROC": 0.6829028345,
    "Pixel IoU": 0.017496509,
    "Pixel Dice": 0.0309048354
  },
  {
    "Model": "Denoising AE",
    "Image AUROC": 0.5179680697,
    "Image Precision": 0.9696969697,
    "Image Recall": 0.120754717,
    "Image F1": 0.2147651007,
    "Pixel AUROC": 0.6633238756,
    "Pixel IoU": 0.0185343615,
    "Pixel Dice": 0.0329841475
  },
  {
    "Model": "ResNet-18 + Mahalanobis",
    "Image AUROC": 0.8352394775,
    "Image Precision": 0.95625,
    "Image Recall": 0.5773584906,
    "Image F1": 0.72,
    "Pixel AUROC": null,
    "Pixel IoU": null,
    "Pixel Dice": null
  }
];

const RAW_CATEGORY_RESULTS = [
  {
    "Category": "bottle",
    "N": 83,
    "Normal": 20,
    "Defect": 63,
    "AUROC": 0.996031746,
    "Mean Normal Score": 1883.2614259397,
    "Mean Defect Score": 23492.6695456185
  },
  {
    "Category": "capsule",
    "N": 132,
    "Normal": 23,
    "Defect": 109,
    "AUROC": 0.8508177104,
    "Mean Normal Score": 2283.8173284635,
    "Mean Defect Score": 8713.2987989609
  },
  {
    "Category": "metal_nut",
    "N": 115,
    "Normal": 22,
    "Defect": 93,
    "AUROC": 0.9139784946,
    "Mean Normal Score": 8690.8647460482,
    "Mean Defect Score": 25807.4211921129
  }
];

const RAW_DEFECT_RESULTS = [
  {
    "Category": "bottle",
    "Defect": "broken_large",
    "N Defect": 20,
    "N Good": 20,
    "AUROC": 1,
    "Mean Defect Score": 32144.9550670659,
    "Mean Good Score": 1883.2614259397
  },
  {
    "Category": "bottle",
    "Defect": "broken_small",
    "N Defect": 22,
    "N Good": 20,
    "AUROC": 0.9977272727,
    "Mean Defect Score": 11997.4685939148,
    "Mean Good Score": 1883.2614259397
  },
  {
    "Category": "bottle",
    "Defect": "contamination",
    "N Defect": 21,
    "N Good": 20,
    "AUROC": 0.9904761905,
    "Mean Defect Score": 27294.989093644,
    "Mean Good Score": 1883.2614259397
  },
  {
    "Category": "capsule",
    "Defect": "squeeze",
    "N Defect": 20,
    "N Good": 23,
    "AUROC": 0.9804347826,
    "Mean Defect Score": 18130.8970812609,
    "Mean Good Score": 2283.8173284635
  },
  {
    "Category": "capsule",
    "Defect": "crack",
    "N Defect": 23,
    "N Good": 23,
    "AUROC": 0.8695652174,
    "Mean Defect Score": 10334.7277287548,
    "Mean Good Score": 2283.8173284635
  },
  {
    "Category": "capsule",
    "Defect": "poke",
    "N Defect": 21,
    "N Good": 23,
    "AUROC": 0.8488612836,
    "Mean Defect Score": 7728.3724720456,
    "Mean Good Score": 2283.8173284635
  },
  {
    "Category": "capsule",
    "Defect": "scratch",
    "N Defect": 23,
    "N Good": 23,
    "AUROC": 0.8109640832,
    "Mean Defect Score": 3667.8683992588,
    "Mean Good Score": 2283.8173284635
  },
  {
    "Category": "capsule",
    "Defect": "faulty_imprint",
    "N Defect": 22,
    "N Good": 23,
    "AUROC": 0.756916996,
    "Mean Defect Score": 4671.6406638295,
    "Mean Good Score": 2283.8173284635
  },
  {
    "Category": "metal_nut",
    "Defect": "flip",
    "N Defect": 23,
    "N Good": 22,
    "AUROC": 1,
    "Mean Defect Score": 56882.2114939682,
    "Mean Good Score": 8690.8647460482
  },
  {
    "Category": "metal_nut",
    "Defect": "scratch",
    "N Defect": 23,
    "N Good": 22,
    "AUROC": 0.95256917,
    "Mean Defect Score": 20860.3588039636,
    "Mean Good Score": 8690.8647460482
  },
  {
    "Category": "metal_nut",
    "Defect": "color",
    "N Defect": 22,
    "N Good": 22,
    "AUROC": 0.8595041322,
    "Mean Defect Score": 13231.4931785688,
    "Mean Good Score": 8690.8647460482
  },
  {
    "Category": "metal_nut",
    "Defect": "bent",
    "N Defect": 25,
    "N Good": 22,
    "AUROC": 0.8472727273,
    "Mean Defect Score": 12836.7281634221,
    "Mean Good Score": 8690.8647460482
  }
];

const RAW_THRESHOLD_RESULTS = [
  {
    "Threshold": "Val 95%",
    "Threshold Value": 8410.8415111516,
    "Precision": 0.9542857143,
    "Recall": 0.6301886792,
    "F1": 0.7590909091,
    "Specificity": 0.8769230769,
    "TP": 167,
    "FP": 8,
    "TN": 57,
    "FN": 98
  },
  {
    "Threshold": "Val 97.5%",
    "Threshold Value": 9410.4764996887,
    "Precision": 0.95625,
    "Recall": 0.5773584906,
    "F1": 0.72,
    "Specificity": 0.8923076923,
    "TP": 153,
    "FP": 7,
    "TN": 58,
    "FN": 112
  },
  {
    "Threshold": "Val 99%",
    "Threshold Value": 12216.3674511031,
    "Precision": 0.9920634921,
    "Recall": 0.4716981132,
    "F1": 0.6393861893,
    "Specificity": 0.9846153846,
    "TP": 125,
    "FP": 1,
    "TN": 64,
    "FN": 140
  }
];

// ── Formatted and Hydrated Artifact Stores ───────────────────

export const modelResultsArtifacts: ModelResultArtifact[] = RAW_MODEL_RESULTS.map((r: any) => ({
  model: r['Model'],
  imageAuroc: r['Image AUROC'],
  precision: r['Image Precision'],
  recall: r['Image Recall'],
  f1: r['Image F1'],
  pixelAuroc: r['Pixel AUROC'],
  pixelIou: r['Pixel IoU'],
  pixelDice: r['Pixel Dice'],
}));

export const categoryResultsArtifacts: CategoryResultArtifact[] = RAW_CATEGORY_RESULTS.map((r: any) => ({
  category: r['Category'],
  n: r['N'],
  normal: r['Normal'],
  defect: r['Defect'],
  auroc: r['AUROC'],
  meanNormalScore: r['Mean Normal Score'],
  meanDefectScore: r['Mean Defect Score'],
}));

export const defectResultsArtifacts: DefectResultArtifact[] = RAW_DEFECT_RESULTS.map((r: any) => ({
  category: r['Category'],
  defect: r['Defect'],
  nDefect: r['N Defect'],
  nGood: r['N Good'],
  auroc: r['AUROC'],
  meanDefectScore: r['Mean Defect Score'],
  meanGoodScore: r['Mean Good Score'],
}));

export const thresholdResultsArtifacts: ThresholdResultArtifact[] = RAW_THRESHOLD_RESULTS.map((r: any) => ({
  thresholdName: r['Threshold'],
  thresholdValue: r['Threshold Value'],
  precision: r['Precision'],
  recall: r['Recall'],
  f1: r['F1'],
  specificity: r['Specificity'],
  tp: r['TP'],
  fp: r['FP'],
  tn: r['TN'],
  fn: r['FN'],
}));

export const CALIBRATED_THRESHOLD = 9410.4764996887; // Val 97.5% threshold from threshold_results.json

export const imageArtifacts: ImageArtifact[] = RAW_IMAGE_ARTIFACTS.map((item: any) => {
  const defInfo = defectResultsArtifacts.find(d => d.category === item.category && d.defect === item.defect);
  const score = defInfo ? defInfo.meanDefectScore : 0;
  const isAnom = score >= CALIBRATED_THRESHOLD;

  return {
    id: item.id,
    category: item.category,
    defect: item.defect,
    original: item.original,
    standard_ae: item.standard_ae,
    denoising_ae: item.denoising_ae,
    source_path: item.source_path,
    originalUrl: resolveArtifactPath(item.original),
    standardAeReconstructionUrl: resolveArtifactPath(item.standard_ae.reconstruction),
    standardAeErrorMapUrl: resolveArtifactPath(item.standard_ae.error_map),
    denoisingAeReconstructionUrl: resolveArtifactPath(item.denoising_ae.reconstruction),
    denoisingAeErrorMapUrl: resolveArtifactPath(item.denoising_ae.error_map),
    score,
    threshold: CALIBRATED_THRESHOLD,
    decision: isAnom ? 'ANOMALY DETECTED' : 'NORMAL',
  };
});

function buildQualitativeExplanation(
  category: string,
  defect: string,
  score: number,
  threshold: number,
  isAbove: boolean
): { caseType: 'true_positive' | 'false_positive' | 'false_negative' | 'true_negative'; label: string; explanation: string } {
  const scoreStr = Math.round(score).toLocaleString();
  const threshStr = Math.round(threshold).toLocaleString();
  const catLabel = category.replace(/_/g, ' ');
  const defLabel = defect.replace(/_/g, ' ');

  if (defect === 'good') {
    return isAbove
      ? {
          caseType: 'false_positive',
          label: 'False Positive (Nominal Variance)',
          explanation: `Normal ${catLabel} sample scored ${scoreStr} above the ${threshStr} threshold due to benign lighting or surface texture variation.`,
        }
      : {
          caseType: 'true_negative',
          label: 'True Negative (Nominal)',
          explanation: `Normal ${catLabel} sample scored ${scoreStr}, safely below the ${threshStr} validation threshold.`,
        };
  }

  if (isAbove) {
    return {
      caseType: 'true_positive',
      label: 'True Positive (Correct Detection)',
      explanation: `${catLabel} "${defLabel}" anomaly produces a mean feature distance of ${scoreStr}, exceeding the 97.5% validation threshold (${threshStr}). Sharp structural or geometric deviations strongly separate from the nominal manifold.`,
    };
  }

  return {
    caseType: 'false_negative',
    label: 'False Negative (Subtle / Low-Contrast Flaw)',
    explanation: `${catLabel} "${defLabel}" defect yields a mean score of ${scoreStr}, falling below the 97.5% validation threshold (${threshStr}). Subtle or low-contrast surface flaws can be partially absorbed by global feature pooling or smoothed by autoencoder bottlenecks.`,
  };
}

export const qualitativeExamples: QualitativeExample[] = RAW_QUALITATIVE_EXAMPLES.map((item: any) => {
  const defInfo = defectResultsArtifacts.find(d => d.category === item.category && d.defect === item.defect);
  const score = defInfo ? defInfo.meanDefectScore : 0;
  const isAbove = score >= CALIBRATED_THRESHOLD;
  const { caseType, label, explanation } = buildQualitativeExplanation(
    item.category,
    item.defect,
    score,
    CALIBRATED_THRESHOLD,
    isAbove
  );

  return {
    id: item.id,
    category: item.category,
    defect: item.defect,
    original: item.original,
    originalUrl: resolveArtifactPath(item.original),
    standardAutoencoder: {
      reconstruction: item.standardAutoencoder.reconstruction,
      errorMap: item.standardAutoencoder.errorMap,
      reconstructionUrl: resolveArtifactPath(item.standardAutoencoder.reconstruction),
      errorMapUrl: resolveArtifactPath(item.standardAutoencoder.errorMap),
    },
    denoisingAutoencoder: {
      reconstruction: item.denoisingAutoencoder.reconstruction,
      errorMap: item.denoisingAutoencoder.errorMap,
      reconstructionUrl: resolveArtifactPath(item.denoisingAutoencoder.reconstruction),
      errorMapUrl: resolveArtifactPath(item.denoisingAutoencoder.errorMap),
    },
    caseType,
    label,
    explanation,
    score,
    threshold: CALIBRATED_THRESHOLD,
    decision: isAbove ? 'ANOMALY DETECTED' : 'NORMAL',
  };
});

// ── Reusable Data Access Functions ──────────────────────────

export function getAvailableCategories(): string[] {
  return Array.from(new Set(imageArtifacts.map(item => item.category)));
}

export function getCategoryArtifactCounts(): Record<string, number> {
  return imageArtifacts.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
}

export function getImageArtifacts(category?: string, defect?: string): ImageArtifact[] {
  let list = imageArtifacts;
  if (category && category !== 'all') {
    list = list.filter(item => item.category === category);
  }
  if (defect && defect !== 'all') {
    list = list.filter(item => item.defect === defect);
  }
  return list;
}

export function getImageArtifactById(id: string): ImageArtifact | undefined {
  return imageArtifacts.find(item => item.id === id);
}

export function getQualitativeExamplesList(category?: string, defect?: string): QualitativeExample[] {
  let list = qualitativeExamples;
  if (category && category !== 'all') {
    list = list.filter(item => item.category === category);
  }
  if (defect && defect !== 'all') {
    list = list.filter(item => item.defect === defect);
  }
  return list;
}

export function getQualitativeExampleById(id: string): QualitativeExample | undefined {
  return qualitativeExamples.find(item => item.id === id);
}

export function getModelResultsArtifacts(): ModelResultArtifact[] {
  return modelResultsArtifacts;
}

export function getCategoryResultsArtifacts(category?: string): CategoryResultArtifact[] {
  if (category && category !== 'all') {
    return categoryResultsArtifacts.filter(c => c.category === category);
  }
  return categoryResultsArtifacts;
}

export function getDefectResultsArtifacts(category?: string): DefectResultArtifact[] {
  if (category && category !== 'all') {
    return defectResultsArtifacts.filter(d => d.category === category);
  }
  return defectResultsArtifacts;
}

export function getThresholdResultsArtifacts(): ThresholdResultArtifact[] {
  return thresholdResultsArtifacts;
}
