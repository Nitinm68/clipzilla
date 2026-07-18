import { motion } from "framer-motion";
import { cn } from "../../utils/cn";
import { MagneticButton } from "./MagneticButton";

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-glow focus:ring-offset-2 focus:ring-offset-background";
  
  const variants = {
    primary:
      "bg-primary text-text shadow-glow-primary hover:bg-secondary",
    secondary:
      "bg-surface text-text border border-border hover:border-glow hover:text-glow hover:shadow-glow-secondary",
    outline:
      "bg-transparent text-primary border border-primary hover:bg-primary/10",
    ghost:
      "bg-transparent text-muted hover:text-text hover:bg-surface/50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <MagneticButton>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </motion.button>
    </MagneticButton>
  );
};
