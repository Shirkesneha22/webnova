/* ============================================
   About Component
   Animated timeline showcasing company story
   ============================================ */
import React, { useState, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp, slideInLeft, slideInRight } from '../../animations/pageTransitions';
import { HiOutlineSparkles, HiOutlineEye, HiOutlineHeart, HiOutlineStar } from 'react-icons/hi';
import './About.css';

const timelineItems = [
  {
    icon: <HiOutlineSparkles />,
    title: 'How It Started',
    description: 'WebNova Solutions began as a small team of passionate developers with a shared dream — to build digital products that truly make a difference. Founded in a garage with just laptops and big ideas.',
    align: 'left',
  },
  {
    icon: <HiOutlineEye />,
    title: 'Our Mission',
    description: 'To empower businesses and startups with high-quality, innovative digital solutions that drive growth, engage users, and create lasting impact in the digital landscape.',
    align: 'right',
  },
  {
    icon: <HiOutlineHeart />,
    title: 'Our Vision',
    description: 'To become the go-to digital partner for startups and businesses worldwide, known for delivering award-winning websites, applications, and digital experiences.',
    align: 'left',
  },
  {
    icon: <HiOutlineStar />,
    title: 'Why Choose Us',
    description: 'We combine creative design with technical excellence. Our agile approach ensures fast delivery, transparent communication, and solutions that exceed expectations every time.',
    align: 'right',
  },
];

const Counter = ({ target, duration = 2 }) => {
  const spring = useSpring(0, { 
    damping: 30,
    stiffness: 100,
  });
  const display = useTransform(spring, (current) => Math.round(current));
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      spring.set(target);
    }
  }, [inView, target, spring]);

  return <motion.span ref={ref}>{display}</motion.span>;
};

const TimelineItem = ({ item, index }) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const variant = item.align === 'left' ? slideInLeft : slideInRight;

  return (
    <motion.div
      className={`about__timeline-item about__timeline-item--${item.align}`}
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variant}
    >
      {/* Circle marker on the line */}
      <div className="about__timeline-marker">
        <div className="about__timeline-dot" />
      </div>

      {/* Card */}
      <div className="about__timeline-card glass-card">
        <div className="about__timeline-icon">{item.icon}</div>
        <h3 className="about__timeline-title">{item.title}</h3>
        <p className="about__timeline-desc">{item.description}</p>
      </div>
    </motion.div>
  );
};

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="about section" id="about">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.15, 0.1)}
        >
          <motion.span className="section-label" variants={childFadeUp}>About Us</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            The WebNova Story
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            From a small garage to a growing digital agency — here's our journey.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="about__timeline">
          {/* Vertical line */}
          <div className="about__timeline-line" />

          {timelineItems.map((item, i) => (
            <TimelineItem key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="about__stats"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer(0.1)}
        >
          {[
            { value: 50, suffix: '+', label: 'Solutions Delivered' },
            { value: 30, suffix: '+', label: 'Happy Clients' },
            { value: 3, suffix: '+', label: 'Years of Experience' },
            { value: 99, suffix: '%', label: 'Client Satisfaction' },
          ].map((stat) => (
            <motion.div key={stat.label} className="about__stat glass-card" variants={childFadeUp}>
              <span className="about__stat-value">
                <Counter target={stat.value} />{stat.suffix}
              </span>
              <span className="about__stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
