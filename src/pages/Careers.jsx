import { motion } from "framer-motion";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { fadeUpVariant } from "../utils/animations";

export const Careers = () => {
  const dummyEmail = "careers@clipzilla.dummy";
  
  return (
    <main className="pt-32 pb-32 min-h-screen bg-background relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-1/4 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-glow/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

      <Container className="relative z-10 flex flex-col items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
          className="w-full max-w-4xl text-center glass-card rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden border-primary/20 shadow-[0_0_40px_rgba(0,109,255,0.1)]"
        >
          {/* Abstract geometric lines inside card */}
          <div className="absolute inset-0 border-[1px] border-white/5 rounded-[2.5rem] m-4 pointer-events-none" />
          
          <h1 className="text-4xl md:text-6xl font-black text-text tracking-wider mb-4 uppercase">
            Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow">ClipZilla</span> Team
          </h1>
          <p className="text-xl md:text-2xl text-muted font-medium mb-12">
            Build • Grow • Earn Together
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-lg md:text-xl font-medium text-text mb-16 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 bg-surface/50 p-4 rounded-2xl border border-border hover:border-primary/50 transition-colors">
              <span>🎬</span> Video Editors
            </div>
            <div className="flex items-center justify-center gap-3 bg-surface/50 p-4 rounded-2xl border border-border hover:border-glow/50 transition-colors">
              <span>✍️</span> AI Script Writers
            </div>
            <div className="flex items-center justify-center gap-3 bg-surface/50 p-4 rounded-2xl border border-border hover:border-primary/50 transition-colors">
              <span>💻</span> Website Developers
            </div>
            <div className="flex items-center justify-center gap-3 bg-surface/50 p-4 rounded-2xl border border-border hover:border-glow/50 transition-colors">
              <span>🎨</span> Thumbnail Designers
            </div>
          </div>

          <div className="text-sm md:text-base text-muted font-medium tracking-wide mb-12 flex flex-wrap justify-center items-center gap-3">
            <span>Beginners Welcome</span>
            <span className="text-primary">•</span>
            <span>Learn</span>
            <span className="text-primary">•</span>
            <span>Build</span>
            <span className="text-primary">•</span>
            <span>Earn Together</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            <Button 
              size="lg" 
              className="w-full md:w-auto text-sm md:text-base px-8 py-4 uppercase font-bold tracking-widest"
              onClick={() => {
                const message = encodeURIComponent("Hi, I want to join ClipZilla Studio! I am interested in one of the open roles.");
                window.open(`https://wa.me/917390999498?text=${message}`, "_blank");
              }}
            >
              DM TO JOIN
            </Button>
            
            <a href={`mailto:${dummyEmail}?subject=Application for ClipZilla Studio`} className="w-full md:w-auto block">
              <Button 
                size="lg" 
                variant="secondary"
                className="w-full text-sm md:text-base px-8 py-4 uppercase font-bold tracking-widest"
              >
                EMAIL RESUME
              </Button>
            </a>
            
            <a href="/#contact" className="w-full md:w-auto block mt-2 md:mt-0">
              <Button 
                size="lg" 
                variant="ghost"
                className="w-full text-sm md:text-base px-8 py-4 uppercase font-bold tracking-widest border border-transparent hover:border-border"
              >
                CONTACT US
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </main>
  );
};
