import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const PREMIUM_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Hairline scroll-progress bar pinned to the bottom of the sticky header.
 */
export const ScrollProgressBar: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#0071e3] via-[#2997ff] to-[#0071e3] opacity-90"
    />
  );
};

interface WordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Editorial masked word-by-word text reveal (Dribbble / studio style).
 */
export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  as: Tag = 'h1',
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.045,
}) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 'some', margin: '-20px' },
                })}
            transition={{
              duration: 0.65,
              delay: delay + idx * stagger,
              ease: PREMIUM_EASE,
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
};

interface ClipImageRevealProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
  radius?: string;
  direction?: 'up' | 'center' | 'left';
}

/**
 * Masked clip-path image reveal with subtle inner settle.
 */
export const ClipImageReveal: React.FC<ClipImageRevealProps> = ({
  children,
  className = '',
  immediate = false,
  delay = 0.12,
  radius = '24px',
  direction = 'up',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === 'left'
      ? `inset(0% 100% 0% 0% round ${radius})`
      : direction === 'center'
        ? `inset(10% 6% 10% 6% round ${radius})`
        : `inset(16% 0% 0% 0% round ${radius})`;

  const targetClip = `inset(0% 0% 0% 0% round ${radius})`;

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0, scale: 1.035 }}
      {...(immediate
        ? { animate: { clipPath: targetClip, opacity: 1, scale: 1 } }
        : {
            whileInView: { clipPath: targetClip, opacity: 1, scale: 1 },
            viewport: { once: true, amount: 'some', margin: '-24px' },
          })}
      transition={{
        duration: 0.85,
        delay,
        ease: PREMIUM_EASE,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Scroll-linked vertical depth shift for showcase visuals and floating layers.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  offset = 24,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

/**
 * Pointer-reactive radial spotlight wrapper (zero React re-renders on hover).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  dark = false,
}) => {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glowColor = dark
    ? 'rgba(41, 151, 255, 0.14)'
    : 'rgba(0, 113, 227, 0.08)';
  const spotlightBackground = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`group/spotlight relative ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBackground }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        />
      )}
      {children}
    </div>
  );
};

interface LineDrawProps {
  className?: string;
  delay?: number;
  dark?: boolean;
}

/**
 * Animated horizontal architectural rule that draws itself from left to right on reveal.
 */
export const LineDraw: React.FC<LineDrawProps> = ({
  className = '',
  delay = 0,
  dark = false,
}) => {
  const prefersReduced = useReducedMotion();
  const borderColor = dark ? 'bg-white/[0.14]' : 'bg-black/[0.09]';

  if (prefersReduced) {
    return <div className={`h-px w-full ${borderColor} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, delay, ease: PREMIUM_EASE }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-px w-full ${borderColor} ${className}`}
    />
  );
};

/**
 * Subtle pointer-responsive architectural grid & ambient glow for the Hero section.
 */
export const HeroAmbientField: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(28);
  const springX = useSpring(rawX, { stiffness: 70, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 70, damping: 24 });

  const ambientBg = useMotionTemplate`radial-gradient(640px circle at ${springX}% ${springY}%, rgba(0, 113, 227, 0.085), rgba(41, 151, 255, 0.03) 42%, transparent 72%)`;

  React.useEffect(() => {
    if (prefersReduced) return;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const xPct = Math.max(15, Math.min(85, (e.clientX / window.innerWidth) * 100));
      const yPct = Math.max(10, Math.min(60, (e.clientY / window.innerHeight) * 60));
      rawX.set(xPct);
      rawY.set(yPct);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReduced, rawX, rawY]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle Architectural Dot Grid */}
      <div
        className="absolute inset-x-0 top-0 h-[560px] opacity-[0.42]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(29, 29, 31, 0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 25%, black 25%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 25%, black 25%, transparent 80%)',
        }}
      />

      {/* Pointer-responsive Soft Spotlight Mesh */}
      {prefersReduced ? (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-gradient-to-b from-[#0071e3]/[0.07] to-transparent blur-3xl" />
      ) : (
        <motion.div
          style={{ background: ambientBg }}
          className="absolute inset-0 transition-opacity duration-500"
        />
      )}
    </div>
  );
};
