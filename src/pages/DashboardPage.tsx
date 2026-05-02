import { PageHeader } from "@/components/PageHeader";
import { MetricCard } from "@/components/MetricCard";
import { ChatPanel } from "@/components/ChatPanel";
import { StatusBadge } from "@/components/StatusBadge";
import { Package, TrendingUp, AlertTriangle, DollarSign, BarChart3 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const demandData = [
  { month: "Jan", actual: 4200, predicted: 4100 },
  { month: "Feb", actual: 3800, predicted: 3900 },
  { month: "Mar", actual: 5100, predicted: 4800 },
  { month: "Apr", actual: 4600, predicted: 4700 },
  { month: "May", actual: 5400, predicted: 5200 },
  { month: "Jun", actual: 0, predicted: 5600 },
];

const stockData = [
  { item: "Raw Materials", level: 78 },
  { item: "Components", level: 45 },
  { item: "Finished", level: 92 },
  { item: "Packaging", level: 61 },
  { item: "Spare Parts", level: 33 },
];

const dashboardHistory = [
  { id: 1, name: "Q1 Demand Overview", date: "2024-03-15", status: "active" as const },
  { id: 2, name: "Stock Level Alert", date: "2024-03-14", status: "warning" as const },
  { id: 3, name: "Cost Analysis", date: "2024-03-13", status: "success" as const },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Dashboard & Predictions" description="Real-time analytics, demand forecasting, and scenario simulation" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Orders" value="12,847" change="+12.5% vs last month" changeType="positive" icon={Package} />
        <MetricCard title="Demand Forecast" value="5,600" change="Next month prediction" changeType="neutral" icon={TrendingUp} />
        <MetricCard title="Stock Alerts" value="3" change="2 critical, 1 warning" changeType="negative" icon={AlertTriangle} />
        <MetricCard title="Cost Savings" value="$247K" change="+8.2% optimization" changeType="positive" icon={DollarSign} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Demand Chart */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Demand Forecast</h3>
            <StatusBadge status="active" label="Live" />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={demandData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 18%)" />
              <XAxis dataKey="month" stroke="hsl(215 12% 50%)" fontSize={12} />
              <YAxis stroke="hsl(215 12% 50%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 14% 18%)", borderRadius: "8px", color: "hsl(210 20% 92%)" }} />
              <Area type="monotone" dataKey="actual" stroke="hsl(185 70% 50%)" fill="hsl(185 70% 50% / 0.1)" strokeWidth={2} />
              <Area type="monotone" dataKey="predicted" stroke="hsl(210 80% 55%)" fill="hsl(210 80% 55% / 0.1)" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Dashboard History */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Dashboard History</h3>
          <div className="space-y-3">
            {dashboardHistory.map(d => (
              <div key={d.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                <div>
                  <p className="text-sm text-foreground font-medium">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.date}</p>
                </div>
                <StatusBadge status={d.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock Levels */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            Stock Levels
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 18%)" />
              <XAxis dataKey="item" stroke="hsl(215 12% 50%)" fontSize={11} />
              <YAxis stroke="hsl(215 12% 50%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 14% 18%)", borderRadius: "8px", color: "hsl(210 20% 92%)" }} />
              <Bar dataKey="level" fill="hsl(185 70% 50%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chat to modify dashboards */}
        <ChatPanel
          title="Dashboard Assistant"
          placeholder="Modify dashboard or run scenario..."
          initialMessages={[
            { role: "assistant", content: "I can help you modify dashboards, run predictions, or simulate scenarios. What would you like to explore?" }
          ]}
        />
      </div>
    </div>
  );
}
