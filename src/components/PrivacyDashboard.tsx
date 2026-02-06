import { motion } from "framer-motion";
import { Eye, EyeOff, Shield, Lock, CreditCard, Store } from "lucide-react";

const privacyItems = [
  {
    entity: "AI Assistant",
    icon: Eye,
    sees: "Product intent only",
    detail: "Natural language queries, preferences",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    entity: "OneCard",
    icon: Shield,
    sees: "Payment authorization",
    detail: "Tokenized transaction request",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    entity: "Merchants",
    icon: Store,
    sees: "Standard transaction",
    detail: "Order details, shipping address",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    entity: "Card Details Shared",
    icon: CreditCard,
    sees: "ZERO",
    detail: "Everything is tokenized",
    color: "text-success",
    bgColor: "bg-success/10",
    highlight: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export function PrivacyDashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 lg:p-10"
    >
      <motion.div variants={itemVariants} className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-success/10 mb-4">
          <Lock className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">
          Privacy First
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Your financial data never leaves your control. See exactly what each party can access.
        </p>
      </motion.div>

      <div className="max-w-2xl mx-auto space-y-4">
        {privacyItems.map((item) => (
          <motion.div
            key={item.entity}
            variants={itemVariants}
            className={`glass-card p-5 rounded-xl ${
              item.highlight ? "border border-success/30" : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-xl ${item.bgColor} flex items-center justify-center flex-shrink-0`}
              >
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">
                    What {item.entity} Sees
                  </h3>
                  {item.highlight && (
                    <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                      Protected
                    </span>
                  )}
                </div>
                <p className={`text-lg font-bold ${item.color} mb-1`}>
                  {item.sees}
                </p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Zero Data Leakage Banner */}
      <motion.div
        variants={itemVariants}
        className="mt-10 text-center"
      >
        <div className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full border border-success/30">
          <EyeOff className="w-5 h-5 text-success" />
          <span className="font-medium text-foreground">
            Zero raw card data exposed at any layer
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
