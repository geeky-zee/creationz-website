import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/projectsSection.css';

const Projects = () => {
  const navigate = useNavigate();
  const scrollRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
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

  const projectData = [


{
      title: "ToneCraft Web",
      category: "AI Copywriting Assistant",
      description: "Turn any product description into platform-ready marketing copy instantly. Choose your platform (Instagram, LinkedIn, TikTok, Email & more), pick a tone, and let AI craft the perfect message — tailored, fast, and consistent every time.",
      liveLink: "https://tonecraft-sqwd.onrender.com/",
      githubLink: "https://github.com/geeky-zee/Tonecraft",
      tags: ["Python", "Flask", "Groq API","GPT-OSS-20B","Render","Vanilla JavaScript","CSS3"],
      img: "/images/tonecraft.jpeg" // 🟢 Khali chor diya hai, aap jab path daalein ge toh auto-align ho jayegi
    },



     {
      title: "MONKI AI",
      category: "SMART AI ChatBot",
      description: "A smart custom AI chatbot (Monki AI) that leverages advanced natural language processing to provide intelligent, context-aware responses, enhancing user engagement and support",
      liveLink: "https://monkiai.streamlit.app/?utm_medium=oembed",
      githubLink: "https://github.com/geeky-zee/Monki-Ai-Chatbot",
      tags: ["Python", "Streamlit", "Groq API","GPT-OSS-20B"," Pillow","python-dotenv","Streamlit Community Cloud"],
      img: "/images/monkiai.jpeg" // 🟢 Khali chor diya hai, aap jab path daalein ge toh auto-align ho jayegi
    },



    {
      title: "INBOX IQ AI",
      category: "Ai AGENTIC SOFTWARE & WEB APP",
      description: "A highly efficient Ai software (InboxIQ) synchronizes with Gmail to intelligently manage custom labels, filter calendar alerts, and automate sorting using state of the art AI categorization.",
      liveLink: "https://inboxiqai.vercel.app/",
      githubLink: "https://github.com/juni-mahar/InboxIQ-AI",
      tags: ["n8n", "NextJs", "OAuth 2.0","API 2.5Flash"," PostgreSQL","Tailwind CSS","Vercel"],
      img: "/images/inboxai.png" // 🟢 Khali chor diya hai, aap jab path daalein ge toh auto-align ho jayegi
    },

    {
      title: "TASK MANAGER APP (ToDo)",
      category: "MOBILE DEVELOPMENT",
      description: "Advanced task management app featuring modern user interface, intelligent task organization, priority management, due date tracking, and a seamless productivity-focused experience designed to simplify daily workflow and maximize efficiency.",
      liveLink: "https://appetize.io/embed/b_2f2u4a6gilwibb2bfpbyu3pp6a",
      githubLink: "https://github.com/geeky-zee/Digital-Expense-Tracker",
      tags: ["React Native Cli","Android" ,"Firestore","Firebase","CRUD","JavaScript","Ui/Ux"],
      img: "/images/todo.png" // 🟢 Khali chor diya hai
     },



    {
      title: "Professional Portfolio",
      category: "WEB APPLICATION",
      description: "Immersive UI/UX research and premium landing page architecture balancing extreme aesthetics with functional hierarchy.",
      liveLink: "https://zeshan-s-portfolio.vercel.app/",
      githubLink: "https://github.com/geeky-zee/Zeshan-s-Portfolio",
      tags: ["React", "Vite", "Tailwind CSS","JavaScript","Vercel"],
      img: "/images/portfolio.png" // 🟢 Khali chor diya hai
    },

    {
      title: "DIGITAL EXPENSE TRACKER",
      category: "WEB DEVELOPMENT",
      description: "Minimalist digital expense monitoring interface featuring interactive analytical logic and smart tracking features.",
      liveLink: "https://google.com",
      githubLink: "https://github.com/geeky-zee/Digital-Expense-Tracker",
      tags: ["JavaScript", "UX Architecture","Html","CSS","Reset Functionality"],
      img: "/images/expensetrk.png" // 🟢 Khali chor diya hai
    }
  ];

  return (
    <div className="projects-page-container">
      
      {/* Top Header Section */}
      <header className="projects-nav-header">
        <Link to="/" className="brand-logo clickable-logo">
          Creation<span className="logo-accent">Z</span>
        </Link>
        <button className="back-home-btn glow-animate-btn" onClick={() => navigate('/')}>
          <span className="arrow-icon">←</span> Back to Home
        </button>
      </header>

      {/* Main Content Layout Wrapper */}
      <div className="projects-content-wrapper">
        <div className="projects-header-wrapper">
          <span ref={addToRef} className="proj-badge scroll-reveal-item">OUR WORK</span>
          <h1 ref={addToRef} className="proj-main-title scroll-reveal-item">
            Selected <span className="proj-highlight">Projects</span>
          </h1>
          <p ref={addToRef} className="proj-sub-description scroll-reveal-item no-scroll-back">
            A showcase of custom digital assets, premium layouts, and high-performance applications crafted to stand out.
          </p>
        </div>

        <div className="projects-showcase-grid">
          {projectData.map((project, index) => (
            <div 
              ref={addToRef}
              className="project-display-card scroll-reveal-item" 
              key={index}
            >
              <div className="project-card-top">
                {/* 🟢 Rigid Image Container: Agar img khali hai toh empty premium placeholder dikhega, warna image auto-fit ho jayegi */}
                <div className="project-image-container">
                  {project.img ? (
                    <img src={project.img} alt={project.title} className="project-card-img" />
                  ) : (
                    <div className="project-img-placeholder">
                      <span>[ Project Preview Placeholder ]</span>
                    </div>
                  )}
                </div>
                
                <span className="project-cat-tag">{project.category}</span>
                <h3 className="project-display-title">{project.title}</h3>
                <p className="project-display-desc">{project.description}</p>
              </div>

              <div className="project-card-bottom">
                <div className="project-tech-pills">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="tech-pill">{tag}</span>
                  ))}
                </div>

                <div className="project-action-links-row">
                  <a href={project.liveLink} className="proj-link-action live-view-btn" target="_blank" rel="noreferrer">
                    Live View
                    
                  </a>
                  
                  <div className="proj-social-group">
                    <a href={project.githubLink} className="proj-circle-icon-link" target="_blank" rel="noreferrer" title="View Source">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;