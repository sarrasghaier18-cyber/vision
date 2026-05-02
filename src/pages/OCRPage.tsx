import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { UploadZone } from "@/components/UploadZone";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Check, X, Table, FileText } from "lucide-react";

const mockExtracted = {
  text: "Invoice #INV-2024-0847\nDate: March 15, 2024\nVendor: Shanghai Electronics Co.\nItems: 500x MCU-ARM-32F, 200x Capacitor-10uF\nTotal: $42,350.00\nShipping: DHL Express - Tracking #1234567890",
  structured: [
    { field: "Invoice Number", value: "INV-2024-0847", confidence: 98 },
    { field: "Date", value: "2024-03-15", confidence: 99 },
    { field: "Vendor", value: "Shanghai Electronics Co.", confidence: 95 },
    { field: "Item 1", value: "500x MCU-ARM-32F", confidence: 92 },
    { field: "Item 2", value: "200x Capacitor-10uF", confidence: 94 },
    { field: "Total", value: "$42,350.00", confidence: 99 },
    { field: "Carrier", value: "DHL Express", confidence: 97 },
  ],
};

export default function OCRPage() {
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="OCR Data Extraction" description="Upload images to extract and validate supply chain data" />

      <UploadZone title="Upload Document / Invoice" accept="image/*,.pdf" onFileSelect={() => setUploaded(true)} />

      {uploaded && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {/* Raw Text */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Extracted Text
            </h3>
            <pre className="text-xs text-secondary-foreground bg-secondary rounded-lg p-4 font-mono whitespace-pre-wrap">{mockExtracted.text}</pre>
          </div>

          {/* Structured Data */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Table className="w-4 h-4 text-primary" />
                Structured Data
              </h3>
              <StatusBadge status="warning" label="Needs Validation" />
            </div>
            <div className="space-y-2">
              {mockExtracted.structured.map((row, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/50 text-sm">
                  <span className="text-muted-foreground w-32 shrink-0 text-xs">{row.field}</span>
                  <span className="text-foreground flex-1 font-medium text-xs">{row.value}</span>
                  <span className="text-xs text-muted-foreground">{row.confidence}%</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <Button size="sm" className="flex-1"><Check className="w-3 h-3 mr-1" /> Validate & Save</Button>
              <Button size="sm" variant="outline"><X className="w-3 h-3 mr-1" /> Reject</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
