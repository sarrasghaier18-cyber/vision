import { PageHeader } from "@/components/PageHeader";
import { AgentCard } from "@/components/AgentCard";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Brain, BarChart3, LayoutDashboard, FileText, MessageSquare,
  Eye, ScanText, Network, GraduationCap, ArrowDown, ArrowRight
} from "lucide-react";

const agents = [
  { name: "RAG Agent", icon: Brain, status: "active" as const, tasks: 3 },
  { name: "Data Science", icon: BarChart3, status: "active" as const, tasks: 2 },
  { name: "Dashboard", icon: LayoutDashboard, status: "active" as const, tasks: 1 },
  { name: "Presentation", icon: FileText, status: "idle" as const },
  { name: "Client", icon: MessageSquare, status: "active" as const, tasks: 5 },
  { name: "SmartVision", icon: Eye, status: "idle" as const },
  { name: "OCR", icon: ScanText, status: "warning" as const, tasks: 1 },
  { name: "Self-Learning", icon: GraduationCap, status: "active" as const, tasks: 2 },
];

const workflows = [
  { id: 1, name: "Demand Forecast Pipeline", agents: ["RAG Agent", "Data Science", "Dashboard"], status: "active" as const, progress: 67 },
  { id: 2, name: "Invoice Processing", agents: ["OCR", "RAG Agent"], status: "active" as const, progress: 45 },
  { id: 3, name: "Client Report Generation", agents: ["Dashboard", "Presentation", "Client"], status: "idle" as const, progress: 100 },
];

export default function OrchestratorPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="System Orchestrator" description="Visual agent graph, workflow execution, and real-time coordination" />

      {/* Orchestrator Hub */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Network className="w-4 h-4 text-primary" />
          Orchestrator Hub
        </h3>
        <div className="flex flex-col items-center gap-4">
          {/* Orchestrator Node */}
          <div className="glow-border rounded-xl p-4 bg-card flex items-center gap-3">
            <Network className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm font-bold text-foreground">Orchestrator Agent</p>
              <p className="text-xs text-muted-foreground">Coordinating 8 agents · 14 active tasks</p>
            </div>
            <StatusBadge status="active" label="Running" />
          </div>
          <ArrowDown className="w-4 h-4 text-primary" />
          {/* Agent Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
            {agents.map(a => (
              <div key={a.name} className="glass-card p-3 flex items-center gap-2">
                <div className={`status-dot ${a.status === "active" ? "status-active" : a.status === "warning" ? "status-warning" : "status-idle"}`} />
                <a.icon className="w-4 h-4 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{a.name}</p>
                  {a.tasks && <p className="text-[10px] text-muted-foreground">{a.tasks} tasks</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Workflows */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Workflow Execution</h3>
        <div className="space-y-4">
          {workflows.map(wf => (
            <div key={wf.id} className="p-4 rounded-lg bg-secondary/50">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{wf.name}</p>
                </div>
                <StatusBadge status={wf.status} label={wf.status === "active" ? "In Progress" : "Completed"} />
              </div>
              {/* Agent flow */}
              <div className="flex items-center gap-2 mb-3">
                {wf.agents.map((agent, i) => (
                  <div key={agent} className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary font-medium">{agent}</span>
                    {i < wf.agents.length - 1 && <ArrowRight className="w-3 h-3 text-muted-foreground" />}
                  </div>
                ))}
              </div>
              {/* Progress bar */}
              <div className="w-full h-1.5 rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${wf.progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{wf.progress}% complete</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
