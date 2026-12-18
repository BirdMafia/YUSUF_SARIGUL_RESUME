
import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { motion, useAnimation } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import Skills from './Skills';
import Experience from './Experience';
import Education from './Education'; 
import Projects from './Projects';
import profileImg from './profile.webp';

const sections = [
  {
  icon: '🏠',
  label: 'Home',
  content: (
      <div className="home-letter">
        <div className="home-photo">
          <img src={profileImg} width="300" height="300" alt="Yusuf Sarigul" />
        </div>
        <p className="home-name">Yusuf Sarigul</p>
        <p className="home-tagline">
          Artificial Intelligence &amp; Machine Learning · Application Development · Workflow Engineering · API Integration
        </p>
        <p>
          Greetings, traveler! I am a Computer Engineer (B.S., Mississippi State University, 2025) on the
          Artificial Intelligence team at Entergy, where I build Python/Django applications and workflow tools
          for cybersecurity and engineering teams.
        </p>
        <p>
          Within these walls lie my works: tested automation labs, secure telemetry, edge AI for assistive
          driving, and machine-learning pipelines. Use the sidebar to navigate the chapters of my story.
        </p>
        <div className="wax-seal">
          <span className="wax-text">YS</span>
        </div>
      </div>
  ),
},
  { icon: '💼', label: 'Experience', content: <Experience /> },
  { icon: '🎓', label: 'Education', content: <Education /> },
  { icon: '🛠️', label: 'Skills', content: <Skills /> },
  { icon: '📂', label: 'Projects', content: <Projects /> },
];

function App() {
  const [activeSection, setActiveSection] = useState(sections[0]);
  const [hoverIndex, setHoverIndex] = useState(null);
  const controls = useAnimation();
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY.current ? 10 : -10;
      controls.start({ y: [0, direction, 0], transition: { duration: 0.5 } });
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [controls]);

  return (
    <div className="App">
      <motion.div className="sidebar" animate={controls}>
        <div className="insignia">Y<span className="merge">S</span></div>
        <hr />
        <div className="icons">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className={`sidebar-icon ${activeSection.label === section.label ? 'active' : ''}`}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
              onClick={() => setActiveSection(section)}
              onFocus={() => setHoverIndex(index)}
              onBlur={() => setHoverIndex(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveSection(section);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={section.label}
              aria-current={activeSection.label === section.label ? 'page' : undefined}
            >
              {hoverIndex === index ? (
                <motion.div
                  className="hover-label"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: [10, -5, 0] }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {section.label}
                </motion.div>
              ) : (
                <motion.div
                  className="icon"
                  style={{ color: activeSection.label === section.label ? '#FFD700' : '#fff' }}
                  whileHover={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {section.icon}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
        <div className="social-icons">
          <a href="https://www.linkedin.com/in/yusuf-sarigul/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
            <FaLinkedin size={22} />
          </a>
          <a href="https://github.com/BirdMafia" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
            <FaGithub size={22} />
          </a>
          <a href="mailto:yusufsarigul@icloud.com" className="social-icon" aria-label="Email">
            <FaEnvelope size={22} />
          </a>
        </div>
      </motion.div>
      <div className="outline-background">
        <div className="top-waves">
          <div className="wave-line"></div>
          <div className="wave-line"></div>
          <div className="wave-line"></div>
        </div>
        <div className="bottom-waves">
          <div className="wave-line"></div>
          <div className="wave-line"></div>
          <div className="wave-line"></div>
        </div>
        <div className="left-waves">
          <div className="wave-vertical"></div>
          <div className="wave-vertical"></div>
          <div className="wave-vertical"></div>
        </div>
        <div className="right-waves">
          <div className="wave-vertical"></div>
          <div className="wave-vertical"></div>
          <div className="wave-vertical"></div>
        </div>
        <div className="content">
          <motion.div
            key={activeSection.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeSection.content}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;
