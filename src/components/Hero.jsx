import { motion, useMotionValue, useTransform } from "framer-motion";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Particles } from "./ui/Particles";
import { FloatingDashboard } from "./ui/FloatingDashboard";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { Sparkles, ArrowRight } from "lucide-react";

export const Hero = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    if (typeof window === "undefined") return;
    x.set(e.clientX / window.innerWidth - 0.5);
    y.set(e.clientY / window.innerHeight - 0.5);
  };

  // Parallax transforms
  const bgX1 = useTransform(x, [-0.5, 0.5], ["-100px", "100px"]);
  const bgY1 = useTransform(y, [-0.5, 0.5], ["-100px", "100px"]);
  
  const bgX2 = useTransform(x, [-0.5, 0.5], ["100px", "-100px"]);
  const bgY2 = useTransform(y, [-0.5, 0.5], ["100px", "-100px"]);

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background"
    >
      {/* Background Effects */}
      <Particles />
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft Radial Gradient with Parallax */}
        <motion.div 
          style={{ x: bgX1, y: bgY1 }}
          className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] transform-gpu will-change-transform" 
        />
        <motion.div 
          style={{ x: bgX2, y: bgY2 }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-glow/10 rounded-full blur-[100px] transform-gpu will-change-transform" 
        />
        
        {/* Subtle glowing lines (pure css) */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-glow/50 to-transparent opacity-50" />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center pt-12 pb-20">
          
          {/* Left Side Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start space-y-8"
          >
            {/* Tagline */}
            <motion.div 
              variants={fadeUpVariant}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-glow/30"
            >
              <Sparkles className="w-4 h-4 text-glow" />
              <span className="text-xs font-medium tracking-widest text-glow uppercase">Next-Gen Creative Agency</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              variants={fadeUpVariant}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-text leading-[1.1] tracking-tight"
            >
              CREATE. <br />
              GROW. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-glow to-white text-glow">
                DOMINATE
              </span> <br />
              THE DIGITAL WORLD.
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              variants={fadeUpVariant}
              className="text-lg md:text-xl text-muted max-w-xl leading-relaxed"
            >
              <strong className="text-text font-bold block mb-2 text-xl">Build • Grow • Earn Together</strong>
              Ai Content • Website • YouTube Growth
            </motion.p>

            {/* Buttons */}
            <motion.div 
              variants={fadeUpVariant}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <Button size="lg" variant="primary" className="gap-2">
                Start Project <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="ghost">
                Explore Services
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Side: Futuristic Dashboard */}
          <div className="relative w-full h-full flex items-center justify-center lg:justify-end mt-12 lg:-mt-48">
            <FloatingDashboard />
          </div>
          
        </div>
      </Container>
    </section>
  );
};
