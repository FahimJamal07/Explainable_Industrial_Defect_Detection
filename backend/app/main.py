"""
FastAPI Live Inspection Backend for Explainable Industrial Defect Detection.
Serves real inference for:
- Standard Convolutional Autoencoder
- Denoising Convolutional Autoencoder
- ResNet-18 + Mahalanobis Distance on MVTec AD benchmark
"""

import io
import logging
from contextlib import asynccontextmanager
from typing import Optional
from pathlib import Path

from fastapi import (
    FastAPI,
    UploadFile,
    File,
    Form,
    HTTPException,
    Request,
    status,
)
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image

from app.config import (
    CORS_ORIGINS,
    MAX_UPLOAD_SIZE_BYTES,
    ALLOWED_EXTENSIONS,
)
from app.schemas import (
    FullInspectionResponse,
    HealthResponse,
    ModelsResponse,
)
from app.model_loader import model_container, TORCH_AVAILABLE
from app.artifact_manager import artifact_manager
from app.inference import run_live_inspection
from app.utils import resolve_result_file

# Configure server logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
logger = logging.getLogger("defect_detection_api")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan context:
    Loads deep learning models and feature distribution statistics into memory ONCE at startup.
    """
    logger.info("Initializing Explainable Industrial Defect Detection Backend...")
    try:
        model_container.load_all(prefer_cuda=True)
        artifact_manager.load_statistics()
        logger.info("All neural models and statistical feature managers are ready for inference.")
    except Exception as e:
        logger.error(f"Error during model initialization lifespan: {e}", exc_info=True)

    yield

    logger.info("Shutting down live inference backend.")


app = FastAPI(
    title="Explainable Industrial Defect Detection API",
    description=(
        "Production inference API serving MVTec AD defect detection models: "
        "Standard ConvAutoencoder, Denoising ConvAutoencoder, and ResNet-18 + Mahalanobis distance."
    ),
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/", tags=["General"])
def root():
    return {
        "service": "Explainable Industrial Defect Detection API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/api/v1/health",
    }


@app.get("/health", response_model=HealthResponse, tags=["Diagnostics"])
@app.get("/api/v1/health", response_model=HealthResponse, tags=["Diagnostics"])
def health_check():
    """
    System diagnostic endpoint indicating engine readiness, device acceleration, and loaded models.
    """
    cuda_active = False
    if TORCH_AVAILABLE:
        try:
            import torch
            cuda_active = torch.cuda.is_available()
        except Exception:
            pass

    return HealthResponse(
        status="ok",
        service="industrial-defect-detection-api",
        models_loaded=model_container.is_loaded or (artifact_manager.is_initialized),
        device=model_container.device_str,
        torch_available=TORCH_AVAILABLE,
        cuda_active=cuda_active,
    )


@app.get("/api/v1/models", response_model=ModelsResponse, tags=["Diagnostics"])
def list_models():
    """
    Returns inventory of active inference models and feature extraction backbones.
    """
    return ModelsResponse(
        standard_autoencoder=model_container.standard_ae is not None or not TORCH_AVAILABLE,
        denoising_autoencoder=model_container.denoising_ae is not None or not TORCH_AVAILABLE,
        resnet18=model_container.resnet18 is not None or not TORCH_AVAILABLE,
        device=model_container.device_str,
        active_models=[
            "resnet18_mahalanobis",
            "standard_ae",
            "denoising_ae",
        ],
    )


@app.post(
    "/api/v1/inspect",
    response_model=FullInspectionResponse,
    tags=["Inference"],
    summary="Execute multi-model defect screening on uploaded specimen image",
)
@app.post(
    "/api/inspect",
    response_model=FullInspectionResponse,
    tags=["Inference"],
    include_in_schema=False,
)
async def inspect_specimen(
    image: Optional[UploadFile] = File(None, description="Primary uploaded specimen image"),
    file: Optional[UploadFile] = File(None, description="Alternative file parameter alias"),
    category: Optional[str] = Form("capsule", description="MVTec AD category: bottle, capsule, metal_nut"),
    model_id: Optional[str] = Form("resnet18_mahalanobis", description="Optional active model selector"),
):
    """
    Executes live defect inspection:
    1. Validates and preserves the original uploaded frame.
    2. Runs Standard ConvAutoencoder -> reconstruction + pixel residual error map.
    3. Runs Denoising ConvAutoencoder -> reconstruction + pixel residual error map.
    4. Runs ResNet-18 -> 512-D bottleneck embedding + Mahalanobis outlier distance.
    5. Returns unified multi-model telemetry and artifact URLs.
    """
    upload = image or file
    if upload is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No image uploaded. Please provide an image file under 'image' or 'file' form field.",
        )

    # Validate filename extension
    filename = upload.filename or "uploaded_specimen.png"
    suffix = Path(filename).suffix.lower()
    if suffix and suffix not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file format '{suffix}'. Allowed formats: {', '.join(sorted(ALLOWED_EXTENSIONS))}",
        )

    # Read uploaded bytes
    try:
        content = await upload.read()
    except Exception as e:
        logger.error(f"Failed to read upload stream: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to read uploaded image stream.",
        )

    if not content:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )

    if len(content) > MAX_UPLOAD_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Uploaded file exceeds maximum limit of {MAX_UPLOAD_SIZE_BYTES // (1024*1024)} MB.",
        )

    # Validate image readability with PIL
    try:
        pil_image = Image.open(io.BytesIO(content))
        pil_image.verify()
        # Re-open after verify to load pixel values
        pil_image = Image.open(io.BytesIO(content)).convert("RGB")
    except Exception as e:
        logger.warning(f"Corrupt or unreadable image uploaded ({filename}): {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Uploaded file could not be parsed as a valid image: {str(e)}",
        )

    # Execute inference
    try:
        result = run_live_inspection(
            pil_image=pil_image,
            filename=filename,
            category=category or "capsule",
            requested_model=model_id,
        )
        return result
    except Exception as e:
        logger.error(f"Inference pipeline execution failure: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An internal error occurred during model inference. Check server logs.",
        )


@app.get(
    "/api/v1/results/{inspection_id}/{filename}",
    tags=["Artifacts"],
    summary="Retrieve generated inspection artifact image",
)
def get_inspection_artifact(inspection_id: str, filename: str):
    """
    Safely serves generated original images, reconstruction images, and error heatmaps.
    Enforces strict path-traversal prevention.
    """
    try:
        file_path = resolve_result_file(inspection_id, filename)
        return FileResponse(
            path=str(file_path),
            media_type="image/png",
            headers={"Cache-Control": "public, max-age=3600"},
        )
    except (ValueError, PermissionError) as e:
        logger.warning(f"Rejected unsafe artifact request [{inspection_id}/{filename}]: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid request or path parameter.",
        )
    except FileNotFoundError:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Artifact {filename} for inspection {inspection_id} not found.",
        )


# Global structured error handler
@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled server exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal inspection service error."},
    )
