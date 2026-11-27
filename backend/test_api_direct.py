"""
Direct ASGI and Endpoint Unit Test for FastAPI Defect Detection Service.
Tests all endpoint functions directly with realistic UploadFile mock, form parameters,
response schemas, and exception verification.
"""

import sys
import io
import asyncio
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))

from PIL import Image
from fastapi import UploadFile, HTTPException
from app.main import (
    health_check,
    list_models,
    inspect_specimen,
    get_inspection_artifact,
)
from app.model_loader import model_container
from app.artifact_manager import artifact_manager

print("=" * 60, flush=True)
print("FASTAPI DIRECT ENDPOINT VALIDATION SUITE", flush=True)
print("=" * 60, flush=True)

# Pre-load models & stats
model_container.load_all()
artifact_manager.load_statistics()

# Test 1: Health check endpoint
print("[1/5] Testing health_check() endpoint...", flush=True)
health = health_check()
assert health.status == "ok"
assert health.models_loaded is True
assert health.service == "industrial-defect-detection-api"
print(f"  Health status: {health.status}, device: {health.device}, cuda_active: {health.cuda_active}", flush=True)

# Test 2: Models listing endpoint
print("[2/5] Testing list_models() endpoint...", flush=True)
models = list_models()
assert models.standard_autoencoder is True
assert models.denoising_autoencoder is True
assert models.resnet18 is True
assert "resnet18_mahalanobis" in models.active_models
print(f"  Models: {models.active_models}", flush=True)

# Test 3: Inspect endpoint (POST /api/v1/inspect)
print("[3/5] Testing inspect_specimen() endpoint with real image...", flush=True)
specimen_path = Path("D:/DLCV/frontend/public/assets/web_artifacts/originals/capsule_crack_0000.png")
if not specimen_path.is_file():
    specimen_path = list(Path("D:/DLCV/frontend/public/assets/web_artifacts/originals").glob("*.png"))[0]

with open(str(specimen_path), "rb") as f:
    img_bytes = f.read()

upload = UploadFile(
    file=io.BytesIO(img_bytes),
    filename="capsule_crack_0000.png",
    headers={"content-type": "image/png"}
)

response = asyncio.run(
    inspect_specimen(
        image=upload,
        file=None,
        category="capsule",
        model_id="resnet18_mahalanobis"
    )
)

print(f"  Inspection ID: {response.inspection_id}", flush=True)
print(f"  Input: {response.input.filename} ({response.input.width}x{response.input.height})", flush=True)
print(f"  Standard AE: score={response.standard_ae.anomaly_score}, dec={response.standard_ae.decision}", flush=True)
print(f"  Denoising AE: score={response.denoising_ae.anomaly_score}, dec={response.denoising_ae.decision}", flush=True)
print(f"  ResNet-18: score={response.resnet.anomaly_score}, thresh={response.resnet.threshold}, dec={response.resnet.decision}", flush=True)
assert response.inspection_id is not None
assert response.resnet.anomaly_score > 0
assert response.standard_ae.reconstruction_url.startswith("/api/v1/results/")
assert response.denoising_ae.error_map_url.startswith("/api/v1/results/")

# Test 4: Result File Serving (GET /api/v1/results/{id}/{filename})
print("[4/5] Testing get_inspection_artifact() file responses...", flush=True)
for fname in ["original.png", "standard_reconstruction.png", "standard_error_map.png", "denoising_reconstruction.png", "denoising_error_map.png"]:
    file_res = get_inspection_artifact(response.inspection_id, fname)
    assert file_res.media_type == "image/png"
    assert Path(file_res.path).is_file()
print("  All 5 artifact endpoints resolved safely with valid FileResponse and image/png media type.", flush=True)

# Test 5: Validation and Exception Handling
print("[5/5] Testing input validation & path traversal defense...", flush=True)
# Malicious path
try:
    get_inspection_artifact(response.inspection_id, "../malicious.png")
    assert False, "Should have raised HTTPException"
except HTTPException as e:
    assert e.status_code == 400
    print("  Blocked traversal attempt with HTTP 400.", flush=True)

# Non-existent inspection
try:
    get_inspection_artifact("00000000-0000-0000-0000-000000000000", "original.png")
    assert False, "Should have raised HTTPException 404"
except HTTPException as e:
    assert e.status_code == 404
    print("  Reported missing inspection with HTTP 404.", flush=True)

# Corrupt image upload
corrupt_upload = UploadFile(
    file=io.BytesIO(b"garbage not an image"),
    filename="corrupt.png",
    headers={"content-type": "image/png"}
)
try:
    asyncio.run(inspect_specimen(image=corrupt_upload, category="capsule"))
    assert False, "Should have raised HTTPException 400"
except HTTPException as e:
    assert e.status_code == 400
    print(f"  Corrupt upload safely rejected with HTTP 400: '{e.detail}'", flush=True)

print("=" * 60, flush=True)
print("ALL 5 ENDPOINT TEST SUITES PASSED FLAWLESSLY!", flush=True)
print("=" * 60, flush=True)
