import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { MetricCard } from "@/components/MetricCard";
import { Activity, GitPullRequest, Brain, TrendingUp, Clock } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const evalData = [
  { day: "Mon", score: 72 }, { day: "Tue", score: 75 }, { day: "Wed", score: 71 },
  { day: "Thu", score: 78 }, { day: "Fri", score: 82 }, { day: "Sat", score: 85 }, { day: "Sun", score: 88 },
];

const promptVersions = [
  { id: "v3.2.1", agent: "RAG Agent", change: "Added context window optimization", date: "2h ago", improvement: "+4.2%" },
  { id: "v2.8.0", agent: "Data Science Agent", change: "Updated prediction chain-of-thought", date: "5h ago", improvement: "+2.8%" },
  { id: "v1.5.3", agent: "Client Agent", change: "Improved tone calibration for emails", date: "1d ago", improvement: "+6.1%" },
];

const prHistory = [
  { pr: "#142", title: "feat: optimize RAG retrieval pipeline", status: "merged", date: "3h ago" },
  { pr: "#141", title: "fix: demand forecast edge case handling", status: "merged", date: "8h ago" },
  { pr: "#140", title: "feat: add self-healing prompt for OCR Agent", status: "open", date: "1d ago" },
  { pr: "#139", title: "chore: update evaluation metrics schema", status: "merged", date: "2d ago" },
];

const logs = [
  { time: "14:32:01", level: "INFO", message: "Self-Learning Agent evaluated 24 prompts, 3 improvements found" },
  { time: "14:31:45", level: "INFO", message: "PR #142 auto-merged via CI/CD pipeline" },
  { time: "14:30:12", level: "WARN", message: "OCR Agent accuracy dropped below 90% threshold" },
  { time: "14:28:33", level: "INFO", message: "MCP connection to GitHub API refreshed" },
  { time: "14:25:01", level: "INFO", message: "Prompt v3.2.1 deployed to RAG Agent" },
];

export default function LearningPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Learning & Monitoring" description="Self-learning agent logs, evaluation scores, prompt versions, and CI/CD history" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Avg Eval Score" value="88%" change="+12% this week" changeType="positive" icon={TrendingUp} />
        <MetricCard title="Prompts Improved" value="14" change="Last 7 days" changeType="neutral" icon={Brain} />
        <MetricCard title="PRs Merged" value="8" change="This sprint" changeType="positive" icon={GitPullRequest} />
        <MetricCard title="Uptime" value="99.7%" change="Last 30 days" changeType="positive" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Eval Chart */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Evaluation Scores (7 days)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={evalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 18%)" />
              <XAxis dataKey="day" stroke="hsl(215 12% 50%)" fontSize={12} />
              <YAxis stroke="hsl(215 12% 50%)" fontSize={12} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 14% 18%)", borderRadius: "8px", color: "hsl(210 20% 92%)" }} />
              <Line type="monotone" dataKey="score" stroke="hsl(185 70% 50%)" strokeWidth={2} dot={{ fill: "hsl(185 70% 50%)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Prompt Versions */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Prompt Versions</h3>
          <div className="space-y-2">
            {promptVersions.map(pv => (
              <div key={pv.id} className="p-3 rounded-lg bg-secondary/50 flex items-center gap-3">
                <code className="text-xs text-primary font-mono bg-primary/10 px-2 py-0.5 rounded">{pv.id}</code>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-medium truncate">{pv.agent}</p>
                  <p className="text-xs text-muted-foreground">{pv.change}</p>
                </div>
                <span className="text-xs text-success font-medium">{pv.improvement}</span>
                <span className="text-xs text-muted-foreground">{pv.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Logs */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            System Logs
          </h3>
          <div className="space-y-1 font-mono text-xs">
            {logs.map((log, i) => (
              <div key={i} className="flex gap-3 p-1.5 rounded hover:bg-secondary/50">
                <span className="text-muted-foreground shrink-0">{log.time}</span>
                <span className={log.level === "WARN" ? "text-warning" : "text-muted-foreground"}>{log.level}</span>
                <span className="text-secondary-foreground">{log.message}</span>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub PRs */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <GitPullRequest className="w-4 h-4 text-primary" />
            GitHub PR History
          </h3>
          <div className="space-y-2">
            {prHistory.map(pr => (
              <div key={pr.pr} className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/50">
                <code className="text-xs text-muted-foreground font-mono">{pr.pr}</code>
                <p className="text-sm text-foreground flex-1 truncate">{pr.title}</p>
                <StatusBadge status={pr.status === "merged" ? "success" : "active"} label={pr.status} />
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{pr.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
