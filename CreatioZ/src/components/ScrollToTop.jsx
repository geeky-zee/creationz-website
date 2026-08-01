import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation(); // Yeh track karta hai ke aap is waqt kis page par hain

  useEffect(() => {
    // Browser ko bolna ke apni purani scroll memory delete kare
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = "manual";
    }
    
    // Sirf active page ko top (0,0) par le kar jana
    window.scrollTo(0, 0);
  }, [pathname]); // Jab bhi page badle ya refresh ho, yeh chalega

  return null;
}

export default ScrollToTop;