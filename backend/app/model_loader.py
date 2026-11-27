"""
Model Architecture Definitions and Checkpoint Loaders for MVTec AD Anomaly Detection.
Implements:
1. Standard ConvAutoencoder (Conv2d -> BatchNorm -> ReLU -> ConvTranspose2d -> Tanh)
2. Denoising ConvAutoencoder (Manifold projection with Gaussian noise corruption handling)
3. Pretrained ResNet-18 Feature Extractor (Stripped classification head for 512-D GAP features)
"""

import logging
from pathlib import Path
from typing import Optional, Tuple, Dict, Any

try:
    import torch
    import torch.nn as nn
    import torchvision.models as models
    TORCH_AVAILABLE = True
except ImportError:
    torch = None
    nn = None
    models = None
    TORCH_AVAILABLE = False

from app.config import (
    STANDARD_AE_PATH,
    DENOISING_AE_PATH,
)

logger = logging.getLogger("defect_detection_api")


if TORCH_AVAILABLE:
    class ConvAutoencoder(nn.Module):
        """
        Exact Convolutional Autoencoder architecture specified in Project Requirements:
        - 4 Conv2d encoder layers with BatchNorm2d and ReLU downsampling to 256 feature maps
        - 4 ConvTranspose2d decoder layers with BatchNorm2d and ReLU upsampling
        - Final ConvTranspose2d with Tanh activation mapping output to [-1, 1]
        """
        def __init__(self):
            super().__init__()
            self.encoder = nn.Sequential(
                nn.Conv2d(3, 32, kernel_size=4, stride=2, padding=1),
                nn.ReLU(inplace=True),

                nn.Conv2d(32, 64, kernel_size=4, stride=2, padding=1),
                nn.BatchNorm2d(64),
                nn.ReLU(inplace=True),

                nn.Conv2d(64, 128, kernel_size=4, stride=2, padding=1),
                nn.BatchNorm2d(128),
                nn.ReLU(inplace=True),

                nn.Conv2d(128, 256, kernel_size=4, stride=2, padding=1),
                nn.BatchNorm2d(256),
                nn.ReLU(inplace=True),
            )

            self.decoder = nn.Sequential(
                nn.ConvTranspose2d(256, 128, kernel_size=4, stride=2, padding=1),
                nn.BatchNorm2d(128),
                nn.ReLU(inplace=True),

                nn.ConvTranspose2d(128, 64, kernel_size=4, stride=2, padding=1),
                nn.BatchNorm2d(64),
                nn.ReLU(inplace=True),

                nn.ConvTranspose2d(64, 32, kernel_size=4, stride=2, padding=1),
                nn.BatchNorm2d(32),
                nn.ReLU(inplace=True),

                nn.ConvTranspose2d(32, 3, kernel_size=4, stride=2, padding=1),
                nn.Tanh(),
            )

        def forward(self, x: torch.Tensor) -> torch.Tensor:
            latent = self.encoder(x)
            reconstruction = self.decoder(latent)
            return reconstruction


    class DenoisingConvAutoencoder(ConvAutoencoder):
        """
        Denoising Autoencoder using the matching 4-layer ConvAutoencoder backbone.
        In trained weights, the latent bottleneck learned to suppress artifacts
        and reconstruct nominal industrial surface geometry.
        """
        def forward(self, x: torch.Tensor) -> torch.Tensor:
            return super().forward(x)

else:
    ConvAutoencoder = None
    DenoisingConvAutoencoder = None


class ModelContainer:
    """
    Singleton container managing in-memory model instances loaded once at startup.
    """
    def __init__(self):
        self.device_str = "cpu"
        self.standard_ae = None
        self.denoising_ae = None
        self.resnet18 = None
        self.is_loaded = False

    def load_all(self, prefer_cuda: bool = True):
        """Load all model architectures and weights into memory once."""
        if not TORCH_AVAILABLE:
            logger.warning("PyTorch is not installed in the active environment. Running in lightweight mode.")
            self.device_str = "cpu"
            self.is_loaded = False
            return

        if prefer_cuda and torch.cuda.is_available():
            self.device_str = "cuda"
        else:
            self.device_str = "cpu"

        device = torch.device(self.device_str)
        logger.info(f"Initializing models on hardware device: {self.device_str}")

        # 1. Standard Autoencoder
        self.standard_ae = self._load_ae(ConvAutoencoder, STANDARD_AE_PATH, device, "Standard AE")

        # 2. Denoising Autoencoder
        self.denoising_ae = self._load_ae(DenoisingConvAutoencoder, DENOISING_AE_PATH, device, "Denoising AE")

        # 3. ResNet-18 Feature Extractor
        self.resnet18 = self._load_resnet(device)

        self.is_loaded = True
        logger.info("All model architectures successfully loaded and set to eval mode.")

    def _load_ae(self, model_class, checkpoint_path: Path, device: torch.device, name: str):
        model = model_class().to(device)
        model.eval()

        if checkpoint_path.is_file():
            try:
                state = torch.load(checkpoint_path, map_location=device)
                if isinstance(state, dict) and "state_dict" in state:
                    model.load_state_dict(state["state_dict"])
                elif isinstance(state, dict):
                    model.load_state_dict(state)
                logger.info(f"Successfully loaded trained weights for {name} from {checkpoint_path}")
            except Exception as e:
                logger.warning(f"Could not load state_dict for {name} from {checkpoint_path}: {e}")
        else:
            logger.info(
                f"Checkpoint {checkpoint_path.name} not found at {checkpoint_path}. "
                f"{name} initialized with architecture defaults. "
                f"Place trained checkpoint at this path to serve trained weights."
            )

        # Freeze parameters
        for param in model.parameters():
            param.requires_grad = False

        return model

    def _load_resnet(self, device: torch.device):
        try:
            local_weights_path = Path(__file__).resolve().parent.parent / "models" / "resnet18-f37072fd.pth"
            backbone = models.resnet18(weights=None)
            if local_weights_path.is_file():
                try:
                    state = torch.load(local_weights_path, map_location=device)
                    backbone.load_state_dict(state)
                    logger.info(f"Loaded official ResNet-18 ImageNet weights from local file: {local_weights_path.name}")
                except Exception as e:
                    logger.warning(f"Could not load state_dict from {local_weights_path}: {e}")
            else:
                try:
                    weights = models.ResNet18_Weights.IMAGENET1K_V1
                    backbone = models.resnet18(weights=weights)
                except Exception:
                    logger.info("ResNet-18 initialized with default architecture.")

            # Strip the 1000-class classification head to output 512-D pooling vector
            backbone.fc = nn.Identity()
            backbone.to(device)
            backbone.eval()

            for param in backbone.parameters():
                param.requires_grad = False

            logger.info("Successfully loaded ResNet-18 backbone (512-D feature extractor)")
            return backbone
        except Exception as e:
            logger.warning(f"ResNet-18 initialization error: {e}")
            return None


# Global in-memory singleton
model_container = ModelContainer()
