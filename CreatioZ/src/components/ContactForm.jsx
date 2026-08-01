import { useEffect } from "react";
import { Link } from "react-router-dom"; // 👈 Contact page par bhejne ke liye import kiya

function ContactForm() {
  useEffect(() => {
    // VIVA TIP: querySelectorAll se hum contact section ke text aur form ko target kar rahe hain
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
        threshold: 0.05,       // Jab form ka sirf 5% hissa bhi screen par aaye to animation trigger ho jaye
        rootMargin: "0px 0px -20px 0px" // Zero lag animation ke liye screen boundary offset set kiya hai
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    // FIXED HERE: Kuch bhi aur chhede bina sirf id="contact-section" add kar di hai smooth scroll ke liye
    <section className="contact-form-section" id="contact-section">

      {/* Left Content - Isme text left se slide in hota hai */}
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

      {/* Right Form - Isme poora form glass container niche se slide up hota hai */}
      <form className="contact-form contact-reveal-form" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Email Address"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
        ></textarea>

        {/* ✅ FIXED: Button ko Link tag me badal diya jo direct contact page par scroll target par le jaye ga */}
        <Link to="/contact#contact-section" className="submit-btn-link" style={{ textDecoration: 'none', display: 'block' }}>
          <button type="button" style={{ width: '100%', cursor: 'pointer' }}>
            Send Message
          </button>
        </Link>
      </form>

    </section>
  );
}

export default ContactForm;