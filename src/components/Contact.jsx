import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "./ui/Container";
import { fadeUpVariant, staggerContainer } from "../utils/animations";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaSpinner } from "react-icons/fa";
import { Button } from "./ui/Button";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const contactInfo = [
    { icon: <FaEnvelope />, label: "Email", value: "hello@clipzilla.studio" },
    { icon: <FaPhone />, label: "Phone", value: "+1 (555) 123-4567" },
    { icon: <FaMapMarkerAlt />, label: "Location", value: "123 Innovation Drive, Tech District" },
    { icon: <FaClock />, label: "Working Hours", value: "Mon - Fri, 9AM - 6PM EST" }
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", company: "", message: "" });
      
      // Optionally reset success state after some time
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section id="contact" className="relative py-32 bg-background overflow-hidden border-t border-border">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-glow/5 rounded-full blur-[100px] pointer-events-none transform-gpu" />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Left Side: Company Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col space-y-10"
          >
            <div>
              <motion.h2 
                variants={fadeUpVariant}
                className="text-4xl md:text-5xl lg:text-6xl font-black text-text tracking-tight mb-6 uppercase leading-tight"
              >
                Let's Build <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-glow">
                  Something Extraordinary
                </span>
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-xl text-muted leading-relaxed">
                Ready to dominate the digital world? Reach out to us today and let's start crafting your next big success story.
              </motion.p>
            </div>

            <motion.div variants={staggerContainer} className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeUpVariant}
                  className="flex items-start gap-4 p-6 bg-surface/30 backdrop-blur-md rounded-2xl border border-border hover:border-primary/30 transition-colors duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-background/50 border border-border text-primary group-hover:text-glow group-hover:shadow-[0_0_15px_rgba(70,182,255,0.4)] transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-sm text-muted font-medium uppercase tracking-wider mb-1">{info.label}</h4>
                    <p className="text-text font-medium">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full relative"
          >
            <div className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center text-center h-[500px]"
                  >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                      <FaCheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-text mb-4">Message Sent!</h3>
                    <p className="text-muted text-lg">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col space-y-6"
                  >
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-muted ml-1">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        autoComplete="name"
                        className={`w-full bg-background/50 border rounded-xl px-4 py-3 text-text placeholder:text-gray/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                          errors.name ? "border-red-500" : "border-border hover:border-border"
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-muted ml-1">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          autoComplete="email"
                          className={`w-full bg-background/50 border rounded-xl px-4 py-3 text-text placeholder:text-gray/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                            errors.email ? "border-red-500" : "border-border hover:border-border"
                          }`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="company" className="text-sm font-medium text-muted ml-1">Company (Optional)</label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          autoComplete="organization"
                          className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-text placeholder:text-gray/50 hover:border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-muted ml-1">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project..."
                        rows={5}
                        className={`w-full bg-background/50 border rounded-xl px-4 py-3 text-text placeholder:text-gray/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none ${
                          errors.message ? "border-red-500" : "border-border hover:border-border"
                        }`}
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full mt-4" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <FaSpinner className="w-5 h-5 animate-spin" />
                          Sending...
                        </div>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
          
        </div>
      </Container>
    </section>
  );
};
