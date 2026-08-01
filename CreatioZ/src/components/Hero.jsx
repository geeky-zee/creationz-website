// Main Hero Section
import { useEffect, useRef } from "react";
// Aapka asli SearchBox component import ho raha hai yahan
import SearchBox from "./SearchBox";

function Hero() {
  // Ref use hota hai DOM element (Hero Section) ko target karne ke liye bina page reload kiye
  const heroRef = useRef(null);

  useEffect(() => {
    // Observer options: Batata hai ke jab element 15% screen par aaye to action lena hai
    const observerOptions = {
      root: null,
      threshold: 0.15 
    };

    // IntersectionObserver check karta hai ke user ne scroll kar ke element tak pohancha ya nahi
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // Hero ke andar ke specific elements (tags, title, text) ko select kiya ja raha hai
        const elements = entry.target.querySelectorAll(
          ".hero-tag, .hero-title, .hero-text, .search-card"
        );

        if (entry.isIntersecting) {
          // VIVA TIP: Jab section screen par aayega, to yeh loop har element par 'animate-now' class laga dega
          elements.forEach((el) => {
            el.classList.add("animate-now");
          });
        } else {
          // VIVA TIP: Jab user scroll kar ke door chala jaye, to animation class remove ho jayegi taaki dubara scroll par chal sakay
          elements.forEach((el) => {
            el.classList.remove("animate-now");
          });
        }
      });
    }, observerOptions);

    // Agar Ref active hai to section ko observe (watch) karna shuru karo
    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    // Component unmount (band) hone par observer ko clean/disconnect karne ke liye
    return () => observer.disconnect();
  }, []);

  return (
    // 'ref={heroRef}' ke zariye JavaScript ko is pure section ka control milta hai
    <section className="hero" ref={heroRef}>

      {/* Left Content Column (Text aur Input Fields) */}
      <div className="hero-left">

        <p className="hero-tag">
          WELCOME TO ;CreationZ!
        </p>

        <h1 className="hero-title">
          DEVELOP &
          <br />
          MARKETING
        </h1>

        <p className="hero-text">
          CreationZ delivers premium web development and aggressive digital marketing engineered to scale your revenue and crush the competition
        </p>

        {/* Aapka Asli Transparent Search Card bina kisi badlao ke */}
        <SearchBox />

      </div>

      {/* Right Side Image Placement Grid */}
      <div className="hero-right">
        <img
          src="/images/hero.jpeg"
          alt="business"
        />
      </div>

    </section>
  );
}


export default Hero;