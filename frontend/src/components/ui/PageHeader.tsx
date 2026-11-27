import type { ReactNode } from 'react';

interface PageHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  icon?: ReactNode; // Kept for backwards compatibility if passed
  badge?: string;
}

export default function PageHeader({
  tag,
  title,
  subtitle,
  children,
  badge,
}: PageHeaderProps) {
  const displayTag = tag || badge;

  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#E1E4E0] pb-6">
      <div className="max-w-3xl">
        {displayTag && (
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#287C82] mb-1.5 font-mono">
            {displayTag}
          </div>
        )}
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#202522]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-sm text-[#68706C] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex items-center gap-3 shrink-0">{children}</div>}
    </div>
  );
}
