import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/services.css';

const Services = () => {
    const location = useLocation();

    // URL Hash listener with strict layout offset to protect Logo/Navbar disappearance
    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                setTimeout(() => {
                    const navOffset = 90; // Height cushion for fixed navbar
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - navOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }, 350); 
            }
        }
    }, [location]);

    // Reveal animation trigger on scroll
    useEffect(() => {
        const revealElements = document.querySelectorAll('.service-card-premium');
        const handleScroll = () => {
            revealElements.forEach((el) => {
                const elementTop = el.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (elementTop < windowHeight - 100) {
                    el.classList.add('reveal-active');
                }
            });
        };
        
        window.addEventListener('scroll', handleScroll);
        handleScroll(); 
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const servicesData = [
        {
            id: 'uiux',
            icon: 'fas fa-paint-brush',
            title: 'UI/UX & Web Design',
            desc: 'Crafting immersive digital interfaces that balance stunning visual aesthetics with high-performance user journeys.',
            subServices: ['User Research & Wireframing', 'High-Fidelity UI Prototyping', 'Interactive Motion Design', 'Conversion-Optimized UX']
        },
        {
            id: 'webdev',
            icon: 'fas fa-code',
            title: 'Web Development',
            desc: 'Building lightning-fast, highly scalable web architectures tailored with cutting-edge framework stacks.',
            subServices: ['Front-end (React / Vite)', 'Backend APIs Integration', 'E-Commerce Engines', 'Cloud System Security']
        },
        {
            id: 'brand',
            icon: 'fas fa-bullseye',
            title: 'Mobile App Development',
            desc: 'Crafting high-performance, intuitive mobile applications Android engineered to deliver seamless user experiences and scale your business.',
            subServices: ['Android App', 'Authentication', 'Cloud System Security', 'Modern Ui/Ux', 'Database']
        },
        {
            id: 'marketing',
            icon: 'fas fa-chart-line',
            title: 'Digital Marketing & Growth',
            desc: 'Deploying data-driven growth pipelines and technical optimization layers to scale online authority.',
            subServices: ['Advanced SEO Layers', 'Performance Ads (PPC)', 'Social Media Funnels', 'Growth Analytics Tracking']
        },
        {
            id: 'consult',
            icon: 'fas fa-lightbulb',
            title: 'Strategic Consulting',
            desc: 'Providing technical advice and business intelligence to optimize systems and technology selections.',
            subServices: ['Tech Stack Planning', 'Infrastructure Audits', 'Conversion Optimization', 'Agile Project Mentorship']
        }
    ];

    return (
        <div className="services-page-wrapper" style={{ minHeight: '100vh', position: 'relative' }}>
            {/* Top Bar Config secured with fixed positioning safety */}
            <div className="services-top-nav">
                <Link to="/" className="services-nav-logo">
                    Creation<span>Z</span>
                </Link>
                <Link to="/" className="services-nav-back-btn">
                    <i className="fas fa-arrow-left"></i> Back to Home
                </Link>
            </div>
            
            <div className="services-glow-top-left"></div>
            <div className="services-glow-bottom-right"></div>

            <div className="services-header-container">
                <span className="services-badge">WHAT WE EXCEL IN</span>
                <h1 className="services-main-title">
                    Our Premium <span>Services</span>
                </h1>
                <p className="services-subtitle">
                    Empowering modern brands with state-of-the-art technological architectures, strategic growth engines, and high-conversion aesthetic layouts.
                </p>
            </div>

            <div className="services-grid-container">
                {servicesData.map((service, index) => (
                    <div 
                        key={service.id} 
                        id={service.id} 
                        className={`service-card-premium card-style-${service.id}`}
                        style={{ animationDelay: `${index * 0.12}s` }}
                    >
                        <div className="service-card-inner">
                            <div className="service-icon-box">
                                <i className={service.icon}></i>
                            </div>
                            
                            <h2 className="service-title-text">{service.title}</h2>
                            <p className="service-description-text">{service.desc}</p>
                            
                            <div className="service-divider-line"></div>
                            
                            <h3 className="sub-services-header">Core Expertise Include:</h3>
                            <div className="sub-services-blocks-grid">
                                {service.subServices.map((sub, subIdx) => (
                                    <div key={subIdx} className="sub-service-tag-pill">
                                        <span className="pill-dot"></span>
                                        {sub}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;