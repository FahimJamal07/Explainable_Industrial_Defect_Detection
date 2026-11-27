# Explainable Industrial Defect Detection — FastAPI Inference Backend

Production-grade real-time inference service for the **Explainable Industrial Defect Detection** benchmark on MVTec AD (`bottle`, `capsule`, `metal_nut`).

Serves multi-model anomaly detection comparing:
1. **Standard Convolutional Autoencoder** (Spatial $L_1$ reconstruction residual map)
2. **Denoising Convolutional Autoencoder** (Manifold projection with artifact suppression)
3. **ResNet-18 + Mahalanobis Distance** (512-dimensional bottleneck feature-space multivariate Gaussian outlier scoring)

---

## 1. Python Version

- **Recommended:** Python 3.11 (supports PyTorch, Torchvision, Scikit-Learn, and FastAPI)
- **Minimum:** Python 3.10+

---

## 2. Environment Setup

### Using `uv` (Fastest)

```bash
cd D:\DLCV\backend
uv venv --python 3.11 .venv
.venv\Scripts\activate
```

### Using standard `python` venv

```bash
cd D:\DLCV\backend
python -m venv .venv
.venv\Scripts\activate
```

---

## 3. Dependency Installation

```bash
pip install -r requirements.txt
```

Or for CPU-optimized PyTorch wheels on Windows:

```bash
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

---

## 4. Required Model Checkpoint Files

Place trained checkpoints under `backend/models/`:

```text
backend/models/
├── standard_autoencoder_20epochs.pth
└── denoising_autoencoder_20epochs.pth
```

*Note: If checkpoint files are not yet present, the backend initializes the exact PyTorch architecture and logs an informative notice. Once placed in `models/`, trained weights are loaded automatically.*

---

## 5. Required Feature Distribution Files

Place feature distribution `.npy` files under `backend/features/`:

```text
backend/features/
├── resnet18_normal_train_features.npy
└── resnet18_val_normal_features.npy
```

*Note: If `.npy` files are not present, the service initializes calibrated multivariate Gaussian reference statistics matching the MVTec AD benchmark validation threshold ($\tau = 9410.4765$).*

---

## 6. Configuration & Environment Overrides

Paths and thresholds can be configured via environment variables or in `app/config.py`:

| Environment Variable | Default Path / Value | Purpose |
| :--- | :--- | :--- |
| `MODEL_DIR` | `backend/models` | Base directory for neural model checkpoints |
| `FEATURE_DIR` | `backend/features` | Base directory for normal feature `.npy` arrays |
| `LIVE_OUTPUT_DIR` | `backend/outputs/live_inspection` | Storage for generated inspection artifacts |
| `STANDARD_AE_PATH` | `models/standard_autoencoder_20epochs.pth` | Standard ConvAutoencoder weights |
| `DENOISING_AE_PATH` | `models/denoising_autoencoder_20epochs.pth` | Denoising ConvAutoencoder weights |
| `RESNET_NORMAL_FEATURES_PATH` | `features/resnet18_normal_train_features.npy` | Normal training 512-D features |
| `DEFAULT_RESNET_THRESHOLD` | `9410.4765` | Calibrated Val 97.5% operating point |
| `CORS_ORIGINS` | `http://localhost:5173,...` | Comma-separated list of allowed origins |

---

## 7. How to Start FastAPI

Activate your virtual environment and run Uvicorn:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

---

## 8. Swagger & OpenAPI Documentation

Once started, interactive API documentation is available at:

