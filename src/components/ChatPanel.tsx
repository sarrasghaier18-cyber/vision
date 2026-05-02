import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatPanelProps {
  title?: string;
  placeholder?: string;
  initialMessages?: Message[];
  className?: string;
}

export function ChatPanel({ title = "AI Assistant", placeholder = "Ask a question...", initialMessages = [], className }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [
      ...prev,
      { role: "user", content: input },
      { role: "assistant", content: "Processing your request... This is a simulated AI response for the Supply Chain Management platform." }
    ]);
    setInput("");
  };

  return (
    <div className={cn("glass-card flex flex-col h-full", className)}>
      <div className="px-4 py-3 border-b border-border/50">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Bot className="w-4 h-4 text-primary" />
          {title}
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[400px]">
        {messages.length === 0 && (
          <p className="text-muted-foreground text-sm text-center mt-8">Start a conversation...</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2 animate-fade-in", msg.role === "user" ? "justify-end" : "justify-start")}>
            {msg.role === "assistant" && <Bot className="w-5 h-5 text-primary mt-1 shrink-0" />}
            <div className={cn("rounded-lg px-3 py-2 text-sm max-w-[80%]", msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>
              {msg.content}
            </div>
            {msg.role === "user" && <User className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />}
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-border/50 flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder={placeholder}
          className="flex-1 bg-secondary rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary/50"
        />
        <Button size="icon" onClick={handleSend} className="shrink-0">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
