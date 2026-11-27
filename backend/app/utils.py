"""
Utility functions for Explainable Industrial Defect Detection API.
Includes error map visualization, safe filesystem resolution, and image validation.
"""

import re
import uuid
from pathlib import Path
from typing import Tuple
from PIL import Image
import numpy as np

from app.config import (
    OUTPUT_DIR,
    ALLOWED_EXTENSIONS,
    MAX_UPLOAD_SIZE_BYTES,
)

# Precomputed 256-color Turbo/Jet-style colormap LUT (R, G, B) for heatmap generation
# Allows fast, high-contrast visualization without heavy dependencies
def _generate_turbo_lut():
    """Generate a high-contrast 256x3 heatmap lookup table (turbo/jet style)."""
    lut = np.zeros((256, 3), dtype=np.uint8)
    for i in range(256):
        x = i / 255.0
        # Smooth polynomial approximation to Turbo colormap
        r = int(np.clip(255 * (0.1357 + 4.5974*x - 42.6812*x**2 + 152.581*x**3 - 221.328*x**4 + 111.402*x**5), 0, 255))
        g = int(np.clip(255 * (0.0914 + 2.1856*x + 4.8052*x**2 - 14.0195*x**3 + 4.2109*x**4 + 2.7747*x**5), 0, 255))
        b = int(np.clip(255 * (0.1067 + 12.5732*x - 83.5881*x**2 + 201.915*x**3 - 211.758*x**4 + 83.332*x**5), 0, 255))
        lut[i] = [r, g, b]
    return lut

HEATMAP_LUT = _generate_turbo_lut()


def create_error_map(
    original_np: np.ndarray,
    reconstruction_np: np.ndarray,
    save_path: Path,
    contrast_boost: float = 3.5,
) -> Tuple[float, Path]:
    """
    Computes absolute difference error map |x - x̂|, normalizes it with high-contrast
    visualization, applies a color heatmap, and persists the PNG image.
    
    Args:
        original_np: Float ndarray in [0, 1] or uint8 in [0, 255], shape (H, W, 3)
        reconstruction_np: Float ndarray in [0, 1] or uint8 in [0, 255], shape (H, W, 3)
        save_path: Path where the generated error map PNG should be saved
        contrast_boost: Multiplier to boost subtle industrial surface defects
        
    Returns:
        (anomaly_score, saved_path)
    """
    # Normalize inputs to float32 [0.0, 1.0]
    orig = original_np.astype(np.float32)
    if orig.max() > 1.0:
        orig = orig / 255.0

    recon = reconstruction_np.astype(np.float32)
    if recon.max() > 1.0:
        recon = recon / 255.0

    # Ensure matching shapes
    if orig.shape != recon.shape:
        # Resize recon to orig shape if needed
        pil_recon = Image.fromarray((recon * 255).astype(np.uint8)).resize(
            (orig.shape[1], orig.shape[0]), Image.Resampling.BILINEAR
        )
        recon = np.array(pil_recon).astype(np.float32) / 255.0

    # Pixel-level absolute residual
    abs_diff = np.abs(orig - recon)
    # Mean error across color channels: shape (H, W)
    channel_mean_diff = np.mean(abs_diff, axis=2)

    # Anomaly score: mean absolute error over the entire image
    anomaly_score = float(np.mean(channel_mean_diff))

    # Normalized error map for visualization
    # We clip with contrast boost to highlight defects clearly against nominal background
    scaled_diff = np.clip(channel_mean_diff * contrast_boost, 0.0, 1.0)
    indices = (scaled_diff * 255.0).astype(np.uint8)

    # Apply colormap LUT
    heatmap = HEATMAP_LUT[indices]

    # Save visualization to disk
    save_path.parent.mkdir(parents=True, exist_ok=True)
    heatmap_img = Image.fromarray(heatmap, mode="RGB")
    heatmap_img.save(str(save_path), format="PNG")

    return anomaly_score, save_path


def validate_uuid(identifier: str) -> bool:
    """Validate that string is a valid UUID to prevent path traversal."""
    try:
        val = uuid.UUID(identifier, version=4)
        return str(val) == identifier
    except ValueError:
        # Also permit standard hex UUID formats without dashes
        return bool(re.match(r"^[0-9a-fA-F\-]{32,36}$", identifier))


def is_safe_filename(filename: str) -> bool:
    """Validate that filename is safe and contains no traversal syntax."""
    if not filename or len(filename) > 128:
        return False
    # Only allow alphanumeric, underscore, hyphen, and single dot extension
    if not re.match(r"^[a-zA-Z0-9_\-]+\.(png|jpg|jpeg|webp)$", filename):
        return False
    if ".." in filename or "/" in filename or "\\" in filename or "\0" in filename:
        return False
    return True


def get_inspection_dir(inspection_id: str) -> Path:
    """Safely obtain and create inspection directory for a given UUID."""
    if not validate_uuid(inspection_id):
        raise ValueError(f"Invalid inspection UUID: {inspection_id}")
    
    target_dir = (OUTPUT_DIR / inspection_id).resolve()
    # Check that directory is within OUTPUT_DIR
    if not str(target_dir).startswith(str(OUTPUT_DIR.resolve())):
        raise PermissionError("Path traversal attempt detected")
    
    target_dir.mkdir(parents=True, exist_ok=True)
    return target_dir


def resolve_result_file(inspection_id: str, filename: str) -> Path:
    """
    Safely resolve an inspection artifact file, strictly preventing path traversal.
    """
    if not validate_uuid(inspection_id):
        raise ValueError("Invalid inspection identifier")

    if not is_safe_filename(filename):
        raise ValueError("Invalid artifact filename")

    target_file = (OUTPUT_DIR / inspection_id / filename).resolve()
    inspection_dir = (OUTPUT_DIR / inspection_id).resolve()

    # Strict containment check
    if not str(target_file).startswith(str(inspection_dir)):
        raise PermissionError("Path traversal attempt detected")

    if not target_file.is_file():
        raise FileNotFoundError(f"Artifact {filename} not found for inspection {inspection_id}")

    return target_file
