"""
Integration Test Suite for FastAPI Defect Detection Endpoints.
Uses TestClient with lifespan context to test ASGI application endpoints,
request validation, and artifact file responses directly.
"""

import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))

from fastapi.testclient import TestClient
from app.main import app

print("=" * 60, flush=True)
print("TESTING FASTAPI ASGI ENDPOINTS", flush=True)
print("=" * 60, flush=True)

with TestClient(app) as client:
    # 1. Health Endpoint
    print("[1/6] Testing GET /api/v1/health...", flush=True)
    res = client.get("/api/v1/health")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.text}"
    data = res.json()
    assert data["status"] == "ok", f"Expected ok status, got {data}"
    assert data["models_loaded"] is True, "Models not reported as loaded"
    print(f"  Health check OK: status={data['status']}, device={data['device']}, models_loaded={data['models_loaded']}", flush=True)

    # 2. Legacy /health
    print("[2/6] Testing GET /health...", flush=True)
    res = client.get("/health")
    assert res.status_code == 200
    print("  Legacy /health route OK", flush=True)

    # 3. Models Endpoint
    print("[3/6] Testing GET /api/v1/models...", flush=True)
    res = client.get("/api/v1/models")
    assert res.status_code == 200
    models_data = res.json()
    assert "resnet18_mahalanobis" in models_data["active_models"]
    print(f"  Active models: {models_data['active_models']}", flush=True)

    # 4. Inspection Endpoint (POST /api/v1/inspect)
    test_image_path = Path("D:/DLCV/frontend/public/assets/web_artifacts/originals/capsule_crack_0000.png")
    if not test_image_path.is_file():
        imgs = list(Path("D:/DLCV/frontend/public/assets/web_artifacts/originals").glob("*.png"))
        test_image_path = imgs[0]

    print(f"[4/6] Testing POST /api/v1/inspect with '{test_image_path.name}'...", flush=True)
    with open(str(test_image_path), "rb") as f:
        files = {"image": (test_image_path.name, f, "image/png")}
        form_data = {"category": "capsule", "model_id": "resnet18_mahalanobis"}
        res = client.post("/api/v1/inspect", files=files, data=form_data)

    assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.text}"
    inspect_data = res.json()
    inspection_id = inspect_data["inspection_id"]
    print(f"  Inspection ID: {inspection_id}", flush=True)
    print(f"  Processing Time: {inspect_data['processing_time_ms']} ms", flush=True)
    print(f"  ResNet Decision: {inspect_data['resnet']['decision']} (Score: {inspect_data['resnet']['anomaly_score']})", flush=True)
    print(f"  Standard AE Decision: {inspect_data['standard_ae']['decision']}", flush=True)
    print(f"  Denoising AE Decision: {inspect_data['denoising_ae']['decision']}", flush=True)

    # 5. Result File Serving (GET /api/v1/results/{id}/{filename})
    print("[5/6] Testing GET /api/v1/results/{id}/{filename}...", flush=True)
    for filename in ["original.png", "standard_reconstruction.png", "standard_error_map.png", "denoising_reconstruction.png", "denoising_error_map.png"]:
        res = client.get(f"/api/v1/results/{inspection_id}/{filename}")
        assert res.status_code == 200, f"Failed to retrieve {filename}: {res.status_code}"
        assert res.headers["content-type"] == "image/png"
        assert len(res.content) > 100
    print("  All 5 artifact image files successfully served via HTTP with image/png MIME type.", flush=True)

    # 6. Error Handling & Path Traversal Security
    print("[6/6] Testing error handling & path traversal defense...", flush=True)
    res = client.get(f"/api/v1/results/{inspection_id}/../../main.py")
    assert res.status_code in (400, 404), f"Expected 400 or 404, got {res.status_code}"

    res = client.post("/api/v1/inspect", files={"image": ("bad.txt", b"not an image", "text/plain")})
    assert res.status_code == 400, f"Expected 400 for bad format, got {res.status_code}"

    print("  Security and invalid input validation OK.", flush=True)

print("=" * 60, flush=True)
print("ALL FASTAPI HTTP INTEGRATION TESTS PASSED (6/6)!", flush=True)
print("=" * 60, flush=True)
