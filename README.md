# Explainable Industrial Defect Detection
## Deep Learning-Based Anomaly Detection on MVTec AD

**Course:** Deep Learning & Computer Vision (DLCV)  
**System Title:** Industrial Vision Research Console  
**Frontend Application:** `frontend/` (React 19 + TypeScript + Vite + Tailwind CSS v4)

---

## 📌 Executive Summary

Industrial visual inspection requires automated anomaly detection systems that can flag defective manufactured components using **only normal (defect-free) samples** during training. This project implements a rigorous comparative study between two fundamental paradigms on the **MVTec Anomaly Detection (MVTec AD)** benchmark across three distinct physical categories (**Bottle**, **Capsule**, and **Metal Nut**):

1. **Reconstruction-Based Detection:** Standard Convolutional Autoencoder (AE) and Denoising Autoencoder (DAE).
2. **Feature-Space Density Modeling:** ImageNet-pretrained ResNet-18 backbone with multivariate Gaussian Mahalanobis distance scoring.

### 📊 Benchmark Results

| Model Architecture | Image AUROC | Average Precision | F1-Score (@97.5% Thresh) | Precision | Recall | Specificity |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Standard Autoencoder** | `0.4918` | — | `0.2193` | — | — | — |
| **Denoising Autoencoder** | `0.5023` | — | `0.3240` | — | — | — |
| **ResNet-18 + Mahalanobis** | **`0.8352`** | **`0.9540`** | **`0.7200`** | **`0.9562`** | **`0.5774`** | **`0.8923`** |

#### ResNet-18 Category-Level Image AUROC:
- 🍾 **Bottle:** `0.9960`
- 🔩 **Metal Nut:** `0.9140`
- 💊 **Capsule:** `0.8508`

#### ResNet-18 Defect-Level Highlights:
- `bottle / broken_large`: **`1.0000`**
- `bottle / broken_small`: **`0.9977`**
- `bottle / contamination`: **`0.9905`**
- `metal_nut / flip`: **`1.0000`**
- `capsule / squeeze`: **`0.9804`**

---

## 🖥 Web Application Architecture

The interactive research console is organized into 9 modules in [`frontend/`](./frontend):

1. **Overview Dashboard (`/`):** Hero section, core metric cards with deep-link navigation, side-by-side reconstruction vs feature-space pipeline flows, grouped AUROC comparison charts, and category highlights.
2. **Dataset Explorer (`/dataset`):** Interactive sample inspection with cascaded category $\to$ defect dropdowns, view mode toggling (Original, Ground Truth Mask, Overlay), and specimen telemetry.
3. **Autoencoder Lab (`/autoencoder`):** 5-panel reconstruction analysis (Input, Reconstruction, Residual Error, Anomaly Heatmap, Ground Truth) with a continuous threshold slider dynamically recalculating confusion matrices ($TP, FP, TN, FN$) and updating anomaly masks in real time.
4. **ResNet Feature Lab (`/resnet`):** Feature distribution histograms, ROC and PR curves, operating point percentile calibration (95.0%, 97.5%, 99.0%), and single-specimen distance-to-threshold anomaly evaluation.
5. **Explainability / XAI (`/explainability`):** Categorized case studies ($TP, FP, FN, TN$) with grounded feature-space and reconstruction error diagnosis explaining model success and failure modes.
6. **Model Comparison (`/comparison`):** Comprehensive multi-metric benchmark table and dynamic animated comparative bar charts with metric switching (`imageAuroc`, `precision`, `recall`, `f1`).
7. **Live Inspection Simulator (`/inspection`):** Drag-and-drop / preset specimen test bench with model selection, inference latency simulation, and prominent `NORMAL` vs `ANOMALY DETECTED` decision banners.
8. **Methodology (`/methodology`):** Formal mathematical derivations of residual scoring ($A(x) = \|x - \hat{x}\|$), Mahalanobis statistical distance ($D_M(x) = \sqrt{(z-\mu)^T\Sigma^{-1}(z-\mu)}$), and threshold calibration.
9. **Project About (`/about`):** Academic context, research contributions, industrial applicability, and future roadmap (e.g. PatchCore / PaDiM patch-level localization).

---

## ⚡ Quick Start

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### Running Locally
```powershell
# Navigate to frontend directory
cd d:\DLCV\frontend

# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev
```

### Production Build & Preview
```powershell
cd d:\DLCV\frontend
npm run build
npm run preview
```
The application will launch on `http://localhost:5173` (or the configured port).