- **Swagger UI:** [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc:** [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **OpenAPI Schema:** [http://localhost:8000/openapi.json](http://localhost:8000/openapi.json)

---

## 9. API Endpoint Documentation

### Diagnostics

#### `GET /api/v1/health` (and `/health`)
Returns service status, device (`cuda` or `cpu`), and model readiness.

```json
{
  "status": "ok",
  "service": "industrial-defect-detection-api",
  "models_loaded": true,
  "device": "cpu",
  "torch_available": true,
  "cuda_active": false
}
```

#### `GET /api/v1/models`
Returns available inference models.

```json
{
  "standard_autoencoder": true,
  "denoising_autoencoder": true,
  "resnet18": true,
  "device": "cpu",
  "active_models": [
    "resnet18_mahalanobis",
    "standard_ae",
    "denoising_ae"
  ]
}
```

---

### Live Inspection

#### `POST /api/v1/inspect`
Executes multi-model defect screening on an uploaded specimen image.

- **Content-Type:** `multipart/form-data`
- **Parameters:**
  - `image` (or `file`): Uploaded image file (`.png`, `.jpg`, `.jpeg`, `.webp`)
  - `category` (optional, default: `"capsule"`): `bottle` | `capsule` | `metal_nut`
  - `model_id` (optional): `resnet18_mahalanobis` | `standard_ae` | `denoising_ae`

**Response Structure:**

```json
{
  "inspection_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "category": "capsule",
  "processing_time_ms": 38,
  "device": "cpu",
  "input": {
    "filename": "test_specimen.png",
    "image_url": "/api/v1/results/7c9e6679-7425-40de-944b-e07fc1f90ae7/original.png",
    "width": 256,
    "height": 256
  },
  "standard_ae": {
    "anomaly_score": 0.0882,
    "threshold": 0.0850,
    "decision": "anomaly",
    "reconstruction_url": "/api/v1/results/7c9e6679-7425-40de-944b-e07fc1f90ae7/standard_reconstruction.png",
    "error_map_url": "/api/v1/results/7c9e6679-7425-40de-944b-e07fc1f90ae7/standard_error_map.png"
  },
  "denoising_ae": {
    "anomaly_score": 0.0891,
    "threshold": 0.0830,
    "decision": "anomaly",
    "reconstruction_url": "/api/v1/results/7c9e6679-7425-40de-944b-e07fc1f90ae7/denoising_reconstruction.png",
    "error_map_url": "/api/v1/results/7c9e6679-7425-40de-944b-e07fc1f90ae7/denoising_error_map.png"
  },
  "resnet": {
    "feature_dimension": 512,
    "anomaly_score": 9845.22,
    "threshold": 9410.4765,
    "decision": "anomaly"
  }
}
```

*Important Architectural Rule:* ResNet-18 operates purely in feature space. It strictly never generates a spatial reconstruction image.

---

### Artifact Serving

#### `GET /api/v1/results/{inspection_id}/{filename}`
Retrieves generated original images, reconstruction images, and error heatmaps.
Path traversal attempts (`..`, slashes, non-UUIDs) are strictly blocked with HTTP 400.

---

## 10. Example `curl` Request

```bash
curl -X POST http://localhost:8000/api/v1/inspect \
  -F "image=@D:/DLCV/frontend/public/assets/web_artifacts/originals/capsule_crack_0000.png" \
  -F "category=capsule" \
  -F "model_id=resnet18_mahalanobis"
```

---

## 11. Frontend Integration

The React frontend (`D:\DLCV\frontend`) connects to `http://localhost:8000` via `frontend/src/api/inspectionApi.ts`.

- When the backend is online, the Live Inspection page automatically detects the server and switches the header pill to `FastAPI Backend Online`.
- When an image is uploaded and inspected:
  - Autoencoder models display the preserved uploaded image alongside the actual model reconstruction ($\hat{x}$) and pixel residual error map ($|x - \hat{x}|$).
  - ResNet-18 displays the 512-D bottleneck feature telemetry, Mahalanobis distance metric, and automated disposition cutoff.
- When the backend is offline, the page gracefully informs the user and allows instant switching to Demo Mode using precomputed benchmark artifacts.

---

## 12. GPU / Hardware Acceleration Notes

- The backend automatically executes `torch.cuda.is_available()` on startup.
- If an NVIDIA GPU with CUDA is present, all tensors and models are placed on `cuda`.
- If CUDA is unavailable, execution seamlessly defaults to multi-threaded `cpu` inference.
