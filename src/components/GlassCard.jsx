import React from 'react';
import { cn } from '../utils/cn';

const GlassCard = ({ children, className = '' }) => {
  return (
    <div
      className={cn(
        'relative rounded-3xl border border-white/10 bg-glass backdrop-blur-xl shadow-card',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:p-[1px]',
        'before:[background:linear-gradient(120deg,rgba(34,211,238,0.5),rgba(255,255,255,0.03),rgba(34,211,238,0.12))]',
        'before:[mask-composite:exclude] before:[-webkit-mask-composite:xor] before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]',
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlassCard;
