import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, CreditCard, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SecurityStep {
  id: string;
  label: string;
  status: "pending" | "active" | "completed";
}

interface TransactionMonitorProps {
  securityStatus: "idle" | "active" | "verified";
  complianceStatus: "idle" | "active" | "verified";
  paymentStatus: "idle" | "active" | "verified";
  securitySteps: SecurityStep[];
}

const StatusIcon = ({ status }: { status: "idle" | "active" | "verified" | "pending" | "completed" }) => {
  if (status === "active") {
    return <Loader2 className="w-4 h-4 animate-spin text-primary" />;
  }
  if (status === "verified" || status === "completed") {
    return <Check className="w-4 h-4 text-success" />;
  }
  return <div className="w-4 h-4 rounded-full bg-muted" />;
};

export function TransactionMonitor({
  securityStatus,
  complianceStatus,
  paymentStatus,
  securitySteps,
}: TransactionMonitorProps) {
  const statusCards = [
    {
      id: "security",
      icon: Shield,
      label: "Security Layer",
      sublabel: "Encryption Status",
      status: securityStatus,
    },
    {
      id: "compliance",
      icon: Lock,
      label: "Compliance Check",
      sublabel: "RBI 2FA Status",
      status: complianceStatus,
    },
    {
      id: "payment",
      icon: CreditCard,
      label: "Payment Gateway",
      sublabel: "Razorpay Connection",
      status: paymentStatus,
    },
  ];

  return (
    <div className="h-full flex flex-col p-4 lg:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        Transaction Monitor
      </h3>

      <div className="space-y-4 mb-8">
        {statusCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "glass-card p-4 transition-all duration-500",
              card.status === "active" && "status-active",
              card.status === "verified" && "status-success"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                    card.status === "idle" && "bg-muted",
                    card.status === "active" && "bg-primary/20",
                    card.status === "verified" && "bg-success/20"
                  )}
                >
                  <card.icon
                    className={cn(
                      "w-5 h-5 transition-colors",
                      card.status === "idle" && "text-muted-foreground",
                      card.status === "active" && "text-primary",
                      card.status === "verified" && "text-success"
                    )}
                  />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">
                    {card.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{card.sublabel}</p>
                </div>
              </div>
              <StatusIcon status={card.status} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Security Steps */}
      <AnimatePresence>
        {securitySteps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1"
          >
            <h4 className="text-sm font-medium text-muted-foreground mb-4">
              Security Verification
            </h4>
            <div className="space-y-3">
              {securitySteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg transition-all",
                    step.status === "pending" && "bg-muted/30",
                    step.status === "active" && "bg-primary/10 border border-primary/30",
                    step.status === "completed" && "bg-success/10 border border-success/30"
                  )}
                >
                  <StatusIcon status={step.status} />
                  <span
                    className={cn(
                      "text-sm",
                      step.status === "pending" && "text-muted-foreground",
                      step.status === "active" && "text-primary",
                      step.status === "completed" && "text-success"
                    )}
                  >
                    {step.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
