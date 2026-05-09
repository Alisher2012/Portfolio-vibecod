import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Instagram, Linkedin, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getContent } from '../data/content';
import AnimatedButton from './AnimatedButton';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import { FadeIn, StaggerContainer } from '../styles/motion';

const HeroSection = () => {
  const { i18n } = useTranslation();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [typeIndex, setTypeIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const content = getContent(i18n.language).hero;

  useEffect(() => {
    const onMouseMove = (event) => {
      setMouse({
        x: (event.clientX / window.innerWidth - 0.5) * 24,
        y: (event.clientY / window.innerHeight - 0.5) * 24,
      });
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    const word = content.tech[typeIndex % content.tech.length];
    const timeout = setTimeout(() => {
      setTypedText((prev) => {
        if (prev === word) {
          setTypeIndex((index) => index + 1);
          return '';
        }
        return word.slice(0, prev.length + 1);
      });
    }, 90);
    return () => clearTimeout(timeout);
  }, [content.tech, typeIndex, typedText]);

  const socials = useMemo(
    () => [
      { icon: Github, href: '#' },
      { icon: Linkedin, href: '#' },
      { icon: Send, href: '#' },
      { icon: Instagram, href: '#' },
    ],
    []
  );

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-36 md:pt-40">
      <div className="cursor-glow" />
      <div className="section-shell grid items-center gap-14 lg:grid-cols-2">
        <motion.div variants={StaggerContainer} initial="hidden" animate="show">
          <SectionHeading title={content.title} subtitle={content.badge} />
          <motion.p variants={FadeIn('up', 0.05)} className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            {content.subtitle}
          </motion.p>
          <motion.div variants={FadeIn('up', 0.1)} className="mt-8 flex flex-wrap items-center gap-4">
            <AnimatedButton>
              {content.ctaPrimary} <ArrowRight size={16} className="ml-2" />
            </AnimatedButton>
            <AnimatedButton variant="outline">
              {content.ctaSecondary} <Download size={16} className="ml-2" />
            </AnimatedButton>
          </motion.div>
          <motion.p variants={FadeIn('up', 0.12)} className="mt-7 text-sm text-slate-400">
            Tech focus: <span className="text-neon">{typedText}</span>
          </motion.p>
          <motion.div variants={FadeIn('up', 0.14)} className="mt-6 flex gap-3">
            {socials.map((item) => (
              <a key={item.icon.displayName} href={item.href} className="rounded-xl border border-white/10 p-3 text-slate-300 transition hover:border-neon/70 hover:text-neon">
                <item.icon size={16} />
              </a>
            ))}
          </motion.div>
          <motion.div variants={FadeIn('up', 0.16)} className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {content.stats.map((stat) => (
              <GlassCard key={stat.label} className="p-4">
                <p className="text-xl font-semibold text-neon">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{stat.label}</p>
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ x: mouse.x, y: mouse.y }} transition={{ type: 'spring', stiffness: 80, damping: 18 }} className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-10 rounded-full bg-neon/20 blur-3xl" />
          <GlassCard className="animate-float overflow-hidden p-4">
            <div className="rounded-2xl border border-white/10 bg-surface p-4">
              <img src={content.image} alt="Developer portrait" className="h-[430px] w-full rounded-xl object-cover" />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
