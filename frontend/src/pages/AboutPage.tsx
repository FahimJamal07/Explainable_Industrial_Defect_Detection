import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getModelResult } from '../data/models';
import { getCategoryResults } from '../data/categories';

export default function AboutPage() {
  const navigate = useNavigate();
  const standardAe = getModelResult('standard_ae');
  const denoisingAe = getModelResult('denoising_ae');
  const resnet = getModelResult('resnet18_mahalanobis');
  const bottleResnet = getCategoryResults('bottle', 'resnet18_mahalanobis')[0];

  return (
    <article className="max-w-[880px] mx-auto py-4 space-y-12">
      {/* ─── Page Header ────────────────────────────────────── */}
      <header className="border-b border-[#E1E4E0] pb-8">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] font-mono mb-2">
          Project Summary &amp; Research Synthesis
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202522]">
          Experimental Findings &amp; Synthesis
        </h1>
        <p className="mt-3 text-base text-[#68706C] leading-relaxed max-w-2xl">
          Empirical conclusions and comparative synthesis from evaluating reconstruction-based convolutional autoencoders
          against deep feature-space Mahalanobis distance on the MVTec AD benchmark.
        </p>
      </header>

      {/* ─── Metric Strip ───────────────────────────────────── */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div className="border-t-2 border-[#929893] pt-3 space-y-1">
          <div className="text-xs font-semibold text-[#929893]">
            Standard Autoencoder
          </div>
          <div className="font-mono text-3xl font-semibold text-[#202522] font-tabular">
            {standardAe?.imageAuroc.toFixed(4) ?? '0.5163'}
          </div>
          <div className="text-xs text-[#68706C]">
            Image AUROC · Near Random Baseline
          </div>
        </div>

        <div className="border-t-2 border-[#68706C] pt-3 space-y-1">
          <div className="text-xs font-semibold text-[#68706C]">
            Denoising Autoencoder
          </div>
          <div className="font-mono text-3xl font-semibold text-[#202522] font-tabular">
            {denoisingAe?.imageAuroc.toFixed(4) ?? '0.5150'}
          </div>
          <div className="text-xs text-[#68706C]">
            Image AUROC · Noise σ = 0.10
          </div>
        </div>

        <div className="border-t-2 border-[#287C82] pt-3 space-y-1">
          <div className="text-xs font-semibold text-[#287C82]">
            ResNet-18 + Mahalanobis
          </div>
          <div className="font-mono text-3xl font-semibold text-[#202522] font-tabular">
            {resnet?.imageAuroc.toFixed(4) ?? '0.8352'}
          </div>
          <div className="text-xs text-[#68706C]">
            Image AUROC · Bottle: {bottleResnet?.imageAuroc.toFixed(4) ?? '0.9960'}
          </div>
        </div>
      </section>

      {/* ─── Key Research Findings (01 to 04) ────────────────── */}
      <section className="border-t border-[#E1E4E0] pt-10 space-y-8">
        <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
          Key Research Findings
        </h2>

        {/* Finding 1 */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-[#929893]">01</span>
            <h3 className="text-base font-semibold text-[#202522]">
              Reconstruction-based methods fail to separate nominal from defective specimens at image level
            </h3>
          </div>
          <p className="text-[15px] leading-[1.75] text-[#202522] pl-7">
            Standard Convolutional Autoencoders achieved an Image AUROC of only <strong>0.5163</strong> (effectively random chance).
            High-capacity convolutional autoencoders generalize too well and reconstruct localized defects with minimal penalty. Furthermore, L2 pixel loss induces edge blurring on nominal samples, creating background contour residuals that equal or exceed genuine defect signals.
          </p>
        </div>

        {/* Finding 2 */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-[#929893]">02</span>
            <h3 className="text-base font-semibold text-[#202522]">
              Input denoising does not overcome the fundamental limitation of pixel reconstruction
            </h3>
          </div>
          <p className="text-[15px] leading-[1.75] text-[#202522] pl-7">
            The Denoising Autoencoder reached <strong>0.5150</strong> Image AUROC.
            While injecting Gaussian noise (σ = 0.10) forces the network to learn manifold projection, it does not prevent identity transmission across localized structural anomalies such as fractures, contamination, or punctures.
          </p>
        </div>

        {/* Finding 3 */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-[#929893]">03</span>
            <h3 className="text-base font-semibold text-[#202522]">
              Pretrained feature space density modeling yields strong anomaly discrimination
            </h3>
          </div>
          <p className="text-[15px] leading-[1.75] text-[#202522] pl-7">
            Extracting 512-dimensional Layer 4 embeddings from an ImageNet-pretrained ResNet-18 and modeling the nominal class via multivariate Gaussian distribution <strong>𝒩(μ, Σ)</strong> achieved <strong>0.8352</strong> Image AUROC and <strong>0.9540</strong> Average Precision, with <strong>0.9960</strong> on Bottle, <strong>0.9140</strong> on Metal Nut, and <strong>0.8508</strong> on Capsule.
          </p>
        </div>

        {/* Finding 4 */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-[#929893]">04</span>
            <h3 className="text-base font-semibold text-[#202522]">
              Localization vs. Global Discrimination Trade-off
            </h3>
          </div>
          <p className="text-[15px] leading-[1.75] text-[#202522] pl-7">
            Autoencoders produce dense spatial reconstruction difference maps <strong>|x − x̂|</strong> (Pixel AUROC ~0.681), but fail at global image classification. Conversely, ResNet-18 achieves strong image-level classification (0.8352 AUROC), but global average pooling discards spatial localization (Pixel AUROC N/A).
          </p>
        </div>
      </section>

      {/* ─── Limitations and Future Work ────────────────────── */}
      <section className="border-t border-[#E1E4E0] pt-10 space-y-6">
        <h2 className="text-xl font-semibold text-[#202522] tracking-tight">
          Limitations &amp; Future Directions
        </h2>
        <div className="space-y-4 text-[15px] leading-[1.75] text-[#202522]">
          <p>
            <strong>Subtle Surface Flaws: </strong>
            Low-contrast flaws such as hair-width scratches in Capsule (0.8110 AUROC) remain challenging for global pooling embeddings due to spatial dilution.
          </p>
          <p>
            <strong>Hybrid Architectures: </strong>
            Future work could combine intermediate feature map reconstruction (PatchCore or Student-Teacher networks) to achieve both high image AUROC and dense pixel segmentation simultaneously.
          </p>
        </div>
      </section>

      {/* ─── Bottom Navigation ───────────────────────────────── */}
      <div className="border-t border-[#E1E4E0] pt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/methodology')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#68706C] hover:text-[#202522]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Review Methodology</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#287C82] hover:underline"
        >
          <span>Return to Overview</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
