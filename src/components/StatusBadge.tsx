import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "active" | "idle" | "warning" | "error" | "success";
  label?: string;
}

const styles = {
  active: "bg-primary/15 text-primary border-primary/30",
  idle: "bg-muted text-muted-foreground border-border",
  warning: "bg-warning/15 text-warning border-warning/30",
  error: "bg-destructive/15 text-destructive border-destructive/30",
  success: "bg-success/15 text-success border-success/30",
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border", styles[status])}>
      <span className={cn("w-1.5 h-1.5 rounded-full", {
        "bg-primary": status === "active",
        "bg-muted-foreground": status === "idle",
        "bg-warning": status === "warning",
        "bg-destructive": status === "error",
        "bg-success": status === "success",
      })} />
      {label || status}
    </span>
  );
}
