"""
Pydantic schemas for Explainable Industrial Defect Detection API.
Provides type safety, request validation, and OpenAPI documentation schemas.
"""

from typing import Optional, List
from pydantic import BaseModel, Field


class InputImageInfo(BaseModel):
    filename: str = Field(..., description="Original filename of the uploaded inspection image")
    image_url: str = Field(..., description="API URL path to retrieve the preserved uploaded image")
    width: int = Field(..., description="Original image width in pixels")
    height: int = Field(..., description="Original image height in pixels")


class AutoencoderInspectionResult(BaseModel):
    anomaly_score: float = Field(..., description="Pixel-wise reconstruction error metric (L1 mean absolute residual)")
    threshold: float = Field(..., description="Calibrated decision threshold for anomaly classification")
    decision: str = Field(..., description="Classification disposition: 'anomaly' or 'normal'")
    reconstruction_url: str = Field(..., description="URL to retrieve the actual autoencoder reconstruction image")
    error_map_url: str = Field(..., description="URL to retrieve the actual absolute error heatmap |x - x̂|")


class ResNetInspectionResult(BaseModel):
    feature_dimension: int = Field(512, description="Dimension of bottleneck feature representation (Layer 4 GAP)")
    anomaly_score: float = Field(..., description="Mahalanobis distance D_M in 512-dimensional feature space")
    threshold: float = Field(..., description="Calibrated operating cutoff threshold (default 97.5th percentile)")
    decision: str = Field(..., description="Classification disposition: 'anomaly' or 'normal'")


class FullInspectionResponse(BaseModel):
    inspection_id: str = Field(..., description="Unique UUID identifying this inspection session")
    category: str = Field(..., description="Inspected industrial category (e.g., bottle, capsule, metal_nut)")
    processing_time_ms: int = Field(..., description="Total server-side pipeline latency in milliseconds")
    device: str = Field(..., description="Active compute hardware device ('cuda' or 'cpu')")
    
    # Comprehensive multi-model outputs
    input: InputImageInfo = Field(..., description="Preserved uploaded specimen image metadata")
    standard_ae: AutoencoderInspectionResult = Field(..., description="Standard ConvAutoencoder results and artifacts")
    denoising_ae: AutoencoderInspectionResult = Field(..., description="Denoising ConvAutoencoder results and artifacts")
    resnet: ResNetInspectionResult = Field(..., description="ResNet-18 + Mahalanobis distance feature-space results")

    # Convenience properties for single-model frontend clients
    model_id: Optional[str] = Field(None, description="Active or requested model identifier")
    model_name: Optional[str] = Field(None, description="Human-readable model name")
    anomaly_score: Optional[float] = Field(None, description="Primary model anomaly score")
    threshold: Optional[float] = Field(None, description="Primary model operating threshold")
    decision: Optional[str] = Field(None, description="Primary model disposition ('ANOMALY DETECTED' or 'NORMAL')")
    confidence: Optional[float] = Field(None, description="Empirical confidence percentage (0-100)")
    reconstruction_url: Optional[str] = Field(None, description="Reconstruction URL if applicable")
    error_map_url: Optional[str] = Field(None, description="Error map URL if applicable")


class HealthResponse(BaseModel):
    status: str = Field("ok", description="Service health status")
    service: str = Field("industrial-defect-detection-api", description="Service identifier")
    models_loaded: bool = Field(..., description="Indicates whether all inspection models are loaded and ready")
    device: str = Field(..., description="Active PyTorch execution device ('cuda' or 'cpu')")
    torch_available: bool = Field(..., description="True if PyTorch is imported and active")
    cuda_active: bool = Field(..., description="True if GPU CUDA acceleration is active")


class ModelsResponse(BaseModel):
    standard_autoencoder: bool = Field(..., description="Status of Standard ConvAutoencoder model")
    denoising_autoencoder: bool = Field(..., description="Status of Denoising ConvAutoencoder model")
    resnet18: bool = Field(..., description="Status of ResNet-18 feature extraction backbone")
    device: str = Field(..., description="Active execution device")
    active_models: List[str] = Field(default_factory=list, description="List of initialized model names")
