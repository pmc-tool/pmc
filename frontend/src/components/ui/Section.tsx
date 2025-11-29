import { clsx } from 'clsx';
import type { ReactNode, HTMLAttributes } from 'react';

type SectionBackground = 'white' | 'gray' | 'brand';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  title?: string;
  subtitle?: string;
  background?: SectionBackground;
  children: ReactNode;
  className?: string;
}

const backgroundStyles: Record<SectionBackground, string> = {
  white: 'bg-white',
  gray: 'bg-gray-50',
  brand: 'bg-brand text-white',
};

export function Section({
  id,
  title,
  subtitle,
  background = 'white',
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        'py-16 md:py-24',
        backgroundStyles[background],
        className
      )}
      {...props}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={clsx(
                'text-lg max-w-2xl mx-auto',
                background === 'brand' ? 'text-white/90' : 'text-gray-600'
              )}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
