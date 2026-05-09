import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../data/content';
import GlowImage from '../components/GlowImage/GlowImage';
import '../components/GlassCard.css';
import '../styles/Pages.css';

const Home = () => {
  const featured = content.projects.items.slice(0, 2);

  return (
    <motion.div className="page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <section className="container home-hero">
        <div>
          <h1 className="page-header__title">{content.profile.name}</h1>
          <p className="section-subtitle">{content.profile.role}</p>
          <p className="home-brief">{content.profile.tagline}</p>
        </div>
        <motion.div className="hero-portrait" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }}>
          <GlowImage src={content.profile.heroImage} alt="Professional portrait placeholder" />
        </motion.div>
      </section>

      <section className="section container">
        <h2 className="section-title">Brief About</h2>
        <p className="section-subtitle">{content.about.short}</p>
      </section>

      <section className="section container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="featured-projects">
          {featured.map((project) => (
            <article key={project.id} className="glass-card featured-card">
              <h3>{project.title}</h3>
              <p className="section-subtitle">{project.description}</p>
            </article>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
