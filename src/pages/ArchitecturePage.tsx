import { PageHeader } from "@/components/PageHeader";
import { AgentCard } from "@/components/AgentCard";
import {
  Brain, BarChart3, LayoutDashboard, FileText, MessageSquare,
  Eye, ScanText, Network, GraduationCap, Database, GitBranch, ArrowRight
} from "lucide-react";

const agents = [
  { name: "RAG Agent", desc: "Answers questions from Neo4j, MongoDB & web sources", icon: Brain, status: "active" as const, tasks: 3 },
  { name: "Data Science Agent", desc: "Stock & demand predictions with ML models", icon: BarChart3, status: "active" as const, tasks: 2 },
  { name: "Dashboard Agent", desc: "Generates charts, KPIs and visual analytics", icon: LayoutDashboard, status: "active" as const, tasks: 1 },
  { name: "Presentation Agent", desc: "Creates PDF reports and presentations", icon: FileText, status: "idle" as const },
  { name: "Client Agent", desc: "Handles email & Slack communication", icon: MessageSquare, status: "active" as const, tasks: 5 },
  { name: "SmartVision Agent", desc: "Analyzes screenshots and solves problems", icon: Eye, status: "idle" as const },
  { name: "OCR Agent", desc: "Extracts SCM data from images, stores in DB", icon: ScanText, status: "warning" as const, tasks: 1 },
  { name: "Orchestrator Agent", desc: "Coordinates all agents and workflows", icon: Network, status: "active" as const, tasks: 8 },
  { name: "Self-Learning Agent", desc: "Evaluates logs, improves prompts via MCP + CI/CD", icon: GraduationCap, status: "active" as const, tasks: 2 },
];

const connections = [
  { label: "MCP", desc: "GitHub, APIs, Search tools", color: "text-primary" },
  { label: "A2A", desc: "Agent-to-Agent protocol", color: "text-info" },
  { label: "Neo4j", desc: "Structured graph data", color: "text-success" },
  { label: "MongoDB", desc: "Conversations & logs", color: "text-warning" },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-8 max-w-7xl">
      <PageHeader title="System Architecture" description="Multi-agent AI platform for Supply Chain Management" />

      {/* Flow Overview */}
      <div className="glass-card p-6">
        <h2 className="text-sm font-semibold text-foreground mb-4">System Flow</h2>
        <div className="flex items-center gap-3 flex-wrap">
          {["User Request", "Orchestrator", "Agent Selection", "Data Processing", "Response"].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium">
                {step}
              </div>
              {i < 4 && <ArrowRight className="w-4 h-4 text-muted-foreground" />}
            </div>
          ))}
        </div>
      </div>

      {/* Connections */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {connections.map(c => (
          <div key={c.label} className="glass-card p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              {c.label === "Neo4j" || c.label === "MongoDB" ? (
                <Database className={`w-4 h-4 ${c.color}`} />
              ) : (
                <GitBranch className={`w-4 h-4 ${c.color}`} />
              )}
              <span className={`text-sm font-bold ${c.color}`}>{c.label}</span>
            </div>
            <p className="text-xs text-muted-foreground">{c.desc}</p>
          </div>
        ))}
      </div>

      {/* Agent Grid */}
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-4">Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map(a => (
            <AgentCard key={a.name} name={a.name} description={a.desc} icon={a.icon} status={a.status} tasks={a.tasks} />
          ))}
        </div>
      </div>
    </div>
  );
}
