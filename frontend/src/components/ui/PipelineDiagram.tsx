import type { ReactNode } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';

export interface PipelineStep {
  label: string;
  sublabel?: string;
  icon?: ReactNode;
  accent?: 'cyan' | 'blue' | 'emerald' | 'amber' | 'neutral';
}

interface PipelineDiagramProps {
  title?: string;
  steps: PipelineStep[];
  direction?: 'vertical' | 'horizontal';
  className?: string;
}

export default function PipelineDiagram({
  title,
  steps,
  direction = 'horizontal',
  className = '',
}: PipelineDiagramProps) {
  const isVertical = direction === 'vertical';

  return (
    <div className={`workstation-panel p-4 ${className}`}>
      {title && (
        <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#69716C]">
          {title}
        </h4>
      )}
      <div
        className={`flex ${
          isVertical
            ? 'flex-col items-center gap-1'
            : 'flex-row flex-wrap items-center gap-1 justify-start'
        }`}
      >
        {steps.map((step, i) => (
          <div
            key={i}
            className={`flex ${
              isVertical ? 'flex-col' : 'flex-row'
            } items-center`}
          >
            {i > 0 && (
              <div
                className={`flex items-center justify-center text-[#929994] ${
                  isVertical ? 'py-1' : 'px-2'
                }`}
              >
                {isVertical ? (
                  <ArrowDown className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </div>
            )}
            <div className="flex items-center gap-2 rounded border border-[#D9DDD8] bg-[#F8F9F7] px-3 py-2">
              {step.icon && (
                <div className="text-[#247C83] shrink-0">{step.icon}</div>
              )}
              <div>
                <div className="text-xs font-semibold text-[#202522] leading-tight">
                  {step.label}
                </div>
                {step.sublabel && (
                  <div className="text-[10px] text-[#69716C] font-mono leading-tight mt-0.5">
                    {step.sublabel}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
