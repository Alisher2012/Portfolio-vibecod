import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { experience } from '../data';
import { Award, Briefcase, Users, Zap } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { label: t('about.stats.experience'), value: '5+', icon: Briefcase, color: 'text-primary' },
    { label: t('about.stats.projects'), value: '50+', icon: Zap, color: 'text-accent-cyan' },
    { label: t('about.stats.clients'), value: '30+', icon: Users, color: 'text-accent-green' },
    { label: 'Awards', value: '12', icon: Award, color: 'text-accent-purple' },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          {t('about.title')}
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-primary mx-auto rounded-full shadow-neon"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mt-6 max-w-2xl mx-auto"
        >
          {t('about.subtitle')}
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left Side - Image/Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent-cyan opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <p className="text-gray-300 leading-relaxed text-lg mb-8 italic">
              "{t('about.content')}"
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass p-6 rounded-2xl border-white/5 hover:border-primary/20 transition-all"
                >
                  <stat.icon className={`${stat.color} mb-3`} size={24} />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10"></div>
        </motion.div>

        {/* Right Side - Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Briefcase className="text-primary" />
            Experience Journey
          </h3>

          <div className="space-y-8 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative pl-12 group"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1.5 w-9 h-9 glass rounded-full border-2 border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors z-10">
                  <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform"></div>
                </div>

                <div className="glass-card p-6 rounded-2xl group-hover:translate-x-2 transition-transform">
                  <span className="text-primary text-sm font-bold block mb-2">{exp.year}</span>
                  <h4 className="text-xl font-bold text-white mb-1">{exp.role}</h4>
                  <p className="text-accent-cyan text-sm mb-4">{exp.company}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
