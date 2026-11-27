import type { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: ReactNode;
  accent?: string;
  highlighted?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function MetricCard({
  label,
  value,
  sublabel,
  className = '',
  onClick,
  highlighted = false,
}: MetricCardProps) {
  return (
    <div
      onClick={onClick}
      className={`border-b border-[#E1E4E0] pb-3 ${
        onClick ? 'cursor-pointer hover:border-[#287C82] transition-colors' : ''
      } ${className}`}
    >
      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#929893] font-mono">
        {label}
      </div>
      <div
        className={`mt-1 font-mono text-xl sm:text-2xl font-semibold tracking-tight font-tabular ${
          highlighted ? 'text-[#287C82]' : 'text-[#202522]'
        }`}
      >
        {typeof value === 'number' ? value.toFixed(4) : value}
      </div>
      {sublabel && (
        <div className="mt-0.5 text-[11px] text-[#68706C]">
          {sublabel}
        </div>
      )}
    </div>
  );
}
