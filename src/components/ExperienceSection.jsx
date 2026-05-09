import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { getContent } from '../data/content';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';

const ExperienceSection = () => {
  const { i18n } = useTranslation();
  const content = getContent(i18n.language).experience;
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });

  return (
    <section id="experience" className="section-shell py-24">
      <SectionHeading title={content.title} subtitle={content.subtitle} />
      <div ref={containerRef} className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="relative pl-8">
          <div className="absolute left-2 top-0 h-full w-[2px] rounded-full bg-white/10" />
          <motion.div style={{ scaleY: progress, transformOrigin: 'top' }} className="absolute left-2 top-0 h-full w-[2px] rounded-full bg-neon" />
          <div className="space-y-6">
            {content.items.map((item) => (
              <GlassCard key={`${item.company}-${item.year}`} className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-neon">{item.year}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.role}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>
              </GlassCard>
            ))}
          </div>
        </div>
        <GlassCard className="h-fit p-6">
          <h3 className="font-display text-xl font-semibold">Core Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {content.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default ExperienceSection;
