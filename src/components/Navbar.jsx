import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { cn } from "../utils/cn";
import { useTheme } from "./ThemeProvider";
import { LanguageSelector } from "./LanguageSelector";
import logo from "../assets/clipzillaLOGO.png";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const { theme, toggleTheme } = useTheme();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(pathname.replace("/", ""));
      return;
    }

    const sections = ["services", "workflow", "about", "contact"];
    const handleScroll = () => {
      let current = "";
      if (window.scrollY < 100) {
        setActiveSection("");
        return;
      }
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          if (top <= window.innerHeight / 2 && bottom >= window.innerHeight / 2) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const navLinks = ["About", "Services", "Work", "Contact"];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-surface/80 backdrop-blur-xl border-border shadow-lg py-4"
          : "bg-transparent py-6",
        isMobileMenuOpen && "bg-background border-border"
      )}
    >
      <Container className="relative z-10 flex items-center justify-between">
        {/* Animated Logo */}
        <Link to="/" onClick={() => window.scrollTo(0, 0)}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center cursor-pointer"
          >
            <img 
              src={logo} 
              alt="ClipZilla Logo" 
              className="h-12 sm:h-14 w-auto object-contain drop-shadow-[0_0_15px_rgba(0,109,255,0.4)]" 
            />
          </motion.div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const sectionId = link === "Work" ? "workflow" : link.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
            <motion.a
              key={link}
              href={`/#${sectionId}`}
              className={cn(
                "text-sm font-medium transition-colors relative group",
                isActive ? "text-primary" : "text-muted hover:text-text"
              )}
              whileHover={{ y: -2 }}
            >
              {link}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-glow transition-all duration-300",
                isActive ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </motion.a>
            );
          })}
          
          <Link
            to="/careers"
            className={cn(
              "text-sm font-bold transition-opacity relative group",
              activeSection === "careers" 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow" 
                : "text-muted hover:text-text"
            )}
          >
            Careers
            <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-glow transition-all duration-300",
                activeSection === "careers" ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-50"
              )} />
          </Link>
        </nav>

        {/* CTA Button & Mobile Menu */}
        <div className="flex items-center gap-3">
          <LanguageSelector />
          
          <button 
            onClick={toggleTheme}
            className="hidden sm:flex p-2 rounded-xl bg-surface/50 border border-border text-text hover:text-glow hover:border-glow transition-all duration-300"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <a href="/#contact" className="hidden sm:block">
            <Button size="sm">
              Get Started
            </Button>
          </a>
          
          {/* Mobile Menu Button */}
          <button 
            aria-label="Toggle mobile menu"
            className="md:hidden text-text hover:text-primary transition-colors p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-0 bg-background/98 backdrop-blur-3xl md:hidden flex flex-col pt-[100px] px-8 pb-8 border-l border-border/50"
          >
            <nav className="flex flex-col gap-6 mb-8 mt-8">
              {navLinks.map((link) => {
                const sectionId = link === "Work" ? "workflow" : link.toLowerCase();
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link}
                    href={`/#${sectionId}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-3xl font-bold tracking-wide transition-colors border-b border-border/30 pb-4",
                      isActive ? "text-primary" : "text-muted hover:text-text"
                    )}
                  >
                    {link}
                  </a>
                );
              })}
              <Link
                to="/careers"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-3xl font-bold tracking-wide transition-colors border-b border-border/30 pb-4",
                  activeSection === "careers" 
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow" 
                    : "text-muted hover:text-text"
                )}
              >
                Careers
              </Link>
            </nav>

            <div className="flex flex-col gap-6 mt-auto">
              <div className="flex items-center justify-between">
                <span className="text-muted font-bold uppercase tracking-widest text-sm">Theme Toggle</span>
                <button 
                  onClick={toggleTheme}
                  className="p-4 rounded-xl bg-surface/50 border border-border text-text hover:text-glow hover:border-glow transition-all duration-300"
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
                </button>
              </div>
              
              <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
                <Button size="lg" className="w-full text-lg py-6 uppercase tracking-widest font-bold">
                  Get Started
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
