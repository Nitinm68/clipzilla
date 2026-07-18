import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { Search, PenTool, Code2, Rocket, LifeBuoy } from "lucide-react";

const steps = [
  {
    title: "Discovery",
    description: "We dive deep into your brand, understanding your goals, target audience, and digital vision.",
    icon: <Search className="w-8 h-8 text-primary" />,
    number: "01"
  },
  {
    title: "Planning",
    description: "We craft a strategic roadmap and wireframe the perfect digital experience tailored to your needs.",
    icon: <PenTool className="w-8 h-8 text-glow" />,
    number: "02"
  },
  {
    title: "Creation",
    description: "Our experts design, edit, and build your digital assets utilizing state-of-the-art technology.",
    icon: <Code2 className="w-8 h-8 text-primary" />,
    number: "03"
  },
  {
    title: "Launch",
    description: "We rigorously test and deploy your project, ensuring a flawless launch into the digital world.",
    icon: <Rocket className="w-8 h-8 text-glow" />,
    number: "04"
  },
  {
    title: "Support",
    description: "Continuous monitoring, updates, and dedicated support to guarantee sustained exponential growth.",
    icon: <LifeBuoy className="w-8 h-8 text-primary" />,
    number: "05"
  }
];

export const Workflow = () => {
  return (
    <section id="workflow" className="relative py-32 bg-background overflow-hidden border-t border-border">
      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24"
        >
          <motion.h2 
            variants={fadeUpVariant}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-text tracking-tight mb-6 uppercase"
          >
            OUR WORKFLOW
          </motion.h2>
          <motion.p 
            variants={fadeUpVariant}
            className="text-xl md:text-2xl text-muted font-medium tracking-wide max-w-3xl mx-auto"
          >
            How we bring ideas to life
          </motion.p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="space-y-16">
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1;
              return (
                <div key={index} className="relative">
                  {/* Glowing Connecting Line */}
                  {!isLast && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      whileInView={{ height: "100%", opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="absolute left-12 top-24 w-0.5 bg-gradient-to-b from-primary via-glow to-primary/20 shadow-[0_0_10px_rgba(0,109,255,0.5)] z-0"
                    />
                  )}

                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative z-10 flex flex-col md:flex-row items-start gap-8 group"
                  >
                    {/* Number / Icon Bubble */}
                    <div className="flex-shrink-0 flex flex-col items-center">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-24 h-24 rounded-full bg-surface/50 backdrop-blur-md border-2 border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,109,255,0.2)] group-hover:border-glow group-hover:shadow-[0_0_30px_rgba(70,182,255,0.4)] transition-all duration-300"
                      >
                        {step.icon}
                      </motion.div>
                    </div>

                    {/* Content Card */}
                    <motion.div 
                      whileHover={{ y: -5 }}
                      className="flex-1 bg-surface/30 backdrop-blur-md border border-border rounded-3xl p-8 hover:bg-surface/50 hover:border-border transition-all duration-300"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white/10 to-white/30">
                          {step.number}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-text">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-muted text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
