/* ============================================
   scrollAnimations.js
   GSAP-powered scroll-triggered animations
   ============================================ */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fade-in-up animation triggered on scroll
 */
export const fadeInUpOnScroll = (elements, options = {}) => {
  const defaults = {
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
    start: 'top 85%',
    ...options,
  };

  gsap.from(elements, {
    y: defaults.y,
    opacity: defaults.opacity,
    duration: defaults.duration,
    stagger: defaults.stagger,
    ease: defaults.ease,
    scrollTrigger: {
      trigger: elements[0] || elements,
      start: defaults.start,
      toggleActions: 'play none none none',
    },
  });
};

/**
 * Fade-in-left animation triggered on scroll
 */
export const fadeInLeftOnScroll = (element, options = {}) => {
  gsap.from(element, {
    x: -80,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    ...options,
  });
};

/**
 * Fade-in-right animation triggered on scroll
 */
export const fadeInRightOnScroll = (element, options = {}) => {
  gsap.from(element, {
    x: 80,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    ...options,
  });
};

/**
 * Scale-in animation triggered on scroll
 */
export const scaleInOnScroll = (element, options = {}) => {
  gsap.from(element, {
    scale: 0.8,
    opacity: 0,
    duration: 0.9,
    ease: 'back.out(1.7)',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    ...options,
  });
};

/**
 * Parallax scroll effect
 */
export const parallaxOnScroll = (element, speed = 0.3) => {
  gsap.to(element, {
    yPercent: speed * 100,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
};

/**
 * Staggered children animation on scroll
 */
export const staggerChildrenOnScroll = (parent, childSelector, options = {}) => {
  const defaults = {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
    start: 'top 80%',
    ...options,
  };

  gsap.from(`${parent} ${childSelector}`, {
    y: defaults.y,
    opacity: defaults.opacity,
    duration: defaults.duration,
    stagger: defaults.stagger,
    ease: defaults.ease,
    scrollTrigger: {
      trigger: parent,
      start: defaults.start,
      toggleActions: 'play none none none',
    },
  });
};

/**
 * Draw an SVG line on scroll
 */
export const drawLineOnScroll = (element) => {
  const length = element.getTotalLength ? element.getTotalLength() : 1000;
  gsap.set(element, { strokeDasharray: length, strokeDashoffset: length });
  gsap.to(element, {
    strokeDashoffset: 0,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });
};

export { gsap, ScrollTrigger };
