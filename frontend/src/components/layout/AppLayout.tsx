import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout() {
  const location = useLocation();
  const isDocumentPage = location.pathname === '/methodology' || location.pathname === '/about';

  return (
    <div className="flex min-h-screen bg-[#F5F6F3] text-[#202522] selection:bg-[#F0F5F5] selection:text-[#287C82]">
      <Sidebar />
      <div className="flex flex-1 flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div
            className={`mx-auto w-full px-6 py-8 md:px-14 md:py-12 ${
              isDocumentPage ? 'max-w-[1000px]' : 'max-w-[1280px]'
            }`}
          >
            <Outlet />
          </div>
        </main>
        {/* Quiet, Minimal Research Footer */}
        <footer className="border-t border-[#E1E4E0] bg-white px-8 py-4 text-xs text-[#68706C]">
          <div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#202522]">
                Deep Learning &amp; Computer Vision
              </span>
              <span className="text-[#929893]">·</span>
              <span className="text-[#68706C]">MVTec AD Benchmark</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-[#929893]">
              <span>Unsupervised Anomaly Detection</span>
              <span>·</span>
              <span>Reconstruction vs. Feature Space</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
