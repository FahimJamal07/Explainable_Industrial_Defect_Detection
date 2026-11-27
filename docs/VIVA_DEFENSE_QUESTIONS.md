# Viva Defense & Technical Examination Guide

## Deep Learning & Computer Vision (DLCV) — Semester Project

### "Explainable Industrial Defect Detection on MVTec AD"

---

## 📑 Overview

This document compiles the **25 most critical viva defense questions** frequently asked by examiners, faculty evaluation committees, and technical reviewers in advanced computer vision examinations. Each answer is formulated with mathematical precision, empirical grounding from the MVTec AD experiments, and clear architectural insights.

---

## 🔬 SECTION 1: Problem Formulation & Dataset Topology

### Q1: What makes industrial anomaly detection fundamentally different from standard supervised classification?

**Answer:**
Standard supervised classification relies on balanced datasets containing labeled samples for every class. In industrial manufacturing, defective components are extremely rare, unpredictable in appearance, and expensive to collect.

Therefore, industrial visual inspection is formulated as **unsupervised / one-class anomaly detection (OCC)**:

- **Training Phase:** The model is trained **strictly on normal (defect-free) samples** ($\mathcal{D}_{\text{train}} = \{x_i \in \mathcal{X}_{\text{normal}}\}$).
- **Testing Phase:** The model must detect and flag novel, unseen defects ($\mathcal{D}_{\text{test}} = \mathcal{X}_{\text{normal}} \cup \mathcal{X}_{\text{anomaly}}$) without having ever encountered them during training.

---

### Q2: Why was the MVTec Anomaly Detection (MVTec AD) benchmark chosen, and what are its properties?

**Answer:**
MVTec AD is the de facto global gold-standard benchmark for unsupervised industrial anomaly detection. Unlike synthetic toy datasets (e.g., MNIST digits with noise):

1. It contains high-resolution real-world industrial photography ($700 \times 700$ to $1024 \times 1024$ pixels).
2. It features 15 categories spanning rigid manufactured objects (bottles, capsules, nuts) and flexible textures (leather, carpet).
3. Defects mimic genuine factory failure modes: glass fractures, shear cracks, foreign contamination, mechanical bending, thermal oxidation discoloration, and inverted tooling.
4. It provides pixel-accurate ground truth binary masks for all defective test specimens.

---

### Q3: Why did this project focus specifically on Bottle, Capsule, and Metal Nut?

**Answer:**
These three categories represent distinct structural and physical material typologies:

- **Bottle (Translucent rigid glassware):** Exhibits complex specular reflections, refractions, and rim fractures.
- **Capsule (Pharmaceutical multi-tone packaging):** Tests fine surface cracks, mechanical deformation (squeeze/poke), and print defects.
- **Metal Nut (Reflective machined steel):** Tests rotational symmetry, hexagonal contours, thermal tempering discoloration, and threading inversions.

This diversity ensures our findings generalize across optical, geometric, and chromatic variations.

---

## 📐 SECTION 2: Reconstruction-Based Models & Autoencoders

### Q4: How does a Convolutional Autoencoder detect anomalies?

**Answer:**
An Autoencoder consists of an encoder $f_\theta: \mathcal{X} \to \mathcal{Z}$ and a decoder $g_\phi: \mathcal{Z} \to \mathcal{X}$. During training on nominal samples, it minimizes the mean squared reconstruction error:
$$\mathcal{L}_{\text{MSE}} = \frac{1}{HW}\sum_{i=1}^H \sum_{j=1}^W \|x_{ij} - \hat{x}_{ij}\|^2 \quad \text{where} \quad \hat{x} = g_\phi(f_\theta(x))$$

During testing, the premise is that the constrained latent bottleneck $\mathcal{Z}$ captures only the manifold of normal structures. When presented with an anomalous region, the decoder fails to reconstruct the unfamiliar defect, producing high spatial residual error:
$$A(x) = |x - \hat{x}| \in \mathbb{R}^{H \times W}$$
The overall image anomaly score is computed by spatial pooling:
$$S_{\text{image}} = \max_{(i,j)} A(x)_{ij} \quad \text{or} \quad \frac{1}{|\Omega_{\text{top}}|} \sum_{(i,j) \in \Omega_{\text{top}}} A(x)_{ij}$$

