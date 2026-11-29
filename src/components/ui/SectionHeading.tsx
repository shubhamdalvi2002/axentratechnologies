import React from 'react';
import { WordReveal } from '../motion/MotionPrimitives';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  dark?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  wordReveal?: boolean;
  immediate?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  as: Tag = 'h2',
  wordReveal = false,
  immediate = false,
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const titleColor = dark ? 'text-white' : 'text-[#1d1d1f]';
  const subColor = dark ? 'text-[#a1a1a6]' : 'text-[#6e6e73]';
  const eyebrowColor = dark ? 'text-[#86868b]' : 'text-[#6e6e73]';

  const headingSize =
    Tag === 'h1'
      ? 'text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.05] tracking-[-0.03em]'
      : 'text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.025em]';

  const titleClasses = `font-semibold ${headingSize} ${titleColor} [text-wrap:balance]`;

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className={`text-[13px] font-medium tracking-[0.01em] mb-3 ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      {wordReveal ? (
        <WordReveal text={title} as={Tag} immediate={immediate} className={titleClasses} />
      ) : (
        <Tag className={titleClasses}>{title}</Tag>
      )}
      {subtitle && (
        <p className={`mt-4 text-[17px] md:text-[19px] leading-[1.5] font-normal max-w-2xl ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

