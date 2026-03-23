/* ============================================
   AIAgents Component
   Futuristic section showcasing upcoming AI 
   Agent services for businesses.
   ============================================ */
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp } from '../../animations/pageTransitions';
import { HiOutlineCpuChip, HiOutlineSparkles, HiOutlineRocketLaunch } from 'react-icons/hi2';
import './AIAgents.css';

const AIAgents = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="ai-agents section" id="ai-agents">
      <div className="container">
        <motion.div
          ref={ref}
          className="ai-agents__card glass-card"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.2, 0.1)}
        >
          <div className="ai-agents__content">
            <motion.div className="ai-agents__badge" variants={childFadeUp}>
              <HiOutlineSparkles className="badge-icon" />
              <span>Launching Soon</span>
            </motion.div>

            <motion.h2 className="ai-agents__title" variants={childFadeUp}>
              Personalized <span className="text-gradient">AI Agents</span> <br />
              for Your Business
            </motion.h2>

            <motion.p className="ai-agents__description" variants={childFadeUp}>
              We're building a new generation of intelligent assistants tailored to your specific workflows. 
              Automate customer support, streamline operations, and scale your expertise with 
              AI that truly understands your business.
            </motion.p>

            <motion.div className="ai-agents__features" variants={childFadeUp}>
              <div className="ai-feature">
                <HiOutlineCpuChip className="ai-feature__icon" />
                <span>Custom LLM Training</span>
              </div>
              <div className="ai-feature">
                <HiOutlineRocketLaunch className="ai-feature__icon" />
                <span>Seamless Integration</span>
              </div>
            </motion.div>

            <motion.button 
              className="btn-primary ai-agents__cta"
              variants={childFadeUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Early Access
            </motion.button>
          </div>

          <div className="ai-agents__visual">
            <div className="ai-glow ai-glow--1" />
            <div className="ai-glow ai-glow--2" />
            <div className="ai-orb">
              <div className="ai-orb__inner" />
              <div className="ai-orb__ring ai-orb__ring--1" />
              <div className="ai-orb__ring ai-orb__ring--2" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIAgents;