---

### Q5: In your experiments, Standard AE achieved an Image AUROC of ~0.4918 and Denoising AE achieved ~0.5023. Why did they perform so poorly (effectively random chance)?

**Answer:**
This phenomenon is known in the computer vision literature as the **Autoencoder Generalization Paradox** combined with **L2 Blur Invariance**:

1. **Unintended Defect Reconstruction:** Convolutional decoders often possess excessive capacity. They can interpolate and reconstruct low-level anomalies (such as small cracks or color shifts) with surprisingly low residual error.
2. **MSE Blur on Nominal High-Frequency Edges:** Standard pixel-wise L2/MSE loss penalizes high-frequency details, causing reconstructions to appear blurry. On sharp normal boundaries (e.g., bottle rims or hexagonal nut corners), the blur induces large baseline residuals, triggering massive false positive alarms ($FP$).
3. Consequently, the signal-to-noise ratio between actual defects and edge artifacts collapses, yielding near-random AUROC ($\approx 0.50$).

---

### Q6: How does the Denoising Autoencoder (DAE) differ from the Standard Autoencoder, and did it solve this issue?

**Answer:**
DAE adds Gaussian noise to the input during training: $\tilde{x} = x + \epsilon$, where $\epsilon \sim \mathcal{N}(0, \sigma^2 I)$, but forces the network to reconstruct the uncorrupted input $x$. This trains the network to project off-manifold points back onto the nominal manifold.

While DAE improved the F1-score from $0.2193$ to $0.3240$ by learning more robust manifold representations, its image-level AUROC remained at $0.5023$. Noise corruption alone does not fix the fundamental limitation of pixel-level MSE loss on complex structural textures.

---

## 🧠 SECTION 3: Deep Feature Space & Mahalanobis Distance

### Q7: Explain the mathematical intuition of the ResNet-18 + Mahalanobis approach.

**Answer:**
Rather than reconstructing raw pixels, we leverage a deep convolutional backbone (ResNet-18) pretrained on ImageNet as a universal visual feature extractor.

1. **Feature Extraction:** An input image $x$ is mapped to its 512-dimensional penultimate global average pooled embedding:
   $$z = \phi(x) \in \mathbb{R}^{512}$$
2. **Distribution Modeling:** On the defect-free training set $\{z_1, \dots, z_N\}$, we estimate the empirical mean vector $\mu \in \mathbb{R}^{512}$ and covariance matrix $\Sigma \in \mathbb{R}^{512 \times 512}$:
   $$\mu = \frac{1}{N}\sum_{i=1}^N z_i, \qquad \Sigma = \frac{1}{N-1}\sum_{i=1}^N (z_i - \mu)(z_i - \mu)^T$$
3. **Anomaly Scoring:** For a test image $x^*$, its anomaly score is its statistical Mahalanobis distance from the normal cluster:
   $$D_M(x^*) = \sqrt{(z^* - \mu)^T \Sigma^{-1} (z^* - \mu)}$$

---

### Q8: Why use Mahalanobis distance instead of standard Euclidean distance ($L_2$)?

**Answer:**
Euclidean distance assumes that all 512 feature dimensions are independent and have equal variance ($\Sigma = \sigma^2 I$). In reality, neural network embeddings exhibit:

1. **Unequal Feature Variances:** Some channels encode high natural variance (e.g., lighting or pose), while others encode rigid geometric constraints.
2. **Strong Inter-Channel Covariance:** Multiple channels covary simultaneously.

Mahalanobis distance accounts for this geometry by rotating and scaling the feature space according to the covariance ellipsoid $\Sigma$. It effectively measures statistical distance in terms of standard deviations along the principal axes of variation, preventing false alarms along natural variance directions.

---

### Q9: Why does ImageNet pretraining transfer so effectively to industrial defects, even though ImageNet consists of natural objects (dogs, cars, landscapes)?

**Answer:**
Early and intermediate layers of deep CNNs (Conv1 through ResNet Layer 3) learn universal visual primitives: Gabor-like edge filters, corner detectors, color gradients, texture patches, and surface curvature.

