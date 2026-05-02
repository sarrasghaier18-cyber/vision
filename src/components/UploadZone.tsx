import { useState, useCallback } from "react";
import { Upload, FileImage, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  title?: string;
  accept?: string;
  onFileSelect?: (file: File) => void;
  className?: string;
}

export function UploadZone({ title = "Upload File", accept = "image/*", onFileSelect, className }: UploadZoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = useCallback((f: File) => {
    setFile(f);
    onFileSelect?.(f);
  }, [onFileSelect]);

  return (
    <div className={cn("glass-card p-5", className)}>
      <h3 className="text-sm font-semibold text-foreground mb-3">{title}</h3>
      {!file ? (
        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); }}
          className={cn("border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer", dragOver ? "border-primary bg-primary/5" : "border-border/50 hover:border-primary/50")}
          onClick={() => {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = accept;
            input.onchange = e => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) handleFile(f); };
            input.click();
          }}
        >
          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
        </div>
      ) : (
        <div className="flex items-center gap-3 bg-secondary rounded-lg p-3">
          <FileImage className="w-5 h-5 text-primary" />
          <span className="text-sm text-foreground flex-1 truncate">{file.name}</span>
          <button onClick={() => setFile(null)} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
