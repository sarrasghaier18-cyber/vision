import { PageHeader } from "@/components/PageHeader";
import { ChatPanel } from "@/components/ChatPanel";
import { StatusBadge } from "@/components/StatusBadge";
import { Rss, ExternalLink, Clock } from "lucide-react";

const newsItems = [
  { id: 1, title: "Global Chip Shortage Expected to Ease by Q3 2024", source: "Reuters", time: "2h ago", category: "Supply" },
  { id: 2, title: "New Tariffs on Raw Materials from Asia-Pacific Region", source: "Bloomberg", time: "4h ago", category: "Regulation" },
  { id: 3, title: "AI-Driven Logistics Reduce Costs by 23% in Pilot Programs", source: "MIT Tech Review", time: "6h ago", category: "Technology" },
  { id: 4, title: "Port Congestion in Rotterdam Affects European Supply Chains", source: "FT", time: "8h ago", category: "Logistics" },
  { id: 5, title: "Sustainable Packaging Demand Rises 40% Year-over-Year", source: "Supply Chain Dive", time: "12h ago", category: "Trends" },
];

export default function IntelligencePage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="SCM Intelligence" description="RAG-powered insights from your data sources and real-time news" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* News Feed */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Rss className="w-4 h-4 text-primary" />
              Real-time News Feed
            </h3>
            <StatusBadge status="active" label="Live" />
          </div>
          <div className="space-y-2">
            {newsItems.map(item => (
              <div key={item.id} className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm text-foreground font-medium group-hover:text-primary transition-colors">{item.title}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs text-muted-foreground">{item.source}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{item.time}</span>
                      <StatusBadge status="idle" label={item.category} />
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RAG Chat */}
        <ChatPanel
          title="RAG Intelligence"
          placeholder="Ask about supply chain data..."
          initialMessages={[
            { role: "assistant", content: "I have access to your Neo4j graph database, MongoDB conversations, and web sources. Ask me anything about your supply chain." },
          ]}
        />
      </div>
    </div>
  );
}
