import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, Edit, Send, Check, Clock, Bot } from "lucide-react";

const messages = [
  {
    id: 1, from: "supplier@shanghai-elec.com", subject: "Shipment Delay - Order #4521",
    preview: "Due to port congestion, shipment for order #4521 will be delayed by 3 days...",
    time: "10:32 AM", channel: "email" as const, read: false,
    aiSuggestion: "Thank you for the update. We acknowledge the 3-day delay on order #4521. Please provide the revised ETA and updated tracking information. We will adjust our production schedule accordingly."
  },
  {
    id: 2, from: "logistics-team", subject: "Warehouse capacity alert",
    preview: "Warehouse B is at 94% capacity. We need to discuss overflow options...",
    time: "9:15 AM", channel: "slack" as const, read: true,
    aiSuggestion: "Acknowledged. I'll coordinate with Warehouse C for overflow. Let's schedule a call at 2 PM to discuss redistribution options."
  },
  {
    id: 3, from: "procurement@acme.com", subject: "RFQ for Q2 Raw Materials",
    preview: "Please find attached our requirements for Q2 raw materials procurement...",
    time: "Yesterday", channel: "email" as const, read: true,
    aiSuggestion: "Thank you for the RFQ. We will review the requirements and provide our competitive quote within 48 hours. Our Q2 capacity allocation is currently at 72%."
  },
];

export default function CommunicationsPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Client Communications" description="AI-assisted email and Slack messaging with smart response suggestions" />

      <div className="space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className="glass-card p-5 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-secondary shrink-0">
                {msg.channel === "email" ? <Mail className="w-4 h-4 text-primary" /> : <MessageCircle className="w-4 h-4 text-info" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-semibold text-foreground">{msg.subject}</span>
                  {!msg.read && <StatusBadge status="active" label="New" />}
                  <StatusBadge status="idle" label={msg.channel} />
                </div>
                <p className="text-xs text-muted-foreground mb-1">{msg.from} · {msg.time}</p>
                <p className="text-sm text-secondary-foreground mb-3">{msg.preview}</p>

                {/* AI Suggestion */}
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/15">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Bot className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-medium text-primary">AI Suggested Response</span>
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">{msg.aiSuggestion}</p>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="h-7 text-xs"><Check className="w-3 h-3 mr-1" />Approve & Send</Button>
                    <Button size="sm" variant="outline" className="h-7 text-xs"><Edit className="w-3 h-3 mr-1" />Edit</Button>
                  </div>
                </div>
              </div>
              <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1"><Clock className="w-3 h-3" />{msg.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
