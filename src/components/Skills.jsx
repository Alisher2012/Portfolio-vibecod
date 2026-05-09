import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { skills } from '../data';

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="section-padding bg-dark/50">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          {t('skills.title')}
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-primary mx-auto rounded-full shadow-neon"
        />
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          {t('skills.subtitle')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="glass-card p-8 rounded-3xl"
          >
            <h3 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4">
              {category.category}
            </h3>
            
            <div className="space-y-6">
              {category.items.map((skill, sIdx) => (
                <div key={sIdx}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 glass rounded-lg text-primary">
                        <skill.icon size={18} />
                      </div>
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                    </div>
                    <span className="text-primary text-sm font-bold">{skill.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-primary to-accent-cyan shadow-neon"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Skills Marquee/Slider (Optional Flair) */}
      <div className="mt-24 overflow-hidden py-10 relative">
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-dark to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-dark to-transparent z-10"></div>
        
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center whitespace-nowrap"
        >
          {Array(2).fill(0).map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              {['REACT', 'JAVASCRIPT', 'TAILWIND', 'FRAMER MOTION', 'VITE', 'NODE.JS', 'FIGMA', 'REDUX', 'NEXT.JS', 'MONGODB'].map((text, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-6xl md:text-8xl font-black text-white/5 hover:text-primary/20 transition-colors cursor-default"
                >
                  {text}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
