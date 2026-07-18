import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { Video, Image, Code2, Bot, Share2, MessageCircle } from "lucide-react";

const services = [
  {
    title: "Video Editing",
    description: "High-retention, cinematic video editing that captivates your audience from the first second.",
    icon: <Video className="w-8 h-8 text-primary drop-shadow-[0_0_12px_rgba(0,109,255,0.8)]" />
  },
  {
    title: "Thumbnail Design",
    description: "High-CTR, visually striking thumbnails designed to maximize your click-through rates and views.",
    icon: <Image className="w-8 h-8 text-glow drop-shadow-[0_0_12px_rgba(70,182,255,0.8)]" />
  },
  {
    title: "Website Development",
    description: "Lightning-fast, highly converting, and visually stunning modern web experiences.",
    icon: <Code2 className="w-8 h-8 text-primary drop-shadow-[0_0_12px_rgba(0,109,255,0.8)]" />
  },
  {
    title: "AI Script Writing",
    description: "Engaging, data-driven scripts crafted with advanced AI to boost retention and conversions.",
    icon: <Bot className="w-8 h-8 text-glow drop-shadow-[0_0_12px_rgba(70,182,255,0.8)]" />
  },
  {
    title: "Social Media Content",
    description: "Viral-engineered short-form content tailored for TikTok, Reels, and YouTube Shorts.",
    icon: <Share2 className="w-8 h-8 text-text drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
  }
];

function TiltCard({ service }) {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div variants={fadeUpVariant} className="h-full">
      <motion.div
        ref={ref}
        whileHover={{ y: -10 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        className="relative group h-full cursor-pointer perspective-1000"
      >
        {/* Hover Glow Effect behind the card */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-glow/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-2xl pointer-events-none"
          style={{ transform: "translateZ(-20px)" }}
        />
        
        {/* Main Card Content */}
        <div
          className="h-full bg-surface/30 backdrop-blur-md border border-border rounded-3xl p-8 transition-colors duration-300 group-hover:bg-surface/50 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,109,255,0.25)] relative overflow-hidden"
        >
          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* 3D Content wrapper */}
          <div style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}>
            <div className="mb-6 p-4 bg-background/50 rounded-2xl w-max border border-border shadow-inner">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold text-text mb-3 tracking-wide">{service.title}</h3>
            <p className="text-muted leading-relaxed text-sm md:text-base mb-6">{service.description}</p>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                const message = encodeURIComponent(`Hi, I'm interested in your ${service.title} service and would like to talk to an expert.`);
                window.open(`https://wa.me/917390999498?text=${message}`, "_blank");
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary hover:text-glow border border-primary/20 hover:border-primary/50 rounded-full text-sm font-medium transition-all duration-300 shadow-[0_0_15px_rgba(0,109,255,0.1)] hover:shadow-[0_0_20px_rgba(0,109,255,0.3)] w-max"
            >
              Talk to Expert
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export const Services = () => {
  return (
    <section id="services" className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-glow/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <motion.h2 
            variants={fadeUpVariant}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-text tracking-tight mb-6 uppercase"
          >
            OUR SERVICES
          </motion.h2>
          
          <motion.p 
            variants={fadeUpVariant}
            className="text-xl md:text-2xl text-primary font-medium tracking-wide"
          >
            We Build Digital Solutions
          </motion.p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <div key={index} className={index === 4 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""}>
               <TiltCard service={service} />
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16">
            <div className="flex items-center gap-3 text-text font-bold tracking-widest text-sm md:text-base">
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs border border-primary/30 shadow-[0_0_10px_rgba(0,109,255,0.3)]">✓</span>
              PROFESSIONAL
            </div>
            <div className="flex items-center gap-3 text-text font-bold tracking-widest text-sm md:text-base">
              <span className="w-6 h-6 rounded-full bg-glow/20 text-glow flex items-center justify-center text-xs border border-glow/30 shadow-[0_0_10px_rgba(70,182,255,0.3)]">💡</span>
              CREATIVE
            </div>
            <div className="flex items-center gap-3 text-text font-bold tracking-widest text-sm md:text-base">
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs border border-primary/30 shadow-[0_0_10px_rgba(0,109,255,0.3)]">⚡</span>
              AI POWERED
            </div>
          </div>

          <div className="mt-12">
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi, I want to work with ClipZilla Studio! I need help with my digital projects.");
                window.open(`https://wa.me/917390999498?text=${message}`, "_blank");
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-primary text-text hover:bg-primary/10 rounded-full font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(0,109,255,0.2)] hover:shadow-[0_0_30px_rgba(0,109,255,0.4)]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
              DM TO WORK WITH US
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
