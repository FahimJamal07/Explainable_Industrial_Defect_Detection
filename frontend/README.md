# Explainable Industrial Defect Detection
## Deep Learning-Based Anomaly Detection on MVTec AD

### Industrial Vision Research Console
An industrial-grade visual inspection and research dashboard developed for a final-year **Deep Learning and Computer Vision (DLCV)** project. The application benchmarks unsupervised and semi-supervised anomaly detection methodologies on the **MVTec Anomaly Detection (MVTec AD)** dataset.

---

## 🔬 Core Evaluated Methods

1. **Standard Convolutional Autoencoder**
   - 5-layer encoder-decoder with latent bottleneck.
   - Reconstructs defect-free images; anomaly scoring via spatial pixel residual map: $A(x) = |x - \hat{x}|$.
   - **Image AUROC:** $\approx 0.490$ (Vulnerable to generalization paradox and blurring).

2. **Denoising Convolutional Autoencoder**
   - Trained on Gaussian noise corrupted inputs $\tilde{x} \sim \mathcal{N}(x, \sigma^2 I)$ to enforce manifold projection.
   - **Image AUROC:** $\approx 0.500$.

3. **ImageNet-Pretrained ResNet-18 + Mahalanobis Distance**
   - Penultimate 512-dimensional embedding extraction from ImageNet-pretrained backbone.
   - Parametric multivariate Gaussian density modeling $(\mu, \Sigma)$ on normal training distribution.
   - Regularized Mahalanobis distance scoring: $D_M(x) = \sqrt{(z - \mu)^T \Sigma^{-1} (z - \mu)}$.
   - **Image AUROC:** $\approx 0.835$ (Overall) | **Bottle:** $\approx 0.996$ | **Metal Nut:** $\approx 0.914$ | **Capsule:** $\approx 0.851$.

---

## 🚀 Application Structure & Pages

| # | Page Route | Name | Key Functionality |
|---|---|---|---|
| 1 | `/` | **Overview** | Landing dashboard with core metric cards, side-by-side pipeline diagrams, grouped AUROC comparison charts, and category highlights. |
| 2 | `/dataset` | **Dataset Explorer** | Interactive image browser across categories (Bottle, Capsule, Metal Nut), defect subtypes, split filtering, and view mode toggle (Original, Ground Truth, Overlay). |
| 3 | `/autoencoder` | **Autoencoder Lab** | Reconstruction analysis displaying Input, Reconstruction, Residual Error, Anomaly Heatmap, and Ground Truth with interactive threshold slider and live confusion metrics. |
| 4 | `/resnet` | **ResNet Feature Lab** | Feature-space analysis with interactive ROC curve, PR curve, score histograms, percentile threshold selectors (95th, 97.5th, 99th), and defect-level horizontal bar charts. |
| 5 | `/explainability` | **Explainability** | Full XAI diagnostic panel with interactive True Positive, False Positive, False Negative, and True Negative case studies with detailed reasoning text. |
| 6 | `/comparison` | **Model Comparison** | Comprehensive evaluation table with Image AUROC, Precision, Recall, F1, Pixel AUROC, Pixel IoU, and Pixel Dice, interactive metric selector, and radar charts. |
| 7 | `/inspection` | **Live Inspection** | Industrial manufacturing simulator supporting image drag-and-drop / upload, model selection, live inference progress animation, and NORMAL vs. ANOMALY decision badges. |
| 8 | `/methodology` | **Methodology** | Mathematical formulation of autoencoder residual aggregation, Mahalanobis metric derivation, validation threshold calibration, and metric definitions. |
| 9 | `/about` | **About** | Project scope, course metadata, core findings, limitations, future directions (PatchCore / PaDiM), and system specifications. |

---

## 🛠 Tech Stack

- **Framework:** React 19 + TypeScript 5.9
- **Build Tool:** Vite + Rolldown
- **Styling:** Tailwind CSS v4 (Industrial Vision Console dark palette: slate-950/900/800, cyan, emerald, amber, rose)
- **Charts:** Recharts (Interactive Line, Area, Bar, and Radar charts)
- **Animations:** Framer Motion (State-driven transitions and layout animations)
- **Icons:** Lucide React
- **Architecture:** Component-driven, centralized typed data layer (`experimentalData.ts` + `apiService.ts`), route-level code splitting with `React.lazy`.

---

## 💻 Running the Application

### Development Server
```bash
cd frontend
npm install
npm run dev
```

### Production Build
```bash
cd frontend
npm run build
npm run preview
```
