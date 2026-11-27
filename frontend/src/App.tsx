import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import { AppProvider } from './context/AppContext';
import { Loader2 } from 'lucide-react';

const OverviewPage = lazy(() => import('./pages/OverviewPage'));
const DatasetExplorerPage = lazy(() => import('./pages/DatasetExplorerPage'));
const AutoencoderLabPage = lazy(() => import('./pages/AutoencoderLabPage'));
const ResNetLabPage = lazy(() => import('./pages/ResNetLabPage'));
const ExplainabilityPage = lazy(() => import('./pages/ExplainabilityPage'));
const ModelComparisonPage = lazy(() => import('./pages/ModelComparisonPage'));
const LiveInspectionPage = lazy(() => import('./pages/LiveInspectionPage'));
const MethodologyPage = lazy(() => import('./pages/MethodologyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

function PageLoader() {
  return (
    <div className="flex h-96 w-full flex-col items-center justify-center gap-3">
      <div className="relative">
        <Loader2 className="h-7 w-7 text-[#247C83] animate-spin" />
      </div>
      <span className="font-mono text-xs uppercase tracking-widest text-[#69716C]">
        Loading Module...
      </span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<OverviewPage />} />
              <Route path="dataset" element={<DatasetExplorerPage />} />
              <Route path="autoencoder" element={<AutoencoderLabPage />} />
              <Route path="resnet" element={<ResNetLabPage />} />
              <Route path="explainability" element={<ExplainabilityPage />} />
              <Route path="comparison" element={<ModelComparisonPage />} />
              <Route path="inspection" element={<LiveInspectionPage />} />
              <Route path="methodology" element={<MethodologyPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </AppProvider>
    </BrowserRouter>
  );
}
