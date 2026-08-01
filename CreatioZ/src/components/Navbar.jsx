import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  // Mobile menu open/close karne ki state handler
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // VIVA TIP: Yeh function click hone par page par 'contact-section' ki ID dhoondta hai 
  // aur bina reload kiye smoothly window ko scroll kar ke wahan le jata hai
  const handleScrollToContact = () => {
    closeMobileMenu(); // Agar mobile menu khuli hai to pehle use smoothly band karo
    
    // Pure landing page par se contact section ko dhoondo
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      // scrollIntoView browser ka built-in method hai jo smooth jump karwata hai
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      
      {/* Clickable Premium Logo Section */}
      <Link to="/" className="logo-link" onClick={closeMobileMenu}>
        <div className="logo">
          Creation<span>Z</span>
        </div>
      </Link>

      {/* Hamburger Icon */}
      <div className={`hamburger ${isMobileMenuOpen ? "active" : ""}`} onClick={toggleMobileMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${isMobileMenuOpen ? "mobile-active" : ""}`}>
        <li>
          <Link to="/" onClick={closeMobileMenu}>Home</Link>
        </li>
        <li>
          <Link to="/services" onClick={closeMobileMenu}>Services</Link>
        </li>
        <li>
          <Link to="/projects" onClick={closeMobileMenu}>Projects</Link>
        </li>
        <li>
          <Link to="/about" onClick={closeMobileMenu}>About Us</Link>
        </li>
        <li>
          <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>
        </li>
        
        {/* Mobile Button: Is par onClick scroll function attach kar diya */}
        <li className="mobile-btn-container">
          <button className="register-btn mobile-only-btn" onClick={handleScrollToContact}>
            Get Started
          </button>
        </li>
      </ul>

      {/* Desktop CTA Button: Is par bhi onClick scroll function attach kar diya */}
      <button className="register-btn desktop-btn" onClick={handleScrollToContact}>
        Get Started
      </button>

    </nav>
  );
}

export default Navbar;