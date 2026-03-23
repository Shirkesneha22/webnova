/* ============================================
   Contact Component
   Glassmorphism contact form with animations
   ============================================ */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, childFadeUp, slideInLeft, slideInRight } from '../../animations/pageTransitions';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from 'react-icons/hi';
import './Contact.css';

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="contact section" id="contact">
      {/* Background shapes */}
      <div className="contact__bg-shape contact__bg-shape--1" />
      <div className="contact__bg-shape contact__bg-shape--2" />

      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer(0.12, 0.1)}
        >
          <motion.span className="section-label" variants={childFadeUp}>Get in Touch</motion.span>
          <motion.h2 className="section-title" variants={childFadeUp}>
            Let's Build Something Great
          </motion.h2>
          <motion.p className="section-subtitle" variants={childFadeUp}>
            Have an idea in mind? Drop us a message and let's turn your vision into reality.
          </motion.p>
        </motion.div>

        <div className="contact__wrapper">
          {/* Info column */}
          <motion.div
            className="contact__info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
          >
            <div className="contact__info-item">
              <div className="contact__info-icon">
                <HiOutlineMail />
              </div>
              <div>
                <h4>Email Us</h4>
                <p>hello@webnovasolutions.com</p>
              </div>
            </div>

            <div className="contact__info-item">
              <div className="contact__info-icon">
                <HiOutlinePhone />
              </div>
              <div>
                <h4>Call Us</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact__info-item">
              <div className="contact__info-icon">
                <HiOutlineLocationMarker />
              </div>
              <div>
                <h4>Visit Us</h4>
                <p>Pune, Maharashtra, India</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
          >
            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-name">Your Name</label>
              <input
                className="contact__input"
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-email">Your Email</label>
              <input
                className="contact__input"
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-message">Requirements</label>
              <textarea
                className="contact__input contact__textarea"
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                rows="5"
                required
              />
            </div>

            <motion.button
              className="btn-primary contact__submit"
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
