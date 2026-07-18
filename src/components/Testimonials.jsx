import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant } from "../utils/animations";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "James Wilson",
    role: "CEO, TechNova",
    content: "ClipZilla transformed our brand identity completely. The new website and video assets led to a 300% increase in our conversion rates within the first month. Absolutely phenomenal.",
  },
  {
    name: "Samantha Reed",
    role: "Marketing Director, Aura",
    content: "The level of creativity and professionalism is unmatched. Their AI-driven approach saved us weeks of production time while delivering a product that looks like a Hollywood studio made it.",
  },
  {
    name: "David Chen",
    role: "Founder, GrowthStack",
    content: "Working with ClipZilla is a game-changer. Their social media content strategy drove over 5 million views to our latest campaign. They truly understand how to capture attention.",
  },
  {
    name: "Amanda K.",
    role: "Content Creator",
    content: "The thumbnail designs and video editing they provide are top-tier. My CTR doubled overnight and retention is through the roof. Best investment I've made for my channel.",
  },
  {
    name: "Michael Chang",
    role: "VP of Sales, Omni",
    content: "From discovery to launch, the workflow was seamless. The premium glassmorphic UI they built for our SaaS platform has our users raving about the premium feel.",
  }
];

export const Testimonials = () => {
  // Duplicate the array to create a seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

      <Container className="relative z-10 mb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-text tracking-tight mb-6 uppercase">
            CLIENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow">SUCCESS</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted font-medium tracking-wide">
            Don't just take our word for it.
          </p>
        </motion.div>
      </Container>

      {/* Infinite Marquee Container */}
      <div className="relative w-full max-w-[100vw] overflow-hidden flex">
        {/* Gradient Masks for smooth fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
          className="flex w-[200%] md:w-[250%] lg:w-[200%] gap-6 px-3"
          whileHover={{ animationPlayState: "paused" }} // Optional: Pause on hover if supported, though Framer Motion x animation might not pause cleanly this way. Better to just let it flow.
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[320px] md:w-[400px] glass-card rounded-3xl p-8 hover:bg-surface/50 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,109,255,0.15)] transition-all duration-300 group"
            >
              <div className="flex gap-1 mb-6 text-glow">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="w-5 h-5 drop-shadow-[0_0_8px_rgba(70,182,255,0.8)]" />
                ))}
              </div>
              <p className="text-muted leading-relaxed mb-8 text-lg">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/80 to-glow/80 border border-border shadow-inner flex items-center justify-center text-text font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-text font-bold group-hover:text-glow transition-colors">{testimonial.name}</h4>
                  <p className="text-primary text-sm font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
