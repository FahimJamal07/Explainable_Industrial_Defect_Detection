import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Overview',
  '/dataset': 'Dataset Explorer',
  '/autoencoder': 'Autoencoder Lab',
  '/resnet': 'ResNet Feature Lab',
  '/explainability': 'Explainability',
  '/comparison': 'Model Comparison',
  '/inspection': 'Live Inspection',
  '/methodology': 'Methodology',
  '/about': 'About',
};

export default function Header() {
  const location = useLocation();
  const pageLabel = pageTitles[location.pathname] || 'Research Console';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E1E4E0] bg-white px-6 md:px-10">
      {/* Left: Project title & active view */}
      <div className="flex items-center gap-3 pl-8 lg:pl-0">
        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#287C82]">
          DLCV Research Console
        </span>
        <span className="text-[#E1E4E0]">/</span>
        <span className="text-xs font-medium text-[#202522]">
          {pageLabel}
        </span>
      </div>

      {/* Right: Understated metadata & simple data status */}
      <div className="flex items-center gap-4 text-xs text-[#68706C]">
        <span className="hidden sm:inline font-mono text-[11px] text-[#929893]">
          MVTec AD · bottle · capsule · metal_nut
        </span>
        <span className="hidden sm:inline text-[#E1E4E0]">·</span>
        <span className="font-mono text-[11px] text-[#287C82] flex items-center gap-1">
          <span className="text-xs">✓</span> Precomputed Artifacts Active
        </span>
      </div>
    </header>
  );
}
