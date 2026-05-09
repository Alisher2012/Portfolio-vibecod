import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../styles/motion';

const SectionHeading = ({ title, subtitle, align = 'left' }) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : '';

  return (
    <motion.div variants={FadeIn('up')} initial="hidden" whileInView="show" viewport={{ once: true }} className={`mb-12 max-w-2xl ${alignClass}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-neon/90">{subtitle}</p>
      <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h2>
    </motion.div>
  );
};

export default SectionHeading;
