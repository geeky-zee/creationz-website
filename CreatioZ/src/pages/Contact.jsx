import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/contactPage.css'; 

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: 'webdev',
        message: ''
    });

    // States for tracking status and responsive windows
    const [isSending, setIsSending] = useState(false);
    const [buttonText, setButtonText] = useState("Send Message");
    const [btnColor, setBtnColor] = useState(""); 
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    // Screen tracker for explicit inline block swaps
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSending(true);
        setButtonText("Sending...");

        const formPayload = new FormData();
        formPayload.append("name", formData.name);
        formPayload.append("email", formData.email);
        formPayload.append("service", formData.service);
        formPayload.append("message", formData.message);
        
        // 💡 Apni Web3Forms Access Key yahan replace kar lena
        formPayload.append("access_key", "a2e38bf9-6e85-44f0-80aa-9f4ed8316787");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formPayload
            });

            const data = await response.json();

            if (data.success) {
                setButtonText("Message Sent! ✓");
                setBtnColor("#28a745");
                setFormData({ name: '', email: '', service: 'webdev', message: '' });

                setTimeout(() => {
                    alert("Thank you! Your message has been safely sent to CreationZ.");
                    setTimeout(() => {
                        setButtonText("Send Message");
                        setBtnColor("");
                        setIsSending(false);
                    }, 1500);
                }, 400);
            } else {
                alert("Something went wrong: " + data.message);
                setButtonText("Send Message");
                setIsSending(false);
            }
        } catch (error) {
            alert("Network error! Please try again later.");
            setButtonText("Send Message");
            setIsSending(false);
        }
    };

    // ✅ REVERTED & FIXED: Original resetting animations system activated
    useEffect(() => {
        const elements = document.querySelectorAll('.contact-reveal-text, .contact-reveal-form');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
    entry.target.classList.add('active');
    observer.unobserve(entry.target);
}
                });
            },
            { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
        );

        elements.forEach((el) => observer.observe(el));
        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);

    return (
        <div className="contact-page-wrapper">
            {/* Top Navigation Bar */}
            <div className="contact-top-nav">
                <Link to="/" className="contact-nav-logo">
                    Creation<span>Z</span>
                </Link>
                <Link to="/" className="contact-nav-back-btn">
                    <i className="fas fa-arrow-left"></i> Back to Home
                </Link>
            </div>

            {/* Ambient Background Glow System */}
            <div className="contact-glow-left"></div>
            <div className="contact-glow-right"></div>

            {/* 🚨 FLEX DIRECTION REVERSE FOR MOBILE LAYOUT OVERRIDES */}
            <div 
                className="contact-main-container" 
                id="message-form-box"
                style={isMobile ? { display: 'flex', flexDirection: 'column-reverse', gap: '45px', width: '100%' } : {}}
            >
                
                {/* LEFT BLOCK: CONNECT HUB INFO (Mobile par auto bottom scroll shift hoga) */}
                <div 
                    className="contact-info-column contact-reveal-text"
                    style={isMobile ? { width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' } : {}}
                >
                    {/* Laptop view me badge yahan show hoga */}
                    {!isMobile && <span className="contact-badge">GET IN TOUCH</span>}
                    
                    <h1 className="contact-title" style={isMobile ? { fontSize: '32px', textAlign: 'center' } : {}}>
                        Let’s Build Something <span>Epic</span> Together
                    </h1>
                    <p className="contact-desc">
                        Have an idea or a project in mind? Drop us a message. Our team will get back to you within 24 hours to turn your vision into reality.
                    </p>

                    <div className="contact-meta-cards" style={{ width: '100%' }}>
                        <div className="meta-card">
                            <div className="meta-icon"><i className="fas fa-envelope"></i></div>
                            <div className="meta-text" style={isMobile ? { textAlign: 'left' } : {}}>
                                <h4>Email Us</h4>
                                <p>creationz609@gmail.com</p>
                            </div>
                        </div>

                        <div className="meta-card">
                            <div className="meta-icon"><i className="fas fa-phone-alt"></i></div>
                            <div className="meta-text" style={isMobile ? { textAlign: 'left' } : {}}>
                                <h4>Call Agency</h4>
                                <p>+92 307 0729070</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-social-section">
                        <h4>Follow Our Updates</h4>
                        {/* Mobile view dynamic center alignment flags */}
                        <div className="contact-social-links" style={isMobile ? { display: 'flex', justifyContent: 'center', gap: '12px' } : {}}>
                            <a href="https://www.instagram.com/creationz.20?igsh=MTVtbnQ5cXNra2x3aA%3D%3D&utm_source=qr" className="contact-insta" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
                            <a href="https://github.com/geeky-zee" className="contact-github" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
                            <a href="https://www.linkedin.com/in/muhammad-zeshan-1a2b9a324/" className="contact-linkedin" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
                            <a href="https://twitter.com" className="contact-twitter" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></a>
                        </div>
                    </div>
                </div>

                {/* RIGHT BLOCK: PREMIUM GLASS FORM (Mobile par absolute top block par lock hai) */}
                <div 
                    className="contact-form-column contact-reveal-form" 
                    style={isMobile ? { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' } : {}}
                >
                    {/* Mobile view me badge box ke bahar center me show hoga */}
                    {isMobile && <span className="contact-badge" style={{ marginBottom: '15px' }}>GET IN TOUCH</span>}

                    <div className="contact-glass-card" style={isMobile ? { padding: '25px', width: '100%' } : {}}>
                        <h3 className="form-header-title">Send a Message</h3>
                        
                        <form onSubmit={handleSubmit} className="premium-contact-form">
                            <div className="input-group-block" style={isMobile ? { textAlign: 'left' } : {}}>
                                <label>Your Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    placeholder="Enter Your Name..." 
                                    value={formData.name}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>

                            <div className="input-group-block" style={isMobile ? { textAlign: 'left' } : {}}>
                                <label>Email Address</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    placeholder="name@gmail.com" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>

                            <div className="input-group-block" style={isMobile ? { textAlign: 'left' } : {}}>
                                <label>Required Service</label>
                                <select 
                                    name="service" 
                                    value={formData.service}
                                    onChange={handleChange}
                                >
                                    <option value="uiux">UI/UX & Web Design</option>
                                    <option value="webdev">Web Development</option>
                                    <option value="branding">Branding & Identity</option>
                                    <option value="marketing">Digital Marketing & Growth</option>
                                    <option value="consulting">Strategic Consulting</option>
                                </select>
                            </div>

                            <div className="input-group-block" style={isMobile ? { textAlign: 'left' } : {}}>
                                <label>Project Brief</label>
                                <textarea 
                                    name="message" 
                                    rows="5" 
                                    placeholder="Tell us about your project goals..." 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                className="contact-submit-btn" 
                                disabled={isSending}
                                style={btnColor ? { backgroundColor: btnColor } : {}}
                            >
                                {buttonText} {buttonText === "Sending..." ? (
                                    <i className="fas fa-spinner fa-spin"></i>
                                ) : buttonText === "Message Sent! ✓" ? (
                                    <i className="fas fa-check"></i>
                                ) : (
                                    <i className="fas fa-paper-plane"></i>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;