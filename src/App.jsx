import { motion, useScroll } from "framer-motion";
import { Routes, Route } from "react-router-dom";
import { SmoothScroll } from "./components/SmoothScroll";
import { ThemeProvider } from "./components/ThemeProvider";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { Home } from "./pages/Home";
import { Careers } from "./pages/Careers";

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <ThemeProvider>
      <SmoothScroll>
        <div className="min-h-screen bg-background relative overflow-hidden text-text transition-colors duration-500">
        {/* Scroll Progress Indicator */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-glow to-primary origin-left z-[100]"
          style={{ scaleX: scrollYProgress }}
        />
        
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
        <BackToTop />
        <Footer />
      </div>
    </SmoothScroll>
    </ThemeProvider>
  );
}

export default App;
