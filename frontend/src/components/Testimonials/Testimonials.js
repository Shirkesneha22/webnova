/* ============================================
   Testimonials Component
   Animated slider with client review cards
   ============================================ */
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp } from '../../animations/pageTransitions';
import { HiOutlineStar } from 'react-icons/hi';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Uday Sapkal',
    role: 'Swara Tours and Travels',
    content: 'WebNova delivered an exceptional website for Swara Tours and Travels. The interface is user-friendly, and the booking system has greatly improved our operations. Their team is highly professional and creative.',
    rating: 5,
    avatar: 'US',
  },
  {
    name: 'Subhash Dabhekar',
    role: 'Hotel Pooja Garden',
    content: 'We are delighted with our new website. It perfectly showcases the beauty and hospitality of Hotel Pooja Garden. The team at WebNova is truly talented and very easy to work with.',
    rating: 5,
    avatar: 'SD',
  },
  {
    name: 'Shubhangi Shinde',
    role: 'Chartered Accountant',
    content: 'My personal portfolio is exactly what I envisioned. It is professional, elegant, and accurately reflects my services as a CA. Their attention to detail is remarkable.',
    rating: 5,
    avatar: 'SS',
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.4 },
  }),
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  /* Auto-play slider */
  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const goTo = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.12, 0.1)}
        >
          <motion.span className="section-label" variants={childFadeUp}>Testimonials</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            Client Love
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            Don't just take our word for it — here's what our clients say about working with WebNova.
          </motion.p>
        </motion.div>

        {/* Slider */}
        <div className="testimonials__slider">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              className="testimonial-card glass-card"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Stars */}
              <div className="testimonial-card__stars">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <HiOutlineStar key={i} className="testimonial-card__star" />
                ))}
              </div>

              <p className="testimonial-card__content">
                "{testimonials[current].content}"
              </p>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  {testimonials[current].avatar}
                </div>
                <div>
                  <h4 className="testimonial-card__name">{testimonials[current].name}</h4>
                  <p className="testimonial-card__role">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === current ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
