// src/components/MetricCard.tsx
import Card from './ui/Card';
import { ReactNode } from 'react';

type MetricVariant = 'default' | 'success' | 'warning' | 'danger';

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  variant?: MetricVariant;
}

const variantStyles: Record<MetricVariant, { bg: string; text: string }> = {
  default: { bg: 'bg-blue-50', text: 'text-blue-600' },
  success: { bg: 'bg-green-50', text: 'text-green-600' },
  warning: { bg: 'bg-amber-50', text: 'text-amber-600' },
  danger: { bg: 'bg-red-50', text: 'text-red-600' },
};

export default function MetricCard({
  title,
  value,
  description,
  icon,
  variant = 'default',
}: MetricCardProps) {
  const styles = variantStyles[variant];

  return (
    // Usamos o nosso componente polimórfico 'Card' renderizado como um 'section' para semântica SEO
    <Card as="section" className="flex items-start justify-between">
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-500 tracking-wide uppercase">{title}</p>
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-gray-900 tracking-tight">{value}</span>
        </div>
        {description && (
          <p className="text-xs text-gray-400 font-medium">{description}</p>
        )}
      </div>

      {icon && (
        <div className={`p-3 rounded-lg ${styles.bg} ${styles.text}`}>
          {icon}
        </div>
      )}
    </Card>
  );
}