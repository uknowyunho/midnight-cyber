"use client";

import { useState } from "react";
import { GlassPanel } from "@/components/dashboard/GlassPanel";
import { Copy, Check, Key } from "lucide-react";

interface ApiKeyDisplayProps {
  apiKey: string;
}

export function ApiKeyDisplay({ apiKey }: ApiKeyDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GlassPanel className="p-5">
      <div className="flex items-center gap-2 mb-3">
        <Key className="w-4 h-4 text-[var(--neon-cyan)]" />
        <span className="text-sm font-medium">Your API Key</span>
      </div>
      <div className="flex items-center gap-2">
        <code className="flex-1 bg-white/5 border border-[var(--glass-border)] rounded-lg px-4 py-3 font-mono text-sm overflow-x-auto">
          <span className="text-[var(--neon-cyan)]">gp_live_</span>
          {apiKey.replace("gp_live_", "")}
        </code>
        <button
          onClick={handleCopy}
          className="shrink-0 h-10 w-10 rounded-lg border border-[var(--glass-border)] flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        Save this key somewhere safe — you won&apos;t be able to see it again.
      </p>
    </GlassPanel>
  );
}
