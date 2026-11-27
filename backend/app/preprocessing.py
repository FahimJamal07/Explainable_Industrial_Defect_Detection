"""
Image Preprocessing and Inverse Transforms for MVTec AD Anomaly Detection Models.
Maintains exact parity with training pipelines:
- Autoencoders: 256x256, normalized to [-1, 1] for Tanh decoder
- ResNet-18: 256x256, normalized with standard ImageNet mean and std
"""

from typing import Tuple, Union
from PIL import Image
import numpy as np

try:
    import torch
    import torchvision.transforms as transforms
    TORCH_AVAILABLE = True
except ImportError:
    torch = None
    transforms = None
    TORCH_AVAILABLE = False

from app.config import (
    INPUT_IMAGE_SIZE,
    AE_NORMALIZE_MEAN,
    AE_NORMALIZE_STD,
    RESNET_NORMALIZE_MEAN,
    RESNET_NORMALIZE_STD,
)


def preprocess_for_autoencoder(image: Image.Image, device: str = "cpu"):
    """
    Preprocess PIL Image for Standard & Denoising Autoencoder.
    Resizes to (256, 256), converts to float tensor/array in [-1, 1].
    
    Returns:
        Tensor of shape (1, 3, 256, 256) or numpy array if torch not present.
    """
    # Ensure RGB
    rgb_img = image.convert("RGB")
    # Resize to exact spatial dimensions used during training
    resized = rgb_img.resize(INPUT_IMAGE_SIZE, Image.Resampling.BILINEAR)

    if TORCH_AVAILABLE and torch is not None:
        # Pipeline: Resize -> ToTensor [0, 1] -> Normalize [-1, 1]
        transform = transforms.Compose([
            transforms.ToTensor(),
            transforms.Normalize(mean=AE_NORMALIZE_MEAN, std=AE_NORMALIZE_STD),
        ])
        tensor = transform(resized).unsqueeze(0).to(device)
        return tensor
    else:
        # Fallback numpy array normalized to [-1, 1]
        arr = np.array(resized, dtype=np.float32) / 255.0
        # Normalization: (arr - 0.5) / 0.5 => [-1, 1]
        norm_arr = (arr - 0.5) / 0.5
        # Convert to NCHW
        norm_arr = np.transpose(norm_arr, (2, 0, 1))
        return np.expand_dims(norm_arr, axis=0)


def inverse_preprocess_autoencoder(tensor_or_np: Union["torch.Tensor", np.ndarray]) -> Image.Image:
    """
    Inverse transform Autoencoder output tensor (range [-1, 1] from Tanh)
    back to RGB PIL Image with values [0, 255].
    """
    if TORCH_AVAILABLE and torch is not None and isinstance(tensor_or_np, torch.Tensor):
        # Detach and move to cpu
        t = tensor_or_np.detach().cpu().squeeze(0)  # (3, 256, 256)
        # Inverse normalize: t * 0.5 + 0.5 => [0, 1]
        t = t * 0.5 + 0.5
        t = torch.clamp(t, 0.0, 1.0)
        # Convert to (H, W, C) numpy uint8
        np_img = (t.permute(1, 2, 0).numpy() * 255.0).astype(np.uint8)
        return Image.fromarray(np_img, mode="RGB")
    else:
        arr = np.array(tensor_or_np).squeeze(0)  # (3, 256, 256)
        if arr.shape[0] == 3:
            arr = np.transpose(arr, (1, 2, 0))
        # Inverse normalize: arr * 0.5 + 0.5
        arr = arr * 0.5 + 0.5
        arr = np.clip(arr, 0.0, 1.0)
        np_img = (arr * 255.0).astype(np.uint8)
        return Image.fromarray(np_img, mode="RGB")


def preprocess_for_resnet(image: Image.Image, device: str = "cpu"):
    """
    Preprocess PIL Image for ResNet-18 feature extractor.
    Resizes to (256, 256) and applies ImageNet standard normalization.
    
    Returns:
        Tensor of shape (1, 3, 256, 256) or numpy array.
    """
    rgb_img = image.convert("RGB")
    resized = rgb_img.resize(INPUT_IMAGE_SIZE, Image.Resampling.BILINEAR)

    if TORCH_AVAILABLE and torch is not None:
        transform = transforms.Compose([
            transforms.ToTensor(),
            transforms.Normalize(mean=RESNET_NORMALIZE_MEAN, std=RESNET_NORMALIZE_STD),
        ])
        tensor = transform(resized).unsqueeze(0).to(device)
        return tensor
    else:
        arr = np.array(resized, dtype=np.float32) / 255.0
        # ImageNet normalize
        for c in range(3):
            arr[:, :, c] = (arr[:, :, c] - RESNET_NORMALIZE_MEAN[c]) / RESNET_NORMALIZE_STD[c]
        arr = np.transpose(arr, (2, 0, 1))
        return np.expand_dims(arr, axis=0)
