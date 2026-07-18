import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { FaTwitter, FaLinkedin, FaDribbble } from "react-icons/fa";

const team = [
  {
    name: "Alex Mercer",
    role: "Lead Creative Director",
    bio: "Visionary designer with a decade of experience shaping premium digital brands.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Sarah Chen",
    role: "Head of Video Production",
    bio: "Master of cinematic storytelling and highly engaging viral short-form content.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Marcus Reid",
    role: "Lead Web Engineer",
    bio: "Architecting lightning-fast, highly converting and scalable web experiences.",
    image: "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    name: "Elena Rostova",
    role: "AI Strategy Lead",
    bio: "Pioneering the intersection of artificial intelligence and creative marketing.",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export const Team = () => {
  return (
    <section id="team" className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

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
            MEET THE EXPERTS
          </motion.h2>
          <motion.p 
            variants={fadeUpVariant}
            className="text-xl md:text-2xl text-muted font-medium tracking-wide max-w-2xl mx-auto"
          >
            The visionaries behind ClipZilla Studio
          </motion.p>
        </motion.div>

        {/* 
          Mobile: Horizontal Scroll Snap Carousel 
          Desktop: 4-Column Grid 
        */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 md:pb-0 snap-x snap-mandatory no-scrollbar"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={fadeUpVariant}
              whileHover={{ y: -10 }}
              className="flex-shrink-0 w-[85vw] sm:w-[320px] md:w-auto snap-center bg-surface/30 backdrop-blur-md border border-border rounded-3xl p-6 group hover:bg-surface/50 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,109,255,0.2)] transition-all duration-300"
            >
              {/* Profile Image */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Subtle gradient overlay to blend with dark theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)] pointer-events-none" />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-text mb-1 group-hover:text-glow transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-primary font-medium text-sm uppercase tracking-wider mb-4">
                  {member.role}
                </p>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                {/* Social Icons */}
                <div className="flex items-center justify-center gap-4">
                  <a href="#" aria-label="Twitter" className="p-2 bg-background/50 rounded-full text-muted hover:text-text hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(0,109,255,0.5)] transition-all duration-300">
                    <FaTwitter className="w-5 h-5" />
                  </a>
                  <a href="#" aria-label="LinkedIn" className="p-3 bg-background/50 rounded-full text-muted hover:text-text hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(0,109,255,0.5)] transition-all duration-300">
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                  <a href="#" aria-label="Dribbble" className="p-3 bg-background/50 rounded-full text-muted hover:text-text hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(0,109,255,0.5)] transition-all duration-300">
                    <FaDribbble className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
