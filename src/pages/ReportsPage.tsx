import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { FileText, Download, Eye, Plus } from "lucide-react";

const kpis = [
  { label: "Order Fulfillment Rate", checked: true },
  { label: "Inventory Turnover", checked: true },
  { label: "Supplier Lead Time", checked: false },
  { label: "Cost per Unit", checked: true },
  { label: "Demand Accuracy", checked: false },
  { label: "Warehouse Utilization", checked: true },
];

const reports = [
  { id: 1, name: "Q1 2024 Supply Chain Report", date: "2024-03-15", pages: 24, status: "success" as const },
  { id: 2, name: "Monthly Demand Forecast", date: "2024-03-01", pages: 12, status: "success" as const },
  { id: 3, name: "Supplier Performance Review", date: "2024-02-28", pages: 18, status: "active" as const },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Reports"
        description="Generate, preview and download AI-crafted PDF reports"
        actions={<Button size="sm"><Plus className="w-3 h-3 mr-1" />Generate Report</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KPI Selection */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Select KPIs</h3>
          <div className="space-y-2">
            {kpis.map(kpi => (
              <label key={kpi.label} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer">
                <input type="checkbox" defaultChecked={kpi.checked} className="rounded border-border accent-primary" style={{ accentColor: 'hsl(185 70% 50%)' }} />
                <span className="text-sm text-secondary-foreground">{kpi.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Report Preview */}
        <div className="lg:col-span-2 glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">PDF Preview</h3>
          <div className="bg-secondary rounded-xl p-8 min-h-[300px] flex flex-col items-center justify-center border border-border/30">
            <FileText className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground">Select a report to preview or generate a new one</p>
          </div>
        </div>
      </div>

      {/* Report History */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Report History</h3>
        <div className="space-y-2">
          {reports.map(r => (
            <div key={r.id} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
              <FileText className="w-5 h-5 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.date} · {r.pages} pages</p>
              </div>
              <StatusBadge status={r.status} label={r.status === "active" ? "Generating" : "Ready"} />
              <div className="flex gap-1">
                <Button size="icon" variant="ghost" className="h-8 w-8"><Eye className="w-3.5 h-3.5" /></Button>
                <Button size="icon" variant="ghost" className="h-8 w-8"><Download className="w-3.5 h-3.5" /></Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
