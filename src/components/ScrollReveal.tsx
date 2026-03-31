'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { fadeUp } from '@/lib/animations';

interface ScrollRevealProps {
  children: ReactNode;
  width?: 'auto' | '100%';
  delay?: number;
  variant?: any;
}

export default function ScrollReveal({ children, width = '100%', delay = 0, variant = fadeUp }: ScrollRevealProps) {
  // Add delay to the variant if provided
  const customVariant = delay
    ? {
        ...variant,
        visible: {
          ...variant.visible,
          transition: { ...variant.visible.transition, delay },
        },
      }
    : variant;

  return (
    <div style={{ width }} className="relative overflow-hidden pt-2">
      <motion.div
        variants={customVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