When a structural flaw (such as a glass fracture or torn metal edge) occurs in an industrial object, it disrupts these low- and mid-level feature correlations. The 512-D embedding activates filter combinations that deviate sharply from the nominal cluster mean $\mu$, producing extreme Mahalanobis distances.

---

### Q10: What is the dimensionality problem in covariance estimation, and how is covariance shrinkage applied?

**Answer:**
If the number of normal training samples $N$ is less than or comparable to the feature dimension $D = 512$ ($N < D$), the empirical sample covariance matrix $\Sigma$ is singular or ill-conditioned, meaning $\Sigma^{-1}$ cannot be computed stably.

To ensure positive definiteness and invertibility, **Ledoit-Wolf covariance shrinkage** or **identity regularization** is applied:
$$\Sigma_{\text{reg}} = (1 - \gamma)\Sigma + \gamma I \quad \text{or} \quad \Sigma_{\text{reg}} = \Sigma + \lambda I$$
where $\lambda > 0$ (typically $10^{-4}$ to $10^{-2}$) ensures all eigenvalues $\lambda_i > 0$, guaranteeing numerical stability during Cholesky inversion.

---

## 📊 SECTION 4: Quantitative Metrics & Evaluation Scopes

### Q11: Explain the exact difference between Image-Level Detection and Pixel-Level Localization.

**Answer:**

- **Image-Level Detection (Specimen Gatekeeping):** The goal is binary classification of the entire specimen ($y \in \{0, 1\}$: normal vs. defective). Evaluated via Image AUROC, Average Precision (AP), and Image-level F1.
- **Pixel-Level Localization (Defect Segmentation):** The goal is predicting which spatial pixels belong to the defect ($M_{ij} \in \{0, 1\}$). Evaluated via Pixel AUROC, Pixel Intersection-over-Union (IoU), and Pixel Dice coefficient against ground-truth masks.

---

### Q12: Why are Pixel AUROC, Pixel IoU, and Pixel Dice marked as "N/A" for ResNet-18 in your benchmark table?

**Answer:**
ResNet-18 in this baseline implementation applies **Global Average Pooling (GAP)** at the end of the backbone, compressing the $7 \times 7 \times 512$ spatial activation volume into a single 1D vector of dimension 512.

Because spatial coordinate grids are collapsed, the model produces a single scalar distance per image ($D_M$) and cannot output a 2D pixel mask natively. Marking pixel metrics as **N/A** maintains strict academic integrity rather than claiming non-existent localization.

_(To achieve pixel localization with ResNet, multi-scale patch models like PatchCore or PaDiM are required)._

---

### Q13: What is AUROC, and why is it preferred over raw accuracy for anomaly detection?

**Answer:**
**AUROC (Area Under the Receiver Operating Characteristic Curve)** measures the probability that a randomly chosen anomalous specimen receives a higher anomaly score than a randomly chosen normal specimen:
$$\text{AUROC} = P(S_{\text{anomaly}} > S_{\text{normal}})$$

AUROC is **threshold-independent**: it evaluates ranking quality across all possible operating thresholds from $-\infty$ to $+\infty$. In industrial settings with severe class imbalance (e.g. 99% normal, 1% defective), a naive classifier predicting "always normal" achieves 99% accuracy but 0.50 AUROC. AUROC exposes such failures.

---

### Q14: How was the decision threshold $\tau$ calibrated in your experiments?

**Answer:**
Since training and validation contain **only normal samples**, the decision threshold cannot be selected using supervised F1 maximization on defects. Instead, threshold calibration relies on **empirical quantile estimation** on the normal validation distribution:
$$\tau = \text{Quantile}_{1 - \alpha}(\{D_M(x_i) \mid x_i \in \mathcal{D}_{\text{val, normal}}\})$$

For example, at the **97.5th percentile** ($\alpha = 0.025$):

- We tolerate a theoretical false alarm rate of at most $2.5\%$ on nominal production.
- At this threshold, ResNet-18 achieves:
  - **Precision:** $0.9562$ (95.62% of flagged alarms are genuine defects).
  - **Recall:** $0.5774$ (captures 57.74% of all defective parts).
  - **F1-Score:** $0.7200$.
  - **Specificity:** $0.8923$.

