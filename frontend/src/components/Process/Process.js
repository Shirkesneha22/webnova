/* ============================================
   Process Component
   Animated workflow steps with connecting lines
   ============================================ */
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp } from '../../animations/pageTransitions';
import { HiOutlineLightBulb, HiOutlinePencil, HiOutlineCodeBracket, HiOutlineRocketLaunch } from 'react-icons/hi2';
import './Process.css';

const steps = [
  {
    icon: <HiOutlineLightBulb />,
    title: 'Idea',
    description: 'We listen to your vision, understand your goals, and craft a strategic roadmap.',
    number: '01',
  },
  {
    icon: <HiOutlinePencil />,
    title: 'Design',
    description: 'Our designers create stunning mockups and prototypes that bring your idea to life.',
    number: '02',
  },
  {
    icon: <HiOutlineCodeBracket />,
    title: 'Development',
    description: 'Our engineers write clean, scalable code using the latest technologies and frameworks.',
    number: '03',
  },
  {
    icon: <HiOutlineRocketLaunch />,
    title: 'Launch',
    description: 'We deploy, test, and optimize — ensuring a smooth launch and continued support.',
    number: '04',
  },
];

const Process = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section className="process section" id="process">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.15, 0.1)}
        >
          <motion.span className="section-label" variants={childFadeUp}>Our Process</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            How We Work
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            A streamlined 4-step process that takes your idea from concept to launch with precision.
          </motion.p>

          <div className="process__steps">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="process__step"
                variants={childFadeUp}
              >
                {/* Connecting line (not on last step) */}
                {i < steps.length - 1 && (
                  <div className="process__connector">
                    <div className="process__connector-line" />
                  </div>
                )}

                <div className="process__step-number">{step.number}</div>
                <div className="process__step-icon">{step.icon}</div>
                <h3 className="process__step-title">{step.title}</h3>
                <p className="process__step-desc">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
