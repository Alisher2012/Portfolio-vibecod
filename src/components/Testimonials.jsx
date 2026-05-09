import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const activeItem = testimonials[activeIndex];

  return (
    <section className="section-padding">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Testimonials
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          className="h-1 bg-primary mx-auto rounded-full shadow-neon"
        />
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          What my clients and colleagues say about our collaboration.
        </p>
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="glass-card p-8 md:p-12 rounded-3xl relative group min-h-[320px]">
          <div className="absolute top-6 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
            <Quote size={60} fill="currentColor" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <img
                  src={activeItem.avatar}
                  alt={activeItem.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-primary/20 shadow-neon"
                />
                <div>
                  <h4 className="text-lg font-bold text-white">{activeItem.name}</h4>
                  <p className="text-primary text-xs font-medium uppercase tracking-widest">{activeItem.role}</p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed italic text-lg relative z-10">"{activeItem.content}"</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-white/25'}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:text-primary transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:text-primary transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
