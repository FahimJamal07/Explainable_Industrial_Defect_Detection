import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function MethodologyPage() {
  const navigate = useNavigate();

  return (
    <article className="max-w-[880px] mx-auto py-4">
      {/* ─── Page Title Header ─────────────────────────────── */}
      <header className="mb-12 border-b border-[#E1E4E0] pb-8">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Methodology
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202522]">
          Mathematical Framework
        </h1>
        <p className="mt-3 text-base text-[#68706C] leading-relaxed max-w-2xl">
          Formal specification of unsupervised industrial defect detection on the MVTec Anomaly Detection benchmark.
        </p>
      </header>

      {/* ─── 01 Problem Definition ─────────────────────────── */}
      <section className="py-8">
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-mono text-sm text-[#929893]">01</span>
          <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
            Problem Definition
          </h2>
        </div>

        <div className="space-y-5 text-[15px] leading-[1.75] text-[#202522]">
          <p>
            In industrial visual inspection, anomalous specimens are inherently rare, polymorphic, and unpredictable.
            Consequently, supervised defect classification is ill-posed. We formulate the inspection task under the
            unsupervised one-class anomaly detection framework.
          </p>

          <div className="equation-block space-y-3 my-6">
            <div>
              <div className="text-xs text-[#68706C] mb-1">Training Distribution (Nominal only)</div>
              <div className="font-semibold">
                𝒟_train = &#123; x_i ∈ ℝ^(H × W × C) &#125;_(i=1)^N, &nbsp; y_i = 0
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Test Distribution (Nominal and Anomalous)</div>
              <div className="font-semibold">
                𝒟_test = 𝒟_test^nominal ∪ 𝒟_test^anomalous
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Objective</div>
              <div className="text-[#287C82] font-semibold">
                S(x) : ℝ^(H × W × C) → ℝ &nbsp; such that &nbsp; S(x_anomaly) &gt; S(x_nominal)
              </div>
            </div>
          </div>

          <p>
            Evaluation is conducted across three representative MVTec AD categories:
            <strong>Bottle</strong> (rigid container with specular translucency),
            <strong>Capsule</strong> (two-tone cylindrical medicine shell), and
            <strong>Metal Nut</strong> (hexagonal fastener with rotational symmetry and metallic reflection).
            Native 1000×1000 px inspection frames are standardized to 256×256 RGB inputs.
          </p>
        </div>
      </section>

      {/* ─── 02 Reconstruction Models ──────────────────────── */}
      <section className="border-t border-[#E1E4E0] py-10">
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-mono text-sm text-[#929893]">02</span>
          <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
            Reconstruction Models
          </h2>
        </div>

        <div className="space-y-5 text-[15px] leading-[1.75] text-[#202522]">
          <p>
            Reconstruction-based anomaly detection hypothesizes that an autoencoder trained strictly on defect-free samples
            learns an identity mapping for the nominal manifold, but fails to reconstruct anomalous pixel textures.
          </p>

          <div className="equation-block space-y-3 my-6">
            <div>
              <div className="text-xs text-[#68706C] mb-1">Standard Autoencoder Loss</div>
              <div className="font-semibold">
                ℒ_AE(θ, ψ) = (1 / N) ∑_(i=1)^N || x_i − g_ψ(f_θ(x_i)) ||_2^2
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Denoising Autoencoder Loss (σ = 0.10)</div>
              <div className="font-semibold">
                x̃ = x + ε, &nbsp; ε ∼ 𝒩(0, σ² I)
              </div>
              <div className="font-semibold mt-1">
                ℒ_DAE(θ, ψ) = (1 / N) ∑_(i=1)^N || x_i − g_ψ(f_θ(x̃_i)) ||_2^2
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Pixel Anomaly Map &amp; Image Anomaly Score</div>
              <div className="font-semibold text-[#C9544D]">
                A(x)_(u,v) = | x_(u,v) − x̂_(u,v) |
              </div>
              <div className="font-semibold text-[#287C82] mt-1">
                S_image(x) = max_(u,v) [ A(x)_(u,v) ]
              </div>
            </div>
          </div>

          <div className="pt-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#68706C] mb-3">
              Autoencoder Layer Architecture
            </h3>
            <div className="overflow-x-auto">
              <table className="research-table">
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Input Shape</th>
                    <th>Output Channels</th>
                    <th>Kernel / Stride</th>
                    <th>Activation</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-xs">
                  <tr>
                    <td>Encoder Conv 1</td>
                    <td>256 × 256 × 3</td>
                    <td>32</td>
                    <td>4 × 4, stride 2</td>
                    <td>LeakyReLU(0.2)</td>
                  </tr>
                  <tr>
                    <td>Encoder Conv 2</td>
                    <td>128 × 128 × 32</td>
                    <td>64</td>
                    <td>4 × 4, stride 2</td>
                    <td>LeakyReLU(0.2)</td>
                  </tr>
                  <tr>
                    <td>Encoder Conv 3</td>
                    <td>64 × 64 × 64</td>
                    <td>128</td>
                    <td>4 × 4, stride 2</td>
                    <td>LeakyReLU(0.2)</td>
                  </tr>
                  <tr>
                    <td>Bottleneck z</td>
                    <td>32 × 32 × 128</td>
                    <td>128-D</td>
                    <td>Linear dense</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <td>Decoder ConvTranspose</td>
                    <td>16 × 16 × 128</td>
                    <td>3 (RGB)</td>
                    <td>4 × 4, stride 2</td>
                    <td>Sigmoid</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 03 Feature-Space Detection ────────────────────── */}
      <section className="border-t border-[#E1E4E0] py-10">
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-mono text-sm text-[#929893]">03</span>
          <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
            Feature-Space Detection
          </h2>
        </div>

        <div className="space-y-5 text-[15px] leading-[1.75] text-[#202522]">
          <p>
            Rather than relying on pixel-level reconstruction, the feature-space paradigm projects the specimen through
            an ImageNet-pretrained ResNet-18 backbone. Global Average Pooling (GAP) at Layer 4 yields a 512-dimensional
            semantic embedding vector z = ϕ(x) ∈ ℝ⁵¹².
          </p>

          <div className="equation-block space-y-3 my-6">
            <div>
              <div className="text-xs text-[#68706C] mb-1">Empirical Mean Vector</div>
              <div className="font-semibold">
                μ = (1 / N) ∑_(i=1)^N ϕ(x_i)
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Regularized Covariance Matrix (γ = 10⁻⁴)</div>
              <div className="font-semibold">
                Σ = (1 / (N − 1)) ∑_(i=1)^N (ϕ(x_i) − μ)(ϕ(x_i) − μ)ᵀ + γ I
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Multivariate Mahalanobis Distance</div>
              <div className="font-semibold text-base text-[#287C82]">
                d_M(x) = √[ (ϕ(x) − μ)ᵀ Σ⁻¹ (ϕ(x) − μ) ]
              </div>
            </div>
          </div>

          <p>
            The covariance matrix Σ captures directional variance in nominal appearance (such as illumination gradients
            and minor surface texture). Inverting Σ normalizes these variations, rendering the distance metric sensitive
            strictly to structural defects.
          </p>
        </div>
      </section>

      {/* ─── 04 Threshold Calibration ──────────────────────── */}
      <section className="border-t border-[#E1E4E0] py-10">
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-mono text-sm text-[#929893]">04</span>
          <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
            Threshold Calibration
          </h2>
        </div>

        <div className="space-y-5 text-[15px] leading-[1.75] text-[#202522]">
          <p>
            In the absence of anomalous training examples, the decision cutoff cannot be tuned using cross-entropy.
            We calibrate the threshold τ empirically on the nominal validation set via quantile estimation.
          </p>

          <div className="equation-block space-y-3 my-6">
            <div>
              <div className="text-xs text-[#68706C] mb-1">Quantile Formulation (1 − α)</div>
              <div className="font-semibold">
                τ_α = inf &#123; t ∈ ℝ : P_(x ∼ 𝒟_val)(d_M(x) ≤ t) ≥ 1 − α &#125;
              </div>
            </div>
            <div className="pt-2 border-t border-[#E1E4E0]">
              <div className="text-xs text-[#68706C] mb-1">Binary Decision Rule</div>
              <div className="font-semibold">
                ŷ(x) = 1 &nbsp; (DEFECT) &nbsp; if &nbsp; d_M(x) &gt; τ_α, &nbsp; else &nbsp; 0 &nbsp; (PASS)
              </div>
            </div>
          </div>

          <div className="pt-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#68706C] mb-3">
              Validation Operating Points
            </h3>
            <div className="overflow-x-auto">
              <table className="research-table">
                <thead>
                  <tr>
                    <th>Operating Point</th>
                    <th>Cutoff τ</th>
                    <th>Precision</th>
                    <th>Recall</th>
                    <th>F1 Score</th>
                    <th>Characteristics</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-xs">
                  <tr>
                    <td>95.0% Quantile</td>
                    <td>0.485</td>
                    <td>0.892</td>
                    <td>0.640</td>
                    <td>0.745</td>
                    <td>High defect sensitivity, higher false alarm rate</td>
                  </tr>
                  <tr className="bg-[#F0F5F5] font-semibold text-[#287C82]">
                    <td>97.5% Quantile (Calibrated)</td>
                    <td>0.528</td>
                    <td>0.956</td>
                    <td>0.577</td>
                    <td>0.720</td>
                    <td>Pareto optimal balance for industrial deployment</td>
                  </tr>
                  <tr>
                    <td>99.0% Quantile</td>
                    <td>0.591</td>
                    <td>0.985</td>
                    <td>0.482</td>
                    <td>0.647</td>
                    <td>Maximum specificity, lower defect capture rate</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 05 Evaluation Protocols ───────────────────────── */}
      <section className="border-t border-[#E1E4E0] py-10">
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-mono text-sm text-[#929893]">05</span>
          <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
            Evaluation Protocols &amp; Limitations
          </h2>
        </div>

        <div className="space-y-5 text-[15px] leading-[1.75] text-[#202522]">
          <p>
            Performance is evaluated across two distinct operational resolutions:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-4">
            <div className="border border-[#E1E4E0] bg-white p-5 rounded">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#68706C] font-mono mb-2">
                Image-Level Classification
              </div>
              <ul className="text-xs space-y-2 text-[#202522]">
                <li><strong>Image AUROC:</strong> Area under ROC curve across all possible decision cutoffs.</li>
                <li><strong>Average Precision (AP):</strong> Area under the Precision-Recall curve.</li>
                <li><strong>F1 Score:</strong> Harmonic mean of precision and recall at calibrated τ.</li>
              </ul>
            </div>

            <div className="border border-[#E1E4E0] bg-white p-5 rounded">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#68706C] font-mono mb-2">
                Pixel-Level Localization
              </div>
              <ul className="text-xs space-y-2 text-[#202522]">
                <li><strong>Pixel AUROC:</strong> Pixel-wise true positive rate vs false positive rate.</li>
                <li><strong>Pixel IoU:</strong> Jaccard index between predicted and ground truth masks.</li>
                <li><strong>Pixel Dice:</strong> Harmonic mean of spatial overlap.</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#E1E4E0] pt-4 mt-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#68706C] font-mono mb-2">
              Key Methodological Constraints
            </div>
            <p className="text-xs text-[#68706C] leading-relaxed">
              Global Average Pooling collapses the 7×7 feature map of ResNet-18 Layer 4 into a single 512-D vector.
              Consequently, while ResNet-18 achieves superior image-level anomaly detection (AUROC 0.8352), it cannot
              produce pixel-level segmentation masks. Conversely, Convolutional Autoencoders generate dense spatial residual
              heatmaps, but suffer from high blurriness and false positives around high-frequency object contours.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Bottom Navigation Link ────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 mt-4 flex items-center justify-between">
        <span className="text-xs text-[#68706C]">
          Proceed to empirical experiments
        </span>
        <button
          type="button"
          onClick={() => navigate('/autoencoder')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Autoencoder Lab</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
