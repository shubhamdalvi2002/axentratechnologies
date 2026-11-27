import React, { useState } from 'react';
import companyLogo from '../assets/images/company_logo_1784790339260.jpg';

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
    xs: { img: 'w-6 h-6', title: 'text-[14px]', sub: 'text-[14px]' },
    sm: { img: 'w-7 h-7', title: 'text-sm sm:text-base', sub: 'text-[11px] sm:text-xs' },
    md: { img: 'w-9 h-9', title: 'text-base sm:text-lg', sub: 'text-xs sm:text-sm' },
    lg: { img: 'w-11 h-11', title: 'text-lg sm:text-xl', sub: 'text-sm' },
    xl: { img: 'w-13 h-13', title: 'text-xl sm:text-2xl', sub: 'text-base' },
  }[size];

  const primaryTextColor = dark ? 'text-white' : 'text-[#1d1d1f]';
  const secondaryTextColor = dark ? 'text-slate-300' : 'text-[#6e6e73]';

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 group select-none ${className}`}>
      <div className="relative shrink-0">
        <div
          className={`relative ${dimensions.img} rounded-lg bg-white border border-black/10 flex items-center justify-center overflow-hidden p-0.5`}
        >
          {!imageError ? (
            <img
              src={companyLogo}
              alt="Axentra Technologies Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-md"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-[#1d1d1f] rounded-md flex items-center justify-center">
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
