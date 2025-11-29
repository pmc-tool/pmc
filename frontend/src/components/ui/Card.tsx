import { clsx } from 'clsx';
import type { ReactNode, HTMLAttributes } from 'react';

type CardVariant = 'elevated' | 'outlined' | 'flat';
type CardPadding = 'sm' | 'md' | 'lg';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<CardVariant, string> = {
  elevated: 'bg-white shadow-lg hover:shadow-xl transition-shadow duration-200',
  outlined: 'bg-white border border-gray-200 hover:border-gray-300 transition-colors duration-200',
  flat: 'bg-gray-50',
};

const paddingStyles: Record<CardPadding, string> = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  variant = 'elevated',
  padding = 'md',
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-xl',
        variantStyles[variant],
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
