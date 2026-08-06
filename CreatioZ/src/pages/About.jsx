import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/about.css';

const About = () => {
  const navigate = useNavigate();
  const scrollRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            // Sirf paragraph (.no-scroll-back) par scroll back behavior skip karega
            if (!entry.target.classList.contains('no-scroll-back')) {
              entry.target.classList.remove('is-visible');
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const currentElements = scrollRef.current;
    currentElements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      currentElements.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const addToRef = (el) => {
    if (el && !scrollRef.current.includes(el)) {
      scrollRef.current.push(el);
    }
  };

  // Team data preserved for future use
  const teamMembers = [
    {
      name: "Looking for this role",
      role: "UI/UX Designer",
      detail: "Crafting immersive digital interfaces balancing high visual aesthetics.",
      portfolio: "https://www.google.com",
      linkedin: "https://www.linkedin.com",
      github: "https://www.github.com",
      img: ""
    },
    {
      name: "Muhammad Zeshan",
      role: "Lead Developer",
      detail: "Expert in building super fast React architectures and clean scalable interfaces.",
      portfolio: "http://zeshan-s-portfolio.vercel.app/",
      linkedin: "https://www.linkedin.com/in/muhammad-zeshan-1a2b9a324/",
      github: "https://github.com/geeky-zee",
      img: "zeshan.jpeg"
    },
    {
      name: "Kanzul Eman",
      role: "Front-end Developer",
      detail: "Empowering modern websites with state-of-the-art React+Vite.",
      portfolio: "https://kanzul-portfolio.vercel.app/",
      linkedin: "https://www.linkedin.com/in/kanzuleman1945/",
      github: "https://github.com/kanzuleman1945",
      img: ""
    }
  ];

  return (
    <div className="about-container">
      
      {/* Top Header */}
      <header className="about-nav-header">
        <Link to="/" className="brand-logo clickable-logo">
          Creation<span className="logo-accent">Z</span>
        </Link>
        <button className="back-home-btn glow-animate-btn" onClick={() => navigate('/')}>
          <span className="arrow-icon">←</span> Back to Home
        </button>
      </header>

      {/* Hero Section */}
      <section className="about-hero">
        <span id="badge" ref={addToRef} className="badge-tag scroll-reveal-item">WHO WE ARE</span>
        <h1 ref={addToRef} className="about-title scroll-reveal-item">
          Our Story & <span className="highlight-text">Philosophy</span>
        </h1>
        <p ref={addToRef} className="about-description scroll-reveal-item no-scroll-back">
          We don't just sell or develop blindly; we curate digital experiences. At CreationZ, 
          our vision is to eliminate the noise and deliver high-conversion aesthetic layouts 
          custom tailored to set modern brands apart.
        </p>
      </section>

      {/* NEW SECTION: Company Capabilities & Professional Overview */}
      <section className="team-section">
        <h2 ref={addToRef} className="team-section-title scroll-reveal-item">
          Core Capabilities & <span className="highlight-text">Focus</span>
        </h2>
        
        <div className="team-grid">
          <div ref={addToRef} className="team-card scroll-reveal-item">
            <h3 className="member-name">Web Engineering</h3>
            <span className="member-role">React & Next.js Solutions</span>
            <p className="member-detail">
              Architecting fast, scalable, and responsive web applications with modular components, dynamic APIs, and modern performance standards.
            </p>
          </div>

          <div ref={addToRef} className="team-card scroll-reveal-item">
            <h3 className="member-name">Mobile Development</h3>
            <span className="member-role">React Native Cross-Platform</span>
            <p className="member-detail">
              Delivering cross-platform Android and iOS applications focused on fluid UI performance, seamless backend integration, and end-to-end reliability.
            </p>
          </div>

          <div ref={addToRef} className="team-card scroll-reveal-item">
            <h3 className="member-name">AI & Workflow Automation</h3>
            <span className="member-role">Intelligent Business Agents</span>
            <p className="member-detail">
              Integrating n8n workflows, LLM APIs, and custom databases to automate complex business processes and smart data sorting.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MEET THE MINDS SECTION (TEMPORARILY COMMENTED OUT FOR FUTURE EXPANSION)
          =========================================================================
      <section className="team-section">
        <h2 ref={addToRef} className="team-section-title scroll-reveal-item">Meet The Minds</h2>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div 
              ref={addToRef}
              className="team-card scroll-reveal-item" 
              key={index}
            >
              <div className="image-wrapper">
                <img src={member.img} alt={member.name} className="round-avatar" />
              </div>
              
              <h3 className="member-name">{member.name}</h3>
              <span className="member-role">{member.role}</span>
              <p className="member-detail">{member.detail}</p>
              
              <div className="member-footer-actions">
                <a href={member.portfolio} className="portfolio-action-link" target="_blank" rel="noreferrer">
                  Portfolio
                </a>
                
                <div className="social-icon-group">
                  <a href={member.linkedin} className="social-circle-icon linkedin-color" target="_blank" rel="noreferrer" title="LinkedIn">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  
                  <a href={member.github} className="social-circle-icon github-color" target="_blank" rel="noreferrer" title="GitHub">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      ========================================================================= */}
    </div>
  );
};

export default About;