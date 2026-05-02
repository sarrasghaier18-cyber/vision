import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { UploadZone } from "@/components/UploadZone";
import { ChatPanel } from "@/components/ChatPanel";
import { StatusBadge } from "@/components/StatusBadge";
import { AlertTriangle, CheckCircle, Lightbulb } from "lucide-react";

const mockAnalysis = {
  issue: "ERP System Error: Database connection timeout on inventory sync module",
  severity: "warning" as const,
  solutions: [
    "Restart the inventory sync service and check database connection pool settings",
    "Verify network connectivity between app server and database cluster",
    "Check for long-running queries blocking the connection pool",
  ],
};

export default function SmartVisionPage() {
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="SmartVision Support" description="Upload screenshots for AI-powered issue detection and resolution" />

      <UploadZone title="Upload Screenshot" accept="image/*" onFileSelect={() => setUploaded(true)} />

      {uploaded && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          <div className="space-y-4">
            {/* Detected Issue */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                Detected Issue
              </h3>
              <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                <p className="text-sm text-foreground">{mockAnalysis.issue}</p>
                <div className="mt-2">
                  <StatusBadge status={mockAnalysis.severity} label="Medium Severity" />
                </div>
              </div>
            </div>

            {/* Solutions */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-primary" />
                Recommended Solutions
              </h3>
              <div className="space-y-2">
                {mockAnalysis.solutions.map((sol, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
                    <p className="text-sm text-secondary-foreground">{sol}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ChatPanel
            title="SmartVision Follow-up"
            placeholder="Ask about the detected issue..."
            initialMessages={[
              { role: "assistant", content: "I've analyzed the screenshot. The issue appears to be a database connection timeout. Would you like me to explain the solutions in more detail?" }
            ]}
          />
        </div>
      )}
    </div>
  );
}
