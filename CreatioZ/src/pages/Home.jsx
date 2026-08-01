import Navbar from "../components/Navbar";
import "../styles/navbar.css";                         //navbar import kia hy

import Hero from "../components/Hero";
import "../styles/hero.css";                       //hero card import kia hy


import QualitySection from "../components/QualitySection";
import "../styles/quality.css";


import ContactForm from "../components/ContactForm";
import "../styles/contact.css";


import Footer from "../components/Footer";
import "../styles/footer.css";



import DeveloperConsole from "../components/DeveloperConsole";
import "../styles/devconsole.css";




function Home() {
 return (
  <div>
    <Navbar />
    <Hero />
    <QualitySection />
    <ContactForm />
    <DeveloperConsole />
    <Footer />
  </div>
);
}

export default Home;