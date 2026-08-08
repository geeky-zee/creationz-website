import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

function ContactForm() {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);

  // Intersection Observer for Reveal Animation
  useEffect(() => {
    const elements = document.querySelectorAll(".contact-reveal-text, .contact-reveal-form");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { 
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px"
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  // Cursor Tracking Logic for Eyes
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!svgRef.current) return;

      const rect = svgRef.current.getBoundingClientRect();
      // Calculate robot's visor center on screen
      const robotCenterX = rect.left + rect.width / 2;
      const robotCenterY = rect.top + rect.height * (79 / 200);

      const dx = e.clientX - robotCenterX;
      const dy = e.clientY - robotCenterY;

      const angle = Math.atan2(dy, dx);
      // Limit eye movement range inside visor (max 8px displacement)
      const maxDistance = 8;
      const distance = Math.min(Math.hypot(dx, dy), 100) / 100 * maxDistance;

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      setEyeOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    // ✅ LINKING SAFE: Main section ID unchanged for Navbar link target
    <section className="contact-form-section" id="contact-section">
      
      {/* Inline styles for robot float & pointing animation */}
      <style>{`
        @keyframes floatRobot {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes bounceArrow {
          0%, 100% { transform: translateY(0px); opacity: 0.7; }
          50% { transform: translateY(8px); opacity: 1; }
        }
        .robot-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 10px;
          flex-grow: 1;
        }
        .robot-svg {
          animation: floatRobot 3.5s ease-in-out infinite;
          filter: drop-shadow(0 10px 15px rgba(139, 92, 246, 0.3));
        }
        .pointer-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 15px;
          color: #a78bfa;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }
        .bounce-arrow {
          animation: bounceArrow 1.2s ease-in-out infinite;
          margin-top: 4px;
        }
      `}</style>

      {/* Left Content */}
      <div className="contact-info">
        <p className="contact-tag contact-reveal-text">
          CONTACT US
        </p>
        <h2 className="contact-reveal-text">
          Let's Grow
          <br />
          Your Business
        </h2>
        <p className="contact-reveal-text">
          Reach out today to discuss your project requirements and start dominating your industry.
        </p>
      </div>

      {/* Right Area - Box removed via transparent inline overrides */}
      <div 
        className="contact-form contact-reveal-form" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justify: 'space-between',
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
          backdropFilter: 'none',
          padding: '0'
        }}
      >
        {/* Animated Robot Area */}
        <div className="robot-wrapper">
          <svg 
            ref={svgRef}
            className="robot-svg" 
            width="160" 
            height="160" 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Robot Head */}
            <rect x="50" y="45" width="100" height="80" rx="24" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="4"/>
            
            {/* Ears/Antennas */}
            <circle cx="40" cy="85" r="8" fill="#a78bfa"/>
            <circle cx="160" cy="85" r="8" fill="#a78bfa"/>
            <path d="M100 45V25" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round"/>
            <circle cx="100" cy="20" r="7" fill="#c084fc"/>

            {/* Screen / Visor */}
            <rect x="62" y="58" width="76" height="42" rx="14" fill="#0f172a" stroke="#6366f1" strokeWidth="2"/>
            
            {/* Eye Sockets (Dark Background) */}
            <circle cx="82" cy="79" r="9" fill="#020617"/>
            <circle cx="118" cy="79" r="9" fill="#020617"/>

            {/* Interactive Cursor-Tracking Eyes (Glowing Pupils) */}
            <g style={{ 
              transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`, 
              transition: 'transform 0.05s ease-out' 
            }}>
              <circle cx="82" cy="79" r="6" fill="#c084fc" filter="drop-shadow(0 0 4px #c084fc)"/>
              <circle cx="118" cy="79" r="6" fill="#c084fc" filter="drop-shadow(0 0 4px #c084fc)"/>
              {/* Eye Specular Highlights */}
              <circle cx="80" cy="77" r="2" fill="#ffffff"/>
              <circle cx="116" cy="77" r="2" fill="#ffffff"/>
            </g>

            {/* Cute Smile */}
            <path d="M90 93 Q100 98 110 93" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" fill="none"/>

            {/* Body */}
            <path d="M65 132 C65 128 135 128 135 132 L145 175 C145 182 138 188 130 188 H70 C62 188 55 182 55 175 L65 132 Z" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="4"/>
            
            {/* Chest Emblem */}
            <circle cx="100" cy="155" r="10" fill="#a78bfa" opacity="0.8"/>
            <path d="M100 149 L103 158 L97 158 Z" fill="#ffffff"/>

            {/* Pointing Hands */}
            <path d="M45 145 Q30 165 40 180" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" fill="none"/>
            <path d="M155 145 Q170 165 160 180" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" fill="none"/>
          </svg>

          {/* Pointer Text & Bouncing Arrow */}
          <div className="pointer-container">
            <span>Click below to send a message!</span>
            <svg className="bounce-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </div>
        </div>

        {/* Send Message Button Link */}
        <Link to="/contact#contact-section" className="submit-btn-link" style={{ textDecoration: 'none', display: 'block', width: '100%', marginTop: '10px' }}>
          <button type="button" style={{ width: '100%', cursor: 'pointer' }}>
            Send Message
          </button>
        </Link>
      </div>

    </section>
  );
}

export default ContactForm;