import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { Zap, RefreshCw, Users, Sparkles, Cpu, Tag } from "lucide-react";
import { cn } from "../utils/cn";

const reasons = [
  {
    title: "Fast Delivery",
    description: "Lightning-fast turnaround times without ever compromising on premium quality.",
    icon: <Zap className="w-6 h-6 text-primary" />,
    align: "left"
  },
  {
    title: "Unlimited Revisions",
    description: "Your satisfaction is our priority. We work with you until the final result is perfect.",
    icon: <RefreshCw className="w-6 h-6 text-glow" />,
    align: "right"
  },
  {
    title: "Creative Team",
    description: "A dedicated squad of visionary designers, editors, and digital strategists.",
    icon: <Users className="w-6 h-6 text-primary" />,
    align: "left"
  },
  {
    title: "AI Powered Workflow",
    description: "Harnessing cutting-edge AI technology to supercharge creativity and efficiency.",
    icon: <Sparkles className="w-6 h-6 text-glow" />,
    align: "right"
  },
  {
    title: "Latest Technology",
    description: "Equipped with industry-leading software to deliver high-end, cinematic results.",
    icon: <Cpu className="w-6 h-6 text-primary" />,
    align: "left"
  },
  {
    title: "Affordable Pricing",
    description: "Top-tier digital solutions crafted to fit your budget and maximize ROI.",
    icon: <Tag className="w-6 h-6 text-glow" />,
    align: "right"
  }
];

export const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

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
            WHY CHOOSE US
          </motion.h2>
          <motion.p 
            variants={fadeUpVariant}
            className="text-xl md:text-2xl text-muted font-medium tracking-wide max-w-3xl mx-auto"
          >
            The ClipZilla Advantage
          </motion.p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 -translate-x-1/2" />
          
          {/* Left Line for mobile */}
          <div className="md:hidden absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0" />

          <div className="space-y-12 md:space-y-0">
            {reasons.map((reason, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={cn(
                    "relative flex items-center md:justify-between w-full",
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10 w-12 h-12">
                    <div className="w-4 h-4 rounded-full bg-surface border-2 border-primary shadow-[0_0_15px_rgba(0,109,255,0.8)]" />
                  </div>

                  {/* Empty space for desktop balancing */}
                  <div className="hidden md:block w-5/12" />

                  {/* Card Content */}
                  <div className={cn(
                    "w-full md:w-5/12 pl-20 md:pl-0",
                    isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                  )}>
                    <motion.div 
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="bg-surface/40 backdrop-blur-md border border-border rounded-3xl p-8 hover:bg-surface/60 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,109,255,0.15)] transition-all duration-300 group"
                    >
                      <div className={cn(
                        "flex items-center gap-4 mb-4",
                        isEven ? "md:flex-row-reverse" : "md:flex-row"
                      )}>
                        <div className="p-3 bg-background/50 rounded-xl border border-border shadow-inner group-hover:scale-110 transition-transform duration-300">
                          {reason.icon}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-text tracking-wide">
                          {reason.title}
                        </h3>
                      </div>
                      <p className="text-muted leading-relaxed">
                        {reason.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
