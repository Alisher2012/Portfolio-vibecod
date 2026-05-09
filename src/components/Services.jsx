import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data';
import { CheckCircle2 } from 'lucide-react';

const Services = () => {
  return (
    <section className="section-padding bg-dark/30">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          My Services
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-primary mx-auto rounded-full shadow-neon"
        />
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Delivering high-quality digital solutions tailored to your business needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass-card p-8 rounded-3xl group border-white/5 hover:border-primary/30 transition-all"
          >
            <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-dark transition-all duration-500 shadow-neon">
              <service.icon size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <ul className="space-y-2">
              {['Feature 1', 'Feature 2', 'Feature 3'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                  <CheckCircle2 size={12} className="text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
