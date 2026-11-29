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

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Reveal: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.62,
  distance = 24,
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
        return { opacity: 0, scale: 0.94 };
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
      viewport={{ once: true, amount: 'some', margin: '-28px' }}
      transition={{ duration, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  className = '',
  stagger = 0.06,
  delayChildren = 0.04,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some', margin: '-24px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  distance?: number;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  className = '',
  direction = 'up',
  distance = 22,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const hiddenState =
    direction === 'left'
      ? { opacity: 0, x: -distance }
      : direction === 'right'
        ? { opacity: 0, x: distance }
        : direction === 'scale'
          ? { opacity: 0, scale: 0.94 }
          : { opacity: 0, y: distance };

  return (
    <motion.div
      variants={{
        hidden: hiddenState,
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: APPLE_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
