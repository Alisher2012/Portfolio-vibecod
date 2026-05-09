import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { content } from '../data/content';
import GlowImage from '../components/GlowImage/GlowImage';
import '../components/GlassCard.css';
import '../components/Projects/Projects.css';
import '../styles/Pages.css';

const ProjectsPage = () => {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return content.projects.items;
    return content.projects.items.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <motion.div className="page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <header className="container page-header">
        <h1 className="page-header__title">Projects</h1>
        <p className="page-header__subtitle">Complete portfolio with category filtering and media-ready placeholders.</p>
      </header>

      <section className="container section">
        <div className="projects__filters">
          {content.projects.categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`projects__filter ${filter === category ? 'projects__filter--active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid-page">
          {filtered.map((project) => (
            <article key={project.id} className="glass-card project-card">
              <div className="project-card__media">
                <GlowImage src={project.image} alt={project.title} />
                <div className="project-card__overlay">
                  <a href={project.demoUrl} className="magnetic-btn project-card__link">
                    View Demo
                  </a>
                  <a href={project.githubUrl} className="magnetic-btn project-card__link">
                    GitHub
                  </a>
                </div>
              </div>
              <div className="project-card__body">
                <span className="project-card__category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default ProjectsPage;
