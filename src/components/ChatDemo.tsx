import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, MessageSquare } from "lucide-react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "./ChatMessage";
import { TransactionMonitor } from "./TransactionMonitor";
import { ConfirmationCard } from "./ConfirmationCard";

interface Message {
  id: string;
  role: "ai" | "user";
  content: React.ReactNode;
  delay: number;
}

interface SecurityStep {
  id: string;
  label: string;
  status: "pending" | "active" | "completed";
}

const scriptedMessages: Message[] = [
  {
    id: "1",
    role: "user",
    content: "Find me the best noise-canceling headphones under ₹30,000",
    delay: 0,
  },
  {
    id: "2",
    role: "ai",
    content: (
      <div>
        <p className="mb-3">I found the <strong>Sony WH-1000XM5</strong> for <span className="text-primary font-semibold">₹26,990</span> on Amazon.</p>
        <ul className="space-y-1 text-muted-foreground text-sm mb-3">
          <li>• 30-hour battery life</li>
          <li>• Industry-leading noise cancellation</li>
          <li>• 4.5★ rating (12,847 reviews)</li>
        </ul>
        <p>Would you like to purchase this?</p>
      </div>
    ),
    delay: 1500,
  },
  {
    id: "3",
    role: "user",
    content: "Yes, buy it",
    delay: 2500,
  },
  {
    id: "4",
    role: "ai",
    content: (
      <div>
        <p className="mb-3">I'll process this through <span className="text-primary font-semibold">OneCard</span>. Please confirm:</p>
        <div className="space-y-2 text-sm">
          <p>🎧 Sony WH-1000XM5</p>
          <p>💰 ₹26,990</p>
          <p>📦 Delivery: Feb 9, 2026</p>
          <p>🏪 Merchant: Amazon India</p>
        </div>
      </div>
    ),
    delay: 2000,
  },
];

const successMessage: Message = {
  id: "success",
  role: "ai",
  content: (
    <div>
      <p className="text-success font-semibold mb-3">✅ Order confirmed!</p>
      <div className="space-y-1 text-sm text-muted-foreground mb-3">
        <p>Order #AMZ-2026-4829</p>
        <p>Arriving Tuesday, Feb 9</p>
        <p>Tracking link sent to your phone</p>
      </div>
      <p className="text-sm">Your OneCard statement will show:<br/><span className="font-medium text-foreground">Amazon.in - ₹26,990</span></p>
    </div>
  ),
  delay: 0,
};

const securityStepsData: SecurityStep[] = [
  { id: "token", label: "Tokenizing credentials...", status: "pending" },
  { id: "bio", label: "Biometric verified...", status: "pending" },
  { id: "rbi", label: "RBI 2FA completed...", status: "pending" },
  { id: "process", label: "Processing payment...", status: "pending" },
];

export function ChatDemo() {
  const [demoState, setDemoState] = useState<"idle" | "running" | "confirmation" | "processing" | "complete">("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [securityStatus, setSecurityStatus] = useState<"idle" | "active" | "verified">("idle");
  const [complianceStatus, setComplianceStatus] = useState<"idle" | "active" | "verified">("idle");
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "active" | "verified">("idle");
  const [securitySteps, setSecuritySteps] = useState<SecurityStep[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, demoState]);

  const runDemo = async () => {
    setDemoState("running");
    setMessages([]);
    setSecurityStatus("idle");
    setComplianceStatus("idle");
    setPaymentStatus("idle");
    setSecuritySteps([]);

    for (let i = 0; i < scriptedMessages.length; i++) {
      const msg = scriptedMessages[i];
      
      if (msg.role === "ai") {
        setIsTyping(true);
        await new Promise((r) => setTimeout(r, 1000));
        setIsTyping(false);
      }
      
      await new Promise((r) => setTimeout(r, msg.delay));
      setMessages((prev) => [...prev, msg]);
      
      // Activate monitors during conversation
      if (i === 1) setSecurityStatus("active");
      if (i === 2) setSecurityStatus("verified");
      if (i === 3) {
        setComplianceStatus("active");
        await new Promise((r) => setTimeout(r, 500));
        setPaymentStatus("active");
      }
    }

    // Show confirmation card
    await new Promise((r) => setTimeout(r, 1000));
    setDemoState("confirmation");
  };

  const handleConfirmPayment = async () => {
    setIsProcessing(true);
    setDemoState("processing");
    setSecuritySteps([...securityStepsData]);

    // Animate through security steps
    for (let i = 0; i < securityStepsData.length; i++) {
      setSecuritySteps((prev) =>
        prev.map((step, idx) => ({
          ...step,
          status: idx === i ? "active" : idx < i ? "completed" : "pending",
        }))
      );
      await new Promise((r) => setTimeout(r, 1000));
      setSecuritySteps((prev) =>
        prev.map((step, idx) => ({
          ...step,
          status: idx <= i ? "completed" : step.status,
        }))
      );
    }

    // All verified
    setComplianceStatus("verified");
    setPaymentStatus("verified");

    // Show success message
    await new Promise((r) => setTimeout(r, 500));
    setMessages((prev) => [...prev, successMessage]);
    setDemoState("complete");
    setIsProcessing(false);

    // Confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#FFD700", "#FFFFFF"],
    });
  };

  const resetDemo = () => {
    setDemoState("idle");
    setMessages([]);
    setIsTyping(false);
    setSecurityStatus("idle");
    setComplianceStatus("idle");
    setPaymentStatus("idle");
    setSecuritySteps([]);
    setIsProcessing(false);
  };

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-background">
      {/* Left Panel - Chat */}
      <div className="flex-1 flex flex-col border-r border-border">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-chat-ai-bg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-chat-ai" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Claude AI Assistant</h2>
              <p className="text-xs text-muted-foreground">OneCard Plugin Enabled</p>
            </div>
          </div>
          <AnimatePresence mode="wait">
            {demoState === "idle" ? (
              <motion.div
                key="start"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button onClick={runDemo} className="btn-premium gap-2 text-primary-foreground">
                  <Play className="w-4 h-4" />
                  Start Demo
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="reset"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button onClick={resetDemo} variant="outline" className="gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Chat Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
        >
          {demoState === "idle" && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  Click "Start Demo" to see AI-native payments in action
                </p>
              </div>
            </div>
          )}

          <AnimatePresence>
            {messages.map((msg) => (
              <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
            ))}
          </AnimatePresence>

          {isTyping && <ChatMessage role="ai" content="" isTyping />}

          {/* Confirmation Card */}
          <AnimatePresence>
            {(demoState === "confirmation" || demoState === "processing") && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="py-4"
              >
                <ConfirmationCard
                  onConfirm={handleConfirmPayment}
                  isProcessing={isProcessing}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Chat Input (Disabled) */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 cursor-not-allowed">
            <input
              type="text"
              placeholder="Demo mode - messages are scripted"
              disabled
              className="flex-1 bg-transparent outline-none text-muted-foreground placeholder:text-muted-foreground/50 cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* Right Panel - Transaction Monitor */}
      <div className="w-full lg:w-96 bg-card/50 overflow-y-auto">
        <TransactionMonitor
          securityStatus={securityStatus}
          complianceStatus={complianceStatus}
          paymentStatus={paymentStatus}
          securitySteps={securitySteps}
        />
      </div>
    </div>
  );
}
