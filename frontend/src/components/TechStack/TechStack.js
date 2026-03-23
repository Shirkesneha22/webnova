/* ============================================
   TechStack Component
   Animated technology icons with viewport reveal
   ============================================ */
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp, scalePop } from '../../animations/pageTransitions';
import {
  SiReact, SiNodedotjs, SiFirebase, SiMongodb,
  SiAndroid, SiJavascript, SiCsswizardry, SiTypescript,
  SiFigma, SiDocker
} from 'react-icons/si';
import './TechStack.css';

const technologies = [
  { name: 'React', icon: <SiReact />, color: '#61DAFB' },
  { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
  { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
  { name: 'Android', icon: <SiAndroid />, color: '#3DDC84' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
  { name: 'CSS3', icon: <SiCsswizardry />, color: '#1572B6' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
  { name: 'Figma', icon: <SiFigma />, color: '#F24E1E' },
  { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
];

const TechStack = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section className="techstack section" id="techstack">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.08, 0.1)}
        >
          <motion.span className="section-label" variants={childFadeUp}>Technology</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            Our Tech Stack
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            We use industry-leading tools and frameworks to build robust, scalable digital products.
          </motion.p>

          <div className="techstack__grid">
            {technologies.map((tech) => (
              <motion.div
                key={tech.name}
                className="techstack__item"
                variants={scalePop}
                whileHover={{
                  scale: 1.08,
                  y: -5,
                  transition: { duration: 0.3 },
                }}
              >
                <div
                  className="techstack__icon"
                  style={{ color: tech.color, '--tech-color': tech.color }}
                >
                  {tech.icon}
                </div>
                <span className="techstack__name">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
