// React Router imports
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components imports
import ScrollToTop from "./components/ScrollToTop"; // 🟢 Pehle se banaya hua component yahan import kiya

// Pages imports
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      {/* 🟢 Isko <Routes> se bilkul pehle rkhna tha taaki yeh har route par nazar rakhe */}
      <ScrollToTop />

      {/* Website Routes */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}


export default App;