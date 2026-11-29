import React from 'react';

export type SectionVariant = 'white' | 'alt' | 'dark';

interface SectionProps {
  children: React.ReactNode;
  variant?: SectionVariant;
  id?: string;
  className?: string;
  compact?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  children,
  variant = 'white',
  id,
  className = '',
  compact = false,
}) => {
  const surfaceClasses: Record<SectionVariant, string> = {
    white: 'bg-white text-[#1d1d1f]',
    alt: 'bg-[#f5f5f7] text-[#1d1d1f]',
    dark: 'bg-black text-white',
  };

  const spacingClasses = compact
    ? 'py-16 md:py-24'
    : 'py-24 md:py-32 lg:py-36';

  return (
    <section
      id={id}
      className={`overflow-x-clip ${surfaceClasses[variant]} ${spacingClasses} ${className}`}
    >
      {children}
    </section>
  );
};
