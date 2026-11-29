import React from 'react';
import { motion, useReducedMotion, TargetAndTransition } from 'motion/react';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale';

interface RevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  immediate?: boolean;
  className?: string;
}

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Reveal: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.55,
  distance = 22,
  immediate = false,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const getInitial = (): TargetAndTransition => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -distance };
      case 'right':
        return { opacity: 0, x: distance };
      case 'down':
        return { opacity: 0, y: -distance };
      case 'scale':
        return { opacity: 0, scale: 0.95 };
      case 'fade':
        return { opacity: 0 };
      case 'up':
      default:
        return { opacity: 0, y: distance };
    }
  };

  const target: TargetAndTransition = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  if (immediate) {
    return (
      <motion.div
        initial={getInitial()}
        animate={target}
        transition={{ duration, delay, ease: APPLE_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={getInitial()}
      whileInView={target}
      viewport={{ once: true, amount: 'some', margin: '-24px' }}
      transition={{ duration, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
