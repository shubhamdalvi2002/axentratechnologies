import React, { useState } from 'react';

const COMPANY_LOGO_SRC = '/assets/aistudio/Axentra_Technologies_6c335969.png';

interface CompanyLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  compactText?: boolean;
  dark?: boolean;
  className?: string;
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  size = 'md',
  showText = true,
  compactText = false,
  dark = false,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  const dimensions = {
    xs: { img: 'w-7 h-7', title: 'text-[14px]', sub: 'text-[14px]' },
    sm: { img: 'w-8 h-8', title: 'text-sm sm:text-base', sub: 'text-[11px] sm:text-xs' },
    md: { img: 'w-10 h-10', title: 'text-base sm:text-lg', sub: 'text-xs sm:text-sm' },
    lg: { img: 'w-12 h-12', title: 'text-lg sm:text-xl', sub: 'text-sm' },
    xl: { img: 'w-14 h-14', title: 'text-xl sm:text-2xl', sub: 'text-base' },
  }[size];

  const primaryTextColor = dark ? 'text-white' : 'text-[#1d1d1f]';
  const secondaryTextColor = dark ? 'text-slate-300' : 'text-[#6e6e73]';

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 group select-none ${className}`}>
      <div className="relative shrink-0">
        <div
          className={`relative ${dimensions.img} rounded-lg bg-[#05070e] border ${
            dark ? 'border-white/15' : 'border-black/10'
          } flex items-center justify-center overflow-hidden shadow-xs transition-transform duration-200 group-hover:scale-[1.03]`}
        >
          {!imageError ? (
            <img
              src={COMPANY_LOGO_SRC}
              alt="Axentra Technologies Logo"
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-[#1d1d1f] flex items-center justify-center">
              <span className="text-white font-semibold text-xs">A</span>
            </div>
          )}
        </div>
      </div>

      {showText && (
        <div className="flex items-baseline gap-1 whitespace-nowrap shrink-0">
          {compactText ? (
            <span className={`font-semibold ${dimensions.title} tracking-[-0.015em] ${primaryTextColor}`}>
              Axentra Technologies
            </span>
          ) : (
            <>
              <span className={`font-bold ${dimensions.title} tracking-tight ${primaryTextColor}`}>
                AXENTRA
              </span>
              <span className={`font-medium ${dimensions.sub} ${secondaryTextColor}`}>
                Technologies Pvt. Ltd.
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
};
