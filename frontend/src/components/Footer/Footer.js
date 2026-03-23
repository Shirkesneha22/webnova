/* ============================================
   Footer Component
   Minimal modern footer with animated social icons
   ============================================ */
import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaTwitter, FaInstagram, FaDribbble } from 'react-icons/fa';
import './Footer.css';

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/web-nova-6842a63b7/', label: 'LinkedIn' },
  { icon: <FaGithub />, href: 'https://github.com/webnovaasolutions-sudo', label: 'GitHub' },
  { icon: <FaTwitter />, href: 'https://x.com/Webnovasol', label: 'Twitter' },
  { icon: <FaInstagram />, href: 'https://www.instagram.com/webnovaasolutions/', label: 'Instagram' },
];

const Footer = () => {
  const handleClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Top border line */}
        <div className="footer__border" />

        <div className="footer__content">
          {/* Logo section */}
          <div className="footer__brand">
            <a href="#hero" className="footer__logo" onClick={(e) => handleClick(e, '#hero')}>
              <span className="footer__logo-icon">✦</span>
              <span className="footer__logo-text">
                Web<span className="footer__logo-highlight">Nova</span>
              </span>
            </a>
            <p className="footer__tagline">
              Building digital experiences that stand out.
            </p>
          </div>

          {/* Links */}
          <div className="footer__links">
            <h4 className="footer__links-title">Quick Links</h4>
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="footer__link"
                onClick={(e) => handleClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="footer__social-section">
            <h4 className="footer__links-title">Connect</h4>
            <div className="footer__social">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="footer__social-icon"
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © 2024 WebNova Solutions. All rights reserved.
          </p>
          <p className="footer__made">
            Made with <span className="footer__heart">♥</span> by WebNova
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