---

### Q15: Why did the Bottle category achieve a near-perfect AUROC of 0.9960, while Capsule achieved 0.8508?

**Answer:**

1. **Bottle Defects:** Fractures (`broken_large`, `broken_small`) and large contaminations produce dramatic geometric discontinuities and stark structural edge anomalies that displace embeddings deep into the outer tails of the 512-D space (AUROC 1.000 for `broken_large`).
2. **Capsule Defects:** Capsule flaws include subtle typographic imprints (`faulty_imprint` AUROC 0.7569). Because ImageNet-trained representations prioritize broad shape and color over fine character typography, subtle text fading is partially ignored by the global pooling layer, lowering overall category AUROC to 0.8508.

---

## 🛠 SECTION 5: Explainability, Live Inspection & System Architecture

### Q16: Walk through the four quadrants of your Explainability (XAI) analysis.

**Answer:**

1. **True Positive (TP) — e.g. Bottle broken_large:** Extreme rim fracture. Mahalanobis distance $D_M = 18,432$ decisively exceeds threshold $\tau = 9,410$.
2. **False Positive (FP) — e.g. Nominal bottle under specular lighting:** Intense glass reflections create unusual high-gradient specular glares, causing mild covariance drift that marginally breaches $\tau$.
3. **False Negative (FN) — e.g. Capsule faulty_imprint:** Faint batch number ink smudging. Feature distance remains below $\tau$ because global pooling dilutes localized text variations.
4. **True Negative (TN) — e.g. Nominal hex nut:** Flawless specimen tightly aligns with the empirical mean vector $\mu$, producing $D_M = 4,390 \ll 9,410$.

---

### Q17: In the Live Inspection console, what do the values "Score: 18,432" and "Threshold: 9,410" represent?

**Answer:**
These values represent the unnormalized squared Mahalanobis distance metric $D_M^2(x) = (z - \mu)^T \Sigma^{-1} (z - \mu)$.

- Under a multivariate Gaussian distribution in $D = 512$ dimensions, $D_M^2$ follows a Chi-Square distribution with 512 degrees of freedom: $D_M^2 \sim \chi^2(512)$.
- With empirical covariance scaling, nominal specimens cluster around $4,000 - 5,000$.
- The 97.5th percentile calibration boundary is established at **$\tau = 9,410$**.
- A defective specimen yielding **$18,432$** represents an extreme statistical outlier ($1.96\times$ above threshold, $+9,022$ margin), triggering the definitive `ANOMALY DETECTED` alarm.

---

### Q18: What is the architectural role of `inferenceService.ts`?

**Answer:**
`inferenceService.ts` implements the **Service-Repository Pattern**, decoupling UI presentation from inference mechanics:

1. **Demo Mode:** Operates client-side using deterministic mathematical feature evaluation and bundled MVTec AD specimens. Works completely offline with zero installation dependencies.
2. **Inference Mode:** Transmits multipart `FormData` to a live FastAPI PyTorch server (`POST /api/v1/inspect`), handling health checks (`/health`), latency timing, and automatic fallback.

---

### Q19: What are the main limitations of your current approach?

**Answer:**

1. **Lack of Dense Pixel Localization:** Global average pooling prevents pixel-level heatmaps for ResNet-18.
2. **Sensitivity to Orientation Covariance:** Slight specimen tilt in unstructured environments can induce false positives unless augmented during calibration.
3. **Unimodal Gaussian Assumption:** Standard Mahalanobis assumes normal features form a single unimodal cluster. If normal parts exhibit multiple configurations (e.g., dual-colored parts), a Gaussian Mixture Model (GMM) or Normalizing Flow is required.

---

### Q20: If you had another semester, how would you upgrade this system?

**Answer:**
I would implement **PatchCore (Roth et al., CVPR 2022)**:

1. Extract mid-level patch features from ResNet layers 2 and 3 before global pooling.
2. Store a memory bank of nominal patch descriptors subsampled via greedy coreset selection.
3. Calculate nearest-neighbor distances for each spatial patch to simultaneously achieve **>0.99 Image AUROC** and **>0.98 Pixel AUROC** with real-time heatmaps.
