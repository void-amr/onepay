import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "ai" | "user";
  content: React.ReactNode;
  isTyping?: boolean;
}

export function ChatMessage({ role, content, isTyping }: ChatMessageProps) {
  const isAI = role === "ai";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "flex gap-3 max-w-[85%]",
        isAI ? "self-start" : "self-end flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
          isAI ? "bg-chat-ai-bg" : "bg-chat-user-bg"
        )}
      >
        {isAI ? (
          <Bot className="w-4 h-4 text-chat-ai" />
        ) : (
          <User className="w-4 h-4 text-chat-user" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={cn(isAI ? "chat-bubble-ai" : "chat-bubble-user")}>
        {isTyping ? (
          <div className="flex items-center gap-1 py-1">
            <span className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        ) : (
          <div className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
            {content}
          </div>
        )}
      </div>
    </motion.div>
  );
}
