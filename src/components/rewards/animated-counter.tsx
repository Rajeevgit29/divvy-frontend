'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

interface AnimatedCounterProps {
  from?: number;
  to: number;
  precision?: number;
}

const AnimatedCounter = ({ from = 0, to, precision = 0 }: AnimatedCounterProps) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => latest.toFixed(precision));

  useEffect(() => {
    const controls = animate(count, to, {
      duration: 1.5,
      ease: 'easeOut',
    });
    return controls.stop;
  }, [from, to, count]);

  return <motion.span>{rounded}</motion.span>;
};

export default AnimatedCounter;
