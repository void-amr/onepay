import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LandingHeroProps {
  onStartDemo: () => void;
}

const stats = [
  {
    icon: Zap,
    value: "63%",
    label: "Faster Checkout",
    description: "AI-native transactions",
  },
  {
    icon: Shield,
    value: "Zero",
    label: "Data Leakage",
    description: "Tokenized credentials",
  },
  {
    icon: Lock,
    value: "RBI",
    label: "Compliant",
    description: "2FA verified",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function LandingHero({ onStartDemo }: LandingHeroProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-primary/10 blur-2xl animate-float" />
      <div className="absolute bottom-40 left-20 w-24 h-24 rounded-full bg-primary/10 blur-2xl animate-float animation-delay-500" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-5xl mx-auto"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Live Demo Available
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-foreground">OneCard</span>
          <br />
          <span className="text-gradient-gold">AI Payment Protocol</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          The future of commerce is conversational.
          <br className="hidden md:block" />
          Buy anything with a single message.
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={itemVariants} className="mb-20">
          <Button
            onClick={onStartDemo}
            size="lg"
            className="btn-premium text-lg px-10 py-7 rounded-full text-primary-foreground group"
          >
            <span className="relative z-10 flex items-center gap-2">
              Try Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="stat-card glass-card p-6 text-center cursor-default"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-gradient-gold mb-1">
                {stat.value}
              </div>
              <div className="text-foreground font-medium mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
