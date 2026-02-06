import { motion } from "framer-motion";
import { Check, X, Clock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const comparisonData = {
  traditional: {
    label: "Traditional Checkout",
    steps: 7,
    time: "2-3 mins",
    icon: Clock,
    items: [
      { label: "Browse product page", included: true },
      { label: "Add to cart", included: true },
      { label: "Enter shipping details", included: true },
      { label: "Enter card number", included: true },
      { label: "Enter CVV", included: true },
      { label: "OTP verification", included: true },
      { label: "Confirm order", included: true },
    ],
  },
  onecard: {
    label: "OneCard AI Protocol",
    steps: 3,
    time: "30 seconds",
    icon: Zap,
    items: [
      { label: "Tell AI what you want", included: true },
      { label: "Confirm purchase", included: true },
      { label: "Biometric verification", included: true },
      { label: "Manual data entry", included: false },
      { label: "CVV lookup", included: false },
      { label: "Multiple OTPs", included: false },
      { label: "Cart navigation", included: false },
    ],
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ComparisonTable() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="text-center mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">
          The Difference
        </h2>
        <p className="text-muted-foreground">
          See how AI-native payments transform the checkout experience
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Traditional Checkout */}
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-2xl opacity-75"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
              <comparisonData.traditional.icon className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                {comparisonData.traditional.label}
              </h3>
              <p className="text-sm text-muted-foreground">
                {comparisonData.traditional.steps} steps •{" "}
                {comparisonData.traditional.time}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {comparisonData.traditional.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <Check className="w-4 h-4 text-muted-foreground" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* OneCard Protocol */}
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-2xl border border-primary/30 glow-gold"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <comparisonData.onecard.icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-gradient-gold">
                {comparisonData.onecard.label}
              </h3>
              <p className="text-sm text-primary">
                {comparisonData.onecard.steps} steps •{" "}
                {comparisonData.onecard.time}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {comparisonData.onecard.items.map((item, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-3 text-sm",
                  item.included ? "text-foreground" : "text-muted-foreground line-through"
                )}
              >
                {item.included ? (
                  <Check className="w-4 h-4 text-success" />
                ) : (
                  <X className="w-4 h-4 text-muted-foreground" />
                )}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
