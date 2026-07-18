import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant } from "../utils/animations";
import { Button } from "./ui/Button";

export const CTA = () => {
  return (
    <section className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Massive Central Glow for visual climax */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] pointer-events-none transform-gpu" />

      {/* Abstract Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_100%)] pointer-events-none" />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="max-w-4xl mx-auto text-center glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden border-primary/20 shadow-[0_0_50px_rgba(0,109,255,0.15)]"
        >
          {/* Subtle internal animated glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-text tracking-tight mb-6 leading-[1.1]">
            Ready to Build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-glow to-white text-glow">
              Something Amazing?
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted font-medium mb-10 max-w-2xl mx-auto">
            Stop blending in. It's time to dominate your market with a premium digital presence that converts.
          </p>

          <Button 
            size="lg" 
            className="text-xl px-12 py-5 rounded-2xl shadow-[0_0_30px_rgba(0,109,255,0.6)] hover:shadow-[0_0_50px_rgba(70,182,255,0.8)] hover:scale-105 transition-all duration-300"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Let's Talk
          </Button>
        </motion.div>
      </Container>
    </section>
  );
};
