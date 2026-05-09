import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const AnimatedButton = ({ children, className = '', variant = 'primary', ...props }) => {
  const buttonRef = useRef(null);

  const handleMove = (event) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    buttonRef.current.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  };

  const handleLeave = () => {
    if (buttonRef.current) buttonRef.current.style.transform = 'translate(0, 0)';
  };

  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition duration-300';
  const variantStyles =
    variant === 'outline'
      ? 'border border-neon/60 text-neon hover:bg-neon/10'
      : 'bg-neon text-slate-900 shadow-glow hover:brightness-110';

  return (
    <motion.button
      ref={buttonRef}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(baseStyles, variantStyles, className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default AnimatedButton;
