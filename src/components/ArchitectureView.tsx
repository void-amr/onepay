import { motion } from "framer-motion";
import { Bot, CreditCard, Server, ShoppingCart, ArrowDown, Shield } from "lucide-react";

const layers = [
  {
    id: "ai",
    label: "AI Model Layer",
    description: "ChatGPT / Claude",
    icon: Bot,
    color: "from-purple-500 to-purple-700",
  },
  {
    id: "onecard",
    label: "OneCard Plugin Layer",
    description: "Payment Protocol",
    icon: CreditCard,
    color: "from-primary to-gold-light",
  },
  {
    id: "gateway",
    label: "Payment Gateway",
    description: "Razorpay / Stripe",
    icon: Server,
    color: "from-blue-500 to-blue-700",
  },
  {
    id: "merchant",
    label: "Merchant APIs",
    description: "Amazon / Flipkart",
    icon: ShoppingCart,
    color: "from-green-500 to-green-700",
  },
];

const badges = [
  { label: "PCI-DSS Compliant", icon: Shield },
  { label: "256-bit Encryption", icon: Shield },
  { label: "RBI Approved", icon: Shield },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ArchitectureView() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Title */}
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-3">
            System Architecture
          </h2>
          <p className="text-muted-foreground">
            End-to-end transaction flow with enterprise-grade security
          </p>
        </motion.div>

        {/* Architecture Layers */}
        <div className="space-y-4">
          {layers.map((layer, index) => (
            <motion.div key={layer.id} variants={itemVariants}>
              <div className="arch-layer rounded-xl p-5 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center shadow-lg`}
                  >
                    <layer.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">
                      {layer.label}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {layer.description}
                    </p>
                  </div>
                  <div className="hidden md:block w-24 text-right">
                    <span className="text-xs text-muted-foreground font-mono">
                      Layer {index + 1}
                    </span>
                  </div>
                </div>
              </div>

              {/* Arrow between layers */}
              {index < layers.length - 1 && (
                <div className="flex justify-center py-2">
                  <motion.div
                    animate={{
                      y: [0, 5, 0],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    <ArrowDown className="w-5 h-5 text-primary" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Security Badges */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 pt-8"
        >
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="glass-card px-4 py-2 rounded-full flex items-center gap-2"
            >
              <badge.icon className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-foreground">
                {badge.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
