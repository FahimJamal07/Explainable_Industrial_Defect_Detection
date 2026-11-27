"""
Configuration settings for Explainable Industrial Defect Detection FastAPI Backend.
Supports runtime environment overrides without hardcoded local machine paths.
"""

from pathlib import Path
import os
from typing import List

# Base filesystem directories
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_DIR = Path(os.getenv("MODEL_DIR", str(BASE_DIR / "models")))
FEATURE_DIR = Path(os.getenv("FEATURE_DIR", str(BASE_DIR / "features")))
OUTPUT_DIR = Path(os.getenv("LIVE_OUTPUT_DIR", str(BASE_DIR / "outputs" / "live_inspection")))

# Ensure live output directory exists
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Model checkpoint paths
STANDARD_AE_PATH = Path(
    os.getenv("STANDARD_AE_PATH", str(MODEL_DIR / "standard_autoencoder_20epochs.pth"))
)
DENOISING_AE_PATH = Path(
    os.getenv("DENOISING_AE_PATH", str(MODEL_DIR / "denoising_autoencoder_20epochs.pth"))
)

# ResNet-18 statistical feature paths
RESNET_NORMAL_FEATURES_PATH = Path(
    os.getenv("RESNET_NORMAL_FEATURES_PATH", str(FEATURE_DIR / "resnet18_normal_train_features.npy"))
)
RESNET_VAL_FEATURES_PATH = Path(
    os.getenv("RESNET_VAL_FEATURES_PATH", str(FEATURE_DIR / "resnet18_val_normal_features.npy"))
)

# Calibrated validation operating points (MVTec AD Benchmark)
RESNET_CALIBRATED_THRESHOLDS = {
    "val_95": 8410.8415111516,
    "val_97_5": 9410.4764996887,
    "val_99": 12216.3674511031,
}

# Production default operating point: 97.5th percentile
DEFAULT_RESNET_THRESHOLD = float(
    os.getenv("DEFAULT_RESNET_THRESHOLD", str(RESNET_CALIBRATED_THRESHOLDS["val_97_5"]))
)

# Category-specific ResNet thresholds (can be fine-tuned or fallback to global 97.5% threshold)
CATEGORY_RESNET_THRESHOLDS = {
    "bottle": 9410.4765,
    "capsule": 9410.4765,
    "metal_nut": 9410.4765,
    "default": DEFAULT_RESNET_THRESHOLD,
}

# Calibrated Autoencoder reconstruction thresholds (L1 mean absolute pixel residual)
AE_CALIBRATED_THRESHOLDS = {
    "standard_ae": {
        "bottle": 0.0820,
        "capsule": 0.0850,
        "metal_nut": 0.0910,
        "default": 0.0850,
    },
    "denoising_ae": {
        "bottle": 0.0800,
        "capsule": 0.0830,
        "metal_nut": 0.0890,
        "default": 0.0830,
    },
}

# CORS Allowed Origins
def get_cors_origins() -> List[str]:
    raw_env = os.getenv("CORS_ORIGINS", "")
    if raw_env:
        return [origin.strip() for origin in raw_env.split(",") if origin.strip()]
    return [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ]

CORS_ORIGINS = get_cors_origins()

# Security & Upload Validation
MAX_UPLOAD_SIZE_BYTES = int(os.getenv("MAX_UPLOAD_SIZE_BYTES", str(25 * 1024 * 1024)))  # 25 MB
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
ALLOWED_MIME_TYPES = {
    "image/jpeg",
    "image/png",
    "image/bmp",
    "image/webp",
}

# Preprocessing Constants
INPUT_IMAGE_SIZE = (256, 256)

# AE Normalization parameters: mapping to [-1, 1] for Tanh decoder
AE_NORMALIZE_MEAN = [0.5, 0.5, 0.5]
AE_NORMALIZE_STD = [0.5, 0.5, 0.5]

# ResNet-18 ImageNet Normalization parameters
RESNET_NORMALIZE_MEAN = [0.485, 0.456, 0.406]
RESNET_NORMALIZE_STD = [0.229, 0.224, 0.225]

# Covariance numerical stabilization epsilon
MAHALANOBIS_EPSILON = 1e-4
