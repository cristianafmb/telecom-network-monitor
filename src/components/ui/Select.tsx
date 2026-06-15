// src/components/ui/Select.tsx
import { ComponentPropsWithoutRef } from 'react';

type SelectProps = {
  label: string;
  options: { value: string; label: string }[];
} & ComponentPropsWithoutRef<'select'>;

export default function Select({ label, options, className = '', ...props }: SelectProps) {
  return (
    <div className="flex flex-col space-y-1.5">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</label>
      <select
        className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${className}`}
        {...props}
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