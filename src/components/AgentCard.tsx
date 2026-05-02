import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface AgentCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  status: "active" | "idle" | "warning";
  tasks?: number;
  className?: string;
}

export function AgentCard({ name, description, icon: Icon, status, tasks = 0, className }: AgentCardProps) {
  return (
    <div className={cn("glass-card p-5 space-y-3 hover:border-primary/30 transition-all duration-300 animate-fade-in", className)}>
      <div className="flex items-start justify-between">
        <div className="p-2.5 rounded-xl bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex items-center gap-2">
          <div className={cn("status-dot", {
            "status-active": status === "active",
            "status-idle": status === "idle",
            "status-warning": status === "warning",
          })} />
          <span className="text-xs text-muted-foreground capitalize">{status}</span>
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-foreground text-sm">{name}</h3>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{description}</p>
      </div>
      {tasks > 0 && (
        <div className="text-xs text-primary font-medium">{tasks} tasks running</div>
      )}
    </div>
  );
}
