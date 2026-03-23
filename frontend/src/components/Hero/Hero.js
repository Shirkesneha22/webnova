/* ============================================
   Hero Component
   Full-screen hero with particles, typing text,
   floating shapes, and star-burst logo animation
   ============================================ */
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import './Hero.css';

/* Typing phrases */
const phrases = [
  'Building Digital Experiences That Stand Out',
  'Crafting Stunning Web & Mobile Apps',
  'Where Innovation Meets Design',
  'Your Vision, Our Code',
];

const Hero = () => {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  /* ---- Particle background (canvas) ---- */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 245, 212, ${this.opacity})`;
        ctx.fill();
      }
    }

    /* Create particles */
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    /* Draw connecting lines */
    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(28, 167, 236, ${0.08 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      drawLines();
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* ---- Typing effect ---- */
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timeout;

    if (!isDeleting && typedText.length < currentPhrase.length) {
      timeout = setTimeout(() => {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      }, 60);
    } else if (!isDeleting && typedText.length === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentPhrase.slice(0, typedText.length - 1));
      }, 30);
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex]);

  /* ---- GSAP entrance animation ---- */
  useEffect(() => {
    /* Set initial hidden state explicitly */
    gsap.set('.hero__logo-star', { scale: 0, rotation: -180, opacity: 0 });
    gsap.set('.hero__title', { y: 60, opacity: 0 });
    gsap.set('.hero__typing-wrapper', { y: 30, opacity: 0 });
    gsap.set('.hero__cta-group', { y: 30, opacity: 0 });
    gsap.set('.hero__scroll-indicator', { opacity: 0 });

    /* Animate TO visible state (safe with StrictMode double-mount) */
    const tl = gsap.timeline({ delay: 0.3 });
    tl.to('.hero__logo-star', { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: 'back.out(1.7)' })
      .to('.hero__title', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .to('.hero__typing-wrapper', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .to('.hero__cta-group', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .to('.hero__scroll-indicator', { opacity: 1, duration: 0.6 }, '-=0.2');

    /* Cleanup: kill timeline and clear inline styles on unmount */
    return () => {
      tl.kill();
      gsap.set(['.hero__logo-star', '.hero__title', '.hero__typing-wrapper', '.hero__cta-group', '.hero__scroll-indicator'], { clearProps: 'all' });
    };
  }, []);

  const handleScrollTo = useCallback((id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="hero__particles" />

      {/* Gradient overlay */}
      <div className="hero__gradient-overlay" />

      {/* Floating shapes */}
      <div className="hero__shapes">
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
        <div className="hero__shape hero__shape--4" />
        <div className="hero__shape hero__shape--5" />
      </div>

      {/* Content */}
      <div className="hero__content container">
        {/* Star-burst logo */}
        <div className="hero__logo-star">✦</div>

        <h1 className="hero__title">
          We Build{' '}
          <span className="hero__title-gradient">Digital Solutions</span>
          <br />
          That Drive Growth
        </h1>

        {/* Typing text */}
        <div className="hero__typing-wrapper">
          <p className="hero__typing">
            {typedText}
            <span className="hero__cursor">|</span>
          </p>
        </div>

        {/* CTA buttons */}
        <div className="hero__cta-group">
          <motion.button
            className="btn-primary hero__cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScrollTo('#portfolio')}
          >
            View Our Work
            <span className="hero__cta-arrow">→</span>
          </motion.button>
          <motion.button
            className="btn-secondary hero__cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScrollTo('#contact')}
          >
            Work With Us
          </motion.button>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll-indicator" onClick={() => handleScrollTo('#services')}>
          <div className="hero__scroll-mouse">
            <div className="hero__scroll-dot" />
          </div>
          <span className="hero__scroll-text">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
