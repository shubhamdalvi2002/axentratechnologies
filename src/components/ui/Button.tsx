import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../../lib/router';

interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'dark' | 'link';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
  showChevron?: boolean;
}

interface LinkButtonProps extends BaseButtonProps {
  to: string;
  href?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

interface ExternalLinkButtonProps extends BaseButtonProps {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

interface ActionButtonProps extends BaseButtonProps, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: never;
  href?: never;
}

export type ButtonProps = LinkButtonProps | ExternalLinkButtonProps | ActionButtonProps;

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  showChevron = false,
  ...props
}) => {
  const sizeClasses = {
    sm: variant === 'link' ? 'text-[13px]' : 'px-4 py-1.5 text-[13px]',
    md: variant === 'link' ? 'text-[17px]' : 'px-6 py-3 text-[15px]',
    lg: variant === 'link' ? 'text-[19px]' : 'px-7 py-3.5 text-[17px]',
  }[size];

  const variantClasses = {
    primary:
      'rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium transition-colors duration-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'rounded-full border border-[#0071e3] text-[#0066cc] hover:bg-[#0071e3] hover:text-white font-medium transition-colors duration-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    dark:
      'rounded-full bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] font-medium transition-colors duration-200 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    link:
      'text-[#0066cc] hover:underline font-normal transition-colors duration-150 inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer',
  }[variant];

  const combined = `${variantClasses} ${sizeClasses} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {(showChevron || variant === 'link') && (
        <ChevronRight className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
      )}
    </>
  );

  if ('to' in props && props.to !== undefined) {
    const { to, onClick } = props;
    return (
      <Link to={to} onClick={onClick} className={combined}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, target, rel, onClick } = props;
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={combined}>
        {content}
      </a>
    );
  }

  const buttonProps = props as Omit<ActionButtonProps, keyof BaseButtonProps>;
  return (
    <button {...buttonProps} className={combined}>
      {content}
    </button>
  );
};
