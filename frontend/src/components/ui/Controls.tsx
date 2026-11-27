import type { ReactNode } from 'react';

interface SelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}

export function Select({ label, value, onChange, options, className = '' }: SelectProps) {
  return (
    <div className={className}>
      {label && (
        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#68706C]">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-[#E1E4E0] bg-white px-2.5 py-1.5 text-xs text-[#202522] outline-none transition-colors focus:border-[#287C82]"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface ToggleGroupProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}

export function ToggleGroup({ label, value, onChange, options, className = '' }: ToggleGroupProps) {
  return (
    <div className={className}>
      {label && (
        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#68706C]">
          {label}
        </label>
      )}
      <div className="inline-flex rounded border border-[#E1E4E0] bg-[#F7F8F6] p-0.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`rounded px-3 py-1 text-xs transition-colors duration-100 ${
              value === opt.value
                ? 'bg-white text-[#202522] font-semibold shadow-xs'
                : 'text-[#68706C] hover:text-[#202522]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

interface SliderProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  displayValue?: string;
  className?: string;
}

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  displayValue,
  className = '',
}: SliderProps) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between">
        {label && (
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[#68706C]">
            {label}
          </label>
        )}
        {displayValue && (
          <span className="font-mono text-xs font-semibold text-[#287C82]">
            {displayValue}
          </span>
        )}
      </div>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="w-full accent-[#287C82] cursor-pointer"
      />
    </div>
  );
}

interface BadgeProps {
  children: ReactNode;
  variant?: 'normal' | 'anomaly' | 'neutral' | 'success' | 'warn';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
}: BadgeProps) {
  const variants = {
    normal: 'bg-[#F0F6F2] text-[#3F8F63] border-[#D0E2D6]',
    anomaly: 'bg-[#FAF0EF] text-[#C9544D] border-[#F2D1CE]',
    neutral: 'bg-[#F7F8F6] text-[#68706C] border-[#E1E4E0]',
    success: 'bg-[#F0F5F5] text-[#287C82] border-[#D0E2E4]',
    warn: 'bg-[#FDF6ED] text-[#C98A2E] border-[#F4E3CA]',
  };

  const sizes = {
    sm: 'px-1.5 py-0.2 text-[10px]',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center rounded border font-mono font-medium ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
