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
      'group rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium shadow-[0_2px_10px_rgba(0,113,227,0.18)] hover:shadow-[0_6px_20px_rgba(0,113,227,0.28)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 ease-out inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0',
    secondary:
      'group rounded-full border border-[#0071e3] text-[#0066cc] hover:bg-[#0071e3] hover:text-white font-medium hover:shadow-[0_4px_16px_rgba(0,113,227,0.18)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 ease-out inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    dark:
      'group rounded-full bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] font-medium shadow-[0_2px_10px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.18)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 ease-out inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    link:
      'group text-[#0066cc] hover:underline font-normal transition-colors duration-150 inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer',
  }[variant];

  const combined = `${variantClasses} ${sizeClasses} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {(showChevron || variant === 'link') && (
        <ChevronRight
          className="w-4 h-4 stroke-[1.75] shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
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
