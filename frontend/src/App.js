/* ============================================
   App.js — WebNova Solutions Main Application
   Assembles all sections with a custom cursor
   ============================================ */
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles/global.css';

/* Components */
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Portfolio from './components/Portfolio/Portfolio';
import TechStack from './components/TechStack/TechStack';
import About from './components/About/About';
import Process from './components/Process/Process';
import AIAgents from './components/AIAgents/AIAgents';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  /* ---- Custom cursor follows mouse ---- */
  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      /* Cursor dot follows instantly */
      gsap.to(cursor, {
        x: mouseX - 6,
        y: mouseY - 6,
        duration: 0.1,
        ease: 'power2.out',
      });

      /* Follower ring trails slightly behind */
      gsap.to(follower, {
        x: mouseX - 20,
        y: mouseY - 20,
        duration: 0.35,
        ease: 'power2.out',
      });
    };

    /* Expand cursor on hovering interactive elements */
    const addHoverListeners = () => {
      const interactiveEls = document.querySelectorAll('a, button, .portfolio-card, .service-card, .techstack__item');
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
        el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    /* Delay to wait for DOM */
    const timeout = setTimeout(addHoverListeners, 1500);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      clearTimeout(timeout);
    };
  }, []);

  /* ---- Refresh ScrollTrigger on load ---- */
  useEffect(() => {
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="App">
      {/* Custom cursor (hidden on mobile via CSS) */}
      <div className="custom-cursor" ref={cursorRef} />
      <div className="custom-cursor-follower" ref={followerRef} />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <TechStack />
        <About />
        <Process />
        <AIAgents />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
