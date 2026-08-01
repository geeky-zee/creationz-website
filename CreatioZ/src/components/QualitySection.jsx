import { useEffect } from "react";
import { Link } from "react-router-dom";

function QualitySection() {

  useEffect(() => {
    // VIVA TIP: document.querySelectorAll se hum un saare elements ki list bana rahe hain jinhe scroll par animate karna hai
    const elements = document.querySelectorAll(".reveal, .reveal-typewriter-left");

    // IntersectionObserver scroll position ko dynamically track karta hai
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Jab card screen par 15% aa jaye to class active ho jaye taaki animation chal pare
            entry.target.classList.add("active");
          } else {
            // VIVA TIP: Jab user wapas upar ya neeche scroll kar jaye, to class remove ho jaye taaki dubara scroll karne par animation dubara chale (infinite feel)
            entry.target.classList.remove("active");
          }
        });
      },
      { threshold: 0.15 } // 15% element visible hone par trigger hoga
    );

    // Loop chala kar har element ko observe (watch) karna shuru kiya
    elements.forEach((el) => observer.observe(el));

    // Cleanup function: Jab page badle ya component unmount ho, to memory leaks bachane ke liye observation rok di jati hai
    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="quality">

      {/* Heading Wrapper - Typewriter expansion text effect applied */}
      <div className="heading-wrapper">
        <h2 className="quality-heading reveal-typewriter-left">
          HOW WE DELIVER
          <br />
          HIGH QUALITY WORK
        </h2>
      </div>

      {/* Grid container wrapper */}
      <div className="quality-container">

        {/* LEFT SIDE COLUMN (3 Cards + Info Trigger Button) */}
        <div className="quality-left">

          <div className="glass-card reveal">
            <h3>Communicate with customer</h3>
            <p>Collaborating closely to turn your specific business goals into reality.</p>
          </div>

          <div className="glass-card reveal">
            <h3>Website creation process</h3>
            <p>Transforming raw ideas into flawless, launch-ready digital platforms.</p>
          </div>

          <div className="glass-card reveal">
            <h3>Testing process</h3>
            <p>Optimizing every element to guarantee perfection on all devices.</p>
          </div>

          <Link to="/projects" className="neon-btn reveal">
            More Info
          </Link>

        </div>

        {/* RIGHT SIDE COLUMN (3 Cards) */}
        <div className="quality-right">

          <div className="glass-card reveal">
            <h3>Design & Develop</h3>
            <p>We build modern scalable systems with strong UI/UX principles.</p>
          </div>

          <div className="glass-card reveal">
            <h3>Performance & Aesthetics</h3>
            <p>Engineering high-performance systems with modern, scalable code.</p>
          </div>

          <div className="glass-card reveal">
            <h3>User Experience</h3>
            <p>Every project is designed with user experience in mind.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default QualitySection;