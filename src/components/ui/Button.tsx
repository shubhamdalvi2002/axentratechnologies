import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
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
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const enableMagnetic = !prefersReduced && variant !== 'link';

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enableMagnetic || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 7;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 5;
    x.set(dx);
    y.set(dy);
  };

  const handlePointerLeave = () => {
    if (!enableMagnetic) return;
    x.set(0);
    y.set(0);
  };

  const sizeClasses = {
    sm: variant === 'link' ? 'text-[13px]' : 'px-4 py-1.5 text-[13px]',
    md: variant === 'link' ? 'text-[17px]' : 'px-6 py-3 text-[15px]',
    lg: variant === 'link' ? 'text-[19px]' : 'px-7 py-3.5 text-[17px]',
  }[size];

  const variantClasses = {
    primary:
      'group relative overflow-hidden rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium shadow-[0_2px_10px_rgba(0,113,227,0.2)] hover:shadow-[0_10px_28px_rgba(0,113,227,0.34)] transition-[background-color,box-shadow] duration-200 ease-out inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'group rounded-full border border-[#0071e3] text-[#0066cc] hover:bg-[#0071e3] hover:text-white font-medium hover:shadow-[0_8px_22px_rgba(0,113,227,0.22)] transition-[background-color,color,box-shadow] duration-200 ease-out inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    dark:
      'group rounded-full bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] font-medium shadow-[0_2px_10px_rgba(0,0,0,0.15)] hover:shadow-[0_10px_26px_rgba(255,255,255,0.2)] transition-[background-color,box-shadow] duration-200 ease-out inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    link:
      'group text-[#0066cc] hover:underline font-normal transition-colors duration-150 inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer',
  }[variant];

  const combined = `${variantClasses} ${sizeClasses} ${className}`;
  const content = (
    <>
      {variant === 'primary' && !prefersReduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10">{children}</span>
      {(showChevron || variant === 'link') && (
        <ChevronRight
          className="relative z-10 w-4 h-4 stroke-[1.75] shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  const motionWrap = (node: React.ReactNode) =>
    enableMagnetic ? (
      <motion.span
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.97 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="inline-flex"
      >
        {node}
      </motion.span>
    ) : (
      <>{node}</>
    );

  if ('to' in props && props.to !== undefined) {
    const { to, onClick } = props;
    return motionWrap(
      <Link to={to} onClick={onClick} className={combined}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, target, rel, onClick } = props;
    return motionWrap(
      <a href={href} target={target} rel={rel} onClick={onClick} className={combined}>
        {content}
      </a>
    );
  }

  const buttonProps = props as Omit<ActionButtonProps, keyof BaseButtonProps>;
  return motionWrap(
    <button {...buttonProps} className={combined}>
      {content}
    </button>
  );
};
