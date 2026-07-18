import { motion } from "framer-motion";
import CountUpModule from "react-countup";
const CountUp = CountUpModule.default || CountUpModule;
import { Container } from "./ui/Container";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { Briefcase, Users, Eye, Lightbulb, PenTool, Rocket, Heart } from "lucide-react";

const stats = [
  { label: "Projects", value: 100, suffix: "+", icon: <Briefcase className="w-6 h-6 text-primary" /> },
  { label: "Happy Clients", value: 50, suffix: "+", icon: <Users className="w-6 h-6 text-glow" /> },
  { label: "Views Generated", value: 20, suffix: "M+", icon: <Eye className="w-6 h-6 text-secondary" /> },
];

const values = [
  { title: "Learn", icon: <Lightbulb className="w-6 h-6 text-primary" /> },
  { title: "Create", icon: <PenTool className="w-6 h-6 text-glow" /> },
  { title: "Grow", icon: <Rocket className="w-6 h-6 text-secondary" /> },
  { title: "Together", icon: <Heart className="w-6 h-6 text-text" /> },
];

export const About = () => {
  return (
    <section id="about" className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-glow/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <motion.h2 
              variants={fadeUpVariant}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-text tracking-tight mb-6 uppercase"
            >
              ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow">CLIPZILLA</span>
            </motion.h2>
            <motion.p 
              variants={fadeUpVariant}
              className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto"
            >
              Every big company started with one idea. We're building a team of creators and a suite of digital solutions to dominate the digital world.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mission Card */}
            <motion.div 
              variants={fadeUpVariant}
              whileHover={{ y: -5 }}
              className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden group border-primary/20 hover:border-primary/50 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/20 rounded-xl">
                  <Rocket className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-text uppercase tracking-wider">Our Mission</h3>
              </div>
              <h4 className="text-xl font-semibold text-glow mb-4">Building the Future with AI</h4>
              <p className="text-lg text-muted leading-relaxed relative z-10">
                To create a community where passionate creators can learn, collaborate, build real digital projects, and grow together.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              variants={fadeUpVariant}
              whileHover={{ y: -5 }}
              className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden group border-glow/20 hover:border-glow/50 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-bl from-glow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-glow/20 rounded-xl">
                  <Eye className="w-8 h-8 text-glow" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-text uppercase tracking-wider">Our Vision</h3>
              </div>
              <h4 className="text-xl font-semibold text-primary mb-4">Dominate the Digital World</h4>
              <p className="text-lg text-muted leading-relaxed relative z-10">
                To empower the next generation of digital creators and businesses to scale exponentially through cutting-edge AI technology, creative excellence, and unwavering consistency.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center group hover:border-primary/50 hover:shadow-glow-primary transition-all duration-300"
            >
              <div className="p-4 bg-surface/50 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-border">
                {stat.icon}
              </div>
              <div className="text-5xl font-bold text-text mb-2 tracking-tight">
                <CountUp 
                  end={stat.value} 
                  duration={2.5} 
                  enableScrollSpy 
                  scrollSpyOnce 
                />
                <span className="text-glow">{stat.suffix}</span>
              </div>
              <div className="text-sm font-medium text-muted uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Values */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h3 
            variants={fadeUpVariant}
            className="text-2xl font-bold text-center text-text mb-10"
          >
            OUR CORE VALUES
          </motion.h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                whileHover={{ scale: 1.05 }}
                className="bg-surface/30 backdrop-blur-md border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-surface/50 hover:border-glow/30 hover:shadow-glow-secondary transition-all duration-300 cursor-default group"
              >
                <div className="mb-4 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                  {value.icon}
                </div>
                <h4 className="text-lg font-bold text-text group-hover:text-glow transition-colors duration-300">
                  {value.title}
                </h4>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUpVariant}
            className="mt-16 text-center"
          >
            <p className="text-xs md:text-sm font-medium text-muted tracking-widest uppercase flex items-center justify-center gap-2 md:gap-4 flex-wrap">
              <span>Innovation</span>
              <span className="text-primary">•</span>
              <span>Teamwork</span>
              <span className="text-primary">•</span>
              <span>Creativity</span>
              <span className="text-primary">•</span>
              <span>Consistency</span>
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
