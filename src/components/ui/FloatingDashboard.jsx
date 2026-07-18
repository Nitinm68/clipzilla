import { motion } from "framer-motion";
import { Users, TrendingUp, Briefcase, Activity } from "lucide-react";
import CountUpModule from "react-countup";
const CountUp = CountUpModule.default || CountUpModule;
import { cn } from "../../utils/cn";

export const FloatingDashboard = () => {
  return (
    <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-[600px]">
      {/* Background glow behind dashboard */}
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

      {/* Main Dashboard Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-surface/40 backdrop-blur-md border border-border shadow-2xl rounded-3xl p-6 z-20"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-text font-bold text-lg">Performance Overview</h3>
            <p className="text-muted text-sm">Live metrics</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-glow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-glow"></span>
            </span>
            <span className="text-xs font-medium text-glow uppercase tracking-wider">Active</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <StatCard
            icon={<Briefcase className="w-5 h-5 text-primary" />}
            label="Projects"
            value={500}
            suffix="+"
            delay={0.4}
          />
          <StatCard
            icon={<Users className="w-5 h-5 text-glow" />}
            label="Clients"
            value={120}
            suffix="+"
            delay={0.5}
          />
          <StatCard
            icon={<TrendingUp className="w-5 h-5 text-secondary" />}
            label="Growth"
            value={300}
            suffix="%"
            delay={0.6}
          />
          <StatCard
            icon={<Activity className="w-5 h-5 text-text" />}
            label="Engagement"
            value={98}
            suffix="%"
            delay={0.7}
          />
        </div>

        {/* Floating Mini Chart Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute -bottom-10 right-0 sm:-right-8 md:-right-16 bg-surface/60 backdrop-blur-md border border-border shadow-glow-primary rounded-2xl p-4 flex items-center gap-4 z-30"
          style={{ y: useFloating(0, 15, 3) }}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-glow flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-text" />
          </div>
          <div>
            <p className="text-xs text-muted font-medium uppercase tracking-wider">Revenue</p>
            <p className="text-text font-bold text-xl">+$24.5k</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div 
        className="absolute top-10 left-10 md:-left-10 w-24 h-24 bg-gradient-to-br from-primary/30 to-glow/30 rounded-full blur-xl z-10"
        style={{ y: useFloating(0, -20, 4) }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 md:left-0 w-32 h-32 border border-border rounded-full z-10"
        style={{ y: useFloating(0, 25, 5), x: useFloating(0, 15, 6) }}
      />
    </div>
  );
};

function StatCard({ icon, label, value, suffix, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-background/50 border border-border rounded-2xl p-4 flex flex-col gap-2 hover:border-glow/50 transition-colors cursor-default"
    >
      <div className="p-2 bg-surface rounded-lg w-max">{icon}</div>
      <div>
        <div className="text-2xl font-bold text-text">
          <CountUp end={value} duration={2.5} delay={delay} />
          <span className="text-glow">{suffix}</span>
        </div>
        <div className="text-xs text-muted font-medium uppercase tracking-wider mt-1">{label}</div>
      </div>
    </motion.div>
  );
}

// Custom hook to create a smooth floating animation using framer-motion useTime and useTransform
// Alternatively, we can use useAnimationFrame or just a looping animation variant.
// Let's implement a simple looping animation hook instead.

import { useAnimationFrame, useMotionValue } from "framer-motion";

function useFloating(start, distance, speedFactor) {
  const val = useMotionValue(start);
  useAnimationFrame((t) => {
    val.set(start + Math.sin(t / (1000 * speedFactor)) * distance);
  });
  return val;
}
