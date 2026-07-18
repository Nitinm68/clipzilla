import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { FaLinkedin, FaInstagram, FaFacebookF, FaBriefcase, FaArrowUp } from "react-icons/fa";
import { Sparkles } from "lucide-react";
import logo from "../assets/clipzillaLOGO.png";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-surface/50 border-t border-border pt-20 pb-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 rounded-[100%] blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6 cursor-pointer group w-max" onClick={scrollToTop}>
               <img 
                 src={logo} 
                 alt="ClipZilla Logo" 
                 className="h-16 w-auto object-contain drop-shadow-[0_0_15px_rgba(0,109,255,0.3)] group-hover:drop-shadow-[0_0_20px_rgba(0,109,255,0.6)] transition-all duration-300" 
               />
            </div>
            <p className="text-muted leading-relaxed mb-6">
              Empowering creators and businesses to dominate the digital landscape through AI-driven design and cinematic video production.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text font-bold text-lg mb-6 tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-4">
              {['About', 'Services', 'Workflow', 'Team', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-muted hover:text-glow transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/50 group-hover:bg-glow group-hover:scale-150 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-text font-bold text-lg mb-6 tracking-wide uppercase">Services</h4>
            <ul className="space-y-4">
              {['Video Editing', 'Thumbnail Design', 'Web Development', 'AI Script Writing', 'Social Content'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-muted hover:text-text transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links & Newsletter */}
          <div>
            <h4 className="text-text font-bold text-lg mb-6 tracking-wide uppercase">Connect</h4>
            <div className="flex items-center gap-4 mb-8">
              <a href="https://www.instagram.com/clipzilla_studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-background/50 border border-border flex items-center justify-center text-muted hover:text-text hover:bg-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-background/50 border border-border flex items-center justify-center text-muted hover:text-text hover:bg-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-background/50 border border-border flex items-center justify-center text-muted hover:text-text hover:bg-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a href="/careers" aria-label="Careers" className="w-10 h-10 rounded-full bg-background/50 border border-border flex items-center justify-center text-muted hover:text-text hover:bg-primary/20 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300">
                <FaBriefcase className="w-4 h-4" />
              </a>
            </div>
            
            <p className="text-sm text-muted mb-3">Subscribe to our newsletter</p>
            <div className="flex">
              <label htmlFor="newsletter" className="sr-only">Email Address</label>
              <input 
                id="newsletter"
                type="email" 
                placeholder="Enter email" 
                autoComplete="email"
                className="bg-background/50 border border-border rounded-l-xl px-4 py-2 w-full text-text focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button aria-label="Subscribe" className="bg-primary hover:bg-glow transition-colors px-4 py-2 rounded-r-xl text-text font-medium shadow-glow-primary">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
          <p className="text-muted text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ClipZilla Studio. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex items-center gap-2 text-sm font-medium text-muted hover:text-glow transition-colors group"
          >
            Back to Top
            <div className="w-8 h-8 rounded-full bg-background/50 border border-border flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:shadow-glow-primary transition-all duration-300">
              <FaArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            </div>
          </button>
        </div>
      </Container>
    </footer>
  );
};
