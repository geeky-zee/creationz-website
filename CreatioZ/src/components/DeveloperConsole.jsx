import { useEffect, useState, useRef } from "react";

// ===================================================
// REUSABLE COUNTER COMPONENT (Viva Tip: Numbers ko smooth calculation ke sath increment karta hai)
// ===================================================
function Counter({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        
        // VIVA TIP: requestAnimationFrame browser ke refresh rate (Hz) ke sath sync ho kar chalta hai taaki lag na aaye
        if (entry.isIntersecting) {
          let startTimestamp = null;
          
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            
            // Progress percentage nikal rahe hain (0 se 1 ke beech)
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Easing Formula (easeOutQuad): Iska kaam counting ko shuru mein fast aur end mein smooth slow karna hai
            const easeOutQuad = progress * (2 - progress);
            
            // Current progress ke mutabik state ko set kar rahe hain
            setCount(Math.floor(easeOutQuad * target));
            
            if (progress < 1) {
              window.requestAnimationFrame(step); // Agla frame render hone par loop chalata rahega
            } else {
              setCount(target); // End mein exact target value par number fix ho jaye
            }
          };
          
          window.requestAnimationFrame(step);
        } else {
          // VIVA IMPORTANT: Scroll away hone par number wapas 0 ho jayega taaki niche se dubara scroll karne par animation dubara chale
          setCount(0);
        }
      },
      { threshold: 0.1 } // Card jab 10% screen par show hoga tabhi trigger hoga
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) observer.unobserve(countRef.current);
    };
  }, [target, duration]);

  return <span ref={countRef}>{count}+</span>;
}

// ===================================================
// MAIN DEVELOPER CONSOLE COMPONENT
// ===================================================
function DeveloperConsole() {
  useEffect(() => {
    // Scroll reveal trigger ke liye saare cards ko select kiya
    const elements = document.querySelectorAll(".console-reveal-card");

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
      { 
        threshold: 0.05, 
        rootMargin: "0px 0px -20px 0px" 
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="dev-console">

      {/* Card 1: Projects with fast staggered delay 1 */}
      <div className="console-card console-reveal-card card-delay-1">
        <h2><Counter target={120} /></h2>
        <p>Projects Completed</p>
      </div>

      {/* Card 2: Clients with fast staggered delay 2 */}
      <div className="console-card console-reveal-card card-delay-2">
        <h2><Counter target={40} /></h2>
        <p>Happy Clients</p>
      </div>

      {/* Card 3: Team with fast staggered delay 3 */}
      <div className="console-card console-reveal-card card-delay-3">
        <h2><Counter target={10} /></h2>
        <p>Team Members</p>
      </div>

      {/* Card 4: Experience with fast staggered delay 4 */}
      <div className="console-card console-reveal-card card-delay-4">
        <h2><Counter target={3} /></h2>
        <p>Years Experience</p>
      </div>

    </section>
  );
}

export default DeveloperConsole;