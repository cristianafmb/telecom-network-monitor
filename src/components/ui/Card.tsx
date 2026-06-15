// src/components/ui/Card.tsx
import { ReactNode, ElementType, ComponentPropsWithoutRef } from 'react';

// Tipagem polimórfica avançada
type CardProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<T>;

export default function Card<T extends ElementType = 'div'>({
  as,
  children,
  className = '',
  ...props
}: CardProps<T>) {
  // Define a tag dinâmica baseada na propriedade 'as' (padrão é 'div')
  const Component = as || 'div';

  return (
    <Component
      className={`rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}