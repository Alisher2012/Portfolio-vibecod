import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../data/content';
import '../components/GlassCard.css';
import '../styles/Pages.css';

const AboutPage = () => {
  return (
    <motion.div className="page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <header className="container page-header">
        <h1 className="page-header__title">About</h1>
        <p className="page-header__subtitle">{content.about.short}</p>
      </header>

      <section className="container section about-page-grid">
        <article className="glass-card featured-card">
          <h2 className="section-title">Biography</h2>
          <p className="section-subtitle">{content.about.fullBio}</p>
          <div className="timeline">
            {content.about.timeline.map((item) => (
              <div key={item.year + item.company} className="glass-card timeline-item">
                <strong>{item.year}</strong>
                <p>{item.title}</p>
                <small className="section-subtitle">{item.company}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="glass-card featured-card">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            {content.about.skills.map((skill) => (
              <span key={skill} className="skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </article>
      </section>
    </motion.div>
  );
};

export default AboutPage;
