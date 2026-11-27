import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  size = 'default',
}) => {
  const maxWidthClass =
    size === 'narrow'
      ? 'max-w-[880px]'
      : size === 'wide'
      ? 'max-w-[1200px]'
      : 'max-w-[1120px]';

  return (
    <div className={`${maxWidthClass} mx-auto px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
};
