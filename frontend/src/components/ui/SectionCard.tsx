import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export default function SectionCard({
  title,
  subtitle,
  children,
  action,
  className = '',
  noPadding = false,
}: SectionCardProps) {
  return (
    <div className={`border border-[#E1E4E0] bg-white rounded ${className}`}>
      <div className="flex items-center justify-between border-b border-[#E1E4E0] px-5 py-3.5 bg-white">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#202522]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-[#68706C] mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className={noPadding ? '' : 'p-5'}>{children}</div>
    </div>
  );
}
