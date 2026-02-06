import { motion } from "framer-motion";
import { Fingerprint, CreditCard, Package, Store, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConfirmationCardProps {
  onConfirm: () => void;
  isProcessing: boolean;
}

export function ConfirmationCard({ onConfirm, isProcessing }: ConfirmationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-card p-5 rounded-2xl max-w-sm mx-auto border border-primary/20"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-gold-light flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground">OneCard</span>
        </div>
        <span className="text-xs text-muted-foreground">Metal Card</span>
      </div>

      {/* Product Info */}
      <div className="space-y-3 mb-5">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
          <div className="text-2xl">🎧</div>
          <div className="flex-1">
            <p className="font-medium text-sm text-foreground">Sony WH-1000XM5</p>
            <p className="text-xs text-muted-foreground">Premium Headphones</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <IndianRupee className="w-4 h-4" />
            <span>₹26,990</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Package className="w-4 h-4" />
            <span>Feb 9, 2026</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground col-span-2">
            <Store className="w-4 h-4" />
            <span>Amazon India</span>
          </div>
        </div>
      </div>

      {/* Saved Card */}
      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-5 rounded bg-gradient-to-r from-gray-700 to-gray-900" />
          <span className="text-sm text-muted-foreground">•••• 4242</span>
        </div>
        <span className="text-xs text-primary font-medium">OneCard Metal</span>
      </div>

      {/* Fingerprint Button */}
      <Button
        onClick={onConfirm}
        disabled={isProcessing}
        className="w-full btn-premium py-6 rounded-xl group relative overflow-hidden"
      >
        <span className="relative z-10 flex items-center justify-center gap-2 text-primary-foreground">
          <div className={isProcessing ? "" : "pulse-gold rounded-full"}>
            <Fingerprint className="w-6 h-6" />
          </div>
          {isProcessing ? "Processing..." : "Confirm with Fingerprint"}
        </span>
      </Button>
    </motion.div>
  );
}
