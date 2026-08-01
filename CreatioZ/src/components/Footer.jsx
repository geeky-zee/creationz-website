import { useEffect } from "react";
// React Router ka Link tool import kiya taaki page refresh ke bina home par ja sakein
import { Link } from "react-router-dom";

function Footer() {
  useEffect(() => {
    // Scroll animation footer elements ke liye
    const elements = document.querySelectorAll(".footer-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },
      { threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  // VIVA TIP: Yeh function click hone par user ko makkhan tareeqe se page ke top par scroll karwa deta hai
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer footer-reveal">
      <div className="footer-container">
        
        {/* Column 1: Brand Info & Socials (Instagram Added Here!) */}
        <div className="footer-col brand-col">
          {/* Logo ko Link bana diya aur click par top scroll attach kar diya */}
          <Link to="/" className="footer-logo-link" onClick={scrollToTop}>
            <h2 className="footer-logo">Creation<span>Z</span></h2>
          </Link>
          <p className="footer-desc">
            Building modern scalable systems, high-performance websites, and creative digital business solutions with premium UI/UX principles.
          </p>
          
          {/* Social Media Links with Icons (INSTAGRAM INCLUDED!) */}
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/muhammad-zeshan-1a2b9a324/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://github.com/geeky-zee?tab=overview&from=2024-12-01&to=2024-12-31" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            {/* INSTAGRAM ADDED: Jese baki links lagay hue thay bilkul wese hi insta chipka diya */}
            <a href="https://www.instagram.com/creationz.20?igsh=MTVtbnQ5cXNra2x3aA%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" aria-label="Instagram" className="insta-icon-btn">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Navigation */}
        <div className="footer-col Links-col">
          <h3>Explore</h3>
          <div className="footer-links-grid">
            <a href="#">Home</a>
            <a href="#">Services</a>
            <a href="#">Portfolio</a>
            <a href="#">Contact</a>
          </div>
        </div>

        {/* Column 3: Services Offered */}
        <div className="footer-col services-col">
          <h3>Our Services</h3>
          <div className="footer-links-grid">
            <a href="#">Web Development</a>
            <a href="#">UI/UX Design</a>
            <a href="#">E-Commerce Stores</a>
            <a href="#">Brand Identity</a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Section */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CreationZ. All Rights Reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;