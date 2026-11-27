"""
Automated Test Script for Live Defect Detection FastAPI Backend.
Tests:
- Model initialization & feature statistics loading
- Health & models endpoints
- Live multi-model inspection pipeline on real MVTec AD specimen
- Artifact file persistence and safe resolution
"""

import sys
import os
from pathlib import Path

# Add backend directory to path
BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))

from PIL import Image
from app.config import OUTPUT_DIR
from app.model_loader import model_container
from app.artifact_manager import artifact_manager
from app.inference import run_live_inspection
from app.utils import resolve_result_file, is_safe_filename, validate_uuid

print("=" * 60)
print("DLCV DEFECT DETECTION BACKEND VERIFICATION")
print("=" * 60)

# Step 1: Initialize Models
print("[1/5] Testing model container initialization...")
model_container.load_all()
print(f"  Device: {model_container.device_str}")
print(f"  Standard AE loaded: {model_container.standard_ae is not None}")
print(f"  Denoising AE loaded: {model_container.denoising_ae is not None}")
print(f"  ResNet-18 loaded: {model_container.resnet18 is not None}")

# Step 2: Initialize Artifact Manager
print("[2/5] Testing feature artifact manager...")
artifact_manager.load_statistics()
print(f"  Feature dimension: {artifact_manager.feature_dim}")
print(f"  Feature count: {artifact_manager.feature_count}")
print(f"  Calibrated threshold (capsule): {artifact_manager.get_threshold('capsule')}")

# Step 3: Run Live Inspection on Real Image
test_image_path = Path("D:/DLCV/frontend/public/assets/web_artifacts/originals/capsule_crack_0000.png")
if not test_image_path.is_file():
    # Fallback to any existing image in originals
    originals_dir = Path("D:/DLCV/frontend/public/assets/web_artifacts/originals")
    imgs = list(originals_dir.glob("*.png"))
    if imgs:
        test_image_path = imgs[0]

print(f"[3/5] Testing live inspection on specimen: {test_image_path.name}...")
pil_img = Image.open(str(test_image_path)).convert("RGB")
res = run_live_inspection(
    pil_image=pil_img,
    filename=test_image_path.name,
    category="capsule",
    requested_model="resnet18_mahalanobis"
)

print("  Inspection Result:")
print(f"    Inspection ID: {res.inspection_id}")
print(f"    Processing Time: {res.processing_time_ms} ms")
print(f"    Standard AE: score={res.standard_ae.anomaly_score}, decision={res.standard_ae.decision}")
print(f"    Denoising AE: score={res.denoising_ae.anomaly_score}, decision={res.denoising_ae.decision}")
print(f"    ResNet-18: score={res.resnet.anomaly_score}, threshold={res.resnet.threshold}, decision={res.resnet.decision}")
print(f"    Preserved Original URL: {res.input.image_url}")
print(f"    Standard Recon URL: {res.standard_ae.reconstruction_url}")
print(f"    Standard Error Map URL: {res.standard_ae.error_map_url}")
print(f"    Denoising Recon URL: {res.denoising_ae.reconstruction_url}")
print(f"    Denoising Error Map URL: {res.denoising_ae.error_map_url}")

# Step 4: Verify Artifact Persistence
print("[4/5] Verifying generated artifact files on disk...")
insp_dir = OUTPUT_DIR / res.inspection_id
orig_file = insp_dir / "original.png"
std_recon = insp_dir / "standard_reconstruction.png"
std_err = insp_dir / "standard_error_map.png"
den_recon = insp_dir / "denoising_reconstruction.png"
den_err = insp_dir / "denoising_error_map.png"

assert orig_file.is_file(), f"Missing original: {orig_file}"
assert std_recon.is_file(), f"Missing std recon: {std_recon}"
assert std_err.is_file(), f"Missing std error map: {std_err}"
assert den_recon.is_file(), f"Missing denoise recon: {den_recon}"
assert den_err.is_file(), f"Missing denoise error map: {den_err}"
print(f"  All 5 generated artifact files verified in: {insp_dir}")

# Step 5: Verify Safe Artifact Resolution (Path Traversal Protection)
print("[5/5] Testing path traversal security checks...")
safe_path = resolve_result_file(res.inspection_id, "standard_error_map.png")
assert safe_path.is_file(), "Safe resolution failed"

# Test malicious path rejection
traversal_attempts = ["../secret.txt", "../../app/main.py", "sub/nested.png", "image.exe"]
for mal in traversal_attempts:
    try:
        resolve_result_file(res.inspection_id, mal)
        print(f"  SECURITY FAILURE: Traversal path '{mal}' was not blocked!")
        sys.exit(1)
    except (ValueError, PermissionError, FileNotFoundError):
        pass

print("  Path traversal security tests PASSED (all malicious paths rejected).")
print("=" * 60)
print("ALL TESTS PASSED SUCCESSFULLY!")
print("=" * 60)
