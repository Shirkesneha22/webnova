/* ============================================
   Portfolio Component
   Project showcase with 3D tilt hover cards
   ============================================ */
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp } from '../../animations/pageTransitions';
import { tiltEffect } from '../../animations/hoverAnimations';
import { HiOutlineExternalLink } from 'react-icons/hi';
import './Portfolio.css';

const projects = [
  {
    title: 'Swara Tours and Travels',
    category: 'Tourism & Travel Website',
    description: 'A comprehensive travel platform featuring tour packages, booking systems, and dynamic destination showcases.',
    color: '#1CA7EC',
    tags: ['React', 'Node.js', 'UI/UX'],
  },
  {
    title: 'Hotel Pooja Garden',
    category: 'Hospitality Website',
    description: 'A premium hospitality website showcasing amenities, room types, and integrated reservation system.',
    color: '#00F5D4',
    tags: ['Next.js', 'Framer Motion', 'Web Design'],
  },
  {
    title: 'CA Personal Portfolio',
    category: 'Professional Portfolio',
    description: 'A sophisticated personal brand website for a Chartered Accountant, highlighting expertise and financial services.',
    color: '#8B5CF6',
    tags: ['React', 'Tailwind', 'Personal Branding'],
  },
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);

  /* 3D tilt on hover */
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const cleanup = tiltEffect(el, 6);
    return cleanup;
  }, []);

  return (
    <motion.div
      className="portfolio-card"
      ref={cardRef}
      variants={childFadeUp}
    >
      {/* Colored accent bar */}
      <div
        className="portfolio-card__accent"
        style={{ background: project.color }}
      />

      {/* Preview placeholder */}
      <div
        className="portfolio-card__preview"
        style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}08)` }}
      >
        <div className="portfolio-card__preview-icon" style={{ color: project.color }}>
          <HiOutlineExternalLink size={28} />
        </div>
        <span className="portfolio-card__category">{project.category}</span>
      </div>

      {/* Info */}
      <div className="portfolio-card__info">
        <h3 className="portfolio-card__title">{project.title}</h3>
        <p className="portfolio-card__desc">{project.description}</p>
        <div className="portfolio-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="portfolio-card__tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Hover overlay */}
      <div className="portfolio-card__overlay">
        <span className="portfolio-card__overlay-text">Explore More</span>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.1, 0.2)}
        >
          <motion.span className="section-label" variants={childFadeUp}>Portfolio</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            Featured Work
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            Explore our latest work — each one crafted with precision, creativity, and cutting-edge technology.
          </motion.p>

          <div className="portfolio__grid">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
