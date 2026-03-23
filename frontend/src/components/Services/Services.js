/* ============================================
   Services Component
   Animated service cards with glow hover effects
   ============================================ */
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp } from '../../animations/pageTransitions';
import { glowFollowEffect } from '../../animations/hoverAnimations';
import { HiOutlineCode, HiOutlineDeviceMobile, HiOutlineColorSwatch, HiOutlineGlobe, HiOutlineLightningBolt } from 'react-icons/hi';
import './Services.css';

const services = [
  {
    icon: <HiOutlineCode />,
    title: 'Website Development',
    description: 'Custom-built, high-performance websites that captivate visitors and convert them into customers.',
    tags: ['React', 'Next.js', 'WordPress'],
  },
  {
    icon: <HiOutlineDeviceMobile />,
    title: 'Android App Development',
    description: 'Native and cross-platform mobile apps with stunning UIs and seamless user experiences.',
    tags: ['Kotlin', 'React Native', 'Flutter'],
  },
  {
    icon: <HiOutlineColorSwatch />,
    title: 'UI/UX Design',
    description: 'User-centered designs that blend aesthetics with functionality for maximum engagement.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    icon: <HiOutlineGlobe />,
    title: 'Custom Web Applications',
    description: 'Full-stack web applications built with modern architectures for scale and reliability.',
    tags: ['Node.js', 'MongoDB', 'REST APIs'],
  },
  {
    icon: <HiOutlineLightningBolt />,
    title: 'Startup MVP Development',
    description: 'Rapid prototyping and MVP development to validate your startup idea and get to market fast.',
    tags: ['Agile', 'Rapid Dev', 'Launch Ready'],
  },
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);

  /* Glow follow mouse effect */
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const cleanup = glowFollowEffect(el);
    return cleanup;
  }, []);

  return (
    <motion.div
      className="service-card glass-card"
      ref={cardRef}
      variants={childFadeUp}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      {/* Glow overlay follows mouse */}
      <div className="service-card__glow" />

      <div className="service-card__icon">{service.icon}</div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.description}</p>
      <div className="service-card__tags">
        {service.tags.map((tag) => (
          <span key={tag} className="service-card__tag">{tag}</span>
        ))}
      </div>
    </motion.div>
  );
};

const Services = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="services section" id="services">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.12, 0.2)}
        >
          <motion.span className="section-label" variants={childFadeUp}>Our Services</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            What We Build
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            From concept to launch, we deliver end-to-end digital solutions that help startups and businesses thrive in the digital age.
          </motion.p>

          <div className="services__grid">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
