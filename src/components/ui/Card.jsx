import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const Card = ({
  children,
  variant = "default",
  className,
  ...props
}) => {
  const baseStyles = "rounded-2xl p-6 transition-all duration-300";

  const variants = {
    default: "bg-surface border border-border",
    glass: "glass-card",
    glow: "bg-surface border border-glow/30 shadow-glow-secondary",
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};
